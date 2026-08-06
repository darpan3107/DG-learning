const name = 'DG'
const repoCount = 10

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('contra');

console.log(gameName[0]);
console.log(gameName.length());
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf(t));

console.log(gameName.slice(0,4));

console.log(gameName.trim());  //removes extra spaces from start and end,

const url = "https://dg.com/dg%20something%20something"


console.log(url.replace('%20', '-'));
console.log(url.includes('dg'));