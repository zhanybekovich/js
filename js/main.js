/**
 * Window open, close
 */
const btn = document.getElementById("btn");

function openWindow() {
  window.open("https://google.com", "_blank", "popup=yes");
  windowOpen = true;
}

btn.addEventListener("click", openWindow);
