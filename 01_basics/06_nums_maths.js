const score = 400;
const balance = new Number(100);


console.log(score);
console.log(balance); // result => Number:100


console.log(balance.toString().length); // result => 3
console.log(balance.toFixed(2)); // result => 100.00

const hundreds = 1000000;

console.log(hundreds.toLocaleString('en-IN')); //result => 1,00,000
console.log(hundreds.toLocaleString()); //result => 100,000 => default to US.
