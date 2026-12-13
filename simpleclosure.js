function outerFunction() {
    // Outer function variable
    let count = 0;
    // Inner function
    function innerFunction() {

        count++;

        console.log("Count:", count);
    }

    // Return inner function
    return innerFunction;
}

// Create closure
const myClosure = outerFunction();

// Execute closure
myClosure(); // Count: 1
myClosure(); // Count: 2
myClosure(); // Count: 3
myClosure(); // Count: 4
