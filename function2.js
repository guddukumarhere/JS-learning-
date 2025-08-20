function getValue(num1,num2,num3) {
    if ((num1 > num2) && (num1 > num3)) {
        return num1;
    }
    else if ((num2 > num1) && (num2 > num3)) {
        return num2;
    }
    else {
       return num3;
    }
}
const readlineSync = require("readline-sync");
const num1 = readlineSync.question("Enter first number");
const num2 = readlineSync.question("Enter 2nd number");
const num3 = readlineSync.question("Enter 3rd number");
let finalans= getValue(num1,num2,num3);
console.log(finalans);