// GLOBAL SCOPE
let organization = "NASA";

function createMission() {

    // OUTER FUNCTION SCOPE
    let mission = "Mars Colony";

    let astronauts = 0;

    function addAstronaut() {

        // INNER FUNCTION SCOPE
        // Retains access to the outer variables.
        astronauts++;

        console.log("Organization:", organization);
        console.log("Mission:", mission);
        console.log("Astronauts:", astronauts);
    }

    // Returning the inner function creates
    // a closure over its lexical environment.
    return addAstronaut;
}

// Store the returned function.
let missionCounter = createMission();

// Outer function has finished executing.
// Inner function still accesses astronauts.
missionCounter();
missionCounter();
missionCounter();

// OUTPUT:
// Organization: NASA
// Mission: Mars Colony
// Astronauts: 1

// Organization: NASA
// Mission: Mars Colony
// Astronauts: 2

// Organization: NASA
// Mission: Mars Colony
// Astronauts: 3
