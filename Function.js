function greetMessage(name, city,Money) {
    console.log(`hii ${name}`);
    console.log(`where are you now? in ${city}`);
    console.log(`I've ${Money}$ left`);
}
greetMessage("annie","Chandigarh",200);

// Anonymous function
let anonymousFunction = function () { //Without function name it is called as function expression
// let anonymousFunction =function greetMessage() { it is called as named function expression}
    console.log("Hey,there how you're doin? ");
}
console.log(typeof anonymousFunction);
anonymousFunction();

// function return 
function calc(num1, num2) {
    return num1 + num2;
}
const result = calc(20, 30);
console.log(result);
const result2 = calc(300, 200);
console.log(result2);
console.log(calc(23, 45));

// arrow function method 1
const ans = (x, y) => {
    return x + y;
}
console.log(" the value is " + ans(34, 23));

// method 2 
const ans2 = (x, y) => x + y;
console.log("The value of ans2 is : " + ans2(25, 222));
 
// let see how we can write a if-else code in one line using this function

const value = (x, y) => {
    if (x > y) {
        return x + y;
    } else {
        return x - y;
    }
}
console.log(value(1, 2));
// or
const value2 = (x, y) => (x > y) ? x + y : x - y;
console.log(value(30, 20));