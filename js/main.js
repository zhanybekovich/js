// error types

try {
  callSomeFunc();
} catch (e) {
  console.log("Error type", e.name);
  console.log("Error message", e.message);
}

// Error object properties
// - message
// - name
// - fileName
// - lineNumber
// - columnNumber
// - stack

// Error types
// EvalError -> generated when call global eval()
// RangeError
// ReferenceError
// SyntaxError
// TypeError
// URIError
// AggregateError
