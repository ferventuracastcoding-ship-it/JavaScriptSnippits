// GLOBAL SCOPE
// This variable is accessible throughout the script.

let missionName = "Moon Exploration";

let rocketSpeed = 25000;

// GLOBAL FUNCTION
function launchRocket() {

    // Accessing global variables
    console.log("Mission:", missionName);

    console.log("Rocket Speed:", rocketSpeed);

}

// Calling the global function
launchRocket();

// Accessing global variables outside the function
console.log(missionName);
console.log(rocketSpeed);
