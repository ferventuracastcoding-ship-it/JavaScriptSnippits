function createMoonMission() {
    // =====================================
    // OUTER FUNCTION: PRIVATE MISSION SCOPE
    // =====================================
    let missionName = "Artemis Moon Mission";
    let fuel = 100;
    let astronauts = 4;
    let distanceToMoon = 384400;
    let missionStatus = "PREPARING";
    let missionProgress = 0;
    // =====================================
    // INNER FUNCTION 1: REFUEL ROCKET
    // =====================================
  
    function refuelRocket(amount) {

        fuel += amount;

        if (fuel > 100) {
            fuel = 100;
        }

        console.log("Rocket Fuel:", fuel + "%");
    }

    // =====================================
    // INNER FUNCTION 2: LAUNCH ROCKET
    // =====================================

    function launchRocket() {

        if (fuel < 50) {
            console.log("ERROR: Insufficient fuel!");
            return;
        }

        missionStatus = "LAUNCHED";

        console.log("MISSION LAUNCHED!");
        console.log("Destination: Moon");
    }

    // =====================================
    // INNER FUNCTION 3: TRAVEL TO MOON
    // =====================================

    function travelToMoon(kilometers) {

        if (missionStatus !== "LAUNCHED") {
            console.log("ERROR: Rocket has not launched!");
            return;
        }

        distanceToMoon -= kilometers;

        if (distanceToMoon < 0) {
            distanceToMoon = 0;
        }

        missionProgress =
            ((384400 - distanceToMoon) / 384400) * 100;

        console.log("Distance Remaining:", distanceToMoon);
        console.log("Mission Progress:", missionProgress.toFixed(2) + "%");
    }

    // =====================================
    // INNER FUNCTION 4: LAND ON THE MOON
    // =====================================

    function landOnMoon() {

        if (distanceToMoon > 0) {
            console.log("ERROR: Still traveling to the Moon!");
            return;
        }

        missionStatus = "LANDED";

        console.log("MOON LANDING SUCCESSFUL!");
    }

    // =====================================
    // INNER FUNCTION 5: MISSION REPORT
    // =====================================

    function missionReport() {

        console.log("-------------------------");
        console.log("MOON MISSION REPORT");
        console.log("-------------------------");

        console.log("Mission:", missionName);
        console.log("Fuel:", fuel + "%");
        console.log("Astronauts:", astronauts);
        console.log("Distance:", distanceToMoon + " km");
        console.log("Progress:", missionProgress.toFixed(2) + "%");
        console.log("Status:", missionStatus);
    }

    // =====================================
    // RETURN INNER FUNCTIONS
    // THESE FUNCTIONS FORM THE CLOSURE
    // =====================================

    return {
        refuelRocket,
        launchRocket,
        travelToMoon,
        landOnMoon,
        missionReport
    };

}

// =====================================
// CREATE MOON MISSION CLOSURE
// =====================================

const moonMission = createMoonMission();

// =====================================
// EXECUTE MISSION
// =====================================

moonMission.missionReport();

moonMission.refuelRocket(0);

moonMission.launchRocket();

moonMission.travelToMoon(100000);

moonMission.travelToMoon(100000);

moonMission.travelToMoon(100000);

moonMission.travelToMoon(84400);

moonMission.landOnMoon();

moonMission.missionReport();
