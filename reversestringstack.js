// REVERSE STRING USING STACK
function reverseString(str) {
    let stack = [];
    // PUSH CHARACTERS
    for (let char of str) {
        stack.push(char);
    }
    let reversed = "";
    // POP CHARACTERS
    while (stack.length > 0) {
        reversed += stack.pop();
    }
    return reversed;
}

console.log(reverseString("JAVASCRIPT"));
console.log(reverseString("SATURN"));
console.log(reverseString("MARS"));
