// weak set - similar to set but it can store unique values

// empty set
const mySet = new WeakSet();

// init
const mySet2 = new WeakSet([
  { name: "Tom", age: 24 },
  { name: "Alice", age: 45 },
]);

// add
mySet2.add({ name: "Bob", age: 45 });
console.log(mySet2);
