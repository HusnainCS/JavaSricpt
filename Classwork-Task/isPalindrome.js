const prompt = require("prompt-sync")();

function areReverseStrings(str1, str2) {
//   str1 = str1.toLowerCase();
//   str2 = str2.toLowerCase();
  const reversedStr1 = str1.split("").reverse().join("");
  return reversedStr1 === str2;
}

const input1 = prompt("Enter first string: ");
const input2 = prompt("Enter second string: ");

console.log(areReverseStrings(input1, input2));
