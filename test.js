// 간단한 테스트

const { add, subtract } = require('./index.js');

// 테스트 1: add 함수
const result1 = add(5, 3);
console.log("테스트 1 - add(5, 3):", result1 === 8 ? "✓ 통과" : "✗ 실패");

// 테스트 2: add 음수
const result2 = add(-5, 3);
console.log("테스트 2 - add(-5, 3):", result2 === -2 ? "✓ 통과" : "✗ 실패");

// 테스트 3: subtract 함수
const result3 = subtract(5, 3);
console.log("테스트 3 - subtract(5, 3):", result3 === 2 ? "✓ 통과" : "✗ 실패");

// 테스트 4: subtract 음수
const result4 = subtract(3, 5);
console.log("테스트 4 - subtract(3, 5):", result4 === -2 ? "✓ 통과" : "✗ 실패");
