/**
 * History API
 */

// number of records in the history
console.log(history.length);

// state -> current record
console.log(history.state);

// go back
history.back();

// go forward
history.forward();

// fo
history.go(2);
history.go(-2);

// add record to the history
const state = { url: "/", title: "Home", decription: "Home Page" };
history.pushState(state, state.title, state.url); // с url
console.log(state); // {url: "/", title: "Home", decription: "Home Page"}

// replace record
// history.replaceState(state, title, [url])
