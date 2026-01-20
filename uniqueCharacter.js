function findUniqueChar(str) {
  const uniqeChar = [];
  for (let i = 0; i < str.length; i++) {
    if (!uniqeChar.includes(str[i])) {
      uniqeChar.push(str[i]);
    }
  }
  return uniqeChar.join("");
}
console.log(findUniqueChar("GeekaForGeeks"));
