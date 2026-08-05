let score = "33 abc"

console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score);  // value will be NaN, which means Not a Number
console.log(typeof (valueInNumber)); // type will be a Number.. :-) NaN

/*
"33" => 33
"33 abc" => NaN
true => 1; false => 0
*/

let isLoggedIn = 1;
let booleadIsLoggedIn = Boolean(isLoggedIn); //result will be coming as true

/*
1 => true; 0 => false
"" => false; "some string" => true
*/



// **************************** OPERATIONS **********************************


let value = 3;
let negValue = -value;
console.log(negValue);  // results as -3, simple

let str1 = 'Hello';
let str2 = ' DG';

let str3 = str1 + str2;
console.log(str3);

console.log("1" + 2); // 12
console.log(1 + "2"); // 12
console.log("1" + 2 + 2); // 122 => if 1st is string all the other is considered as String
console.log(1 + 2 + "2"); //32

//to understand the above refer to link - tc39.es/ecma262 - Acman Operations