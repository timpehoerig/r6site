# Siege Blueprints

A static website that shows top-down floor blueprints for Rainbow Six Siege maps.

- **Home:** a grid with one card per map, showing its preview picture. Use the search box to filter.
- **Map page:** click a card to open it. Floors are stacked from the top floor down to the bottom floor. Scroll, or use the arrow keys and Page Up/Page Down, to move one floor at a time. You can also jump to a floor from the side bar.
- **Zoom:** click a blueprint to open it full screen. Scroll to zoom, drag to pan, and double-click to reset.

## Run

No build step is needed. Either open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Images

Images live under `images/<map id>/`. They were sorted from the official blueprint zip packs in `maps/`:

```
images/
  bank/
    preview.jpg      # card picture on the home grid (made from the roof image, centre crop, 640×360)
    roof.jpg
    2f.jpg
    1f.jpg
    basement.jpg
```

The packs are numbered, not named, so the floors were identified by looking at each image. Most packs count from the bottom floor up, with the roof last. Stadium Alpha and Bravo count from the top down, and Bank's order is mixed. Villa #2 and Tower #1 were left out because they have no floor plan, and so was Stadium Alpha #05, a second roof view.

If `preview.*` is missing, the card falls back to the map's top floor.

- The floor file name is the floor name in lower case: `Roof` → `roof`, `2F` → `2f`, `Basement` → `basement`.
- `.webp`, `.png`, `.jpg` and `.jpeg` are all found automatically.
- If an image is missing, a placeholder shows the exact path where it is expected.

## Editing maps and floors

All maps and floors are defined in [`maps.js`](maps.js). List the floors from **top to bottom**. To add or remove maps, rename floors, or fix the floor list for a map, edit that file.
