function mergeArrays(arr1, arr2) {
  // this method merges all the elements
  // of arr2 at the end of arr1.
  let arr3 = arr1.concat(arr2);
  for (let i = 0; i < arr3.length; i++) {
    for (let j = i + 1; j < arr3.length; j++) {
      if (arr3[i] > arr3[j]) {
        let temp = arr3[i];
        arr3[i] = arr3[j];
        arr3[j] = temp;
      }
    }
  }
  return arr3;
}

console.log(mergeArrays([200, 150], [35, 4000]));
