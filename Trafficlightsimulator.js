function trafficLight(color) {
    if (color === "red") {
        return "STOP!";
    } else if (color === "yellow") {
        return "SLOW DOWN!";
    } else if (color === "green") {
        return "GO!";
    } else {
        return "Invalid traffic light";
    }
}

console.log(trafficLight("red"));
console.log(trafficLight("yellow"));
console.log(trafficLight("green"));
