// get, set
class Person {
  #ageValue = 1;
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  get age() {
    return this.#ageValue;
  }

  set age(value) {
    if (value > 0 && value < 110) this.#ageValue = value;
  }
}

const tom = new Person("tom", 25);
console.log(tom.age);

tom.age = -2;
console.log(tom.age);

tom.age = 15;
console.log(tom.age);
