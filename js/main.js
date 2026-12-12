// Map object

// create map
const myMap = new Map();

// init map
const myMap2 = new Map([
  [1, "a"],
  [2, "b"],
  [3, "c"],
]);

// map size
console.log(myMap2.size);

// add
myMap2.set(4, "d");
console.log(myMap2);

// get element by key
console.log(myMap2.get(2));

// has
console.log(myMap2.has(3));

// delete
myMap2.delete(1);
console.log(myMap2);
