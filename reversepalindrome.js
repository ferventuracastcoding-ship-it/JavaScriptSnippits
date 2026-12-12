// PALINDROME CHECKER
function isPalindrome(str) {
    let cleaned = str
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
    let reversed = cleaned
        .split("")
        .reverse()
        .join("");
    return cleaned === reversed;
}
console.log(isPalindrome("racecar"));
console.log(isPalindrome("level"));
console.log(isPalindrome("javascript"));
console.log(isPalindrome("A man, a plan, a canal: Panama"));
