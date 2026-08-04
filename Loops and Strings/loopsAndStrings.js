/*
Loops in Js
Loops are used to execute a piece of code again and again.

syntax - 
for(let i = 0; i < 5; i++){
    // code
}

*/

for(let i = 1; i <= 5; i++){
    console.log("Darpan Ganatra - " + i);
}

//Calucate the sum of 1 to n Numbers...

let i = prompt("Enter any value to get the sum of 1 to that number (n) : ");
let number = parseInt(i);

if(number !== '' && !isNaN(number)){
    let sum = 0;
    for(integer = 1; integer <=number; integer++){
        sum += integer; // sum = sum + integer
    }

    alert("The sum of 1 to " + number + " is : " + sum);
}

// infinite Loops (Never Ending loop) :-> Never let the condition be true always. It will crash the browser.
// for(let i = 1; i > 0; i++){
//     console.log(i); // it will crash the browser
// }

// Another type of Loop is While Loop
/*
syntax -
while(condition){       //Stopping Condition
    // code
}
*/

//Example of While Loop -
let j = 1;
while(j <= 5){
    console.log("While Loop Example - " + j);
    j++;
}

//  Do While Loop
/*
syntax -
do{
    // code
}while(condition);      //Stopping Condition
*/

//Example of Do While Loop -

let k = 10;
do{
    console.log("Do While Loop Example - " + k);
    k++;
}while(k <= 5);

// For of Loop - (Used to iterate over arrays and strings)
/*
syntax -
for(let item of iterable){
    // code
}
*/

let fruits = ["Apple", "Banana", "Mango", "Orange"];

for(let fruit of fruits){
    console.log("Fruit Name - " + fruit);
}

//Example of for of loop -> Ask user to enter any string and do 2 things -
// 1. Print each character of string using for of loop
// 2. Calculate the length of string without using .length property

let userString = prompt("Enter any string : ");

let length = 0;
for(let char of userString){
    console.log(char);
    length++;
}

console.log("Length of the string is : " + length);


// For in Loop - (Used to iterate over objects)
/*
syntax -
for(let key in object){
    // code
}
*/

let person = {
    name: "Darpan",
    age: 21,
    city: "Ahmedabad"
};

for(let key in person){
    console.log(key + " : " + person[key]);
}

//Another Example of for in object loop

let student = {
    name: 'Darpan Ganatra',
    age: 34,
    cgpa: 9.0,
    isPass: true,
};

for(key in student){
    console.log('Key in the object are : ' + key + '\n' + 'Value in this key is : ' + student[key]);

}


//STRINGS - 

/*
String in Java Script are Immutable, i.e that cannot be changed.
*/

str1 = 'DG';                //single quote ''
str2 = "Darpan Ganatra";    //double quote ""

//to get the string length
str1.length;
str2.length;

//string Indices

str1[0]; str1[1]; str1[2]

for(let i = 0; i < str2.length; i++){
    console.log(str2[i]);
}


// Template Literals in Js - write the sentences in ``
let obj = {
    item: "Pen",
    cost: 20,
};

output = `The cost of ${obj.item} is ₹${obj.cost}`;     //String Interpolation - Embeded the object values in a String.
console.log(output);


//Within the Template Literals we have escape characters... 
/*
Example of escape characters are - 
\n (for new line), 
\t (for tab space), 
*/

//String Methods - String functions

let upperString = str1.toUpperCase();      // convert to uppper case
let lowerString = str2.toLowerCase();     //convert to lower case
let trimString = str2.trim();            //remove white spaces
let concatenateString = str1.concat(str2);  //concatenate Stings.
//There are many other string functions, Google it whneever required.

