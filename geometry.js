function canvasPoint(clientX, clientY, rect, width, height) {
  const x = (clientX - rect.left) * width / rect.width;
  const y = (clientY - rect.top) * height / rect.height;
  return { x: Math.max(0, Math.min(width, x)), y: Math.max(0, Math.min(height, y)) };
}

if (typeof module !== "undefined") module.exports = { canvasPoint };
