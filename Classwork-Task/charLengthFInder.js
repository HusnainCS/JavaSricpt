// ------------ 1st Way ------------

// function charFinder(word, letter) {
//     let count = 0;

//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {           
//             count = count + 1;
//         }
//     }
//     return count;
// }
// console.log(charFinder("pakistan", "t")); 

// ------------ 2nd Way ------------
function charFinder(word, letter) {
    return word.split(letter).length - 1;
}
console.log(charFinder("pakistan", "a")); // Output: 1
