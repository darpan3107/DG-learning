//Get user to input a number using prompt ("Enter a number: "). Check if the number is a multiple of 5 or not.


let userInput = prompt("Enter a number: ");  // Prompt - Like as aalert mesasge, but also takes input from user.
let number = parseInt(userInput);

if (number % 5 === 0) {
  alert(number + " is a multiple of 5.");   //Alert - One time message to user.
  console.log(number + " is a multiple of 5.");
} else {
  alert(number + " is not a multiple of 5.");
  console.log(number + " is not a multiple of 5.");
}   


// Write a code whcih can give grades to students according to their scores:
// 90-100: A
// 80-89: B
// 70-79: C
// 60-69: D
// Below 60: F

let scoreInput = prompt("Enter your score (0-100): ");
let grade;

if (scoreInput >= 90 && scoreInput <= 100) {
  grade = 'A';
} else if (scoreInput >= 80 && scoreInput < 89) {
  grade = 'B';
} else if (scoreInput >= 70 && scoreInput < 79) {
  grade = 'C';
} else if (scoreInput >= 60 && scoreInput < 69) {
  grade = 'D';
} else if (scoreInput < 60 && scoreInput >= 0) {
  grade = 'F';
} else {
  grade = 'Invalid score';
}

alert("Your grade is: " + grade);
console.log("Your grade is: " + grade);


// Write an code to check the entered value is of a specific Data type, that is asked in for the input.

let firstInput = prompt('Kindly enter a value in Numbers : ');
if(firstInput === ''){
  alert('kindly enter a value first and than press ok.');
}

let numberInput = parseInt(firstInput);

if(isNaN(numberInput)){
  alert("You haven't Entered a value in number.");
}
else{
  alert('You Enter a correct value of Data Type as Number : ' + numberInput);
}

let stringInput = prompt('kindly enter a value in String : ');
if(stringInput === ''){
  alert('kindly enter a value first and than press ok.');
}

let secoundInput = parseInt(stringInput);

if(isNaN(secoundInput)=== false){
  alert("You haven't Entered a value in String.");
}
else{
alert('You Enter a correct value of Data Type as String : ' + stringInput);
}
