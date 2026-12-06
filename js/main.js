// arrays

// empty array
const users = new Array();
console.log(users);

const people = [];
console.log(people);

// array from
const arr = Array.from("Hello");
console.log(arr);

const numbers = [1, 2, 3, 4];
const arr2 = Array.from(numbers, (n) => n * 2);
console.log(arr2);

// length
console.log(arr2.length);
