const prompt = require(`prompt-sync`)();

const input1 = parseFloat(prompt("Enter fisrt number: "));
const input2 = parseFloat(prompt("Enter second number: "));
const input3 = prompt("Choose any Operator (+,-,*,/): ");
switch(input3){
    case '+':
        console.log (input1 + input2);
        break;
    case '-':
        console.log (input1 - input2);
        break;
    case '*':
        console.log (input1 * input2);
        break;
    case '/':
        console.log (input1 / input2);
        break;

    default:
        console.log("Invalid Operator...!!");
}
// let addition = input1 + input2;
// let subtraction = input1 - input2;
// let multiply = input1 * input2;
// let divide = input1 / input2; 

// console.log("Addtion of Numbers:",addition,
//     "\nSubtraction of Numbers:",subtraction,
//     "\nMultiplication of Numbers:",multiply,
//     "\nDivision of Numbers:",divide);