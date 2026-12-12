// ========================================
// PROJECT 2: UNDEFINED VALUE DETECTION
// ========================================
// Declare variables
let username;
let email = "developer@example.com";
let password;
// Function to check undefined
function checkUndefined(value) {
    if (value === undefined) {
        console.log("ERROR: Variable is undefined!");
    } else {
        console.log("Variable has a value:", value);
    }
}

// Test variables
checkUndefined(username);
checkUndefined(email);
checkUndefined(password);

// Application example
let databaseConnection;
if (databaseConnection === undefined) {
    console.log("Initialize database connection.");
} else {
    console.log("Database already initialized.");
}
