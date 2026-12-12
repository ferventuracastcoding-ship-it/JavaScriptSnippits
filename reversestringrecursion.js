// REVERSE STRING USING RECURSION
function reverseString(str) {
    // BASE CASE
    if (str.length <= 1) {
        return str;
    }
    // RECURSIVE CALL
    return reverseString(str.substring(1)) + str[0];
}

console.log(reverseString("JAVASCRIPT"));
console.log(reverseString("ALGORITHM"));
console.log(reverseString("LINKEDLIST"));
console.log(reverseString("SATURN"));
