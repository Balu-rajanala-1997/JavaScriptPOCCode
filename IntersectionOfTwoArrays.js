// function arrayIntersection(arr1, arr2) {
//   const set2 = new Set(arr2);
//   return arr1.filter((value) => set2.has(value));
// }

// console.log(arrayIntersection([10, 15, 25], [10, 14, 60]));

function intersectionOfTwoArr(arr1, arr2) {
  const set2 = new Set(arr2);
  return arr1.filter((value) => set2.has(value));
}

console.log(intersectionOfTwoArr([1, 4, 6, 8], [4, 7, 6, 10]));
