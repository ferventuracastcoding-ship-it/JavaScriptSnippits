"use strict";

// ======================================
// LOGIN AUTHENTICATION SYSTEM
// ======================================

// User database
const users = [
    {
        id: 1,
        username: "developer",
        password: "JavaScript123",
        role: "Admin",
        active: true
    },
    {
        id: 2,
        username: "student",
        password: "Coding456",
        role: "Student",
        active: true
    },
    {
        id: 3,
        username: "manager",
        password: "Manager789",
        role: "Manager",
        active: false
    },
    {
        id: 4,
        username: "customer",
        password: "Customer321",
        role: "Customer",
        active: true
    }
];

// ======================================
// AUTHENTICATION FUNCTION
// ======================================

function login(username, password) {

    // Validate empty inputs
    if (!username && !password) {
        return "Enter username and password.";

    } else if (!username) {
        return "Username is required.";

    } else if (!password) {
        return "Password is required.";
    }

    // Find username
    let user = users.find(function(account) {
        return account.username === username;
    });

    // Validate account
    if (!user) {
        return "Incorrect username.";

    } else if (user.password !== password) {
        return "Incorrect password.";

    } else if (user.active === false) {
        return "Account is disabled.";

    } else {
        return {
            message: "Login successful!",
            username: user.username,
            role: user.role,
            userID: user.id
        };
    }
}

// ======================================
// TEST LOGIN ATTEMPTS
// ======================================

console.log(login("developer", "JavaScript123"));

console.log(login("space", "Coding456"));

console.log(login("manager", "Manager789"));

console.log(login("customer", "wrongpassword"));

console.log(login("unknown", "12345"));

console.log(login("", ""));

// ======================================
// ROLE AUTHORIZATION
// ======================================

function checkPermission(role) {

    if (role === "Admin") {
        return "Full system access.";

    } else if (role === "Manager") {
        return "Management access.";

    } else if (role === "space") {
        return "Learning dashboard access.";

    } else if (role === "Customer") {
        return "Customer dashboard access.";

    } else {
        return "Access denied.";
    }
}

console.log(checkPermission("Admin"));
console.log(checkPermission("Student"));
console.log(checkPermission("Customer"));
