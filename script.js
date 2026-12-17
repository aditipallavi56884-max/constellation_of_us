// SIGNUP FUNCTION
function createAccount(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[email]) {
        alert("This email is already registered!");
        return;
    }

    users[email] = {
        name: name,
        password: password
    };

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");

    window.location.href = "index.html";
}


// LOGIN FUNCTION
function login(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[email] && users[email].password === password) {
        alert("Welcome, " + users[email].name + "!");
    } else {
        alert("Invalid Email or Password!");
    }
}