function moveZerosInPlace(arr) {
  let index = 0;

  // Move non-zero elements forward
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[index++] = arr[i];
    }
  }

  // Fill the remaining positions with zeros
  while (index < arr.length) {
    arr[index++] = 0;
  }
}

let arr = [0, 1, 0, 3, 12];
moveZerosInPlace(arr);
console.log(arr); // Output: [1, 3, 12, 0, 0]
