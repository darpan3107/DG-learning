// Question 1 - For a given array with marks of students -> [85, 97, 44, 37, 76, 60]. Find the average marks of the entire class.

students = [85, 97, 44, 37, 76, 60];        //Given

//to get the average
let lengthOfStudentArray = students.length;
let totalMarks = 0;

for(let marks of students){
    totalMarks += marks;
}

let average = totalMarks / lengthOfStudentArray;
alert(`Practice Question 1 -> Average of given array : ${students}, is = ${average}`);


//Question 2 - For a given array with prices of 5 items -> [250, 645, 300, 900, 50], All items have an offer of 10% OFF on them. Change the array to store final price after applying offer.

let prices = [250, 645, 300, 900, 50];

for(let i = 0; i < prices.length; i++){
     prices[i] = (prices[i] - (prices[i] * 10) / 100);
}

alert(`Practice Question 2 -> 10% OFF prices will be : ${prices}`);



/*
Question 3 -> Create an Array to store companies - 'Netflix', 'Microsoft', 'Bloomberg', 'Uber', 'Google', 'IBM'
a. Remove the first company from the array.
b. Remove Uber and add Ola in its place.
c. Add Amazon in the end.
*/

let companies = ['Netflix', 'Microsoft', 'Bloomberg', 'Uber', 'Google', 'IBM'];

//a. Remove the first company from the array - 

let deletedValues = companies.splice(0,1);
alert(`Practice Question 3.a -> removed the 1st Company from the array : ${deletedValues} and New Array is : ${companies}`);

//b. Remove Uber and add Ola
companies.splice(2,1,"Ola");
alert(`Practice Question 3.b -> Replaced the Uber and added OLA, New Array is : ${companies}`);

//c. Add Amazon in the end
companies.push("Amazon");
alert(`Practice Question 3.c -> Added 'Amazon' in the End, New Array is : ${companies}`);