// Regex

// define regex
const myExp1 = /hello/;
const myExp2 = new RegExp("hello");

// test
const initialText = "hello world";
const exp = /hello/;
const result = exp.test(initialText);
console.log(result);

// exec -> returns the found part or null
const initialText2 = "hi all";
const res2 = exp.exec(initialText2);
console.log(res2); // null

// any symbol
const exp2 = /.../;
console.log(exp2.test("hello"));

// only symbol a
const exp3 = /a/;
console.log(exp3.test("hi"));

// or
const exp4 = /a|b/;
console.log(exp4.test("bob"));
