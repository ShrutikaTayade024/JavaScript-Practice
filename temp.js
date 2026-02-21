debugger
let num = 123;
let rev = 0;

if(num<1){
    num = num*10
    rev = rev*10 + num;
}
else{
    
while (num > 1) {

    
  let rem = num % 10;
  rev = rev * 10 + rem;
  num =num / 10; 

}
}


console.log("Reverese num is ", rev);
