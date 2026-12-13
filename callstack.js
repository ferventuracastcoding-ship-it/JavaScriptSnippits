// Function 1
function first() {
    console.log("First Function");
}
// Function 2
function second() {
    console.log("Second Function");
}
// Function 3
function third() {
    console.log("Third Function");
}
// Function Calls
first();
second();
third();

/*
CALL STACK:

1. Global Execution Context
2. first()  -> Executes and removed
3. second() -> Executes and removed
4. third()  -> Executes and removed
5. Global Execution Context remains

OUTPUT:

First Function
Second Function
Third Function
*/
