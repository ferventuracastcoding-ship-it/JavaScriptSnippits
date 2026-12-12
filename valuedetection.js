// ========================================
// PROJECT 1: NULL VALUE DETECTION
// ========================================
// Create variables
let user = null;
let customer = "Saturn";
let employee = null;

// Function to check null values
function checkNull(value) {

    if (value === null) {

        console.log("WARNING: Value is null!");

    } else {

        console.log("SUCCESS: Value exists!");

    }
}

// Test cases
checkNull(user);
checkNull(customer);
checkNull(employee);

// Additional examples
let databaseRecord = null;

if (databaseRecord === null) {
    console.log("Database record not found.");
}
