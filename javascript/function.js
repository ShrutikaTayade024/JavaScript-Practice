function greeting(){
    console.log("GOOD MORNING");
    return "function called";
}

greeting();
console.log(greeting());
//()-it will called invokation


//! Named Function


function add(){
    console.log(2+4);
    return 'function called';

    console.log(4+6);

    return0 
}
//add();     //method call statementclg
console.log(add(7,9));

// when we give return statement it will stop the execution


//! parameterized function

function add(a,b){
    return a+b;
}

add(3,5);

console.log(add(2,5));



//? if we give parameter 



//! Annonymous function

// in annonymous function () will be give atlast 

(function (){
    console.log("anonymous function");
}())



let annonymous=(function (){
    console.log("anonymous function");
})

annonymous()

//Function with expression


let expression=function exp(){
    console.log("Funcion with expereesssion");
}

//? to call this call variable name
expression();




//! 5)IIFE (Immediate invoke function expression)  --> call it directly using () in end of function
//? to call the iife we give atlast ()

(
    function (){
        console.log("this is IIFE");
    }
)()


//! ----Assignament

//Function with Paramenter

//?create  a function that accepts two no and print their sum

function sum(a,b){
    return a+b;
}

console.log(sum(2,5));

//? create a function  that accept three paraametr and print all them in one line

function three(a,b,c){

    console.log(a,b,c);
    // return a,b,c ;   here return can return only last value
}

console.log(three(1,2,3));




//? create a function that accept name and print greeting mg

function fun(name){
    console.log("good afternoon "+name);
}

fun('sakshiii')



//? create a function that accept a no and return squarr

function a(a){
    return a*a;
}
console.log(a(3));


//?create a function that accept two values  and check which one is grater

function check(a,b){
    if(a>b){
        console.log(a+" is grater");
    }
    else{
        console.log(b+ 'is smaller');
    }
}

check(2,1)


//! Argument object

//? create a function and print total number of argume pass

function funn(name){
    console.log('hello ',name );
    console.log(arguments.length);
}

funn('shr',2,4,5,32,1,32)


//? create a function and print the value present at index 2 using the arg8ument object


function funnn(){
   
    console.log(arguments[2]);
}

funnn('shr',2,4,5,32,1)

//? create a function that printy all argument using loop

function print(){
    console.log(arguments);

    for(let i=0; i<arguments.length;i++){
        console.log(arguments[i]);
    }
     
    }

print(1,2,4,34,6,7,4,32,1,2,4,5)


//? create a function that adds the first two values from the argument object

function f(){
    console.log("sum of first twoo :");

    let n=arguments.length;
    for(let i=0;i<arguments.length;i++){

        console.log(arguments[0]+arguments[1]);

       
    }
    //?create a  function that print last argument to this

     console.log("last argument ");
     console.log(arguments[n-1]);
}


f(11,3,5,2,4,3,5,99);


//! Anonymous Function (Function Expression)

//? Create an anonymous function that prints “Anonymous function executed”.

(function (){
    console.log('Anonymous function executed');
}())






//! Higher Order Function(HOF)

//? Create a higher-order function that takes another function as an argument and executes it.

function greet(a,sname){
// console.log(a);   here a is function which is passed as argument print fuction
a(sname);                                              // here we are calling the function which is passed as argument
}
greet(morning); 
//? callback function- the function which is passed as argument to another function is called callback function


//    greet(afternoon());   // here we are calling the function and passing the return value to greet function but while passing multiple argument it will give error because it will take only one argument and here we are passing return value of function which is undefined
//so thats why we only used function name without () while passing as argument to higher order function


greet(evening, 'shrutikaaa');

function morning(){
    console.log("Good Morning");
}

function afternoon(){
    console.log("Good Afternoon");
}

function evening(sname){
    console.log("Good Evening",sname);
}



//! Important Function

function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    return a/b;
}

function calculator(callback,a,b){
    return callback(a,b);
}

console.log(calculator(add,5,3));
//? here we are passing add function as callback function to calculator function and also passing the arguments which are required by add function and it will return the result of add function which is 8

console.log(calculator(subtract,5,3));  

console.log(calculator(multiply,5,3));

console.log(calculator(divide,5,3));


