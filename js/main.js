// optional chaining
const tom = null;
const bob = { name: "Bob" };

function print(person) {
  console.log(person?.name);
}

print(tom);
print(bob);
