let myDate = new Date();

console.log(myDate.getDate());
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toJSON());

console.log(typeOf (myDate));  // Object

let myCreatedDate = new Date(2026, 0, 14);
console.log(myCreatedDate.toLocaleString()); // 1/14/2026, 12:00:00 AM
console.log(myCreatedDate.toString()); // Wed Jan 14 2026 00:00:00 GMT+0000 (Coordinated Universal Time)

/* 
NOTE - In JS the Month starts with 0. 
*/

