// REVERSE WORD ORDER IN A SENTENCE
function reverseSentence(sentence) {
    let words = sentence.trim().split(/\s+/);
    let reversed = [];

    for (let i = words.length - 1; i >= 0; i--) {
        reversed.push(words[i]);
    }
    return reversed.join(" ");
}

console.log(
    reverseSentence("JavaScript is a powerful language")
);

console.log(
    reverseSentence("Learning data structures and algorithms")
);

console.log(
    reverseSentence("Reverse every word in this sentence")
);
