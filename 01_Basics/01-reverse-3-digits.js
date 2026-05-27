// Reverse a 3-digit number using operators only.

// Method 1 : without loop (manually repetition)

// var num = 431;
// var rev = 0;
// var rem = num % 10;
// var rev = rev * 10 + rem;
// num = Math.floor(num / 10);

// var rem = num % 10;
// var rev = rev * 10 + rem;
// num = Math.floor(num / 10);

// var rem = num % 10;
// var rev = rev * 10 + rem;
// num = Math.floor(num / 10);

// console.log(rev);

// Method 2

let num = 431;
let last = num % 10;
let middle = Math.floor(num / 10) % 10;
let first = Math.floor(num / 100) % 10;

let Reverse = last * 100 + middle * 10 + first;
console.log(Reverse);
