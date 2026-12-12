// create element
const h1 = document.createElement("h1");
console.log(h1);

// create textNode
const title = document.createTextNode("Hello");
console.log(title);

// add element to DOM
h1.appendChild(title);
console.log(h1);

document.body.appendChild(h1);

// remove
document.body.removeChild(h1);
