// constant objects
// prevent extensions
const tom = { name: "Tom" };
Object.preventExtensions(tom);
tom.company = "ACME";

console.log(tom.company);
