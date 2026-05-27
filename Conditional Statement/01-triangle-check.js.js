// Check whether three sides can form a triangle.

// Beginner Approach

let a = 10;
let b = 20;
let c = 30;

if (a + b > c && b + c > a && a + c > b) {
  console.log("it can form a triangle.");
} else {
  console.log("it cannot form a triangle.");
}

// Improved Approach

let a = Number(prompt("Enter first side of triangle: "));
let b = Number(prompt("Enter second side of triangle: "));
let c = Number(prompt("Enter third side of triangle: "));

let canFormTriangle = a + b > c && b + c > a && a + c > b;

console.log(
  canFormTriangle == true ? "can form triangle" : "cannot form triangle",
);

// Best Practice Approach

const canFormTriangle = (a, b, c) => {
  let isTriangle = a + b > c && b + c > a && a + c > b;

  console.log(isTriangle ? "can form triangle" : "cannot form triangle");
};

canFormTriangle(10, 20, 30);

// DSA level optimization

const canFormTriangle = (a, b, c) => {
  let isTriangle = a + b > c && b + c > a && a + c > b;
};

console.log(
  canFormTriangle(10, 20, 30) ? "can form triangle" : "cannot form triangle",
);
