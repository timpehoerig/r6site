// Map catalogue. Floors are listed TOP → BOTTOM (that is the scroll order).
//
// Images are looked up automatically:
//   images/<map id>/preview.(webp|png|jpg|jpeg)   (optional; the top floor is used if missing)
//   images/<map id>/<floor id>.(webp|png|jpg|jpeg)
// e.g. images/bank/roof.jpg, images/bank/2f.jpg, images/bank/basement.jpg
//
// Add, remove or rename maps/floors freely — the site is generated from this list.
window.R6_MAPS = [
  { id: "bank",            name: "Bank",               floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "border",          name: "Border",             floors: ["Roof", "2F", "1F"] },
  { id: "calypso-casino",  name: "Calypso Casino",     floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "chalet",          name: "Chalet",             floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "close-quarter",   name: "Close Quarter",      floors: ["2F", "1F"] },
  { id: "clubhouse",       name: "Clubhouse",          floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "coastline",       name: "Coastline",          floors: ["Roof", "2F", "1F"] },
  { id: "consulate",       name: "Consulate",          floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "emerald-plains",  name: "Emerald Plains",     floors: ["Roof", "2F", "1F"] },
  { id: "favela",          name: "Favela",             floors: ["Roof", "3F", "2F", "1F", "Basement"] },
  { id: "fortress",        name: "Fortress",           floors: ["Roof", "2F", "1F"] },
  { id: "hereford",        name: "Hereford Base",      floors: ["Roof", "3F", "2F", "1F", "Basement"] },
  { id: "house",           name: "House",              floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "kafe",            name: "Kafe Dostoyevsky",   floors: ["Roof", "3F", "2F", "1F"] },
  { id: "kanal",           name: "Kanal",              floors: ["Roof", "3F", "2F", "1F", "Basement"] },
  { id: "lair",            name: "Lair",               floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "nighthaven-labs", name: "Nighthaven Labs",    floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "oregon",          name: "Oregon",             floors: ["Roof", "3F", "2F", "1F", "Basement"] },
  { id: "outback",         name: "Outback",            floors: ["Roof", "2F", "1F"] },
  { id: "plane",           name: "Presidential Plane", floors: ["Roof", "3F", "2F", "1F"] },
  { id: "skyscraper",      name: "Skyscraper",         floors: ["Roof", "2F", "1F"] },
  { id: "stadium-alpha",   name: "Stadium Alpha",      floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "stadium-bravo",   name: "Stadium Bravo",      floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "theme-park",      name: "Theme Park",         floors: ["Roof", "2F", "1F"] },
  { id: "tower",           name: "Tower",              floors: ["Roof", "2F", "1F"] },
  { id: "villa",           name: "Villa",              floors: ["Roof", "2F", "1F", "Basement"] },
  { id: "yacht",           name: "Yacht",              floors: ["Roof", "3F", "2F", "1F", "Basement"] },
];
