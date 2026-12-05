// constructor
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.sayHello = function () {
    console.log(`Person ${this.name} says Hello`);
  };
}

Person.prototype.print = function () {
  console.log(`Name: ${this.name}. Age: ${this.age}.`);
};

function Employee(name, age, company) {
  Person.call(this, name, age);
  this.company = company;
  this.work = function () {
    console.log(`${this.name} works in ${this.company}.`);
  };
}

Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee;
