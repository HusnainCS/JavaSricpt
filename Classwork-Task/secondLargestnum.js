
function secondLargest(arr){
    let n = arr.length;

    arr.sort((a,b) => a - b); // CONVERTING ARRAY IN ASCENDING ORDER (smaller to largest)

    for(let i = n-2; i>=0; i--){ // LOOP TO CHECK SECOND LARGEST NUMBER AND START FROM SECOND LAST NUMBER

        if(arr[i] !== arr[n-1]){ // Compares current element with the largest element
            return arr[i]; // If second last is diiferent from last then it return current element as second last
        }
    }
    return "All values in array are same";
}
// const arr = [3,3,3,3,3];
console.log(secondLargest(arr));


// Freecodecamp.com