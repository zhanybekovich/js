// Generator

function* getNumber() {
  yield 5;
  yield 25;
  yield 125;
}

const numGenerator = getNumber();

console.log(numGenerator.next());
console.log(numGenerator.next());
console.log(numGenerator.next());
console.log(numGenerator.next());
