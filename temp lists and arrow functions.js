// TODO: Create a multiline string using template literals
const studentName = "Siyabonga";
const course = "Web Development";

const message = `Hello, ${studentName}!
Welcome to the ${course} course.
Today you are learning template literals.`;

console.log(message);


// TODO: Create a function that uses template literals for HTML generation
function createCard(title, description, price) {
    return `
<div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
    <p>Price: R${price.toFixed(2)}</p>
</div>`;
}

console.log(createCard("Wireless Mouse", "A comfortable mouse for everyday use.", 259));


// TODO: Convert regular functions to arrow functions

// Regular function
function addRegular(a, b) {
    return a + b;
}

// Arrow function version
const add = (a, b) => a + b;

// Regular function
function greetRegular(name) {
    return "Hello, " + name + "!";
}

// Arrow function version with a template literal
const greet = (name) => `Hello, ${name}!`;

// Regular function with several lines
function isEvenRegular(number) {
    if (number % 2 === 0) {
        return true;
    }
    return false;
}

// Arrow function version
const isEven = (number) => number % 2 === 0;

console.log(addRegular(2, 3), add(2, 3));         // 5 5
console.log(greetRegular("Thabo"), greet("Thabo")); // Hello, Thabo! Hello, Thabo!
console.log(isEvenRegular(4), isEven(4));         // true true


// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5, 6];

// map: create a new array by changing every item
const doubled = numbers.map((n) => n * 2);
console.log("Doubled:", doubled);          // [2, 4, 6, 8, 10, 12]

// filter: keep only the items that pass a test
const evens = numbers.filter((n) => n % 2 === 0);
console.log("Evens:", evens);              // [2, 4, 6]

// reduce: combine all items into one value
const total = numbers.reduce((sum, n) => sum + n, 0);
console.log("Total:", total);              // 21

// forEach: do something for each item
numbers.forEach((n) => console.log(`Number: ${n}`));

// Chaining: double the evens only
const doubledEvens = numbers.filter((n) => n % 2 === 0).map((n) => n * 2);
console.log("Doubled evens:", doubledEvens); // [4, 8, 12]