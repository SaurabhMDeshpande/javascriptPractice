//Here is the complete JavaScript code to fulfill all the instructions:
// 1. Create an array called expenses that contains at least 5 different expense amounts.
const expenses = [11, 22, 33, 44, 55];


const total=expenses.reduce((total,expenses)=> total+expenses,0);

// 3. Find the highest and lowest individual expenses within the array.
const highest = Math.max(...expenses);
const lowest = Math.min(...expenses);

console.log("Total:", total);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
