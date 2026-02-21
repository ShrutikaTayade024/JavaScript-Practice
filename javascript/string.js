//string is a sequence of characters.
//  It is used to store and manipulate text. 
// In JavaScript, strings are immutable, which means that once a string is created, it cannot be changed. 
// However, you can create a new string by concatenating two or more strings together.

let str="Hello!!!";
console.log(str);

let str1='world';
console.log(str1);

let str2=`welcome to js`;
console.log(str2);

//string concatenation
let str3=str+" "+str1;
console.log(str3);

let strr="summer";
let wheather="hot";

// let sen="last month was ${wheather} in ${strr}";
// this is not the correct way to use template literals. The correct way is to use backticks and ${} to insert variables into the string.

// ` is used to create a template literal. It allows you to embed expressions inside a string. The expressions are evaluated and the result is included in the string.


let sen=`last month was ${wheather} in ${strr}`;
// we  use backticks to create a template literal and ${} to insert the value of the variable wheather and strr into the string.
console.log(sen);

console.log("I am 'hungry' ");

console.log('I am "hungry" ');

console.log(`I want to eat biryani!!!!!`);



//! STring comncatenation using + operator

let str4="hello";
let str5="world";   
let str6=str4+ " "+str5;
console.log(str6);

//length
let name="Pinkrao";
console.log(name.length);

let country='dellla'

for(let i=0;i<country.length;i++){
    console.log(country[i]);

}

//!methods in string

let destination="goa";
//toUpperCase() method is used to convert a string to uppercase letters.
console.log(destination.toUpperCase());
console.log(destination.toLowerCase());


let a="               goa             ";

console.log(a);

console.log(a.trimStart());   //?it will remove the white spaces from the start of the string.


console.log(a.trimEnd());     //?it will remove the white spaces from the end of the string.


console.log(a.trim());    //?it will remove the white spaces from both the start and end of the string.

let str7="Invalid"

console.log(str7.replace('n','m'));

console.log(str7.replace('N','e')); //? it will not replace the 'N' with 'e' because the string is case sensitive. It will only replace the first occurrence of 'n' with 'm' and not the 'N' with 'e'.

let sportt="cricket";

console.log(sportt.replace('c','m'));  //? it will replace the first occurrence of 'c' with 'm' and not the second occurrence of 'c' with 'm'.

console.log(sportt.replaceAll('c','m'));  //? it will replace all the occurrences of 'c' with 'm' and the output will be 'mrikket'.

console.log(sportt.replace());


//slicing
let str8="javascript";

console.log(str8.slice(1,4));  //? it will return the substring from index 0 to index 4 (not including index 4) and the output will be 'java'.

//reverse slising

console.log(str8.slice(-1));  //? it will return the last character of the string and the output will be 't'.


