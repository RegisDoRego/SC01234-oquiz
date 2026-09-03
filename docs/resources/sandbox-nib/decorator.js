function sum(a, b) {
  return a + b;
}

function withConsoleLog(func) {
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
  return function (...args) {
    console.log(...args);
    return func.apply(this, args);
  };
}

const sumWithLog = withConsoleLog(sum);

console.log(sum(2, 5));
console.log(sumWithLog(2, 5));
// function test(...truc) {
//   console.log(truc);
//   console.log(...truc);
// }

// test(12, { a: "coucou" }, true, null);
