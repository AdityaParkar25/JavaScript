
// Assignment 1: Factorial Calculator
// Task: Write a function to calculate the factorial of a given number.
//  7! => 7x6x5x4x3x2x1 => 5040


function factorial(number) {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result *= i;
  }
  return result;
}

console.log("The factorial of the number is : " + factorial(7));





// let number = 5;
// let factorial = 1;

// for(let i=number; i>=1 ; i-- ){

//     factorial = factorial * i;

// }

// console.log("The factorial of the number is : " + factorial);
