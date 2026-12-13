// GLOBAL SCOPE
let company = "SpaceX";

function missionControl() {
    // OUTER FUNCTION SCOPE
    let mission = "Mars Exploration";
    function rocketLaunch() {
        // ROCKET FUNCTION SCOPE
        let rocket = "Starship";

        console.log(company);
        console.log(mission);
        console.log(rocket);
    }

    function roverLanding() {
        // ROVER FUNCTION SCOPE
        let rover = "Perseverance";
        console.log(company);
        console.log(mission);
        console.log(rover);
        // Cannot access rocket.
        // rocket is local to rocketLaunch().
    }
    rocketLaunch();
    roverLanding();
}
missionControl();
