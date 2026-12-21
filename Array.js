// concat to reverse remaning

let arr=['Saurabh','Deshpande','JavaScript'];


// push will add an element at the end of the array
arr.push('ReactJS');
console.log(arr);

// pop will remove the last element from the array
arr.pop();
console.log(arr);

// shift will remove first element from the array
arr.shift();
console.log(arr);

// unshift will add an element at the start of the array
arr.unshift('Saurabh');
console.log(arr);

//slice() → Takes out a portion of an array without changing the original array.

let arr1 = [10, 20, 30, 40, 50];

let result1 = arr1.slice(1, 3);

console.log(result1);
console.log(arr1);


//splice() → Adds, removes, or replaces elements in the original array.
//remove

//- 1 = Starting index.
//- 2 = Number of elements to remove.
let arr2 = [10, 20, 30, 40, 50];

arr2.splice(1, 2);

console.log(arr2);


//Add elements

//- 1 = Starting index.
//- 0 = Remove zero elements.
//- 15 = Add 15.

let arr3 = [10, 20, 30, 40];

arr3.splice(1, 0, 15);

console.log(arr3 );

let arr5 = [1, 2, 3, 4, 5];


//filter() – Filter elements based on a condition
let result5 = arr5.filter(num => num > 2);


//map() is used when you want to perform an operation on every element of an array and create a new array with the results.

result5= arr5.map(num => num * 2);

//reduce() – Reduce an array to a single result
let result6 = arr5.reduce((acc, num) => acc + num, 0);

console.log(result5);
console.log(result6);