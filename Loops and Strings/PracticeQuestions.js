//Question 1 - Print all the even numbers from 0 to 100.

for (let i = 0; i <= 100; i++){
    if(i % 2 === 0){
        console.log(i);
    }
}


//Question 2 - Create a game where you start with any random game number. Ask the user to keep guessing the gam number untill the user enters the correct number.

let gameNumber = 25;
let guessNumber;
let num;

do{
    num = prompt("Guess the 2 digit Number : ");
    guessNumber = parseInt(num);
}while(gameNumber !== guessNumber);

alert("CONGRATULATIONS you Guessed the correct number : " + gameNumber);



//Question 3 - Prompt the user to enter their full name. Generate a username for them based on the input. Start username with @, followedby their full name abnd ending with the fullname length.

let stringInput = prompt("Enter your Full Name to genrate your Username : ");

let formatString = stringInput.toLowerCase().replaceAll(' ','');

let userName = `@${formatString}${formatString.length}`;
alert('Your Username is : ' + userName);