//A Promise is an object representing a value that will be available in the future. It is always in one
//of three states

// 3 states of a Promise:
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
    }).finally(()=>{
        console.log("Promise is settled");
    });
