const prompt = require(`prompt-sync`)();

// input string
let text = prompt("Enter a String: ");
let length1 = text.length;

// input number
let num = Number(prompt("Enter numbers : "));

if (length1 > num) {
    console.log("string");
} else if (num > length1) {
    console.log("number");
} else {
    console.log("Both are equal");
}
