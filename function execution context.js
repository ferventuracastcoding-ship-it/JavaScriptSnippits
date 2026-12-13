// GLOBAL EXECUTION CONTEXT
let planet = "Mars";

// FUNCTION DECLARATION
function launchRocket() {

    // FUNCTION EXECUTION CONTEXT
    let rocket = "Starship";
    let fuel = 100;

    console.log("Rocket:", rocket);
    console.log("Fuel:", fuel);
}

// FUNCTION CALL
launchRocket();

// GLOBAL CONTEXT CONTINUES
console.log("Planet:", planet);
