// Global execution context
// rocket is global
var rocket = "Starship";
// global execution context
let planet = "Mars";

const speed = 25000;

function launch() {

    console.log("Launching:", rocket);

}

// var creates a window property
console.log(window.rocket);

// let and const do not create window properties
console.log(window.planet); // undefined

console.log(window.speed);  // undefined

launch();
