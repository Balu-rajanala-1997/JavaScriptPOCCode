function add(x) {
  return x + 2;
}
function mul(x) {
  return x * 3;
}

function compose(f, g) {
  return function (x) {
    return f(g(x));
  };
}
var res = compose(add, mul)(4);
console.log(res);

const a = [1, 2, 3, 4, 5];
const double = a.map((num) => num * 2);

console.log(double);
