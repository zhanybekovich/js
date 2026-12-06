// private methods
class Person {
  #name;
  #age;
  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }

  print() {
    console.log(this.#name, this.#age);
  }

  #checkName(name) {
    if (name !== "admin") {
      return name;
    }
  }
}

const tom = new Person("tom", 25);
tom.print();

// error
// tom.#name = "bob";
