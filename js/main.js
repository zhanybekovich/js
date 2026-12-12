// get attribute
const el = document.getElementById("home");
console.log(el.getAttribute("id"));

// set attribute
el.setAttribute("href", "/hello");
console.log(el);

// remove attribute
el.removeAttribute("id");
console.log(el.getAttribute("id"));
