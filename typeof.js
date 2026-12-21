let x = 30; 
console.log(typeof x); // number
x = "Hello";
 console.log(typeof x); // string
x = { name: 'John' };
console.log(typeof x); // object
console.log(typeof true); // boolean
let y; 
console.log(typeof y); // undefined
function print(){} 
console.log(typeof print); // function



console.log(typeof NaN); // number (!)
console.log(typeof [1,2,3]); // object (!)
console.log(typeof null); // object (!) famous bug