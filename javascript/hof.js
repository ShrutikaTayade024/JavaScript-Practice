//! HIGHER ORDER FUNCTION
//? create a function that accept another function  and number, and applies that function to the number


function accept(fun,num){
return fun(num);
}

console.log(accept(square,4));

function square(a){
    return a*a;
}

//? create a function that acccept function that executes the function 5 times

function execute(fun){
    for(let i=0;i<5;i++){
        fun();
    }

}

execute(a);

function a(){
console.log("hello bhaiii!!!");
}



//? create a function that accept a  2 number and comparisn function grater and smaller

function compare(fun,a,b){
fun(a,b)
}

compare(num,5,10);


function num(a,b){
    if(a>b){
        console.log("a is greater");

    } else{
        console.log("b is small");
    }
}


//!callback function (cf)---

//?create a function that check if a number is even and passes result to callback.

function checkEven(callback,num){

callback(num);
}

checkEven(even,5);

function even(a){
    if(a%2==0){
        console.log(a, ' is even');

    }console.log(a, "is odd!!!");
}

//create a login simulation function that calll success or failure callback.

function loginsimulation(a,u,p){
a(u,p);

}
loginsimulation(check,'shr','123')

function check(uname,pwd){
    let n="shawat";
    let p="123";
    if(n==uname && p==
        pwd){
        console.log("login succesfull");
    }
    else{
        console.log("failed");
    }

}






// Create a  function that validate input and call callback with error or success

//?WAF that perform multiplication and send result to call back function





