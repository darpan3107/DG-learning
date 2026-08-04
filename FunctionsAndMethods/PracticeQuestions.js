//Question 1.a - Create a function using the "function" keyword that takes a String as an argument & returns the number of vowels in the String

function countVowel(param1){

    let inputStr = param1.toLowerCase();
    let count = 0;

    for(let str of inputStr){
        if(str === "a" || str === "e" || str === "i" || str === "o" || str === "u"){
            count++;
        }
    }

    return count;
}

let val = countVowel(`${prompt("Kindly the enter the String : ")}`);
alert (`Question 1.a -> Vowel count : ${val}`);


//QUESTION 1.B -> Create an Arrow function to perform the same task.

const arrowFunction = (msg) => {

        let inputStr = msg.toLowerCase();
        let count = 0;

        for(let str of inputStr){
            if(str === "a" || str === "e" || str === "i" || str === "o" || str === "u"){
                count++;
            }
        }

    return count;
}

val = arrowFunction(`${prompt("Kindly the enter the String | Arrow Function | : ")}`);
alert (`Question 1.b -> Vowel count | Arrow Function | : ${val}`);



//Question 2 - For a given array of Number, print the square of each of each value using the forEach loop.

givenArray = [4,6,4,5,7,8];

givenArray.forEach((val) => {
    console.log(val*val);
});

// OR can also be written as - 

let calSquare = (val) => {
    console.log(val*val);
}

givenArray.forEach(calSquare);



// Question 3 -> We are given array of Marks of Students. Filter our of the marks of students that scored 90+.

marksArray = [89,90,90,91,98,93,95,65,78,98,70];

let filterMark = marksArray.filter((val) => {
    return val >= 90;
});

console.log('Question 3 -> Filtered marks above 90 are : ' + filterMark);

// Question 4 -> Take a number n from the user. Create an array of number 1 to n. Use the reduce method to get the sum of all numbers in the array. Also, use the reduce method to get the products of all the number in the array.


// Creating an Array using function and for loop other learned concepts.

let n = parseInt(prompt("Enter any Number to create an Array 1 to n : "));

let createdArr = [];

let arrFunctionCreator = (val) => {
    createdArr.push(val);
}

if(n >= 0 && n !== isNaN()){
    for(let i = 1; i <= n; i++){
    arrFunctionCreator(i);
    }
    console.log(`New Created Array for number "${n}" is : ${createdArr}`);
}
else{
    alert('Incorrect Number value Entered');
}

// Now using reducing methods..

let sumOfAll = createdArr.reduce((previousValue, CurrectValue) => {
    return previousValue + CurrectValue;
});

let productOfAll = createdArr.reduce((previousValue, CurrectValue) => {
    return previousValue * CurrectValue;
});

alert(`New Created Array [1 to n] of ${n} is : ${createdArr} \nSum of all values in the Array is : ${sumOfAll} \nProduct of all values in the Array is  : ${productOfAll}`);




