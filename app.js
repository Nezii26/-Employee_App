function login() {
    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;


    if (userName === "Admin1" && passWord === "1234admin*") {
        alert("Successfully login In Administer");
        window.location.assign("administer.html");
    } else if (userName === "User1" && passWord === "1234user*"){
        alert("Successfully login In User");
        window.location.assign("user.html");
    } else {
        alert("Invalid Username or Password In Administer");
    }

}

function employeeRegistation(){

    
}