function reverseNumber(num) {
    let sign = Math.sign(num);

    let reversed = Math.abs(num)
        .toString()
        .split("")
        .reverse()
        .join("");

    return sign * Number(reversed);
}

console.log(reverseNumber(12345));
// 54321
