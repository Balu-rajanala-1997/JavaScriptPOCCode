function add() {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    var sum = 0;
    values.forEach(function (val) { return (sum += val); });
    return sum;
}
var sum = add(100, 200, 300, 400, 500);
console.log(sum); // 50
