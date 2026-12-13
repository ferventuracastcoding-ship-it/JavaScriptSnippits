let fuel = 100;

if (fuel > 50) {

    // BLOCK SCOPE
    let status = "Fuel is sufficient";

    const rocket = "Starship";

    console.log(status);
    console.log(rocket);

}

// Outside the if block
console.log(fuel);

// These variables cannot be accessed here
// console.log(status);
// console.log(rocket);
