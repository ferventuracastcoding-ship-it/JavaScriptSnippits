// ROCKET CLASS
class Rocket {

    constructor(name, fuel, speed) {

        this.name = name;
        this.fuel = fuel;
        this.speed = speed;
        this.status = "On Launch Pad";

    }

    launch() {

        this.status = "Launching";

        console.log(this.name + " is launching!");

    }

    displayInfo() {

        console.log("Rocket:", this.name);
        console.log("Fuel:", this.fuel);
        console.log("Speed:", this.speed);
        console.log("Status:", this.status);

    }

}

// Create rocket objects

const rocket1 = new Rocket("Starship", 100, 25000);

const rocket2 = new Rocket("Falcon 9", 80, 22000);

const rocket3 = new Rocket("New Glenn", 90, 24000);

// Display rockets

rocket1.displayInfo();

rocket2.displayInfo();

rocket3.displayInfo();

// Launch rocket

rocket1.launch();
