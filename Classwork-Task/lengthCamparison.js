const prompt = require(`prompt-sync`)();

// let text = "Hello World!";
let text = prompt("Enter a String ");
let length1 = text.length;

// let num = "12356789012345";
let num = prompt("Enter numbers or digits ");
let length2 = num.length;

if (length1 > length2){
    console.log("string");
}else if (length2 > length1){
    console.log("number");
}else{
    console.log("Both are equals");
} 
// console.log(length1,length2)

