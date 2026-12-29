// Day 23 - Functions

// Creating a greeting function

function greet(name) {
    console.log("Hello, " + name + "!");
}

// Calling the function

greet("Bethel");
greet("Ada");
// Day 23 - Functions

// Creating a greeting function

function greet(name) {
    console.log("Hello, " + name + "!");
}

// Calling the function

greet("Bethel");
greet("Ada");
// Discount Function

function calculateDiscount(price, percent) {
    let discount = price * percent / 100;
    return discount;
}

// Calling the function

let discountAmount = calculateDiscount(10000, 10);

console.log("Discount amount: " + discountAmount);
// Adult Checker Function

function isAdult(age) {
    return age >= 18;
}

// Calling the function

console.log(isAdult(20));
console.log(isAdult(15));
// Using isAdult() inside an IF statement

let age = 20;

if (isAdult(age)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}
// Arrow Function

const addNumbers = (a, b) => {
    return a + b;
};

console.log(addNumbers(5, 10));
// Default Parameter

function welcome(name = "Guest") {
    console.log("Welcome, " + name + "!");
}

// Calling the function

welcome("Bethel");
welcome();
// Variable Scope

let outsideMessage = "I am outside the function";

function showMessage() {
    let insideMessage = "I am inside the function";

    console.log(insideMessage);
    console.log(outsideMessage);
}

showMessage();

console.log(outsideMessage);

// console.log(insideMessage);