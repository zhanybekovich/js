// inheritance
const person = {
  name: "",
  age: 0,
  print: function () {
    console.log(`Name: ${this.name}. Age: ${this.age}`);
  },
};

const employee = Object.create(person);

console.log(employee.__proto__);

employee.name = "Tom";
employee.age = 45;
employee.print();

employee.work = function () {
  console.log("I am working");
};
employee.work();

employee.print = function () {
  console.log("Changed print method");
};
employee.print();

const manager = Object.create(employee);
manager.name = "Bob";
manager.age = 66;
manager.company = "ACME";

manager.work();
manager.print();
