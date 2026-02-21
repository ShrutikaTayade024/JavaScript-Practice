//recursive function is a function that calls itself until it reaches a base case. It is used to solve problems that can be broken down into smaller, similar subproblems.

//? create a recursive function that calculates the factorial of a number   

function factorial(n){
    if(n==0){
        return 1;
    }
    else{
        return n*factorial(n-1);
    }   
}

console.log(factorial(5));