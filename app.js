function login(){
    let userNameA = document.getElementById("a-username").value;
    let passWordA = document.getElementById("a-password").value;
    let userNameU = document.getElementById("a-username").value;
    let passWordU = document.getElementById("a-password").value;

    if (userNameA === "Admin1" && passWordA === "1234admin*") {
        window.location.assign("administer.html");
    } else {
        alert("Invalid Username or Password In Administer");
    }
    if (userNameU === "User1" && passWordU === "1234user*") {
        window.location.assign("user.html");
    } else {
        alert("Invalid Username or Password In Administer");
    }
}