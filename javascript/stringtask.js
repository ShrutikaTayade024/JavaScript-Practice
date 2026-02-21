//!WAP TO COUNT HOW MAY VOWELS ARE PRESENT IN THE STRING USING LOOP


let str="pinkyarao";
let count=0;
for(let i=0;i<str.length;i++){
    let letter=str[i];

    if(letter=='a' || letter=='e' || letter=='i' || letter=='o' || letter=='u'){
count++;

    }
}
console.log(count);



//!reverse a string using for loop

let str1="kshitija";
let letter="";
for(let i=str1.length-1;i>=0;i--){

letter+=str1[i];

}
console.log(letter);

//!print each charecter of string on a new line

let str3="Pratiksha";
for(let i=0;i<str3.length;i++){
let letter=str3[i];
console.log(letter);
}

//!count how many time letters appear in String
let c=0;
for(let i=0;i<str3.length;i++){
let letter=str3[i];
if(letter=='a'){
    c++;

}
}
console.log(c);


//! check if string contain java using condition statement
let strr="java batch";
console.log(strr.includes('java'));



//!check wheather a string start with vowels

let s="akshay";
if(s[0]=='a'|| s[0]=='e' || s[0]=='e' ||s[0]=='i' || s[0]=='o' || s[0]=='u')
{
    console.log("String start with vowel");
}else {console.log("not start with vowel");}


//! convert a string in uppercase only if it is in lowercase

let a="I like webtech";
let l="";
let temp="";
for(let i=0;i<a.length;i++){

 l=a[i];
if(l>='a' || l<='z'){
    temp+=l.toUpperCase();
}
}
console.log(temp);

//!check wheather two strinng are equal(case insensetative comparisn)

let sname="shruuu";
let aname="shruuu";

if(sname==aname){
    console.log("equal");

}else console.log("not equal");


//! Comparing two string ignoring a case difference


//!extract last 4 charecter using slice()
let cm="ridhhi";
console.log(cm.slice(-4));


//! create full name from first name and last name

console.log(sname.concat(" tayade"));

//! CHECK IF STRING CONTAIN WHITESPACES USING TRIM()

let r="          javaaa          jsgd"
console.log(r.trim());

let ab=123;
ab=ab.toString();
console.log(typeof(ab));

