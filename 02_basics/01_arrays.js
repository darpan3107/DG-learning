//Arrays in Java Script

/* 
-> Arrays are the collection of items.
-> 
let heroes = ["IronMan", "SuperMan", "Shaktiman"];
let marks = [60,70,90];
let info = ["Darpan", 34, "Indore"];

-> to have the length of the array -  info.lenth;  OR heroes.lenth;

-> to print the array - console.log(info);

-> data type of Array is a Object data type. key value pair where key is a Index[n].

-> Array Indices => info[0], info[1], info[2]...

-> Array are mutable.
*/

//Looping over a Array -

let heroes = ["IronMan", "SuperMan", "Shaktiman"];
for(let i = 0; i < heroes.length; i++){
    console.log(heroes[i]);
}

// for of 

for(let hero of heroes){
    console.log("Hero : " + hero.toUpperCase());
}



//Arrays Method - 
/*
Push() : add to end
Pop() : delete from end and return, no need to add any parameter in it.
toString : converts array to string
*/
//Example - 
let foodItems = ["apple", "chips", "pizza"];
foodItems.push("banana", "tomato");

let deletedItem = foodItems.pop();
console.log(`Deleted Items : ${deletedItem}`);

console.log(foodItems.toString());          //return the result in string formate.



/*
    CONCATENATE Method : 
    We can also join/concatenate 2 different arrays...
*/



let marvelHeroes = ['IronMan', 'Thor', 'Captain America'];
let dcHeroes = ['SuperMan', 'Batman'];
let indianHeroes = ['Shaktiman', 'Gangadhar'];

concatHeroes = marvelHeroes.concat(dcHeroes, indianHeroes);  //items get added in the array as in the same sequesce they are in actual/original one.

console.log(concatHeroes);

/*
    UNSHIFT Method : 
    works similar as push, it just add the value to the start.
*/

//Example -
marvelHeroes.unshift("Antman");
console.log(marvelHeroes);

/*
    SHIFT Method : 
    works similar as pop, it just delete the value from the start.
*/

//Example -
let deletedValue = marvelHeroes.shift();
console.log(`Deleted value : ${deletedValue}`);


/*
    SLICE Method: 
    It reurns the piece of Array.
    syntax - slice(startIndex, endIndex);  
    
    Do Not make any changes on the original array.
*/

//Example - 

marvelHeroes = ['IronMan', 'Thor', 'Captain America', 'Dr.Strange', 'Antman'];

console.log(marvelHeroes);
console.log(`Slice of index 1 to 3 -> ${marvelHeroes.slice(1,3)}`);
console.log(`Slice of index 1 to end -> ${marvelHeroes.slice(1)}`);
console.log(`Slice of index 1 to 4 -> ${marvelHeroes.slice(1,4)}`);


/*
    SPLICE Method:
    change Orginal array (add, remove, replace)
    syntax - splice(startIndex, deleteCount, newEl1....);
*/

//Example - 
let arr = [1,2,3,4,5,6];

console.log(`Splice of exiting array ${arr}, as deleting 2 element from Index 2 and adding 101, and 102 there -> Deleted values : ${arr.splice(2,2,101,102)} and New Array : ${arr}`);

arr = [1,2,3,4,5,6];
console.log(`Splice of exiting array ${arr}, as not deleting anything just adding 101, and 102 from index 2 -> Delted Values:  ${arr.splice(2,0,101,102)} and New Array : ${arr}`);

arr = [1,2,3,4,5,6];
console.log(`Splice of exiting array ${arr}, as deleting 1 item and adding 101, and 102 from index 3 -> Deleted Values : ${arr.splice(3,1,101,102)} and New Array : ${arr}`);

arr = [1,2,3,4,5,6];
console.log(`Splice of exiting array ${arr}, as just deleting one item from index 3 -> Delted Values : ${arr.splice(3,1)} and New Array : ${arr}`);

arr = [1,2,3,4,5,6];
console.log(`Splice of exiting array ${arr}, as replacing 1 item with 101 from index 3 -> Deleted Values ${arr.splice(3,1,101)} and New Array : ${arr}`);



let another_array = [1, 2,3, [4,5,6],7,8,[9,10,[11,12]]]  //complex scenario.. [array..inside array..]

let real_another_array = another_array.flat(Infinity);
console.log(real_another_array);  // this will give us the simplified and single array.. 

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3)); //return the array => [100, 200, 300]
