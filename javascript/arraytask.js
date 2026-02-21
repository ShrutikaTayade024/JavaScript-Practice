//!create an array of number , print only even number using loop and if.

let a=[3,2,1,5,6,3,1,8,5,6,4];
for(let i=0;i<a.length;i++){
    if(a[i]%2==0){
        console.log(a[i]);
    }

}


//! Create an array of numbers.
//!Remove all elements one by one using pop() inside a loop.

console.log("removing all element from array");
let ab=[3,2,1,5,6,3,1,8,5,6,4];
let poparray;
for(let i=0;i<ab.length;i++){
 poparray=ab.pop();
}
console.log(poparray);
console.log(ab.length);

// Create an array of numbers.
// Add only even numbers between 1–20 using loop and push().

let arr=[1,2,3,4,5,34,53,56]
let target = []

for(let i=0;i<arr.length;i++){
 
    if(arr[i]%2==0 && arr[i]<20){
        target.push(arr[i])
    }

}
console.log(target);

// Create an array of names.
// If array length is more than 5, remove one element from beginning and one from end.

let names=['abc','def','ghi','jkl','mno','pqr','stu'];
if(names.length>5){
    names.shift();
    names.pop();
}

// Create an array of marks.
// If any mark is less than 35, print "Fail" otherwise print "Pass".


