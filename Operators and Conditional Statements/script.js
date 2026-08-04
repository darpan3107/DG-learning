// this is a comment

/* 
  this is a 
  multi-line comment
*/

let a = 10;
let b = 20;

// Using arithmetic operators
let sum = a + b; // addition
let difference = b - a; // subtraction
let product = a * b; // multiplication
let quotient = b / a; // division
let remainder = b % a; // modulus
let exponentiation = a ** b; // exponentiation

console.log("Sum:", sum);
console.log("Difference:", difference);
console.log("Product:", product);
console.log("Quotient:", quotient);
console.log("Remainder:", remainder);
console.log("Exponentiation:", exponentiation);

// Using comparison operators
if (a < b) {
  console.log(a, "is less than", b);
} if (a > b) {
  console.log(a, "is greater than", b);
} if (a == b) {
  console.log(a, "is equal to", b);
}
if (a <= b) {
  console.log(a, "is less than or equal to", b);
}
if (a >= b) {
  console.log(a, "is greater than or equal to", b);
}
if (a != b) {
  console.log(a, "is not equal to", b);
}

// Using strict comparison operators
if (a === b) {
  console.log(a, "is equal to and type", b);
}
if (a !== b) {
  console.log(a, "is not equal to and type", b);
}


//Unary operator example
let c = 5;
console.log("Value of c before increment:", c);
c++; // increment
console.log("Value of c after increment:", c);
c--; // decrement
console.log("Value of c after decrement:", c);

// Assignment operator example
let d = 15;
console.log("Initial value of d:", d);
d += 5; // equivalent to d = d + 5
console.log("Value of d after += 5:", d);
d *= 2; // equivalent to d = d * 2
console.log("Value of d after *= 2:", d);

// Logical operators example
let x = true;
let y = false;

if (x && y) {
  console.log("Both x and y are true");
} else {
  console.log("Either x or y is false");
}

if (x || y) {
  console.log("At least one of x or y is true");
} else {
  console.log("Both x and y are false");
}

if (!y) {
  console.log("y is false");
}

// Ternary operator example
let age = 18;
let canVote = (age >= 18) ? "Yes, can vote" : "No, cannot vote";
console.log("Can the person vote?", canVote);

