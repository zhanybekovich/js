let clicks = 0;

function btn_click() {
  console.log("Clicked", ++clicks);
}

const btn = document.getElementById("btn");
btn.addEventListener("click", btn_click);

// remove listener
btn.removeEventListener("click", btn_click);
