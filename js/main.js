// Object.create

const tom = Object.create(Object.prototype, {
  name: {
    value: "Tom",
    enumerable: true,
    writable: false,
  },
  age: {
    value: 25,
  },
  print: {
    value: function () {
      console.log(`Name: ${this.name}. Age: ${this.age}`);
    },
  },
});

console.log(tom.name);
tom.print();
