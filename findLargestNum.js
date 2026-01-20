// Scenarion - 1 By using for loop
function findLargest(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(findLargest([15, 40, 400, 350, 450, 1500, 700]));

// Scenario - 2 By using Math() method
function largestNum(str) {
  // (...str)  ---  The spread operator used to expands the arr elements
  // Math.max()  ---  to find the largest number in an array
  return Math.max(...str);
}
console.log(largestNum([20, 500, 4000, 3000, 10000]));
