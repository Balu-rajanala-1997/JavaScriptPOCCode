function isPalindrome(str) {
  return str === str.split("").reverse().join("");
}
console.log(isPalindrome("rotator"));
console.log(isPalindrome("GFG"));

// var revString = (str) => str.split("").reverse().join("");
// console.log(revString("Bala"));
