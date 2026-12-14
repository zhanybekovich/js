let clicks = 0;

function btn_click() {
  console.log("Clicked", ++clicks);
}

document.getElementById("btn").onclick = btn_click;
