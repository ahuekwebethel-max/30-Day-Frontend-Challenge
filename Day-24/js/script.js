// STEP 1: Select HTML elements

const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");


// STEP 2: Change the heading text

heading.textContent = "Hello from JavaScript";


// STEP 3: Change the paragraph text

paragraph.textContent = "JavaScript has successfully changed this paragraph!";


// STEP 4: Add a CSS class to the heading

heading.classList.add("highlight");


// STEP 5: Change the image attribute

image.src = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400";


// STEP 6: Create a new list item

const item = document.createElement("li");

item.textContent = "I was created by JavaScript!";

list.append(item);


// STEP 7: Change the button text

button.textContent = "DOM Manipulation Successful!";
heading.textContent = "Today I am feeling happy!";
document.body.style.backgroundColor = "lightyellow";