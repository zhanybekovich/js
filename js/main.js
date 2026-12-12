// Set

// create set
const mySet = new Set();
console.log(mySet);

// create set from arr
const mySet2 = new Set([1, 2, 3, 4, 5]);
console.log(mySet2);

// set size
console.log(mySet2.size);

// add
mySet2.add(6).add(7).add(8);
console.log(mySet2);

// delete
mySet2.delete(2);
console.log(mySet2);

// has
console.log(mySet2.has(2));
