// throw error

class Person {
  constructor(name, age) {
    if (age < 0) throw "Age must be greater than 0";
    this.name = name;
    this.age = age;
  }

  print() {
    console.log(this.name, this.age);
  }
}

try {
  const tom = new Person("Tom", 25);
  tom.print();
} catch (e) {
  console.log("Something went wrong!");
}

try {
  const bob = new Person("Bob", -1);
  bob.print();
} catch (e) {
  console.log("Something went wrong!");
  console.log(e);
}
