// Initialize an array
let arr = [10, 30, 25, 50, 47];
arr = arr.slice(1); // Creates a new array excluding the first element
console.log(arr);

console.log([20, 20, 20].reduce((a, b) => a + b)); // output : 60  ---  adds numbers in the array, together using the reduce mehtod

console.log("gfg".repeat(3)); // output : gfggfggfg --- creates a new string by repeating the original string in 3 times

console.log(1 + "2"); // output : 12
console.log("6" - 1); // output : 5
console.log(1 === "1"); // output : false
console.log(null == undefined); // output : true
