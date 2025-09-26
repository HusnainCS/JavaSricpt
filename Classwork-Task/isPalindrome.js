const prompt = require(`prompt-sync`)();

function isPalindrome(str){
 str = str.toLowerCase(); // case-insensitive
    const reversedStr = str.split(``).reverse().join(``); // split, reverse and join "FORMULA" 
    return reversedStr === str;
}
const input = prompt("Enter a String ");
 console.log(isPalindrome(input));
