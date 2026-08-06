// singleton

// object literals

const mySym = Symbol("key1");

let jsUser = {
    name : "DG",
    age : 35,
    location : "India",
    email : "dg@google.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Tuesday"],
    [mySym] : "myKey1"
}

console.log(jsUser[mySym]);  //symbol taken as a key and getting print here...

Object.freeze(jsUser);      //freezes the object so no changes cna go through...
jsUser.email = "dg@test.com";

console.log(jsUser);

jsUser.greeting1 = function(){
    console.log("Hello JSUser");
}

jsUser.greeting2 = function(){
    console.log(`Hello user : ${this.name}`);
}

console.log(jsUser.greeting1()); // => Hello JSUser
console.log(jsUser.greeting2()); // => Hello user : DG


// *************************************************************************** //

const tinderUser = new Object();

console.log(tinderUser);  // => empty object {}


tinderUser.Id = 'abc123';
tinderUser.Name = 'DG';
tinderUser.isLoggedIn = false;

console.log(tinderUser);  // => { Id: 'abc123', Name: 'DG', isLoggedIn: false }

const regularUser = {
    email : "dg@gmail.com",
    fullName : {
        First_Name : "Darpan",
        Last_Name : "Ganatra" 
    }
}

console.log(regularUser.fullName.First_Name);  // => Darpan



// *********** Merging the Object **********

const obj1 = {
    1:'a',
    2:'b',
    3:'c'
}

const obj2 = {4:'d', 5:'e', 6:'f'}

let obj3 = Object.assign({},obj1, obj2); // syntex is Object.assign(target object, source object).. best practice to take the target object as empty object {}, so to be extra sure.. for scenarios where we are merging 3 or more that 3 objects.

//another way..

obj3 = {...obj1, ...obj2}       // This is called the spread methiod also used for array... and for Object as well..




// ******** How to get the keys and values of an Object ******


let keyArray = console.log(object.keys(tinderUser));        //returns the array of keys
let valueArray = console.log(object.values(tinderUser));    //returns the array of values

let enteriesArray = console.log(Object.entries(tinderUser));    //returns the array of enteries => [ [ 'Id', 'abc123' ], [ 'Name', 'DG' ], [ 'isLoggedIn', false ] ]

console.log(tinderUser.hasOwnProperty('isLoggedIn'));  //checks is there any key with this name returns => true



// ****************** Destructuring of an Object *****************

let course = {
    courseName : "js",
    courseFee : 999,
    courseTeacher : 'Darpan Ganatra'
}

const {courseTeacher} = course;
console.log(courseTeacher);  // result => Darpan Ganatra

//  OR


const {courseTeacher : Teacher} = course;       //give some name for easy to use - here we use Teacher 
console.log(Teacher);        // result => Darpan Ganatra

