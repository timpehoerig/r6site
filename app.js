(() => {
  const MAPS = window.R6_MAPS || [];
  const EXTS = ["webp", "png", "jpg", "jpeg"];
  const $ = (id) => document.getElementById(id);

  const floorId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /**
   * Put an image into `container`, trying images/<dir>/<base>.<ext> for each
   * extension in turn. If none exists, show a placeholder telling the user where
   * to drop the file.
   */
  function loadImage(container, dir, bases, alt, onLoad) {
    bases = [].concat(bases); // one file name, or several to try in order
    const urls = bases.flatMap((b) => EXTS.map((ext) => `images/${dir}/${b}.${ext}`));
    let i = 0;
    const img = new Image();
    img.alt = alt;
    img.decoding = "async";
    img.onload = () => { container.replaceChildren(img); onLoad && onLoad(img); };
    img.onerror = () => {
      i++;
      if (i < urls.length) img.src = urls[i];
      else container.innerHTML =
        `<div class="placeholder"><div>${esc(alt)}<br><small>add <code>images/${esc(dir)}/${esc(bases[0])}.png</code></small></div></div>`;
    };
    img.src = urls[0];
  }

  /* ---------------- grid ---------------- */
  function renderGrid() {
    const grid = $("grid");
    grid.replaceChildren();
    for (const m of MAPS) {
      const a = document.createElement("a");
      a.className = "card";
      a.href = `#/map/${m.id}`;
      a.dataset.name = m.name.toLowerCase();
      const media = document.createElement("div");
      media.style.height = "100%";
      a.append(media);
      a.insertAdjacentHTML("beforeend",
        `<div class="card-label"><span class="card-name">${esc(m.name)}</span>` +
        `<span class="card-floors">${m.floors.length} floors</span></div>`);
      // Use preview.* if present, otherwise the top floor's blueprint.
      loadImage(media, m.id, ["preview", floorId(m.floors[0])], m.name);
      grid.append(a);
    }
  }

  $("search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    for (const card of $("grid").children) card.hidden = q && !card.dataset.name.includes(q);
  });

  /* ---------------- map view ---------------- */
  let observer = null;

  function renderMap(map) {
    const floors = $("floors");
    const nav = $("floor-nav");
    floors.replaceChildren();
    nav.replaceChildren();
    observer && observer.disconnect();

    map.floors.forEach((name, idx) => {
      const fid = floorId(name);

      const sec = document.createElement("section");
      sec.className = "floor";
      sec.id = `floor-${fid}`;
      sec.innerHTML =
        `<div class="floor-head"><h2>${esc(name)}</h2><span class="map-name">${esc(map.name)}</span>` +
        `<span class="floor-idx">${idx + 1} / ${map.floors.length}</span></div><div class="floor-body"></div>`;
      const body = sec.querySelector(".floor-body");
      loadImage(body, map.id, fid, `${map.name} — ${name}`, (img) => {
        img.addEventListener("click", () => openZoom(img.src, `${map.name} — ${name}`));
      });
      floors.append(sec);

      const btn = document.createElement("button");
      btn.textContent = name;
      btn.dataset.target = sec.id;
      btn.addEventListener("click", () => { $("floors").scrollTop = sec.offsetTop - $("floors").offsetTop; });
      nav.append(btn);
    });

    // Highlight the floor currently in view.
    observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const b of nav.children) b.classList.toggle("active", b.dataset.target === e.target.id);
      }
    }, { root: floors, threshold: 0.55 });
    floors.querySelectorAll(".floor").forEach((s) => observer.observe(s));

    floors.scrollTop = 0;
    document.title = `${map.name} · Siege Blueprints`;
  }

  // Jump instantly (no animation) one floor up (-1) or down (+1).
  function stepFloor(dir) {
    const floors = $("floors");
    const h = floors.clientHeight;
    const last = floors.children.length - 1;
    const idx = Math.min(last, Math.max(0, Math.round(floors.scrollTop / h) + dir));
    floors.scrollTop = idx * h;
  }

  // Arrow keys / PageUp / PageDown step one floor at a time.
  document.addEventListener("keydown", (e) => {
    if ($("map-view").hidden || !$("zoom").hidden) return;
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    stepFloor(dir);
  });

  // Mouse wheel / touchpad: one scroll gesture = one floor, instantly.
  // A touchpad fires many small wheel events per swipe, so after a step we ignore
  // further events until the wheel has been quiet for 200 ms.
  let wheelSum = 0, wheelLocked = false, wheelTimer = null;
  $("floors").addEventListener("wheel", (e) => {
    if (e.ctrlKey) return; // leave pinch / ctrl+wheel page zoom alone
    e.preventDefault();
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => { wheelLocked = false; wheelSum = 0; }, 200);
    if (wheelLocked) return;
    wheelSum += e.deltaY;
    if (Math.abs(wheelSum) < 30) return; // ignore tiny touchpad jitter
    stepFloor(Math.sign(wheelSum));
    wheelLocked = true;
    wheelSum = 0;
  }, { passive: false });

  /* ---------------- zoom / pan ---------------- */
  const zoom = { scale: 1, x: 0, y: 0 };
  const zImg = $("zoom-img");
  const stage = $("zoom-stage");
  const applyZoom = () => { zImg.style.transform = `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`; };
  const resetZoom = () => { zoom.scale = 1; zoom.x = 0; zoom.y = 0; applyZoom(); };

  function openZoom(src, title) {
    zImg.src = src;
    $("zoom-title").textContent = title;
    $("zoom").hidden = false;
    resetZoom();
  }
  const closeZoom = () => { $("zoom").hidden = true; };

  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = zImg.getBoundingClientRect();
    // cursor position relative to the image's untransformed origin
    const px = (e.clientX - r.left) / zoom.scale;
    const py = (e.clientY - r.top) / zoom.scale;
    const next = Math.min(10, Math.max(1, zoom.scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15)));
    zoom.x -= px * (next - zoom.scale);
    zoom.y -= py * (next - zoom.scale);
    zoom.scale = next;
    if (next === 1) { zoom.x = 0; zoom.y = 0; }
    applyZoom();
  }, { passive: false });

  let drag = null;
  stage.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX - zoom.x, y: e.clientY - zoom.y };
    stage.classList.add("dragging");
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!drag) return;
    zoom.x = e.clientX - drag.x;
    zoom.y = e.clientY - drag.y;
    applyZoom();
  });
  const endDrag = () => { drag = null; stage.classList.remove("dragging"); };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("dblclick", resetZoom);
  $("zoom-close").addEventListener("click", closeZoom);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("zoom").hidden) closeZoom(); });

  /* ---------------- routing (#/ and #/map/<id>) ---------------- */
  function route() {
    closeZoom();
    const m = location.hash.match(/^#\/map\/([\w-]+)/);
    const map = m && MAPS.find((x) => x.id === m[1]);
    $("grid-view").hidden = !!map;
    $("map-view").hidden = !map;
    $("search").hidden = !!map;
    $("back").hidden = !map;
    if (map) renderMap(map);
    else document.title = "Siege Blueprints";
  }

  renderGrid();
  window.addEventListener("hashchange", route);
  route();
})();
