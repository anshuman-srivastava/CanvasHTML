const canvas = document.querySelector("#canvas");
const context = canvas.getContext("2d");
const color = document.querySelector("#pen-color");
const width = document.querySelector("#pen-width");
const undo = document.querySelector("#undo");
const status = document.querySelector("#status");
const history = [];
const maxHistory = 20;
let activePointer = null;
let previousPoint = null;

function showStatus(message, isError = false) {
  status.textContent = message;
  status.className = isError ? "error" : "";
}

function remember() {
  history.push(context.getImageData(0, 0, canvas.width, canvas.height));
  if (history.length > maxHistory) history.shift();
  undo.disabled = false;
}

function fillBackground() {
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
}

function pointFor(event) {
  return canvasPoint(event.clientX, event.clientY, canvas.getBoundingClientRect(), canvas.width, canvas.height);
}

canvas.addEventListener("pointerdown", event => {
  if (activePointer !== null || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  event.preventDefault();
  remember();
  activePointer = event.pointerId;
  canvas.setPointerCapture(activePointer);
  previousPoint = pointFor(event);
  context.fillStyle = color.value;
  context.beginPath();
  context.arc(previousPoint.x, previousPoint.y, Number(width.value) / 2, 0, Math.PI * 2);
  context.fill();
  showStatus("Drawing.");
});

canvas.addEventListener("pointermove", event => {
  if (event.pointerId !== activePointer) return;
  const point = pointFor(event);
  context.strokeStyle = color.value;
  context.lineWidth = Number(width.value);
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(previousPoint.x, previousPoint.y);
  context.lineTo(point.x, point.y);
  context.stroke();
  previousPoint = point;
});

function finishStroke(event) {
  if (event.pointerId !== activePointer) return;
  activePointer = null;
  previousPoint = null;
  showStatus("Stroke complete.");
}

canvas.addEventListener("pointerup", finishStroke);
canvas.addEventListener("pointercancel", finishStroke);
canvas.addEventListener("lostpointercapture", finishStroke);
width.addEventListener("input", () => { document.querySelector("#width-value").value = width.value; });

undo.addEventListener("click", () => {
  if (history.length === 0) return;
  if (activePointer !== null) {
    canvas.releasePointerCapture(activePointer);
    finishStroke({ pointerId: activePointer });
  }
  context.putImageData(history.pop(), 0, 0);
  undo.disabled = history.length === 0;
  showStatus("Last change undone.");
});

document.querySelector("#clear").addEventListener("click", () => {
  if (!confirm("Clear the drawing?")) return;
  if (activePointer !== null) {
    canvas.releasePointerCapture(activePointer);
    finishStroke({ pointerId: activePointer });
  }
  remember();
  fillBackground();
  showStatus("Canvas cleared. You can undo this change.");
});

document.querySelector("#save").addEventListener("click", () => {
  canvas.toBlob(blob => {
    if (!blob) {
      showStatus("Could not create the PNG. Please try again.", true);
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sketch.png";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showStatus("Download requested. Check your browser's downloads.");
  }, "image/png");
});

fillBackground();
