// function genFibo(n) {
//   if (n <= 0) return [];
//   if (n === 1) return 1;

//   let fib = [0, 1];

//   for (let i = 2; i < n; i++) {
//     fib.push(fib[i - 1] + fib[i - 2]);
//   }
//   return fib;
// }

// console.log(genFibo(10));

function fibonacci(n) {
  let num1 = 0, num2 = 1, nextNum;

  console.log("Fibonacci Sequence:");

  for (let i = 1; i <= n; i++) {
      console.log(num1);
      nextNum = num1 + num2;
      num1 = num2;
      num2 = nextNum;
  }
}

fibonacci(7);

