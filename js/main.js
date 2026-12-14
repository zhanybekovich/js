/**
 * Event object
 *
 * - bubbles
 * - cancelable
 * - currentTarget
 * - defaultPrevented
 * - eventPhase
 *  - 0 (Event.NONE)
 *  - 1 (Event.CAPTURING_PHASE)
 *  - 2 (Event.AT_TARGET)
 *  - 3 (Event.BUBBLING_PHASE)
 * - target
 * - timeStamp
 * - type
 * - isTrusted
 */

const btn = document.getElementById("btn");

function btnClicked(event) {
  console.log(event);
}

btn.addEventListener("click", btnClicked);
