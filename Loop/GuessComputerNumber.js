/* Problem 1: Guess the Number

Create a number-guessing game using JavaScript.

The computer should randomly select a number within a given range. The user must try to guess the number by entering guesses one at a time.
*/

const randomNumber = Math.floor(Math.random() * 10);

// console.log(randomNumber);

while (true) {
  const userNumber = parseInt(prompt("Enter number : "));
  if (randomNumber === userNumber) {
    console.log("Guess matched! : ", randomNumber);
    break;
  } else if (randomNumber > userNumber) {
    console.log("number is low then the guess number");
  } else {
    console.log("number is high then the guess number");
  }
}
