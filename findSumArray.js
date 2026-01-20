// function sumArray(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }
// console.log(sumArray([200, 300, 600, 400]));

function primeIs(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(primeIs(4));
