function mul(x) {
  return function (y) {
    return x * y;
  };
}

console.log(mul(50)(5));
