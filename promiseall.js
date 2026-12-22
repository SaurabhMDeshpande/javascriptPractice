// Promise all



const getData = () => new Promise(res => setTimeout(() => res("Data from getData"), 2000));
const getError = () => new Promise((res, rej) =>
setTimeout(() => rej("Error: data is not available from getError"), 2000));
Promise.all([getData(), getError()])
.then(dataArray => console.log("All data fetched: " + dataArray))
.catch(error => console.log("Error occured: ", error));
// Error occured: Error: data is not available from getError
// all succeed -> [[1,2,3,4,5], [6,7,8,9], [10,11,12,13]] (input order kept)


//all settle
Promise.allSettled([getData(), getError()])
.then(results => results.forEach(r => {
if (r.status === 'fulfilled') console.log("value:", r.value);
else console.error("reason for rejection:", r.reason);
}));


// promise race
const resolvePromise = () => new Promise(res => setTimeout(() => res("Resolved!"), 300));
const rejectPromise = () => new Promise((res, rej) => setTimeout(() => rej("Rejected!"), 500));
Promise.race([resolvePromise(), rejectPromise()])
.then(r => console.log("Result:", r)) // Result: Resolved! (300 < 500)
.catch(e => console.log("Error", e));
// real use: a timeout
const timeout = ms => new Promise((_, rej) => setTimeout(() => rej("timeout"), ms));
Promise.race([fetch(url), timeout(5000)]);


//promise any
// In promiseAny.js all three promises reject:
Promise.any([getMessage(), getUsers(), getProducts()])
.then(result => console.log("First successful result:", result))
.catch(err => console.error("All promises rejected:", err.errors));
