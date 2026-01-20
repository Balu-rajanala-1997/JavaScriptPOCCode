function fact(n) {
  if (n === 0 || n === 1) {
    return 1;
  } else {
    return n * fact(n - 1);
  }
}

console.log(fact(5));

//console.log(2 + 3 + "7");

// function factorial(n) {
//   let answer = 1;
//   for (let i = 2; i <= n; i++) {
//     answer *= i;
//   }
//   return answer;
// }
// console.log(factorial(7));
