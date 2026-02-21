//! ARROW FUNCTION
//? Arrow functions are a concise way to write functions in JavaScript. They were introduced in ES6 (ECMAScript 2015) and provide a shorter syntax compared to traditional function expressions. Arrow functions also have some unique features, such as lexical `this` binding, which means they do not have their own `this` context but inherit it from the surrounding scope.

//? Basic Syntax
//? The basic syntax of an arrow function is as follows:
//? (parameters) => { statements }

//? If the function has only one parameter, you can omit the parentheses:
//? parameter => { statements }


let a=()=>{
    console.log("hello I am Arrow Function!!!!");
}
a();

//Explicit return

let b=()=>{
    return "hello";
}
console.log(b());


//implicit return
let c=()=> 'arrow function without return keyword';

console.log(c());

//ex 4

let d= e=>e
console.log(d(10));

let t= (e,f)=>(e,f)
console.log(t(10,30));

(()=>{
    console.log("hiiiii");
})()


let nameArrow= ()=>{
    return 'pratikshaaaaaaa'
}

console.log(nameArrow());


//! explicit 
let nameArrow1=(a)=>{
    return a;
}

console.log(nameArrow1('NAndish!!!'));

//! Implicit

let nameArray2=(s)=>s
console.log(nameArray2('shruti'));



//!Task

//?create an Arrow function to add two number

let addNum=(a,b)=>{
    return a+b;
}

console.log(addNum(10,20));

//?Write an arrow function to check whether a number is even or odd.

let checkEvenOdd=(num)=>{
    if(num%2==0){
        console.log("even num");
    }else{
        console.log("odd num");
    }
}
checkEvenOdd(5);

// Create an arrow function that returns the square of a number.

let squarefun=(num)=>{
 return num*num;
}
console.log(squarefun(5));


// Write an arrow function that takes a name and returns a greeting message.

let greet=(name)=>{
console.log("hello Good Afternoon",name);
}

greet("shrruuuuuuuu")

// Create an arrow function to find the maximum of two numbers.

let maxNum=(num1,num2)=>{
    if(num1>num2){
        console.log(num1,"is greater");
    }else{
        console.log(num2, " is greater");
    }
}

maxNum(10,20);


// Write an arrow function that counts the length of a string.

let lengthCount=(n)=>{
console.log(n.length);
}
lengthCount("rutika");



// Create an arrow function that converts Celsius to Fahrenheit.

let celsitofara=(f)=>{

   // (°F - 32) x 5/9 =°C

   let c;
   c = (f-32)*5/9
    return (c + ' celcius')
}
console.log(celsitofara(76));

// Write an arrow function that checks whether a number is positive, negative, or zero.

let checkNum=(a)=>{
    if(a>0){
        console.log("positive num");
    }else if(a<0){
        console.log("negative num");
    }else{
        console.log("zero");
    }   

}

checkNum(10);

// Create an arrow function that returns the factorial of a number.

let fact=(num)=>{
    for(let i=num-1;i>1;i--){
        num=num*i;
    console.log(num);
    }
}

fact(5);

// Write an arrow function that takes an array and returns the sum of all elements. 

let arraysum=(a,b,c)=>{
    let ab=[a,b,c];
    return  [a+b+c];
}
console.log(arraysum(10,2,3));



// Write an arrow function to reverse a string.

let reverseString=(str)=>{
    let rev=""; 
    for(let i=str.length-1;i>=0;i--){
        rev=rev+str[i];
    }
    return rev;
}

console.log(reverseString("yashu"));    


// Create an arrow function that checks if a string is a palindrome.

let pallindrome=(str)=>{
    let rev="";
    for(let i=str.length-1;i>=0;i--){
        rev+=str[i];

    }

  if(str==rev){
        console.log("string Pallindrom");
    }else console.log("not pallindrome");
    return rev;


}
pallindrome("madam");

// Write an arrow function to find the smallest number in an array.



// Create an arrow function that returns the cube of a number.

let cube=(n)=>{
return n*n*n;
}

console.log(cube(10));

// Write an arrow function to count the vowels in a string.
debugger
let vowel=(str)=>{
    let count=0;
    for(let i=0;i<=str.length-1;i++){
        if(str[i]=='a' || str[i]=='e' || str[i]=='i' || str[i]=='o' || str[i]=='u'){
                count+=1;
        }
    }
    return count;
}

console.log(vowel("shrutika"));


// Create an arrow function to convert minutes into seconds.



// Write an arrow function that checks if a number is prime.

