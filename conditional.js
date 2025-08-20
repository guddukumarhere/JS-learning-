const fistString = "apple";
const secondString = "banana";
let thirdString = 'watermelon';
thirdString = "guava";

let lengthofFirststr = fistString.length;
let lengthofSecondstr = secondString.length;
let lengthofThirdstr = thirdString.length;

if (lengthofFirststr < lengthofSecondstr && lengthofFirststr < lengthofThirdstr) {
    console.log(`${fistString} is the smaller`);
} else if (lengthofSecondstr < lengthofFirststr && lengthofSecondstr < lengthofThirdstr) {
    console.log(`${secondString} is the smaller`);
} else {
    console.log(`${thirdString} is the smaller`);
}