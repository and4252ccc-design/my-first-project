// 간단한 계산기

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

console.log("덧셈: 5 + 3 =", add(5, 3));
console.log("뺄셈: 5 - 3 =", subtract(5, 3));

module.exports = { add, subtract };
