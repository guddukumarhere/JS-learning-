function grade(marks) {
    if (marks>50 && marks <= 100) {
        return "A";
    }
    else if (marks >=30 && marks<=50) {
        return "B";
    }
    else {
        return "c";
    }
}
let result = grade(10);
console.log(`your grade is ${result}`);