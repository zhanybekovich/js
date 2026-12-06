// class inheritance
class Person {
  name;
  age;
  print() {
    console.log(this.name, this.age);
  }
}

class Employee extends Person {
  company;
  work() {
    console.log("employee is working");
  }
}

const tom = new Person();
tom.name = "tom";
tom.age = 25;
tom.print();

const bob = new Employee();
bob.name = "bob";
bob.age = 35;
bob.company = "ACME";
bob.print();
bob.work();
