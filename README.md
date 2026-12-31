# Canvas sketchpad

An offline HTML canvas drawing demo with local PNG downloads.

**[Open the sketchpad](https://anshuman-srivastava.github.io/CanvasHTML/)**

## Run locally

Open `index.html` in a modern browser; no server or installation is required. Draw with a mouse, pen, or touch. Pick a color and width, undo up to 20 changes, clear the canvas, or download a PNG.

Drawings remain in memory and disappear when the page is reloaded; download a copy to keep one. Saving is local only. The previous unauthenticated PHP upload endpoint was removed.

## Tests

Install Node.js 18 or newer and run from the repository root:

```powershell
node --test tests\geometry.test.cjs
```

## License

The project is available under the [MIT License](LICENSE).
