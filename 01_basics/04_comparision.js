console.log(2>1);
console.log(2>=1);
console.log("2" > 1);
console.log( 2 < "1");
console.log("02" > 1);

console.log(null > 0); // false
console.log(null == 0); // false
console.log(null >= 0); // true


// Arrays

const heros = ["Shaktiman", "IronMan", "Nagraj"];

// object => represented in {...}

const myObj = {
    name : "Darpan",
    age: 35
}

//function

const myFunction = function(){
    console.log("Hello World");
}


let userOne = {
    name : "DG",
    email : "dg@test.com"
}

let userTwo = userOne;

userTwo.email = "dg@gmail.com";

console.log(userOne);
console.log(userTwo);
