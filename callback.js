//A callback is a function passed as an argument to another function, 
// meant to be called later

//sequence of execution
// synchronus code
//promises
//timeout
// 

function firstfunction(name,callback){

    setTimeout(function(){
        console.log(name);
        callback(name);
    },2000);

}
function secondfunction(name){
    console.log(name);


}

// argument passed to firstfunction is a callback function
firstfunction("Saurabh",secondfunction);


