/**
 * Timers
 */

function sayHello() {
  console.log("Hello");
}
const helloTimer = setTimeout(sayHello, 3000);
clearTimeout(helloTimer);
