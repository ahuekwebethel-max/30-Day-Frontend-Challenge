// Day 22 - Arrays

const hobbies = ["reading", "football", "coding", "music", "travelling"];

console.log(hobbies);
console.log(hobbies[0]);
console.log(hobbies.length);
// Adding an item with push()

hobbies.push("swimming");

console.log(hobbies);

// Removing the last item with pop()

hobbies.pop();

console.log(hobbies);
// Changing an item in an array

hobbies[1] = "basketball";

console.log(hobbies);
// FOR Loop

for (let i = 1; i <= 10; i++) {
    console.log(i);
}
// Multiplication Table

let number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}
// FOR...OF Loop

for (let hobby of hobbies) {
    console.log(hobby);
}
// WHILE Loop - Countdown

let count = 5;

while (count >= 1) {
    console.log(count);
    count--;
}
// Adding numbers in an array

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (let number of numbers) {
    total = total + number;
}

console.log("The total is: " + total);