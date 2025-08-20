// syntax:- condition ? yes : No

const totalMarkedScored = 100;

// (totalMarkedScored < 40) ? console.log("you need to work hard") : console.log("you cleared the exam. Great!");
// const result = totalMarkedScored < 40 ? "you need to work hard" : "You cleared the exam Great!";
// console.log(result);

const result2 = (totalMarkedScored < 40) ? "you need to work hard" : (totalMarkedScored < 60) ? "you got B grade" : (totalMarkedScored < 75) ? "You got A grade" : (totalMarkedScored < 85) ? "you got A+ Grade" : "you are geniuos";
console.log(result2);

// const readlineSync = require("readline-sync");
// const inputs = readlineSync.question("Ask question");
console.log(Boolean(" ")); // or null, undefined gives false and "name" or any string value gives you true;

let a = 12;
let b;
console.log(a + b);// o/p=NaN