// GLOBAL SCOPE
// Variables declared here can be accessed by functions
// throughout the program (unless shadowed).

let planet = "Earth";

function outerFunction() {

    // OUTER FUNCTION SCOPE
    // This function has access to the global scope.
    // It can also access its own local variables.

    let galaxy = "Milky Way";

    function innerFunction() {

        // INNER FUNCTION SCOPE
        // This function has access to:
        // 1. Its own inner function scope.
        // 2. The outer function scope.
        // 3. The global scope.

        let moon = "Moon";

        // LEXICAL SCOPE CHAIN
        // JavaScript searches for variables from the
        // current scope outward.

        console.log(planet); // Global scope: Earth
        console.log(galaxy); // Outer function scope: Milky Way
        console.log(moon);   // Inner function scope: Moon
    }

    // Calls the inner function.
    innerFunction();
}

// Calls the outer function.
outerFunction();
