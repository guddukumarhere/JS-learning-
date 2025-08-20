let list = ["hema", "raj", "divya"];
let list2 = new Array("hema", "rama", "siya");
let list3 = new Array(5);
let readlineSync = require("readline-sync");
let input = readlineSync.question();
for (i = 0; i < list3.length; i++){
    list3[i] = input;
}
for (j = 0; j < list3.length; j++){
    console.log(list3[j]);
}
console.log(list);
console.log(list2);