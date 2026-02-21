//! datatype
//?Premitive

//string
let ename="Shrutika"
console.log(ename)

//?to check the type
console.log(typeof ename)


//number
let age=19
console.log(age)
console.log(typeof age)


//boolean
 let isPlaced=true
 console.log(isPlaced)
 console.log(typeof isPlaced)

 //bigint
 let num=879726437824892426224345465
 console.log(num)
 console.log(typeof num)

 //! here long num assume as a number type to clarify the bigINt should give n at the end


let num1=879726437824892426224345465n
 console.log(num1)
  console.log(typeof num1)


   //!null
   let tummy=null
console.log(tummy)

console.log(typeof tummy)
//?here type of nullis object

let a=undefined
console.log(a)
console.log(typeof a)
//here undefined give object undefined

let car=Symbol('tata')
console.log(car)

let car1=Symbol('tata')
console.log(car1)

console.log(car==car1)








  //!non premitive


  //? array

  let details=['alex','be',94,'pune']
   console.log(details)
 console.log(typeof details)
//! In js Array is objct of type because java is object based lang



 //?objet
//it will represent in key value pair

let laptop={
    color:'Black',
    storage:128,
    isgamimg:true

}

 console.log(laptop)

  console.log(typeof laptop)

 


  //? function

  function dance(){
    console.log("lets dance")
  }

  dance()
  dance()

   console.log(typeof dance)

   //here function is block of code which is used to perform specific task 
   //if we check the type of function by using funName only it will fuction

   // but if we give function name() like this it will give undefined







