// spread
const users = ["tom", "bob", "pete"];
const people = [...users];

console.log(people);

// join
const men = ["tom", "bob", "pete"];
const women = ["marry", "kate", "betty"];
const menWomen = [...men, ...women];
console.log(menWomen);
