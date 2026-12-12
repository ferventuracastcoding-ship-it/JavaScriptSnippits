class Spacecraft {
    constructor(name, destination) {
        this.name = name;
        this.destination = destination;
    }
    launch() {
        console.log(this.name + " is launching!");
    }
}
class MarsRocket extends Spacecraft {
    constructor(name, destination, passengers) {
        super(name, destination);
        this.passengers = passengers;
    }
    mission() {
        console.log("Destination:", this.destination);
        console.log("Passengers:", this.passengers);
    }
}
// CREATE OBJECT
const marsMission = new MarsRocket(
    "Mars Explorer",
    "Mars",
    6
);
marsMission.launch();
marsMission.mission();
