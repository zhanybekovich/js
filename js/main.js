// classes
class Person {
  name;
  age;

  constructor(name, age) {
    ((this.name = name), (this.age = age));
  }

  print() {
    console.log(this.name, this.age);
  }
}

const tom = new Person("tom", 25);
console.log(tom);
tom.print();
