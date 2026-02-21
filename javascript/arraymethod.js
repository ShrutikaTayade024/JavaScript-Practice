//! array method

let city=['delhi','mumbai','kolkata','chennai','bangalore','hyderabad','pune','jaipur'];

console.log(city.length);

//! push method
//? The push() method adds one or more elements to the end of an array and returns the new length of the array.

city.push('Amravati');
console.log(city);

console.log(city.length);

//! pop method
//? The pop() method removes the last element from an array and returns that element. This method changes the length of the array.

let lastElement=city.pop();
console.log(lastElement);
console.log(city);
console.log(city.length);


//! shift method
//? The shift() method removes the first element from an array and returns that removed element. This method changes the length of the array.

let firstElement=city.shift();
console.log(firstElement);
console.log(city);
console.log(city.length);


//! unshift method
//? The unshift() method adds one or more elements to the beginning of an array and returns the new length of the array.

city.unshift('Nagpur');
console.log(city);
console.log(city.length);

//! splice method

