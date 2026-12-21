//A callback is a function passed as an argument to another function, 
// meant to be called later (often after some work finishes).

function firstfunction(name,callback){

    setTimeout(function(){
        console.log(name);
        callback(name);
    },2000);

}
function secondfunction(name){
    console.log(name);


}
firstfunction("Saurabh",secondfunction);


