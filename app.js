function login() {
    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;


    if (userName === "Admin1" && passWord === "1234admin*") {
        alert("Successfully login In Administer");
        window.location.assign("administer.html");
    } else if (userName === "User1" && passWord === "1234user*") {
        alert("Successfully login In User");
        window.location.assign("user.html");
    } else {
        alert("Invalid Username or Password In Administer");
    }

}


//CreateNewEmployee – Employee register karanawa.




async function employeeRegistation() {

    console.log("Employee Registration");


    const fullName = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const contactNumber = document.getElementById("contact").value.trim();
    const departmentId = Number(document.getElementById("departmentId").value);
    const designation = document.getElementById("designation").value.trim();
    const gender = document.getElementById("gender").value.trim();
    const employeeType = document.getElementById("employeeType").value.trim();
    const salary = Number(document.getElementById("salary").value);

    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "employeeId": 0,
        "employeeName": fullName,
        "contactNo": contactNumber,
        "emailId": email,
        "deptId": departmentId,
        "password": "string",
        "gender": gender,
        "role": employeeType
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    try {

        const response = await fetch("https://api.freeprojectapi.com/api/EmployeeLeave/CreateEmployee", requestOptions);

        const result = await response.json();

        console.log("API Response:", result);

        if (response.ok && result.result === true) {

            alert("Employee saved successfully!");

            const employeesResponse = await fetch(
                "https://api.freeprojectapi.com/api/EmployeeLeave/GetEmployees"
            );

            const employeesResult = await employeesResponse.json();

            const newEmployee = employeesResult.data.find(
                employee => employee.emailId === email
            );

            if (newEmployee) {
                saveMyEmployee(newEmployee.employeeId);
            }

            getEmployee();
        } else {
            alert("Employee saving failed: " + result.message);
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong!");
    }
}


//GetDepartments – Department dropdown eka load karanawa.
function getDepartments() {

    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
    };

    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetDepartments", requestOptions)
        .then((response) => response.json())
        .then((result) => {

            console.log("Departments:", result);

            let department = document.getElementById("departmentId");

            department.innerHTML = `<option value="">Select Department</option>`;

            result.data.forEach(dept => {

                department.innerHTML += `
                    <option value="${dept.deptId}">
                        ${dept.deptName}
                    </option>
                `;

            });

        })
        .catch((error) => console.error(error));
}



//GetDesignationsByDeptId – Designation dropdown eka load karanawa.

function getDesignations() {

    let departmentId = document.getElementById("departmentId").value;
    console.log(departmentId);


    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
    };

    fetch(`https://api.freeprojectapi.com/api/EmployeeApp/GetDesignationsByDeptId?deptId=${departmentId}`, requestOptions)
        .then((response) => response.json())
        .then((result) => {

            console.log(result);

            let designation = document.getElementById("designation");
            designation.innerHTML = `<option value="">Select Designation</option>`;

            result.forEach(des => {
                designation.innerHTML += `
                        <option value="${des.designationId}">
                        ${des.designationName}</option>
                    `;
            });


        })
        .catch((error) => console.error(error));




}

//GetEmployeeByEmployeeId – Employee search karanawa

async function getEmployee() {
    const myEmployees = JSON.parse(localStorage.getItem("myEmployees")) || [];
    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
    };

    try {
        const response = await fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetEmployees", requestOptions);

        const result = await response.json();

        console.log("Employee List:", result);

        if (response.ok && result.result === true) {

            const employeeData = result.data;
            const table = document.getElementById("employeeTable");

            table.innerHTML = "";

            employeeData.forEach(employee => {

                const isMyEmployee = myEmployees.includes(employee.employeeId);

                const row = `
                    <tr>
                        <td>${employee.employeeId}</td>
                        <td>${employee.employeeName}</td>
                        <td>${employee.deptName}</td>
                        <td>${employee.emailId}</td>
                        <td>${employee.contactNo}</td>

                        <td>${employee.role}</td>

                        <td>
                            ${isMyEmployee ? `<button class="edit-btn" onclick="editEmployee(${employee.employeeId})">Edit</button>` : ""}
                        </td>

                        <td>
                            ${isMyEmployee ? `<button class="delete-btn" onclick="deleteEmployee(${employee.employeeId})">Delete</button>` : ""}
                        </td>
                    </tr>
                `;
                table.innerHTML += row;
            });

        }

    } catch (error) {
        console.error("Error:", error);
    }
}

