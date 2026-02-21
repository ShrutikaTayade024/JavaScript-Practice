// Print numbers from 1 to 10.

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Print numbers from 10 to 1 (reverse order).
console.log("Print numbers from 10 to 1");
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// Print all even numbers from 1 to 20.
console.log("Print all even numbers from 1 to 20.");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

// Print all odd numbers from 1 to 20.
console.log("print all odd numbers from 1 to 20.");
for (let i = 1; i <= 20; i++) {
  if (i % 2 == 1) {
    console.log(i);
  }
}

// Print the table of 5.

console.log("Print the table of 5.");

for (let i = 1; i <= 10; i++) {
  let num = 5;
  console.log(num * i);
}

// Keep printing numbers starting from 1 until the number becomes 7.
console.log(
  "Keep printing numbers starting from 1 until the number becomes 7.",
);
for (let i = 1; i <= 7; i++) {
  console.log(i);
}

// Print numbers from 1 to 20 but stop if the number is divisible by 5.

console.log(
  "Print numbers from 1 to 20 but stop if the number is divisible by 5.",
);

for (let i = 1; i <= 20; i++) {
  if (i % 5 == 1) {
  } else {
    console.log(i);
  }
}

// Print numbers from 1 to 10 and skip number 6.
console.log("Print numbers from 1 to 10 and skip number 6");

for (let i = 1; i <= 10; i++) {
  if (i == 6) {
  } else {
    console.log(i);
  }
}

// Count how many numbers from 1 to 50 are divisible by 3.

console.log("Count how many numbers from 1 to 50 are divisible by 3.");

let count = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 3 == 0) {
    count++;
  }
}
console.log("Count are ", count);

// Print the sum of numbers from 1 to 10.

console.log("Print the sum of numbers from 1 to 10.");

let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log(" sum of numbers from 1 to 10 is", sum);

//  ! Small Logic Building

// Reverse a number (e.g., 123 → 321).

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

// Count digits in a given number.
let n = 134;
let c = 0;
while (n != 0) {
  let rem = num % 10;
  c++;
  num = num / 10;
}
console.log("number ", c);

// Find the sum of digits of a number.

// Keep asking for a password until the correct password is entered.

// Print numbers until the user enters 0.

// Nested while Loop – Questions

// Print a 4×4 star square.

// Print a right-angle triangle using stars for 5 rows.

// Pri nt numbers from 1 to 3 in each row for 3 rows.

// Print multiplication tables from 1 to 3.

// Print coordinate pairs (i, j) from 1 to 3.

// Print a rectangle pattern with 3 rows and 5 columns.

// Print a reverse star triangle.

// Print row number in each column (example: 111, 222, 333).

// Print column number in each row (example: 123, 123, 123).

// Count total iterations of inner loop if outer runs 3 times and inner runs 4 times.

// Feb 11 - 5:34 pm
