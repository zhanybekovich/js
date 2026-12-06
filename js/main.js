// static methods & attributes
class Person {
  static retirementAge = 65;
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  print() {
    console.log(this.name, this.age);
  }

  static printClassInfo() {
    console.log("static method");
  }
}

console.log(Person.retirementAge);
Person.retirementAge = 60;
console.log(Person.retirementAge);
Person.printClassInfo();
