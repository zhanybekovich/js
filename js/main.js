/**
 * Programmatically call event
 */

const event = new MouseEvent("click");
const link = document.getElementById("link");

link.addEventListener("click", (e) => {
  console.log("Link is clicked!");
  e.preventDefault();
});

link.dispatchEvent(event);
