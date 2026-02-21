
//!CRUD array --->
//!Create

let city=new Array('Pune','Mumbai','delhi','banglore');


//!Read-->
console.log(city[0]);
console.log(city[3]);
console.log(city[6]); //? if array is not given it will give undefined

//! Update
city[4]='Goa'
console.log(city[4]);
console.log(city);

city[9]='lalapur'
console.log(city);

//!delete
delete city[6];
console.log(city);

console.log(city.length);



//! Hettrogeneous array

    let arr=['abc',45,true,'xyz',67,false];
    console.log(arr);
    console.log(typeof(arr));

//! Array is a object in JavaScript. It is a special type of object that is used to store multiple values in a single variable.,lo0

delete arr[2];
console.log(arr);

console.log(arr.length);


for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

// if i want only string then i can use typeof operator

for(let i=0;i<arr.length;i++){
    console.log("String type");
    
    if(typeof(arr[i])=='string'){
        console.log(arr[i]);
    }

  
}


  console.log("Number type:");
for(let i=0;i<arr.length;i++){
    if(typeof(arr[i])=='number'){
        console.log(arr[i]);
    }}


      console.log("Boolean type:"); 
    for(let i=0;i<arr.length;i++){

        if(typeof(arr[i])=='boolean'){
            console.log(arr[i]);
        }       }


        let a=[10,20,32,64,79];
        let sum=0;
        for(let i=0;i<a.length;i++){
            sum+=a[i];
        }
        console.log(sum);



