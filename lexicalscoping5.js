// GLOBAL SCOPE
// The account variable is accessible globally.
function createBankAccount() {
    // OUTER FUNCTION SCOPE
    // This is the parent lexical environment.
    // The balance variable belongs to createBankAccount().
    // It is not directly accessible outside this function.
    let balance = 1000;

    function deposit(amount) {
        // INNER FUNCTION SCOPE
        // LEXICAL SCOPE:
        // deposit() is physically defined inside createBankAccount().
        // Therefore, it can access variables from its parent scope.
        // It finds balance in the outer lexical environment.
        balance += amount;

        console.log("New Balance:", balance);
    }

    function withdraw(amount) {
        // INNER FUNCTION SCOPE
        // LEXICAL SCOPE:
        // withdraw() is also defined inside createBankAccount().
        // It shares access to the same outer balance variable.
        // Both inner functions reference the same balance.
        balance -= amount;

        console.log("New Balance:", balance);
    }

    // RETURNING BOTH INNER FUNCTIONS
    // Their closures retain access to the outer lexical environment.
    // The outer function can finish executing without losing balance.

    return {
        deposit,
        withdraw
    };
}

// GLOBAL SCOPE
// createBankAccount() executes and returns both inner functions.

const account = createBankAccount();

// Calling the deposit closure.
// Accesses the outer balance variable.
account.deposit(500);

// Calling the withdraw closure.
// Accesses that SAME outer balance variable.
account.withdraw(200);
// OUTPUT:
// New Balance: 1500
// New Balance: 1300

// LEXICAL SCOPE PROTECTION:
// balance is not a property of the returned object.
// It cannot be accessed directly through account.
console.log(account.balance);

// OUTPUT:
// undefined