//UpdateEmployee – Employee details edit karanawa

async function updateEmployee(employeeId) {

    const fullName = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const contactNumber = document.getElementById("contact").value.trim();
    const departmentId = Number(document.getElementById("departmentId").value);
    const gender = document.getElementById("gender").value;
    const employeeType = document.getElementById("employeeType").value;

    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "employeeId": employeeId,
        "employeeName": fullName,
        "contactNo": contactNumber,
        "emailId": email,
        "deptId": departmentId,
        "password": "string",
        "gender": gender,
        "role": employeeType
    });

    const requestOptions = {
        method: "PUT",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    try {
        const response = await fetch("https://api.freeprojectapi.com/api/EmployeeLeave/UpdateEmployee", requestOptions);
        const result = await response.json();

        console.log("Update Response:", result);

        if (response.ok && result.result === true) {
            alert("Employee Updated Successfully!");
            getEmployee();
        } else {
            alert("Update Failed: " + result.message);
        }

    } catch (error) {
        console.error(error);
    }
}


//DeleteEmployeeByEmpId – Employee delete karanawa
async function deleteEmployee(employeeId) {

    if (confirm("Are you sure you want to delete this employee?")) {

        const myHeaders = new Headers();
        myHeaders.append("Accept", "application/json, text/plain, */*");

        const requestOptions = {
            method: "DELETE",
            headers: myHeaders,
            redirect: "follow"
        };

        try {
            const response = await fetch(
                `https://api.freeprojectapi.com/api/EmployeeLeave/DeleteEmployee?id=${employeeId}`,
                requestOptions
            );

            const result = await response.json();

            console.log("Delete Response:", result);

            if (response.ok && result.result === true) {

                alert("Employee Deleted Successfully!");

                let myEmployees = JSON.parse(localStorage.getItem("myEmployees")) || [];

                myEmployees = myEmployees.filter(id => id !== employeeId);

                localStorage.setItem("myEmployees", JSON.stringify(myEmployees));

                getEmployee();

            } else {
                alert("Delete Failed: " + result.message);
            }

        } catch (error) {
            console.error("Error:", error);
        }
    }
}
async function deleteAllMyEmployees() {

    let myEmployees = JSON.parse(localStorage.getItem("myEmployees")) || [];

    if (myEmployees.length === 0) {
        alert("No employees found!");
        return;
    }

    if (!confirm("Are you sure you want to delete all your employees?")) {
        return;
    }

    for (let employeeId of [...myEmployees]) {
        await deleteEmployeeFromAPI(employeeId);
    }

    localStorage.setItem("myEmployees", JSON.stringify([]));

    alert("Your employees have been deleted!");

    getEmployee();
}
async function deleteEmployeeFromAPI(employeeId) {

    const response = await fetch(
        `https://api.freeprojectapi.com/api/EmployeeLeave/DeleteEmployee?id=${employeeId}`,
        {
            method: "DELETE",
            headers: {
                "Accept": "application/json, text/plain, */*"
            }
        }
    );

    const result = await response.json();

    console.log("Delete Employee:", employeeId, result);

    return result.result === true;
}

function saveMyEmployee(employeeId) {

    let myEmployees = JSON.parse(localStorage.getItem("myEmployees")) || [];

    if (!myEmployees.includes(employeeId)) {
        myEmployees.push(employeeId);
    }

    localStorage.setItem("myEmployees", JSON.stringify(myEmployees));

    console.log("My Employees:", myEmployees);
}