// encapsulation
// function User(uName, uAge) {
//   this.name = uName;
//   let _age = uAge;
//   this.print = function () {
//     console.log(`Name: ${this.name}. Age: ${_age}.`);
//   };
// }

// const tom = new User("Tom", 25);
// tom.print();
// tom._age;

// getter, setter
function User(uName, uAge) {
  this.name = uName;
  let _age = uAge;

  // getter
  this.getAge = function () {
    return _age;
  };

  // setter
  this.setAge = function (age) {
    if (age > 0 && age < 110) {
      _age = age;
    } else {
      console.log("Value error!");
    }
  };

  this.print = function () {
    console.log(`Name: ${this.name}. Age: ${_age}.`);
  };
}

const tom = new User("Tom", 25);
tom.print();
console.log(tom.getAge());
tom.setAge(20);
console.log(tom.getAge());
