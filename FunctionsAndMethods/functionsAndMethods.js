//Functions is JS
/*
    -> Block of COde that performs a specific task, can be invoke whenever needed.
    -> 
        syntax -
            Function Defination - 
                function functionName(param1, param2,...){
                    //Code -do some work    
                }
            
            Function aCalling - 
                functionaName(param1, param2,...);
*/

//Example - 
    function myFunction(){
        console.log('Hello... This is a function.. doing the print..');
    }

    myFunction();
    myFunction(); // can be called multiple times... to do same kind of work.. This helps to reduce redandancy.

function myFunction2(msg){
    //parameter -> input
    //parameter are local variables of functions and have function block scope only.
    console.log(`Printing a message inside the function view : ${msg}`);
}

myFunction2('Passign the value through parameter');

//Returning a value from the function - 
    function sum(a, b){
        s = a + b;
        return s;
    }

    let val = sum(5,6);
    console.log(`sum of 5 and 6 is : ${val}`);


// Arrow Functions - 
/*
    Similar to function, or can be said as compact way of writing a function.
        syntax - 
            const sum(a,b) => {

                //Code - do some work...;
                Example - 
                    return a+b;
                }
*/

//Example - 
    const arrowSum = (a,b) => {
        console.log(`Sum of a and b are : ${a+b}`);
    }

    arrowSum;

let multiplication = (a,b) => {
    return a*b;
}
let valMultiplication = multiplication(5, 3);
console.log(`Multiplication : ${valMultiplication}`);



//forEach Loop in Arrays 
/*
    arr.forEach(callBackFunction)

    CallBackFunction : Here, it is a function to execute for each element in the array.

    NOTE - A callback is a function passed as an argument to another function.

    syntax -
        arr.forEach( val => {
            conssole.log(val);
            })
    

    NOTE - forEach is ONLY used for Arrays... not for Strings.

    HIGHER ORDER FUNCTION/METHODS - are the ones that takes other function/method as an input OR returns other function/method as value.

    forEach is a HigherOrderFunction.
*/

//Example - 
let arr = [1,2,3,4,5];

arr.forEach(function printVal(val) {
    console.log(val);
});

arr.forEach((val) => {
    console.log(val.toUpperCase());
});



/*
        SOME MORE ARRAY METHODS- 
            - Map - 
                Creates a new Array with the results of some operation. The values its callback returns are used to form new array.

                arr.map(callbackFnx(value, index, array))

                Example - 
                    let newArr = arr.map((val) => {
                        return val * 2;
                        })

*/

//Example - 
let nums = [2,3,4,5];

let newArr = nums.map((val) => {
    return val*2;
});

console.log(newArr);


/*
            - Filter method -
                Creates a new array of elements that are given true for a conditionfilter.
            
            Example - all even elements - 

                let newArr = arr.filter((val) => {
                    
                    return val % 2 === 0;

                    });

*/

let numArr = [1,2,3,4,5,6,7,8,9,0];

let evenArr = numArr.filter((val) => {
    if(val % 2 === 0){
        return val;
    }
});

console.log(evenArr);


/*
        - Reduce method - 
            Performs some operation and reduces the array to a single value. It returns that single value.

        Example - 

        const array1 = [1,2,3,4];

        const initialValue = 0;
        const sumWithInitial = array1.reduce(
            (accumulator, currentValue) => accumulator + CurrentValue, initialValue;
        );

        console.log(sumWithInitial);

*/

let array1 = [1,2,3,4,6,7,8];

const sumOutput = array1.reduce((result, val) => {
    return result + val;
});

console.log('Result of Sum of array is : ' + sumOutput);

const greaterNumber = array1.reduce((previousNumber, currentNumber) => {
    return previousNumber > currentNumber ? previousNumber : currentNumber;
});

console.log('Result of Greater number of array is : ' + greaterNumber);
