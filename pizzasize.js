let readlineSync = require("readline-sync");
let noOfPerson = readlineSync.question("Enter no of person");
let PizzaSize;
if (noOfPerson <= 2) {
    PizzaSize = "small";
}
else if (noOfPerson <= 5) {
    PizzaSize = "medium";
}
else {
    PizzaSize = "large";
}
console.log(PizzaSize,": Pizza is required");