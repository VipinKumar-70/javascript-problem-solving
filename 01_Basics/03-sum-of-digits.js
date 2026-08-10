// Find the sum of digits of a number.

// Beginner Approach

// let number = 426;
// let first = number % 10;
// let middle = Math.floor(number / 10) % 10;
// let last = Math.floor(number / 100);

// let sumofdigits = first + middle + last;

// console.log(sumofdigits);

// Best practice
let number = 426;

let sum = number
  .toString()
  .split("")
  .reduce((acc, digits) => acc + Number(digits), 0);

console.log(sum);
