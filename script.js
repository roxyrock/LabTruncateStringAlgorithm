function truncateString(stringArg, numberArg) {
  if (stringArg.length > numberArg) {
    stringArg = stringArg.slice(0, numberArg);
    let append = "...";
    return stringArg + append;
  }
  else {
    return stringArg;
  }
}

let text = "A-tisket a-tasket A green and yellow basket";
let num = 43;

console.log(truncateString(text, num));