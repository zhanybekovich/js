// style attribute
const el = document.getElementById("home");
console.log(el.style);
console.log(el.style.color);
console.log(el.style.fontSize);

// class name
console.log(el.className);

// class list
console.log(el.classList);

// add class
el.classList.add("hero");
console.log(el);

// remove class
el.classList.remove("hero");
console.log(el);

// toggle class
el.classList.toggle("btn");
console.log(el);
