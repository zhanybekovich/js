// class method override
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  print() {
    console.log(this.name, this.age);
  }
}

class Employee extends Person {
  constructor(name, age, company) {
    super(name, age);
    this.company = company;
  }

  print() {
    super.print();
    console.log("Company", this.company);
  }

  work() {
    console.log("employee is working");
  }
}

const tom = new Person("Tom", 25);
tom.print();

const bob = new Employee("Bob", 35, "ACME");
bob.print();
