//A Promise in JavaScript is an object that represents the eventual
// completion (or failure) of an asynchronous operation and its resulting value.
//Instead of handing a callback into a function up front, the function
//  returns a Promise as a placeholder for work that is still in progress.

//Pending	Initial state; the async work has not finished yet.
//Fulfilled (resolved)	The operation succeeded and produced a value (triggers .then() / await).
//Rejected	The operation failed with a reason/error (triggers .catch() / try...catch).

function firstfunction(name){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(name === "Saurabh"){
            console.log(name);
            resolve(name);}
            else{
                reject("Error: Name is not Saurabh");
            }
        },2000);
    });
}
function secondfunction(name){
    console.log(name);
}
    firstfunction("Saurabh").then((name)=>{
        secondfunction(name);
    }).catch((error)=>{
        console.error(error);
    });
