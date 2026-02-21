//!WAP to check if number is greater than 0 using 
let number=10;
if(number>0){
    console.log("number is greter");

}else{
    console.log("number is less")
}

//!Write a program to check if a number is even using if.

if(number%2==0){
    console.log("Number is Even")
}
else{
    console.log("Odd Number");
}

//!Write a program to check if a person is eligible to vote using if.

let age=23;
if(age>=18){
    console.log("elligible");
}
else{
    console.log("not Elligible");
}


//!Write a program to check whether a number is positive or negative using if-else.

if(number>=0){
    console.log("positive number");
}else{
    console.log("negavive");
}

//!Write a program to check whether a student has passed or failed using if-else.

let marks=45;

if(marks>35){
    console.log("Student passed");
}
else{
    console.log("failed");
}


//!Write a program to check login status using if-else.


let name=prompt('enter username: ')
console.log(name);

let pass=prompt("Enter password")
console.log(pass);

let username="Shrutika"
let pwd="123"

if(username==name && pass==pwd){
    console.log("login success");

}else{
    console.log("Login Failed");

}

//!Write a program to compare two numbers and print the greater one using if-else.

let num1=10;
let num2=20;
if(num1>num2){
    console.log("greater");
}else{
    console.log("smaller");

}

//!write a program to check whether a number is zero or not using if-else. 

if(num1==0){
    console.log("zero");
}else{
    console.log("not zero");
}


// !Write a program to check whether the temperature is hot or normal using if-else.


let temp='hot';
if(temp=='hot'){
    console.log("temprature is hot");

}else{
    console.log("tempratuere is cool");

}


//!Write a program to check whether a number is greater than 100 using if. 

let s=prompt("enter number ");

if(s>100){
  console.log("number is grater");
}
else{
    console.log("smaller number");
}


//!nested if

let day='sun';


if(day=='mon'){
    console.log("dosa");
}else if(day=='tues'){
    console.log("panneer");
}else if(day=='wed'){
    console.log('upma');
}else if(day=='thur'){
    console.log(day=='fri');
}
else if(day=='fri'){
    console.log('chole bhature');
}else if(day=='sat'){
    console.log('vada');
}
else{
    console.log("poha");
}


//! Switch case
debugger
let subject='webtech';

switch(subject){
    case 'sql':
        console.log('2 pm');

        break;
    
    case 'java':
        console.log("4pm");
        
        break;

     case 'webtech':
        console.log("6 pm");   

        break;

        default:
            console.log("holiday");
}





