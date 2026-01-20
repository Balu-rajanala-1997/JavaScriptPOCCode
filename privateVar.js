// function func() {
//   var data = "Welcome to Hyderabad....!!";
// }

// console.log("Data : " + data);

function funct() {
  var data1 = "Bala Gopaiah Rajanla";
  return function () {
    return data1;
  };
}

var data2 = funct();
console.log("Data2 : " + data2());

// var output = (function (x) {
//   delete x;
//   return x;
// })(2);

// console.log(output);
