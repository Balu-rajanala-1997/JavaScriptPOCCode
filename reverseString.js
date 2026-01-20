// for string
const str = "Bala Gopaiah Rajanala";
function reverseString(str) {
  return str.split(" ").reverse().join(" ");
}
console.log(reverseString(str));

// for Array's
// function reverseArr(arr) {
//   let reversed = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     reversed.push(arr[i]);
//   }
//   return reversed;
// }
// console.log(reverseArr([2, 7, 8, 4, 1]));
