// array methods

// add
const people = [];
people.push("tom");

console.log(people);

// unshift
people.unshift("marry");
console.log(people);

// splice
people.splice(1, 0, "alice", "alex", "kate");
console.log(people);

// pop
people.pop();
console.log(people);

// shift
people.shift();
console.log(people);

// remove with splice
// people.splice(1, 1);
// console.log(people);

// join
const str = people.join("***");
console.log(str);
