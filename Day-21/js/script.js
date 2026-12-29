// Day 21 - Arithmetic Operators

let a = 20;
let b = 10;

// Addition
console.log(a + b);

// Subtraction
console.log(a - b);

// Multiplication
console.log(a * b);

// Division
console.log(a / b);

// Remainder
console.log(a % b);
// Practising shortcuts

let number = 5;

number += 3;
console.log(number);

number++;
console.log(number);
// Comparison Operators

let x = 20;
let y = 10;

console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);
console.log(x === y);
console.log(x !== y);
// Logical Operators

// AND operator
let username = "Bethel";
let password = "12345";

console.log(username === "Bethel" && password === "12345");

// OR operator
let day = "Saturday";

console.log(day === "Saturday" || day === "Sunday");

// NOT operator
let isLearning = true;

console.log(!isLearning);
// IF and ELSE Statements

let age = 15;

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}
// ELSE IF Statements

let score = 75;

if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else if (score >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}
// Voting Eligibility Checker

let voterAge = 16;

if (voterAge >= 18) {
    console.log("Congratulations! You can vote.");
} else {
    console.log("Sorry, you are not old enough to vote.");
}
// Grade Checker

let studentScore = 85;

if (studentScore >= 65) {
    console.log("Excellent! Your grade is A.");
} else if (studentScore >= 55) {
    console.log("Very Good! Your grade is B.");
} else if (studentScore >= 48) {
    console.log("Good! Your grade is C.");
} else if (studentScore >= 30) {
    console.log("Your grade is D.");
} else {
    console.log("Your grade is F. You need to improve.");
}
// Voting Checker with User Input

const enteredAge = Number(prompt("Enter your age:"));

if (enteredAge >= 18) {
    console.log("You are eligible to vote.");
} else if (enteredAge >= 0) {
    console.log("You are not eligible to vote.");
} else {
    console.log("Please enter a valid age.");
}
// Grade Checker with User Input

const enteredScore = Number(prompt("Enter your score:"));

if (enteredScore >= 70 && enteredScore <= 100) {
    console.log("Grade A");
} else if (enteredScore >= 60 && enteredScore < 70) {
    console.log("Grade B");
} else if (enteredScore >= 50 && enteredScore < 60) {
    console.log("Grade C");
} else if (enteredScore >= 45 && enteredScore < 50) {
    console.log("Grade D");
} else if (enteredScore >= 0 && enteredScore < 45) {
    console.log("Grade F");
} else {
    console.log("Invalid score");
}