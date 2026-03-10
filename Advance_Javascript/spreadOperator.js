//Converts a specified number to an array of digits.
let num = 12345;

let digitsArray = [...num.toString()].map(Number);
console.log(digitsArray);