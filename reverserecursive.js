function reverseRecursive(str) {
    if (str.length <= 1) {
        return str;
    }

    return reverseRecursive(str.slice(1)) + str[0];
}

console.log(reverseRecursive("SATURN"));
// NRUTAS
