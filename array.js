/* let players = ["player1", "player2", "player3", 'player4',"player5","player6","player7","player8","player9","player10","player11"];

//Give me the list of players
console.log(players.toString());

//player 1 is injured so replace him with player 3
console.log(players.copyWithin(0, 2,3));//this will replace the player1 with player3 and end-up at index 3

//
players.splice(2, 0);
let num = 123;
console.log(typeof num);
*/
console.log("01" == 1);// true
console.log("01" === 1);//flase

console.log(null == undefined);//true
console.log(null === undefined);//false

console.log(null > 0);//false
console.log(null < 1);//true
console.log(null >= 0);//true
console.log(null == 0);//false
 
// conditional statements
// const userAge = 18;
const readlineSync = require("readline-sync");
// console.log("Enter age");
//             or
// syntax of taking user input
// const readlineSync = require("readline-sync");
// const userAge = readlineSync.question();
const userAge = readlineSync.question("How old are you");

if (userAge > 16) {
    console.log("you are an adult");
}
else {
    console.log("you are not an adult");
}


const number = readlineSync.questionInt("Enter the number");

const remainder = number % 2;
if (remainder == 0) {
    console.log(`${number} is an even number`);
    if (number % 4 === 0) {
        console.log(`${number} is also divisible by 4`);
    }else {
        console.log("not divisible by 4");
    }
} else {
    console.log(`${number} is an odd number`);
} 