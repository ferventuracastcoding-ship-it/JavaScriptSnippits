// GLOBAL SCOPE
let organization = "NASA";

function missionControl() {
    // OUTER FUNCTION SCOPE
    let mission = "Artemis";
  
    const launchRocket = () => {
        // INNER FUNCTION SCOPE
        let rocket = "SLS";
        console.log(organization);
        console.log(mission);
        console.log(rocket);
    };
    launchRocket();
}
missionControl();
// OUTPUT:
// NASA
// Artemis
// SLS
