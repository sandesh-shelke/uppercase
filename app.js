const stringOps = require('./stringModule');


const myString = "Hello NodeJS";

console.log("Original String:", myString);
console.log("Uppercase:", stringOps.toUpper(myString));
console.log("Lowercase:", stringOps.toLower(myString));
console.log("Length:", stringOps.getLength(myString));