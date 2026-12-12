// REVERSE STRING USING A FOR LOOP

function reverseString(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }

    return result;
}

console.log("Original: JAVASCRIPT");
console.log("Reversed:", reverseString("JAVASCRIPT"));

console.log(reverseString("SATURN"));
console.log(reverseString("MARS"));
console.log(reverseString("EARTH"));
