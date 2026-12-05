// destructuring
const user = {
  name: "Tom",
  age: 25,
  phone: "+123456",
  email: "tom@tom.com",
  account: {
    login: "tom",
    password: "password",
  },
};

// const { name, email, account } = user;
// console.log(name, email);
// console.log(account);

// rest
const { name, age, ...contacts } = user;
console.log(name, age);
console.log(contacts);
