// GLOBAL SCOPE
let planet = "Mars";

function missionControl() {

    // FUNCTION SCOPE
    let astronaut = "unkown";

    function launchRocket() {

        // INNER FUNCTION SCOPE
        let rocket = "Starship";

        // JavaScript searches for each variable
        console.log(rocket);    // Local scope
        console.log(astronaut); // Outer function scope
        console.log(planet);    // Global scope

    }

    launchRocket();

}

missionControl();
