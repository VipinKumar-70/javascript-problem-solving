// Swap two number with aur witout using third-variable.

// With third variable - temp variable

let fNumber = 10;
let sNumber = 20;
let temp;

temp = fNumber;
fNumber = sNumber;
sNumber = temp;

console.log("first number:", fNumber);
console.log("Second Number:", sNumber);

// Without third variable

let fNumber = 10;
let sNumber = 20;

fNumber = fNumber + sNumber;
sNumber = fNumber - sNumber;
fNumber = fNumber - sNumber;

console.log("first number:", fNumber);
console.log("Second Number:", sNumber);
