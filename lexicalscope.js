// lexical scoping
let outer = "I am post graduate";
function inner() {
  console.log(outer);
}
inner();

// lexical scoping work with the this keyword
let obj = {
  name: "Balu",
  greet: function () {
    console.log(this.name);
  },
};
obj.greet();

console.log(a);
var a = 10;
