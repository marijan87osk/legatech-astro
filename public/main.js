(() => {
  // Smanjeno kretanje: postavka sustava ili ručni odabir u podnožju.
  const rucnoManje = (() => { try { return localStorage.getItem("legatech_animacije") === "manje"; } catch (e) { return false; } })();
  const reduceMotion = rucnoManje || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero bridge: a small 3D scene rendered as a dot matrix of tiny squares ---------- */
  const canvas = document.querySelector("[data-bridge]");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const FG = "236,232,225", FLARE = "255,92,77";
    // 4x4 ordered-dither thresholds: shading becomes a pattern of on/off squares
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    let cells = [], lit = [], cols = 0, rows = 0, pitchPx = 4, dotPx = 3, dpr = 1, size = 0;
    let raf = 0, timer = 0, visible = true, startT = 0, assembled = false, flickerUntil = 0;

    const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    /* --- vector helpers --- */
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

    /* --- the bridge, in metres: span along x, deck at y 0, the Drava at y -8 --- */
    const WATER_Y = -8, PY = 24, TOPY = 31;
    const LIGHT = norm([-0.45, 0.75, -0.5]);
    const EYE0 = [-40, 10, -64], YAW0 = 0, PITCH0 = 0;
    let yaw = YAW0, pitch = PITCH0, tYaw = YAW0, tPitch = PITCH0;

    function scene() {
      const boxes = [], lines = [];
      const box = (x0, x1, y0, y1, z0, z1, b) => boxes.push({ x0, x1, y0, y1, z0, z1, b });
      const line = (pts, w, b) => lines.push({ pts, w, b });
      box(-64, 64, -1.5, 1.3, -2.8, 2.8, 1.1);                              // deck with a 2.8 m fascia
      [-2.6, 2.6].forEach((z) => line([[-64, 2.3, z], [64, 2.3, z]], 0.22, 0.55)); // railings
      [-PY, PY].forEach((px) => {
        box(px - 1.9, px + 1.9, WATER_Y, TOPY + 2, -1.9, 1.9, 1.15);        // mast
        box(px - 1.3, px + 1.3, -2.4, -0.4, -3.6, 3.6, 0.85);              // cross-beam under the deck
        box(px - 3.2, px + 3.2, WATER_Y - 1, WATER_Y + 2.5, -5, 5, 0.7);    // pier
      });
      [-2.9, 2.9].forEach((z) => {
        const near = z < 0, cb = near ? 1 : 0.35;   // the camera sits on the -z side
        // the cable planes lean in to meet the mast head
        const zc = (x) => z * Math.min(1, 0.15 + 0.85 * (1 - ((Math.abs(x) - 0) / PY) ** 6));
        const main = [];
        for (let i = 0; i <= 28; i++) { const x = -PY + (2 * PY * i) / 28; main.push([x, 3 + (TOPY - 3) * (x / PY) ** 2, Math.abs(x) > PY - 0.5 ? 0 : zc(x)]); }
        line(main, 0.85, cb);
        [-1, 1].forEach((s) => {
          const back = [];
          for (let i = 0; i <= 10; i++) { const t = i / 10, x = s * (PY + (64 - PY) * t); back.push([x, TOPY + (1.6 - TOPY) * t - 3 * Math.sin(Math.PI * t), z * Math.min(1, t * 3)]); }
          line(back, 0.8, 0.95 * cb);
          for (let t = 0.12; t < 0.95; t += 0.12) { const x = s * (PY + (64 - PY) * t), y = TOPY + (1.6 - TOPY) * t - 3 * Math.sin(Math.PI * t); if (near && y > 2.5) line([[x, y, z * Math.min(1, t * 3)], [x, 1.3, z]], 0.28, 0.6); }
        });
        for (let x = -PY + 2.4; x < PY - 1; x += 2.4) { const y = 3 + (TOPY - 3) * (x / PY) ** 2; if (near && y > 2.4) line([[x, y, zc(x)], [x, 1.3, z]], 0.28, 0.75); }
      });
      // far bank across the river, low and dim
      for (let x = -260; x < 260; x += 14 + hash(x, 1) * 18) box(x, x + 10 + hash(x, 2) * 14, WATER_Y, WATER_Y + 2 + hash(x, 3) * 5, 150, 175, 0.32);
      return { boxes, lines };
    }
    const SCENE = scene();

    function camera(W, H) {
      // looking along the deck from above the near bank, slightly off-axis: the near tower frames the view
      const target = [5, 12, 0], D = 90;
      const eye = [EYE0[0] + yaw * 120, EYE0[1] + pitch * 40, EYE0[2]];
      const f = norm(sub(target, eye)), r = norm(cross([0, 1, 0], f)), u = cross(f, r);
      const k = (size / 2) / Math.tan(0.52);
      // project to field pixels; cells are taller than wide, so x and y scale differently
      const sx = W / size, sy = H / size;
      const proj = (p) => { const d = sub(p, eye), z = dot(d, f); return [(size / 2 + (dot(d, r) * k) / z) * sx, (size * 0.5 - (dot(d, u) * k) / z) * sy, z]; };
      return { eye, proj, k, sx, sy, D };
    }

    // draw one layer (real, or mirrored in the water) into a light-field canvas
    function paint(g, cam, mirror, gain) {
      const items = [];
      const my = (y) => (mirror ? 2 * WATER_Y - y : y);
      const fog = (z) => Math.max(0.2, Math.min(1, 1.25 - z / 190));
      SCENE.boxes.forEach((bx) => {
        const y0 = Math.min(my(bx.y0), my(bx.y1)), y1 = Math.max(my(bx.y0), my(bx.y1));
        const c = (i) => [i & 1 ? bx.x1 : bx.x0, i & 2 ? y1 : y0, i & 4 ? bx.z1 : bx.z0];
        const faces = [[[0, 2, 6, 4], [-1, 0, 0]], [[1, 5, 7, 3], [1, 0, 0]], [[0, 4, 5, 1], [0, -1, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[0, 1, 3, 2], [0, 0, -1]], [[4, 6, 7, 5], [0, 0, 1]]];
        faces.forEach(([idx, n]) => {
          const pts = idx.map(c);
          const ctr = pts.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4, a[2] + p[2] / 4], [0, 0, 0]);
          if (dot(n, sub(cam.eye, ctr)) <= 0) return;
          const lamb = Math.max(0, dot(n, mirror ? [LIGHT[0], -LIGHT[1], LIGHT[2]] : LIGHT));
          const pp = pts.map(cam.proj);
          if (pp.some((p) => p[2] < 1)) return;
          const z = pp.reduce((a, p) => a + p[2], 0) / 4;
          items.push({ z, kind: "poly", pp, a: bx.b * (0.45 + 0.55 * lamb) * fog(z) * gain });
        });
      });
      SCENE.lines.forEach((ln) => {
        for (let i = 0; i < ln.pts.length - 1; i++) {
          const a = cam.proj([ln.pts[i][0], my(ln.pts[i][1]), ln.pts[i][2]]), b = cam.proj([ln.pts[i + 1][0], my(ln.pts[i + 1][1]), ln.pts[i + 1][2]]);
          if (a[2] < 1 || b[2] < 1) continue;
          const z = (a[2] + b[2]) / 2;
          items.push({ z, kind: "line", a, b, w: Math.max(1, (ln.w * cam.k) / z * cam.sx * 1.6), al: ln.b * fog(z) * gain });
        }
      });
      items.sort((p, q) => q.z - p.z);
      g.lineCap = "round";
      items.forEach((it) => {
        if (it.kind === "poly") {
          g.fillStyle = `rgba(255,255,255,${Math.min(1, it.a)})`;
          g.beginPath(); it.pp.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill();
        } else {
          g.strokeStyle = `rgba(255,255,255,${Math.min(1, it.al)})`; g.lineWidth = it.w;
          g.beginPath(); g.moveTo(it.a[0], it.a[1]); g.lineTo(it.b[0], it.b[1]); g.stroke();
        }
      });
    }

    let sun = null, horizon = 0;
    const layers = [];
    // offscreen light-field canvases are created once per size and reused for every frame
    function layer(i, W, H) {
      let l = layers[i];
      if (!l || l.c.width !== W || l.c.height !== H) { const c = document.createElement("canvas"); c.width = W; c.height = H; l = layers[i] = { c, g: c.getContext("2d") }; }
      l.g.setTransform(1, 0, 0, 1, 0, 0); l.g.fillStyle = "#000"; l.g.fillRect(0, 0, W, H);
      return l.g;
    }
    function render(W, H) {
      const cam = camera(W, H);
      const mg = layer(0, W, H), rg = layer(1, W, H);
      // the waterline on screen: where the far water meets the sky
      horizon = Math.max(H * 0.35, Math.min(H * 0.85, cam.proj([900, WATER_Y, 0])[1]));
      // sun, low in the sky behind the span, fixed on screen (it is far away)
      // the sun is a circle on screen: radius R in screen pixels, scaled separately into the (non-square) field
      sun = { x: W * 0.76, y: H * 0.17, R: size * 0.06 };
      const rx = sun.R * W / size, ry = sun.R * H / size;
      mg.fillStyle = "rgba(255,255,255,.5)"; mg.beginPath(); mg.ellipse(sun.x, sun.y, rx, ry, 0, 0, Math.PI * 2); mg.fill();
      [1.45, 1.9].forEach((m, i) => { mg.strokeStyle = `rgba(255,255,255,${0.2 - i * 0.07})`; mg.lineWidth = 1.6; mg.beginPath(); mg.ellipse(sun.x, sun.y, rx * m, ry * m, 0, 0, Math.PI * 2); mg.stroke(); });
      // a thin haze on the horizon
      for (let y = horizon - H * 0.06; y < horizon; y += 2) { mg.fillStyle = `rgba(255,255,255,${((y - (horizon - H * 0.06)) / (H * 0.06)) ** 2 * 0.1})`; mg.fillRect(0, y, W, 2); }
      paint(mg, cam, false, 1);
      // reflection: the mirrored scene, only below the horizon
      rg.save(); rg.beginPath(); rg.rect(0, horizon, W, H - horizon); rg.clip();
      paint(rg, cam, true, 0.25);
      rg.restore();
      return { m: mg.getImageData(0, 0, W, H).data, r: rg.getImageData(0, 0, W, H).data, W, H };
    }

    function measure() {
      const rect = canvas.getBoundingClientRect();
      size = Math.max(200, Math.round(rect.width));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      pitchPx = size < 420 ? 3.2 : size < 560 ? 3.6 : 4.2;
      dotPx = pitchPx * 0.78;
      canvas.width = Math.round(size * dpr); canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = rows = Math.floor(size / pitchPx);
    }

    function build() {
      seed = 7;
      const S = 2, f = render(cols * S, rows * S);
      const n = cols * rows;
      const v = new Float32Array(n), mOnly = new Float32Array(n), water = new Uint8Array(n);
      const horizonRow = horizon / S;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        let m = 0, rf = 0;
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = ((r * S + y) * f.W + (c * S + x)) * 4; m += f.m[o]; rf += f.r[o]; }
        m = Math.pow(m / (S * S * 255), 0.8); rf = rf / (S * S * 255);
        mOnly[i] = m;
        v[i] = m;
        // the Drava: whole horizontal streak runs, on or off, never a dithered checker
        if (r > horizonRow + 0.5 && m < 0.05) {
          const depth = (r - horizonRow) / Math.max(1, rows - horizonRow);
          const run = Math.floor((c + Math.sin(r * 0.7) * 3) / (5 + depth * 10));
          if (rf > 0.06 && hash(run, r) < 0.55 - depth * 0.2) { water[i] = 1; v[i] = 0.32 * (1 - depth * 0.5); }
        }
        if (Math.abs(r - horizonRow) < 0.5 && hash(Math.floor(c / 6), 7) < 0.7) { water[i] = 1; v[i] = Math.max(v[i], 0.4); }
      }
      // the picture dissolves toward its left and right edges and is fully gone 3% inside the canvas
      // each row gets its own vanishing point, so the outermost dots never line up in one column
      const EDGE = 0.11, moved = [];
      const lo = Math.ceil(cols * 0.005), hi = Math.floor(cols * 0.995);
      const rowIn = (r) => 0.005 + 0.05 * hash(r, 11);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, val = v[i];
        if (val < 0.06) continue;
        const left = c / cols, right = (cols - 1 - c) / cols, e = Math.min(left, right);
        if (e >= EDGE) continue;
        const IN = rowIn(r);
        const keep = e <= IN ? 0 : Math.pow((e - IN) / (EDGE - IN), 1.3);
        if (hash(r * 1.31, c * 0.77) > keep) {
          v[i] = 0; water[i] = 0;
          if (hash(c, r * 2.3) < 0.5) {
            const dir = left < right ? -1 : 1, cc = c + dir * (1 + Math.floor(hash(r, c * 3.1) * (3 + hash(r, 5) * 8))), rr = r + Math.round((hash(c * 1.9, r) - 0.5) * 4);
            if (rr >= 0 && rr < rows && cc >= lo && cc < hi) {
              const ec = Math.min(cc / cols, (cols - 1 - cc) / cols);
              if (hash(cc, rr * 1.7) < Math.min(1, ec / 0.06)) moved.push(rr * cols + cc);   // thinner the closer to the edge
            }
          }
        }
      }
      moved.forEach((i) => { v[i] = Math.max(v[i], 0.9); });

      const sunX = sun.x / S / cols, sunY = sun.y / S / rows, sunR = sun.R / size;
      const glintAt = new Set();
      // start where the drawn water actually begins under the sun, not at the projected horizon
      const sunCol = Math.round(sunX * cols);
      let firstWater = rows;
      for (let r = Math.ceil(horizonRow); r < rows && firstWater === rows; r++) {
        for (let c = Math.max(0, sunCol - 6); c <= Math.min(cols - 1, sunCol + 6); c++) if (water[r * cols + c] && mOnly[r * cols + c] < 0.05) { firstWater = r; break; }
      }
      for (let r = Math.max(Math.ceil(horizonRow + 3), firstWater + 1); r < rows; r++) {
        if (hash(r, 31) > 0.42) continue;
        const depth = (r - horizonRow) / Math.max(1, rows - horizonRow);
        const centre = Math.round(sunX * cols + Math.sin(r * 0.7) * 3 + (hash(r, 17) - 0.5) * (4 + depth * 10));
        const len = 2 + Math.floor(hash(r, 23) * (3 + depth * 3));
        for (let c = centre - (len >> 1); c < centre - (len >> 1) + len; c++) {
          const i = r * cols + c;
          if (c > 0 && c < cols && mOnly[i] < 0.05) glintAt.add(i);
        }
      }
      cells = []; lit = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, val = v[i];
        let on;
        if (water[i]) on = val > 0;
        else { const t = (BAYER[(r & 3) * 4 + (c & 3)] + 0.5) / 16; on = val > 0.04 + t * 0.9; }
        if (!on && r < horizonRow * 0.9 && c / cols > 0.04 && c / cols < 0.96 && hash(c * 3.3, r) < 0.003) on = true;    // a few stars
        if (!on) continue;
        const x = c / cols, y = r / rows;
        const sd = Math.hypot(x - sunX, y - sunY);
        // coral: the sun disc, and a glint only on open water, away from the structure
        if (glintAt.has(i)) continue;   // drawn below as part of the glint
        const cell = { c, r, a: water[i] ? 0.3 + val * 0.6 : Math.min(1, 0.55 + val * 0.5), cur: true, flare: sd < sunR * 1.05, delay: x * 900 + hash(r, c) * 500 };
        cells.push(cell); lit.push(cell);
      }
      // the glint: short coral dashes straight under the sun, swaying with the water's ripple
      glintAt.forEach((i) => {
        const c = i % cols, r = (i / cols) | 0;
        const cell = { c, r, a: 0.95, cur: true, flare: true, delay: (c / cols) * 900 + hash(r, c) * 500 };
        cells.push(cell); lit.push(cell);
      });
    }

    function drawDot(cell, on, alphaScale) {
      const x = cell.c * pitchPx, y = cell.r * pitchPx;
      ctx.clearRect(x - 0.1, y - 0.1, pitchPx + 0.2, pitchPx + 0.2);
      if (!on) return;
      ctx.fillStyle = `rgba(${cell.flare ? FLARE : FG},${(cell.flare ? 0.95 : cell.a) * alphaScale})`;
      ctx.fillRect(x, y, dotPx, dotPx);
    }
    function drawAll() {
      ctx.clearRect(0, 0, size, size);
      lit.forEach((cell) => { cell.cur = true; drawDot(cell, true, 1); });
    }

    function assemble(t) {
      if (!startT) startT = t;
      const el = t - startT;
      let done = true;
      for (const cell of lit) {
        if (el < cell.delay) { done = false; continue; }
        if (el - cell.delay < 220) { done = false; drawDot(cell, rnd() < 0.5, 0.45); }
        else if (!cell.settled) { cell.settled = true; drawDot(cell, true, 1); }
      }
      if (!done) raf = requestAnimationFrame(assemble);
      else { assembled = true; idle(Math.max(0, 5000 - el)); }   // everything automatic ends 5s after load (WCAG 2.2.2)
    }

    // a light flicker for a few seconds after the reveal, then it stops (WCAG 2.2.2)
    function idle(ms) {
      flickerUntil = Math.max(flickerUntil, performance.now() + ms);
      if (timer) return;
      timer = setInterval(() => {
        if (performance.now() > flickerUntil) {
          lit.forEach((cell) => { if (!cell.cur) { cell.cur = true; drawDot(cell, true, 1); } });
          clearInterval(timer); timer = 0; return;
        }
        if (!visible || document.hidden) return;
        const n = Math.max(6, Math.round(lit.length * 0.006));
        for (let i = 0; i < n; i++) {
          const cell = lit[(rnd() * lit.length) | 0];
          cell.cur = !cell.cur; drawDot(cell, cell.cur, 1);
        }
      }, 110);
    }

    // parallax: the pointer turns the camera a little; the scene is re-rendered while it eases
    let orbit = 0, drawnYaw = YAW0, drawnPitch = PITCH0;
    function ease() {
      yaw += (tYaw - yaw) * 0.12; pitch += (tPitch - pitch) * 0.12;
      // only re-render when the camera has moved by roughly a character cell
      if (Math.abs(yaw - drawnYaw) > 0.002 || Math.abs(pitch - drawnPitch) > 0.004) { build(); drawAll(); drawnYaw = yaw; drawnPitch = pitch; }
      if (Math.abs(tYaw - yaw) > 0.0015 || Math.abs(tPitch - pitch) > 0.003) orbit = requestAnimationFrame(ease);
      else { orbit = 0; if (yaw !== drawnYaw || pitch !== drawnPitch) { build(); drawAll(); drawnYaw = yaw; drawnPitch = pitch; } }
    }
    function aim(nx, ny) {
      tYaw = YAW0 + nx * 0.1; tPitch = PITCH0 - ny * 0.1;
      if (assembled && !orbit) { clearInterval(timer); timer = 0; orbit = requestAnimationFrame(ease); }
    }

    function start(animate) {
      cancelAnimationFrame(raf); cancelAnimationFrame(orbit); orbit = 0; clearInterval(timer); timer = 0; startT = 0; flickerUntil = 0;
      assembled = !animate; drawnYaw = yaw; drawnPitch = pitch;
      measure(); build();
      if (!animate) { drawAll(); return; }
      ctx.clearRect(0, 0, size, size);
      raf = requestAnimationFrame(assemble);
    }

    start(!reduceMotion);

    const hero = canvas.closest(".hero__art") || canvas;
    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("pointermove", (e) => {
        const b = canvas.getBoundingClientRect();
        aim(Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width * 0.8))), Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (b.height * 0.8))));
      });
      hero.addEventListener("pointerleave", () => aim(0, 0));
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(canvas);
    }
    let rt = 0, lastW = canvas.getBoundingClientRect().width;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        const w = canvas.getBoundingClientRect().width;
        if (Math.abs(w - lastW) > 2) { lastW = w; start(false); }
      }, 200);
    });
  }

  /* ---------- Square fields: faint squares behind the hero and the closing contact section ---------- */
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function squareField(fieldCanvas, host, o) {
    const g = fieldCanvas.getContext("2d");
    const LEVELS = [0.045, 0.07, 0.1, 0.14, 0.19];
    let sq = [], gcols = 0, grows = 0, P = 24, W = 0, H = 0, gdpr = 1;
    let graf = 0, gstart = 0, twinkleUntil = 0, gvisible = true, started = false;
    const ghash = (a, b) => { const s = Math.sin(a * 91.7 + b * 47.3) * 24634.6345; return s - Math.floor(s); };

    function setup() {
      W = host.clientWidth; H = host.clientHeight;
      gdpr = Math.min(window.devicePixelRatio || 1, 2);
      fieldCanvas.width = Math.round(W * gdpr); fieldCanvas.height = Math.round(H * gdpr);
      g.setTransform(gdpr, 0, 0, gdpr, 0, 0);
      P = W < 640 ? 18 : 24;
      gcols = Math.ceil(W / P); grows = Math.ceil(H / P);
      const narrow = W < 900;
      // text blocks: squares there are dimmer and never glow bright enough to touch contrast
      const hb = host.getBoundingClientRect();
      const rects = (o.avoid || []).flatMap((sel) => [...host.querySelectorAll(sel)]).map((el) => el.getBoundingClientRect());
      const inText = (c, r) => rects.some((lb) => (c + 1) * P > lb.left - hb.left - 8 && c * P < lb.right - hb.left + 8 && (r + 1) * P > lb.top - hb.top - 8 && r * P < lb.bottom - hb.top + 8);
      sq = [];
      let coral = 0;
      for (let r = 0; r < grows; r++) for (let c = 0; c < gcols; c++) {
        const x = c / gcols, y = r / grows;
        const on = ghash(c, r) < o.density(x, y, narrow);
        let level = LEVELS[Math.floor(ghash(r * 1.7, c) * LEVELS.length)] * o.level(x, y, narrow);
        let isCoral = false;
        if (on && coral < o.coralMax && o.coralZone(x, y, narrow) && ghash(c * 2.1, r * 3.3) < 0.03) { isCoral = true; coral++; }
        const text = inText(c, r);
        if (text) level *= 0.5;
        sq.push({ c, r, on, level, coral: isCoral && !text, text, delay: 200 + ghash(c, r * 1.3) * 1100, glow: 0 });
      }
    }

    function draw(now) {
      g.clearRect(0, 0, W, H);
      const s = P - 3;
      let anyGlow = false;
      for (const q of sq) {
        const fade = q.on ? Math.min(1, Math.max(0, (now - gstart - q.delay) / 400)) : 0;
        let a = q.level * fade;
        if (q.glow > 0.01) {
          const glowA = q.on ? q.level + q.glow * 0.18 : q.glow * 0.13;
          a = Math.max(a, q.text ? Math.min(0.12, glowA) : glowA);
          q.glow *= 0.9; anyGlow = true;
        } else q.glow = 0;
        if (q.coral && q.on && fade > 0) { g.fillStyle = `rgba(255,92,77,${0.9 * fade})`; g.fillRect(q.c * P + 1.5, q.r * P + 1.5, s, s); continue; }
        if (a <= 0.003) continue;
        g.fillStyle = `rgba(236,232,225,${a})`;
        g.fillRect(q.c * P + 1.5, q.r * P + 1.5, s, s);
      }
      return anyGlow;
    }

    function loop(now) {
      const intro = now - gstart < 1700;
      if (gvisible && !document.hidden && now < twinkleUntil && ghash(now, 1) < 0.5) {
        for (let i = 0; i < Math.max(2, sq.length * 0.006); i++) {
          const q = sq[(ghash(now, i) * sq.length) | 0];
          if (q.on) q.level = LEVELS[Math.floor(ghash(i, now) * LEVELS.length)];
          else q.glow = Math.max(q.glow, 0.5);
        }
      }
      const anyGlow = draw(now);
      if (intro || anyGlow || now < twinkleUntil) graf = requestAnimationFrame(loop);
      else graf = 0;
    }
    const kick = () => { if (!graf) graf = requestAnimationFrame(loop); };

    function start(animate) {
      cancelAnimationFrame(graf); graf = 0; started = true;
      setup();
      if (!animate) { gstart = -1e9; twinkleUntil = 0; draw(performance.now()); return; }
      gstart = performance.now(); twinkleUntil = gstart + 4500;   // twinkle briefly, then hold still (all done within 5s)
      kick();
    }

    if (o.trigger === "view" && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((e) => {
        gvisible = e[0].isIntersecting;
        if (gvisible && !started) start(!reduceMotion);
      }, { threshold: 0.15 });
      io.observe(host);
    } else {
      start(!reduceMotion);
      if ("IntersectionObserver" in window) new IntersectionObserver((e) => { gvisible = e[0].isIntersecting; }).observe(host);
    }

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      host.addEventListener("pointermove", (e) => {
        if (!started) return;
        const b = host.getBoundingClientRect();
        const pc = (e.clientX - b.left) / P, pr = (e.clientY - b.top) / P;
        for (let r = Math.max(0, Math.floor(pr - 3)); r <= Math.min(grows - 1, Math.ceil(pr + 3)); r++) {
          for (let c = Math.max(0, Math.floor(pc - 3)); c <= Math.min(gcols - 1, Math.ceil(pc + 3)); c++) {
            const d = Math.hypot(c + 0.5 - pc, r + 0.5 - pr);
            if (d < 3) { const q = sq[r * gcols + c]; q.glow = Math.max(q.glow, (1 - d / 3) * (q.on ? 1 : ghash(c, r) < 0.45 ? 1 : 0)); }
          }
        }
        kick();
      });
    }
    let grt = 0, lastGW = host.clientWidth, lastGH = host.clientHeight;
    window.addEventListener("resize", () => {
      clearTimeout(grt);
      grt = setTimeout(() => {
        if (!started) return;
        if (Math.abs(host.clientWidth - lastGW) > 2 || Math.abs(host.clientHeight - lastGH) > 2) { lastGW = host.clientWidth; lastGH = host.clientHeight; start(false); }
      }, 200);
    });
  }

  const heroGrid = document.querySelector("[data-grid]");
  if (heroGrid && heroGrid.getContext) {
    squareField(heroGrid, heroGrid.parentElement, {
      trigger: "load", avoid: [".hero__lead"], coralMax: 3,
      // sparse behind the text, denser around the picture; on phones denser toward the bottom
      density: (x, y, narrow) => (narrow ? 0.03 + 0.22 * smooth(0.35, 0.75, y) : 0.018 + 0.3 * smooth(0.4, 0.85, x) * (1 - 0.35 * smooth(0.85, 1, y))),
      level: (x, y, narrow) => (narrow ? 1 : 0.55 + 0.45 * smooth(0.3, 0.6, x)),
      coralZone: (x, y) => x > 0.6 && y > 0.08 && y < 0.42,   // coral stays in the sky
    });
  }
  const closeGrid = document.querySelector("[data-field]");
  if (closeGrid && closeGrid.getContext) {
    squareField(closeGrid, closeGrid.parentElement, {
      trigger: "view", avoid: [".contact__card"], coralMax: 2,
      // the close mirrors the hero: dense in the open space beside the heading, thinning toward the contacts
      density: (x, y, narrow) => (narrow ? 0.02 + 0.2 * smooth(0.5, 0.1, y) * smooth(0.3, 0.9, x) : (0.014 + 0.32 * smooth(0.45, 0.95, x) * (1 - smooth(0.3, 0.55, y)) + 0.06 * smooth(0.85, 1, y)) * smooth(0, 0.14, y)),
      level: () => 1,
      coralZone: (x, y, narrow) => x > 0.62 && y > (narrow ? 0.03 : 0.12) && y < (narrow ? 0.1 : 0.3),
    });
  }

  /* ---------- Dot renders: small 3D scenes drawn in tiny squares, the hero's technique across the page ---------- */
  const DOTS = (() => {
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const FG = "236,232,225", FLARE = "255,92,77", BG = "#0E0D0C";
    const hh = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const nrm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    const LIGHT = nrm([-0.75, 0.55, -0.38]);

    /* --- scene builders; every item is a lit face or a line, optionally coral or "solid" (no dither) --- */
    const poly = (sc, pts, n, b, m = {}) => sc.push({ t: "f", pts, n, b, ...m });
    const line = (sc, pts, w, b, m = {}) => sc.push({ t: "l", pts, w, b, ...m });
    function box(sc, x0, x1, y0, y1, z0, z1, b, m) {
      const c = (i) => [i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0];
      [[[0, 2, 6, 4], [-1, 0, 0]], [[1, 5, 7, 3], [1, 0, 0]], [[0, 4, 5, 1], [0, -1, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[0, 1, 3, 2], [0, 0, -1]], [[4, 6, 7, 5], [0, 0, 1]]]
        .forEach(([idx, n]) => poly(sc, idx.map(c), n, b, m));
    }
    // an upright cylinder or cone frustum
    function cyl(sc, cx, cz, y0, y1, r0, r1, n, b, m) {
      const ring = (y, r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; });
      const lo = ring(y0, r0), hi = ring(y1, r1);
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, am = ((i + 0.5) / n) * Math.PI * 2;
        poly(sc, [lo[i], lo[j], hi[j], hi[i]], nrm([Math.cos(am), (r0 - r1) / Math.max(0.01, y1 - y0), Math.sin(am)]), b, m);
      }
      if (r1 > 0.05) poly(sc, hi, [0, 1, 0], b, m);
    }
    // a convex profile extruded along x (profile in z,y) or along z (profile in x,y)
    function prism(sc, axis, a0, a1, prof, b, m) {
      const P = (u, y, a) => (axis === "x" ? [a, y, u] : [u, y, a]);
      const cu = prof.reduce((s, p) => s + p[0], 0) / prof.length, cy = prof.reduce((s, p) => s + p[1], 0) / prof.length;
      prof.forEach((p, i) => {
        const q = prof[(i + 1) % prof.length];
        let nu = q[1] - p[1], ny = -(q[0] - p[0]);
        if (nu * ((p[0] + q[0]) / 2 - cu) + ny * ((p[1] + q[1]) / 2 - cy) < 0) { nu = -nu; ny = -ny; }
        poly(sc, [P(p[0], p[1], a0), P(q[0], q[1], a0), P(q[0], q[1], a1), P(p[0], p[1], a1)], axis === "x" ? nrm([0, ny, nu]) : nrm([nu, ny, 0]), b, m);
      });
      poly(sc, prof.map((p) => P(p[0], p[1], a0)), axis === "x" ? [-1, 0, 0] : [0, 0, -1], b, m);
      poly(sc, prof.map((p) => P(p[0], p[1], a1)), axis === "x" ? [1, 0, 0] : [0, 0, 1], b, m);
    }
    // a flat outline (x,z) raised from y0 to y1; the walls draw first and the top face over them
    function slab(sc, pts, y0, y1, b, bTop, m = {}) {
      let area = 0;
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; });
      const s = area > 0 ? 1 : -1;
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length];
        poly(sc, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], nrm([s * (q[1] - p[1]), 0, -s * (q[0] - p[0])]), b, { ...m, layer: 0 });
      });
      poly(sc, pts.map((p) => [p[0], y1, p[1]]), [0, 1, 0], bTop, { ...m, layer: 1 });
    }
    // the floor: a dim disc the dither turns into an even halftone plane, fading with distance
    function floor(sc, R, step, b, y = 0) {
      const n = 40, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [Math.cos(a) * R, y, Math.sin(a) * R]; });
      poly(sc, pts, [0, 1, 0], 0.24, { layer: -1, flat: true });
    }
    // a contact shadow: blacks out the floor under an object, pushed away from the light
    function shadow(sc, cx, cz, rx, rz) {
      const n = 24, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + 0.3 * rx + Math.cos(a) * rx * 1.1, 0.01, cz + 0.2 * rz + Math.sin(a) * rz * 1.1]; });
      poly(sc, pts, [0, 1, 0], 0, { layer: -0.5, shade: true });
    }
    const arc = (x0, x1, y, h, z, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, y + Math.sin(Math.PI * t) * h, z]; });

    /* --- rendering --- */
    function camera(cam, W, H, yaw, pitch) {
      const az = ((cam.azim + yaw) * Math.PI) / 180, el = ((cam.elev + pitch) * Math.PI) / 180, t = cam.target;
      const eye = [t[0] + cam.dist * Math.cos(el) * Math.sin(az), t[1] + cam.dist * Math.sin(el), t[2] - cam.dist * Math.cos(el) * Math.cos(az)];
      const f = nrm(sub(t, eye)), r = nrm(crs([0, 1, 0], f)), u = crs(f, r);
      const k = ((W / 2) * (cam.zoom || 1)) / Math.tan(cam.fov / 2), cy = H * (cam.cy || 0.5);
      return { eye, k, proj: (p) => { const d = sub(p, eye), z = dt(d, f); return [W / 2 + (dt(d, r) * k) / z, cy - (dt(d, u) * k) / z, z]; } };
    }
    function paint(sc, C, mg, cg) {
      const items = [];
      sc.forEach((it) => {
        if (it.t === "f") {
          const ctr = it.pts.reduce((a, p) => [a[0] + p[0] / it.pts.length, a[1] + p[1] / it.pts.length, a[2] + p[2] / it.pts.length], [0, 0, 0]);
          if (dt(it.n, sub(C.eye, ctr)) <= 0) return;
          const pp = it.pts.map(C.proj);
          if (pp.some((p) => p[2] < 0.5)) return;
          const z = pp.reduce((a, p) => a + p[2], 0) / pp.length;
          items.push({ f: true, z, pp, lum: it.flat ? it.b : it.b * (0.14 + 0.86 * Math.pow(Math.max(0, dt(it.n, LIGHT)), 1.15)), it });
        } else {
          for (let i = 0; i < it.pts.length - 1; i++) {
            const a = C.proj(it.pts[i]), b = C.proj(it.pts[i + 1]);
            if (a[2] < 0.5 || b[2] < 0.5) continue;
            const z = (a[2] + b[2]) / 2;
            items.push({ f: false, z, a, b, w: Math.max(1, (it.w * C.k) / z), lum: it.b, it });
          }
        }
      });
      if (!items.length) return;
      // depth haze: the far end of each scene sits a little dimmer
      let zmin = Infinity, zmax = -Infinity;
      items.forEach((p) => { zmin = Math.min(zmin, p.z); zmax = Math.max(zmax, p.z); });
      const fog = (z) => 1 - 0.42 * ((z - zmin) / Math.max(1e-3, zmax - zmin));
      items.sort((p, q) => (p.it.layer || 0) - (q.it.layer || 0) || q.z - p.z);
      mg.lineCap = cg.lineCap = "round";
      items.forEach((p) => {
        const a = Math.min(1, p.lum * fog(p.z));
        // the second canvas carries coral in red, "solid" in green, and black wherever something occludes them
        const mark = `rgb(${p.it.coral ? 255 : 0},${p.it.solid ? 255 : 0},0)`;
        if (p.it.shade) {
          mg.fillStyle = "#000"; mg.beginPath(); p.pp.forEach((q, i) => (i ? mg.lineTo(q[0], q[1]) : mg.moveTo(q[0], q[1]))); mg.closePath(); mg.fill();
          return;
        }
        if (p.f) {
          [[mg, `rgba(255,255,255,${a})`], [cg, mark]].forEach(([g, s]) => { g.fillStyle = s; g.beginPath(); p.pp.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fill(); });
        } else {
          [[mg, `rgba(255,255,255,${a})`], [cg, mark]].forEach(([g, s]) => { g.strokeStyle = s; g.lineWidth = p.w; g.beginPath(); g.moveTo(p.a[0], p.a[1]); g.lineTo(p.b[0], p.b[1]); g.stroke(); });
        }
      });
    }

    const offs = [];
    function off(i, W, H) {
      let l = offs[i];
      if (!l || l.c.width !== W || l.c.height !== H) { const c = document.createElement("canvas"); c.width = W; c.height = H; l = offs[i] = { c, g: c.getContext("2d", { willReadFrequently: true }) }; }
      l.g.setTransform(1, 0, 0, 1, 0, 0); l.g.globalCompositeOperation = "source-over"; l.g.fillStyle = "#000"; l.g.fillRect(0, 0, W, H);
      return l.g;
    }

    function mount(canvas, spec) {
      const ctx = canvas.getContext("2d");
      const scene = spec.scene ? (() => { const sc = []; spec.scene(sc); return sc; })() : null;
      const st = { cells: [], cols: 0, rows: 0, pitch: 4, dot: 3, w: 0, h: 0, ox: 0, oy: 0, yaw: 0, pitch3: 0, tYaw: 0, tPitch: 0, raf: 0, orbit: 0, shown: false, dirty: false, ready: false };

      function measure() {
        const rect = canvas.getBoundingClientRect();
        if (rect.width < 10) return false;
        st.w = rect.width; st.h = rect.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        st.pitch = spec.pitch ? spec.pitch(st.w) : st.w < 380 ? 3.2 : st.w < 560 ? 3.6 : 4.2;
        st.dot = st.pitch * 0.78;
        canvas.width = Math.round(st.w * dpr); canvas.height = Math.round(st.h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        st.cols = Math.floor(st.w / st.pitch); st.rows = Math.floor(st.h / st.pitch);
        st.ox = (st.w - st.cols * st.pitch) / 2; st.oy = (st.h - st.rows * st.pitch) / 2;
        return true;
      }

      function build() {
        const S = 2, W = st.cols * S, H = st.rows * S;
        const mg = off(0, W, H), cg = off(1, W, H);
        if (scene) paint(scene, camera({ ...spec.cam, zoom: Number(canvas.dataset.zoom) || 1 }, W, H, st.yaw, st.pitch3), mg, cg);
        else spec.paint(mg, cg, W, H);
        const m = mg.getImageData(0, 0, W, H).data, k = cg.getImageData(0, 0, W, H).data;
        const { cols, rows } = st, EDGE = spec.edge ?? 0.07;
        st.cells = [];
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          let lum = 0, cor = 0, sol = 0;
          for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = ((r * S + y) * W + (c * S + x)) * 4; lum += m[o]; cor += k[o]; sol += k[o + 1]; }
          lum /= S * S * 255; cor /= S * S * 255; sol /= S * S * 255;
          const v = Math.pow(lum, 0.8);
          if (v < 0.03) continue;
          // edges dissolve, so a picture never ends in a hard rectangle
          if (EDGE > 0) {
            const e = Math.min(c / cols, (cols - 1 - c) / cols, r / rows, (rows - 1 - r) / rows);
            if (e < EDGE && hh(r * 1.31, c * 0.77) > Math.pow(e / EDGE, 1.3)) continue;
          }
          const t = (BAYER[(r & 3) * 4 + (c & 3)] + 0.5) / 16;
          const flare = cor > 0.45;
          // coral accents dither a little denser so a small one still reads
          const on = sol > 0.5 ? v > 0.08 : v > 0.04 + t * (flare ? 0.35 : 0.9);
          if (!on) continue;
          st.cells.push({ c, r, flare, a: flare ? 0.95 : sol > 0.5 ? Math.min(1, 0.22 + v * 0.75) : Math.min(1, 0.5 + v * 0.55), delay: (c / cols) * 700 + hh(r, c) * 380 });
        }
      }

      function drawDot(cell, on, s) {
        const x = st.ox + cell.c * st.pitch, y = st.oy + cell.r * st.pitch;
        ctx.clearRect(x - 0.1, y - 0.1, st.pitch + 0.2, st.pitch + 0.2);
        if (!on) return;
        ctx.fillStyle = `rgba(${cell.flare ? FLARE : FG},${cell.a * s})`;
        ctx.fillRect(x, y, st.dot, st.dot);
      }
      function drawAll() { ctx.clearRect(0, 0, st.w, st.h); st.cells.forEach((cell) => drawDot(cell, true, 1)); }

      function play(animate) {
        cancelAnimationFrame(st.raf); cancelAnimationFrame(st.orbit); st.orbit = 0;
        if (!measure()) { st.dirty = true; return; }
        st.dirty = false; st.shown = true; build();
        if (!animate) { drawAll(); st.ready = true; return; }
        st.ready = false; ctx.clearRect(0, 0, st.w, st.h);
        let t0 = 0, seed = 11;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
        st.cells.forEach((cell) => (cell.settled = false));
        const step = (t) => {
          if (!t0) t0 = t;
          const el = t - t0;
          let done = true;
          for (const cell of st.cells) {
            if (el < cell.delay) { done = false; continue; }
            if (el - cell.delay < 200) { done = false; drawDot(cell, rnd() < 0.5, 0.45); }
            else if (!cell.settled) { cell.settled = true; drawDot(cell, true, 1); }
          }
          if (!done) st.raf = requestAnimationFrame(step);
          else st.ready = true;    // the assembly is over in about 1.3s and nothing keeps moving
        };
        st.raf = requestAnimationFrame(step);
      }

      // on a fine pointer the camera turns a little toward the cursor, as over the hero
      function ease() {
        st.yaw += (st.tYaw - st.yaw) * 0.14; st.pitch3 += (st.tPitch - st.pitch3) * 0.14;
        build(); drawAll();
        if (Math.abs(st.tYaw - st.yaw) > 0.05 || Math.abs(st.tPitch - st.pitch3) > 0.05) st.orbit = requestAnimationFrame(ease);
        else st.orbit = 0;
      }
      if (scene && spec.parallax !== false && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
        const zone = canvas.closest("[data-dots-zone]") || canvas;
        zone.addEventListener("pointermove", (e) => {
          const b = canvas.getBoundingClientRect();
          st.tYaw = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width * 0.7))) * 9;
          st.tPitch = -Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (b.height * 0.7))) * 4;
          if (st.ready && !st.orbit) st.orbit = requestAnimationFrame(ease);
        });
        zone.addEventListener("pointerleave", () => { st.tYaw = 0; st.tPitch = 0; if (st.ready && !st.orbit) st.orbit = requestAnimationFrame(ease); });
      }
      return { canvas, st, play };
    }

    /* --- the scenes --- */
    const L = (lon, lat) => [(lon - 16.45) * 7.13, (lat - 44.5) * 10];
    const MAINLAND = [[13.5, 45.5], [13.72, 45.46], [13.98, 45.5], [14.32, 45.48], [14.58, 45.62], [14.88, 45.5], [15.12, 45.47], [15.3, 45.62], [15.42, 45.82], [15.66, 45.84], [15.68, 46.05], [15.62, 46.18], [16.0, 46.25], [16.25, 46.38], [16.3, 46.53], [16.6, 46.48], [16.88, 46.37], [17.15, 46.15], [17.32, 45.98], [17.65, 45.85], [18.0, 45.78], [18.4, 45.75], [18.62, 45.9], [18.85, 45.92], [18.92, 45.75], [18.98, 45.55], [19.02, 45.38], [19.3, 45.25], [19.43, 45.2], [19.18, 45.0], [19.08, 44.88], [18.8, 45.05], [18.4, 45.1], [18.0, 45.15], [17.6, 45.12], [17.2, 45.15], [16.95, 45.26], [16.55, 45.22], [16.37, 45.06], [16.05, 45.2], [15.8, 45.18], [15.74, 44.96], [15.78, 44.72], [16.1, 44.5], [16.18, 44.22], [16.5, 43.97], [16.95, 43.65], [17.25, 43.45], [17.5, 43.2], [17.68, 43.05], [17.43, 43.04], [17.02, 43.29], [16.69, 43.44], [16.44, 43.5], [16.22, 43.52], [15.92, 43.58], [15.89, 43.73], [15.6, 43.86], [15.44, 43.94], [15.23, 44.12], [15.18, 44.24], [15.42, 44.3], [15.25, 44.52], [15.05, 44.55], [14.9, 44.72], [14.9, 44.99], [14.78, 45.13], [14.62, 45.2], [14.44, 45.33], [14.3, 45.33], [14.2, 45.15], [14.13, 45.06], [14.04, 44.92], [13.92, 44.77], [13.84, 44.86], [13.64, 45.08], [13.6, 45.23], [13.55, 45.32], [13.52, 45.43]];
    const SOUTH = [[17.7, 42.93], [17.92, 42.82], [18.22, 42.62], [18.45, 42.55], [18.53, 42.44], [18.3, 42.54], [18.1, 42.63], [17.92, 42.72], [17.72, 42.8], [17.45, 42.87], [17.05, 42.96], [17.35, 43.0], [17.6, 42.94]];
    const ISLANDS = [[14.6, 45.06, 0.22, 0.14, -40], [14.38, 44.82, 0.1, 0.38, 10], [14.77, 44.77, 0.12, 0.07, -40], [14.97, 44.52, 0.08, 0.32, -40], [15.05, 44.03, 0.06, 0.24, -40], [16.6, 43.32, 0.32, 0.08, 0], [16.62, 43.16, 0.42, 0.05, 0], [16.9, 42.95, 0.4, 0.06, 0], [16.12, 43.05, 0.1, 0.05, 0], [17.5, 42.76, 0.3, 0.05, -12]];
    const ellipse = ([lon, lat, rx, ry, rot]) => Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2, ro = (rot * Math.PI) / 180, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      return L(lon + x * Math.cos(ro) - y * Math.sin(ro), lat + x * Math.sin(ro) + y * Math.cos(ro));
    });

    const SCENES = {
      // Rumalu, a beauty salon: a jar with a coral lid, a pump bottle and a compact
      rumalu: { cam: { target: [0.6, 3.6, 0.6], dist: 30, azim: -26, elev: 14, fov: 0.6 }, scene(sc) {
        floor(sc, 7.4, 1.75, 0.2);
        shadow(sc, -2.7, 0.6, 3.2, 2.6); shadow(sc, 2.9, 2.4, 1.8, 1.5); shadow(sc, 0.8, -3.4, 2.2, 1.6);
        // a squat jar with its lid
        cyl(sc, -2.7, 0.6, 0, 2.6, 2.6, 2.6, 26, 0.95);
        cyl(sc, -2.7, 0.6, 2.6, 3.5, 2.78, 2.78, 26, 0.9);
        // a pump bottle: body, shoulder, collar, stem and the coral pump head joined to it
        cyl(sc, 2.9, 2.4, 0, 5.2, 1.45, 1.45, 20, 0.95);
        cyl(sc, 2.9, 2.4, 5.2, 6.1, 1.45, 0.62, 20, 0.95);
        cyl(sc, 2.9, 2.4, 6.1, 6.9, 0.62, 0.62, 14, 0.85);
        cyl(sc, 2.9, 2.4, 6.9, 7.6, 0.26, 0.26, 8, 0.9);
        box(sc, 2.25, 3.55, 7.6, 8.7, 1.85, 2.95, 1, { coral: true });
        box(sc, 0.8, 2.25, 8.0, 8.45, 2.2, 2.6, 1, { coral: true });
        // a flat compact in front
        cyl(sc, 0.8, -3.4, 0, 0.8, 1.8, 1.8, 22, 0.9);
      } },
      // Ducija, tents and party equipment: a marquee with coral bunting and a second tent behind
      ducija: { cam: { target: [1.6, 3.8, 2], dist: 38, azim: -34, elev: 8, fov: 0.6 }, scene(sc) {
        floor(sc, 9.5, 2, 0.2);
        shadow(sc, 0, 0, 6.8, 4.2); shadow(sc, 8, 8, 3.4, 2.2);
        box(sc, 5.2, 11, 0, 2.7, 6.2, 10, 0.55);
        prism(sc, "x", 5, 11.2, [[5.8, 2.7], [10.4, 2.7], [8.1, 5.2]], 0.7);
        box(sc, -6, 6, 0, 2.7, 3.3, 3.6, 0.5);
        [-6, -2, 2, 6].forEach((x) => [-3.6, 3.6].forEach((z) => box(sc, x - 0.14, x + 0.14, 0, 2.7, z - 0.14, z + 0.14, 0.9)));
        box(sc, -6.2, 6.2, 2.7, 3.4, -3.8, 3.8, 0.9);
        prism(sc, "x", -6.4, 6.4, [[-4.3, 3.4], [4.3, 3.4], [0, 7.4]], 1.0);
        const flags = [];
        for (let x = -6; x <= 6.01; x += 0.75) flags.push([x, Math.round((x + 6) / 0.75) % 2 ? 2.35 : 2.95, -3.95]);
        line(sc, flags, 0.12, 1, { coral: true, layer: 1 });
      } },
      // Barišić, powder coating: square profiles hanging from a rail, one of them coated
      barisic: { cam: { target: [0, 4.6, 0], dist: 34, azim: -24, elev: 9, fov: 0.6 }, scene(sc) {
        floor(sc, 8.4, 2, 0.18);
        [-6.4, -3.2, 0, 3.2, 6.4].forEach((x) => shadow(sc, x, 0, 1.1, 0.9));
        box(sc, -9.5, 9.5, 9.3, 9.7, -0.22, 0.22, 0.75);
        [[-6.4, 2.2, 0.4], [-3.2, 1.0, -0.6], [0, 4.4, 0.2], [3.2, 2.6, -0.4], [6.4, 1.3, 0.5]].forEach(([x, y0, z], i) => {
          line(sc, [[x, 9.3, 0], [x, 8.5, z]], 0.08, 0.7);
          box(sc, x - 0.6, x + 0.6, y0, 8.5, z - 0.6, z + 0.6, 0.95, i === 2 ? { coral: true } : undefined);
        });
      } },
      // Odvjetnički ured Balaž, a law office: a portico with steps, columns and a coral door
      balaz: { cam: { target: [0, 5.6, 0], dist: 38, azim: -24, elev: 9, fov: 0.6 }, scene(sc) {
        floor(sc, 8.4, 2, 0.18);
        shadow(sc, 0, -0.5, 8, 4.6);
        box(sc, -7.2, 7.2, 0, 0.5, -4.4, 3.4, 0.85);
        box(sc, -6.7, 6.7, 0.5, 1.0, -3.9, 3.4, 0.9);
        box(sc, -6.2, 6.2, 1.0, 1.5, -3.4, 3.4, 0.95);
        box(sc, -5.6, 5.6, 1.5, 8.0, 1.6, 3.0, 0.55);
        box(sc, -1.2, 1.2, 1.5, 5.6, 1.4, 1.6, 1, { coral: true, layer: 1 });
        [-4.5, -1.5, 1.5, 4.5].forEach((x) => cyl(sc, x, -2.3, 1.5, 8.0, 0.58, 0.5, 12, 0.95, { layer: 2 }));
        box(sc, -6.3, 6.3, 8.0, 9.0, -3.3, 3.2, 0.95);
        prism(sc, "z", -3.3, 3.2, [[-6.3, 9.0], [6.3, 9.0], [0, 11.4]], 1.0);
      } },
      // Krie Design, a fashion web shop: a shopping bag with a coral handle and folded clothes
      krie: { cam: { target: [1.2, 3.2, 0], dist: 29, azim: -30, elev: 17, fov: 0.6 }, scene(sc) {
        floor(sc, 7.4, 1.75, 0.2);
        shadow(sc, -1.9, 0, 3, 1.8); shadow(sc, 4.2, -0.6, 3, 2.4);
        box(sc, -4.4, 0.6, 0, 5.4, -1.3, 1.3, 0.95);
        line(sc, arc(-3.3, -0.5, 5.4, 2.0, -0.7), 0.16, 1, { coral: true });
        line(sc, arc(-3.3, -0.5, 5.4, 2.0, 0.7), 0.16, 0.5, { coral: true });
        box(sc, 1.6, 6.9, 0, 0.75, -2.6, 1.4, 0.8);
        box(sc, 1.8, 6.7, 0.75, 1.5, -2.4, 1.2, 0.95);
        box(sc, 1.7, 6.8, 1.5, 2.25, -2.5, 1.3, 0.75);
      } },
      // web pages: a page standing up, its blocks raised off the surface, with a coral button
      stranice: { cam: { target: [0, 4.6, 0], dist: 30, azim: -60, elev: 11, fov: 0.6 }, scene(sc) {
        // a page standing up and turned toward the light; u runs across the page (screen right is -z)
        const B = (u0, u1, y0, y1, depth, b, m = {}) => box(sc, -depth, 0, y0, y1, -u1, -u0, b, { ...m, layer: 1 });   // relief draws over the page
        floor(sc, 8.1, 1.75, 0.18);
        shadow(sc, 1.2, 0, 2.6, 7.2);
        box(sc, -1.4, 1.4, 0, 0.4, -2.2, 2.2, 0.6);                 // stand
        box(sc, 0, 0.45, 0.4, 9.0, -6.8, 6.8, 0.34);                // the page
        B(-6.2, 6.2, 7.8, 8.5, 0.55, 1);                             // header bar
        B(-6.2, -0.4, 5.9, 7.0, 0.8, 1);                             // headline
        B(-6.2, -1.4, 5.0, 5.45, 0.7, 1);                            // text lines
        B(-6.2, -2.4, 4.25, 4.7, 0.7, 1);
        B(-6.2, -3.8, 2.95, 3.75, 0.9, 1, { coral: true });          // the button
        B(0.6, 6.2, 2.95, 7.0, 0.5, 0.85);                           // image block
        [-6.2, -2.0, 2.2].forEach((u) => B(u, u + 3.6, 1.0, 2.3, 0.8, 1));   // cards, with gaps between
      } },
      // web shops: a cart with goods in it, one in coral
      shop: { cam: { target: [0.8, 3.6, 0], dist: 30, azim: -32, elev: 14, fov: 0.6 }, scene(sc) {
        floor(sc, 7.6, 1.75, 0.18);
        shadow(sc, 0, 0, 4.6, 2.8);
        // wheels: solid discs on axles
        [[-3, -1.8], [-3, 1.8], [2.8, -1.8], [2.8, 1.8]].forEach(([x, z]) => cyl(sc, x, z, 0, 0.9, 0.85, 0.85, 14, 0.95));
        [-1.8, 1.8].forEach((z) => box(sc, -3.4, 3.2, 0.9, 1.2, z - 0.12, z + 0.12, 0.85));
        // the basket as a wire cage: rims, uprights and two rings
        const B = [[-3.6, -1.8], [3.6, -1.8], [3.6, 1.8], [-3.6, 1.8]], T = [[-3.9, -2.4], [3.9, -2.4], [3.9, 2.4], [-3.9, 2.4]];
        const ringAt = (t) => B.map((p, i) => [p[0] + (T[i][0] - p[0]) * t, 2.4 + 3.4 * t, p[1] + (T[i][1] - p[1]) * t]);
        [0, 0.36, 0.7, 1].forEach((t) => { const r = ringAt(t); line(sc, [...r, r[0]], t === 1 ? 0.2 : 0.11, 0.95); });
        for (let x = -3.6; x <= 3.61; x += 0.9) { line(sc, [[x, 2.4, -1.8], [x * 3.9 / 3.6, 5.8, -2.4]], 0.1, 0.9); line(sc, [[x, 2.4, 1.8], [x * 3.9 / 3.6, 5.8, 2.4]], 0.1, 0.55); }
        for (let z = -1.8; z <= 1.81; z += 0.9) { line(sc, [[3.6, 2.4, z], [3.9, 5.8, z * 2.4 / 1.8]], 0.1, 0.75); line(sc, [[-3.6, 2.4, z], [-3.9, 5.8, z * 2.4 / 1.8]], 0.1, 0.75); }
        box(sc, -3.6, 3.6, 2.3, 2.5, -1.8, 1.8, 0.7);
        [[-3.6, -1.8], [3.2, -1.8], [-3.6, 1.8], [3.2, 1.8]].forEach(([x, z]) => line(sc, [[x, 1.2, z], [x, 2.4, z]], 0.14, 0.85));
        // goods inside, one coral
        box(sc, -3.0, -1.0, 2.5, 5.0, -1.2, 0.8, 0.85);
        box(sc, -0.6, 1.4, 2.5, 5.2, -1.4, 0.6, 0.9);
        box(sc, -0.2, 1.0, 5.2, 6.3, -1.0, 0.2, 1, { coral: true });
        box(sc, 1.8, 3.1, 2.5, 4.4, -0.9, 0.9, 0.8);
        // a thick push bar rising from the basket
        [-2.4, 2.4].forEach((z) => line(sc, [[3.9, 5.8, z], [5.4, 7.6, z]], 0.3, 0.95));
        box(sc, 5.2, 5.7, 7.4, 7.9, -2.7, 2.7, 1);
      } },
      // moving a site to WordPress: a plain old page, a coral arrow in transit, the new page with its blocks raised
      prijenos: { cam: { target: [0.2, 4.0, 0], dist: 31, azim: -16, elev: 11, fov: 0.6 }, scene(sc) {
        floor(sc, 8.6, 1.75, 0.18);
        shadow(sc, -5.2, 0.4, 3.2, 1.4); shadow(sc, 5.2, 0.4, 3.4, 1.4);
        // the old page: flat, dim, barely any structure
        box(sc, -7.6, -2.8, 0, 0.35, -0.6, 1.4, 0.5);
        box(sc, -7.4, -3.0, 0.35, 6.6, 0.2, 0.55, 0.42);
        [5.6, 4.6, 3.9, 3.2, 2.5].forEach((y, i) => box(sc, -7.0, i ? -4.4 + (i % 2) * 0.6 : -3.4, y, y + 0.32, 0.05, 0.2, 0.6, { layer: 1 }));
        // the move, in coral
        box(sc, -1.9, 0.5, 3.65, 4.05, -0.25, 0.25, 1, { coral: true, layer: 1 });
        prism(sc, "z", -0.3, 0.3, [[0.5, 3.05], [0.5, 4.65], [1.8, 3.85]], 1, { coral: true, layer: 1 });
        // the new page: brighter, its blocks raised off the surface
        box(sc, 2.6, 7.6, 0, 0.35, -0.6, 1.4, 0.6);
        box(sc, 2.8, 7.4, 0.35, 7.4, 0.2, 0.55, 0.5);
        const R = (x0, x1, y0, y1, d, b) => box(sc, x0, x1, y0, y1, 0.2 - d, 0.2, b, { layer: 1 });
        R(3.1, 7.1, 6.4, 6.95, 0.45, 1);
        R(3.1, 5.4, 4.6, 5.8, 0.6, 1);
        R(5.8, 7.1, 3.6, 5.8, 0.4, 0.85);
        R(3.1, 5.0, 3.7, 4.05, 0.4, 0.9);
        R(3.1, 4.9, 1.0, 3.0, 0.5, 0.85);
        R(5.3, 7.1, 1.0, 3.0, 0.5, 0.85);
      } },
      // redesigning a web shop: a storefront with an awning, goods in the window and a coral sign on the door
      izlog: { cam: { target: [0.4, 4.0, 0], dist: 24.5, azim: -26, elev: 10, fov: 0.6 }, scene(sc) {
        floor(sc, 7.2, 1.75, 0.18);
        shadow(sc, 0, 0.2, 6.6, 3);
        box(sc, -6, 6, 0, 8, -2, 2, 0.55);
        box(sc, -4.4, 4.4, 6.6, 7.6, -2.25, -2, 0.95, { layer: 1 });
        prism(sc, "x", -5.6, 5.6, [[-2.0, 6.2], [-4.2, 4.9], [-4.2, 4.55], [-2.0, 5.85]], 1, { layer: 1 });
        box(sc, -5.2, -0.6, 0.9, 4.4, -2.06, -1.98, 0.08, { layer: 1 });
        box(sc, -4.6, -3.6, 0.9, 2.5, -2.4, -2.06, 1, { layer: 1 });
        box(sc, -3.2, -2.1, 0.9, 3.3, -2.4, -2.06, 0.9, { layer: 1 });
        box(sc, -1.8, -1.0, 0.9, 2.1, -2.4, -2.06, 0.8, { layer: 1 });
        box(sc, 1.2, 3.6, 0, 4.7, -2.08, -1.98, 0.3, { layer: 1 });
        box(sc, 1.8, 3.0, 3.0, 3.6, -2.2, -2.08, 1, { coral: true, layer: 1 });
      } },
      // SEO: a lighthouse, so people can find you; the lamp is coral and throws a faint beam
      seo: { cam: { target: [-1.5, 6.4, 0], dist: 35, azim: -22, elev: 7, fov: 0.6 }, scene(sc) {
        floor(sc, 10.5, 2, 0.16);
        shadow(sc, 0, 0, 4.8, 4.2);
        box(sc, -4.2, 4.2, 0, 1.2, -3.6, 3.6, 0.55);
        cyl(sc, 0, 0, 1.2, 9.6, 2.3, 1.5, 18, 0.95);
        cyl(sc, 0, 0, 4.4, 5.6, 2.06, 1.94, 18, 0.5);
        cyl(sc, 0, 0, 9.6, 10.0, 2.15, 2.15, 18, 0.85);
        cyl(sc, 0, 0, 10.0, 11.6, 1.25, 1.25, 12, 1, { coral: true });
        cyl(sc, 0, 0, 11.6, 12.9, 1.7, 0.05, 12, 0.85);
        poly(sc, [[-1.2, 10.8, -0.5], [-17, 8.2, -5], [-17, 13.6, -5]], [0, 0, -1], 0.22, { layer: -1 });
      } },
      // maintenance: a toolbox with a coral latch, and the tools beside it
      odrzavanje: { cam: { target: [0.4, 2.6, -1.2], dist: 22, azim: -28, elev: 17, fov: 0.6 }, scene(sc) {
        floor(sc, 6.6, 1.75, 0.2);
        shadow(sc, 0, 0, 5.8, 3.0);
        box(sc, -5, 5, 0, 3.4, -2.4, 2.4, 0.9);
        prism(sc, "x", -5.1, 5.1, [[-2.5, 3.4], [2.5, 3.4], [1.6, 4.5], [-1.6, 4.5]], 1);
        line(sc, [[-2.2, 4.5, 0], [-2.2, 5.7, 0], [2.2, 5.7, 0], [2.2, 4.5, 0]], 0.28, 0.95);
        box(sc, -0.6, 0.6, 2.5, 3.4, -2.62, -2.4, 1, { coral: true });
        box(sc, -4.4, 1.2, 0, 0.32, -4.7, -4.1, 0.85);
        box(sc, 1.2, 2.6, 0, 0.32, -5.2, -3.6, 0.85);
        box(sc, 2.6, 6.4, 0, 0.36, -3.9, -3.4, 0.7);
      } },
      // Croatia as a raised dot map, Osijek marked by a coral pillar
      map: { edge: 0, cam: { target: [0.4, 0, 0], dist: 100, azim: -10, elev: 50, fov: 0.5 }, pitch: (w) => (w < 420 ? 3.4 : 4.2), scene(sc) {
        const D = 3.2;
        slab(sc, MAINLAND.map(([a, b]) => L(a, b)), 0, D, 0.95, 0.72);
        slab(sc, SOUTH.map(([a, b]) => L(a, b)), 0, D, 0.95, 0.72);
        ISLANDS.forEach((i) => slab(sc, ellipse(i), 0, D * 0.7, 0.95, 0.66));
        const [ox, oz] = L(18.69, 45.55);
        cyl(sc, ox, oz, D, D + 9, 1.25, 1.25, 14, 1, { coral: true, layer: 2 });
        const ring = Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * Math.PI * 2; return [ox + Math.cos(a) * 4.6, D + 0.05, oz + Math.sin(a) * 4.6]; });
        line(sc, ring, 0.42, 1, { coral: true, layer: 2 });
      } },
    };
    SCENES.mapmini = { edge: 0, parallax: false, pitch: () => 2, cam: { target: [0.6, 0, 0.9], dist: 112, azim: 0, elev: 72, fov: 0.6 }, scene(sc) {
      slab(sc, MAINLAND.map(([a, b]) => L(a, b)), 0, 1.2, 0.9, 0.55, { solid: true });
      slab(sc, SOUTH.map(([a, b]) => L(a, b)), 0, 1.2, 0.9, 0.55, { solid: true });
      ISLANDS.forEach((i) => slab(sc, ellipse(i), 0, 1, 0.9, 0.55, { solid: true }));
      const [ox, oz] = L(18.69, 45.55);
      cyl(sc, ox, oz, 1.2, 6, 1.6, 1.6, 12, 1, { coral: true, layer: 2 });
    } };

    // the footer wordmark, set in the label face and drawn in squares, lit from above
    const WORDMARK = { edge: 0, parallax: false, pitch: (w) => (w < 640 ? 2.8 : w < 1100 ? 4.6 : 6), paint(mg, cg, W, H) {
      const fs = H * 1.02;
      mg.font = `700 ${fs}px "Anonymous Pro", monospace`;
      const tw = mg.measureText("legatech").width, caretW = fs * 0.5, gap = fs * 0.08;
      const scale = Math.min(1, (W * 0.98) / (tw + gap + caretW));
      mg.setTransform(scale, 0, 0, 1, 0, 0);
      const base = H * 0.76;
      const grad = mg.createLinearGradient(0, base - fs * 0.75, 0, base + fs * 0.22);
      grad.addColorStop(0, "rgba(255,255,255,.95)"); grad.addColorStop(0.75, "rgba(255,255,255,.55)"); grad.addColorStop(1, "rgba(255,255,255,.3)");
      mg.fillStyle = grad; mg.fillText("legatech", 0, base);
      mg.fillStyle = "rgba(255,255,255,.3)"; mg.fillRect(tw + gap, base - fs * 0.62, caretW, fs * 0.74);
      cg.setTransform(scale, 0, 0, 1, 0, 0);
      cg.fillStyle = "#f00"; cg.fillRect(tw + gap, base - fs * 0.62, caretW, fs * 0.74);
    } };


    /* --- tehnički crtež: isti prizori, ali u linijama umjesto u točkama --------
       Lica se slažu od najdaljeg prema najbližem, pune se bojom pozadine i
       obrubljuju tankom linijom, pa skriveni bridovi nestaju sami od sebe.     */
    function mountPlate(canvas, spec) {
      const ctx = canvas.getContext("2d");
      const scene = (() => { const sc = []; spec.scene(sc); return sc; })();
      const st = { w: 0, h: 0, yaw: 0, pitch3: 0, tYaw: 0, tPitch: 0, raf: 0, orbit: 0, shown: false, dirty: false, ready: false, prog: 1 };

      function measure() {
        const rect = canvas.getBoundingClientRect();
        if (rect.width < 10) return false;
        st.w = rect.width; st.h = rect.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(st.w * dpr); canvas.height = Math.round(st.h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return true;
      }

      // vidljiva lica, već poredana, plus okvir mjera oko samog predmeta
      function collect() {
        const C = camera({ ...spec.cam, zoom: (Number(canvas.dataset.zoom) || 1) * 0.92 }, st.w, st.h, st.yaw, st.pitch3);
        const items = [];
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        scene.forEach((it) => {
          if (it.shade || it.flat || (it.layer || 0) < 0) return;          // pod i sjena ne idu u crtež
          if (it.t === "f") {
            const ctr = it.pts.reduce((a, p) => [a[0] + p[0] / it.pts.length, a[1] + p[1] / it.pts.length, a[2] + p[2] / it.pts.length], [0, 0, 0]);
            if (dt(it.n, sub(C.eye, ctr)) <= 0) return;                     // stražnja lica otpadaju
            const pp = it.pts.map(C.proj);
            if (pp.some((p) => p[2] < 0.5)) return;
            const z = pp.reduce((a, p) => a + p[2], 0) / pp.length;
            pp.forEach((q) => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
            items.push({ f: true, z, pp, coral: !!it.coral, layer: it.layer || 0 });
          } else {
            for (let i = 0; i < it.pts.length - 1; i++) {
              const a = C.proj(it.pts[i]), b = C.proj(it.pts[i + 1]);
              if (a[2] < 0.5 || b[2] < 0.5) continue;
              items.push({ f: false, z: (a[2] + b[2]) / 2, a, b, coral: !!it.coral, layer: it.layer || 0 });
            }
          }
        });
        items.sort((p, q) => (p.layer - q.layer) || (q.z - p.z));
        return { items, box: [x0, y0, x1, y1] };
      }

      function draw(prog) {
        const { items, box } = collect();
        ctx.clearRect(0, 0, st.w, st.h);
        if (!items.length) return;
        // crtež se sam smjesti u sredinu plohe i ispuni je do ruba mjera
        const [bx0, by0, bx1, by1] = box;
        const bw = Math.max(1, bx1 - bx0), bh = Math.max(1, by1 - by0);
        const k = Math.min((st.w * 0.74) / bw, (st.h * 0.74) / bh);
        const tx = st.w / 2 - ((bx0 + bx1) / 2) * k, ty = st.h / 2 - ((by0 + by1) / 2) * k;
        ctx.save();
        ctx.translate(tx, ty); ctx.scale(k, k);
        ctx.lineJoin = "round"; ctx.lineCap = "round";
        const n = Math.round(items.length * Math.min(1, Math.max(0, prog)));
        for (let i = 0; i < n; i++) {
          const p = items[i];
          // zadnje nacrtano lice blijedi unutra, pa crtež ne iskače u koracima
          const fade = i > n - 10 ? Math.min(1, (n - i) / 10) : 1;
          ctx.strokeStyle = p.coral ? `rgba(${FLARE},${0.92 * fade})` : `rgba(${FG},${0.5 * fade})`;
          ctx.lineWidth = (p.coral ? 1.1 : 0.85) / k;   // vidljiva debljina ostaje ista bez obzira na uvećanje
          if (p.f) {
            ctx.fillStyle = BG;
            ctx.beginPath(); p.pp.forEach((q, i2) => (i2 ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath();
            ctx.fill(); ctx.stroke();
          } else {
            ctx.beginPath(); ctx.moveTo(p.a[0], p.a[1]); ctx.lineTo(p.b[0], p.b[1]); ctx.stroke();
          }
        }
        if (prog > 0.96) frame(box, k);
        ctx.restore();
      }

      // okvir mjera: isprekidane pomoćne crte sa zasjecima, kao na tehničkom crtežu
      function frame([x0, y0, x1, y1], k) {
        if (!isFinite(x0)) return;
        const pad = 22 / k, t = 5 / k;
        ctx.save();
        ctx.strokeStyle = `rgba(${FG},.26)`; ctx.lineWidth = 0.75 / k; ctx.setLineDash([]);
        const L = x0 - pad, B = y1 + pad;
        ctx.beginPath();                                   // lijeva mjera
        ctx.moveTo(L, y0); ctx.lineTo(L, y1);
        ctx.moveTo(L - t, y0); ctx.lineTo(L + t, y0);
        ctx.moveTo(L - t, y1); ctx.lineTo(L + t, y1);
        ctx.stroke();
        ctx.beginPath();                                   // donja mjera
        ctx.moveTo(x0, B); ctx.lineTo(x1, B);
        ctx.moveTo(x0, B - t); ctx.lineTo(x0, B + t);
        ctx.moveTo(x1, B - t); ctx.lineTo(x1, B + t);
        ctx.stroke();
        ctx.setLineDash([2 / k, 4 / k]); ctx.strokeStyle = `rgba(${FG},.16)`;
        ctx.beginPath();                                   // pomoćne crte do predmeta
        ctx.moveTo(L, y0); ctx.lineTo(x0, y0);
        ctx.moveTo(L, y1); ctx.lineTo(x0, y1);
        ctx.moveTo(x0, B); ctx.lineTo(x0, y1);
        ctx.moveTo(x1, B); ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.restore();
      }

      function play(animate) {
        cancelAnimationFrame(st.raf); cancelAnimationFrame(st.orbit); st.orbit = 0;
        if (!measure()) { st.dirty = true; return; }
        st.dirty = false; st.shown = true;
        if (!animate) { draw(1); st.ready = true; canvas.closest(".plate")?.classList.add("is-drawn"); return; }
        st.ready = false;
        let t0 = 0;
        const DUR = 1100;
        const step = (t) => {
          if (!t0) t0 = t;
          const e = Math.min(1, (t - t0) / DUR);
          draw(1 - Math.pow(1 - e, 3));                     // crta se brzo pa usporava
          if (e < 1) st.raf = requestAnimationFrame(step);
          else { st.ready = true; canvas.closest(".plate")?.classList.add("is-drawn"); }
        };
        st.raf = requestAnimationFrame(step);
      }

      function ease() {
        st.yaw += (st.tYaw - st.yaw) * 0.14; st.pitch3 += (st.tPitch - st.pitch3) * 0.14;
        draw(1);
        if (Math.abs(st.tYaw - st.yaw) > 0.05 || Math.abs(st.tPitch - st.pitch3) > 0.05) st.orbit = requestAnimationFrame(ease);
        else st.orbit = 0;
      }
      if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
        const zone = canvas.closest("[data-dots-zone]") || canvas;
        zone.addEventListener("pointermove", (e) => {
          const b = canvas.getBoundingClientRect();
          st.tYaw = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width * 0.7))) * 7;
          st.tPitch = -Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (b.height * 0.7))) * 3.5;
          if (st.ready && !st.orbit) st.orbit = requestAnimationFrame(ease);
        });
        zone.addEventListener("pointerleave", () => { st.tYaw = 0; st.tPitch = 0; if (st.ready && !st.orbit) st.orbit = requestAnimationFrame(ease); });
      }
      return { canvas, st, play };
    }

    const all = [];
    document.querySelectorAll("canvas[data-dots]").forEach((canvas) => {
      const key = canvas.dataset.dots;
      const spec = key === "wordmark" ? WORDMARK : SCENES[key];
      if (!spec || !canvas.getContext) return;
      all.push(mount(canvas, spec));
    });
    document.querySelectorAll("canvas[data-plate]").forEach((canvas) => {
      const spec = SCENES[canvas.dataset.plate];
      if (!spec || !canvas.getContext) return;
      all.push(mountPlate(canvas, spec));
    });
    const go = (r) => r.play(!reduceMotion);
    if ("IntersectionObserver" in window) {
      // each picture assembles the first time it comes into view (a hidden tab panel waits until it is opened)
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        const r = all.find((x) => x.canvas === e.target);
        if (!r || !e.isIntersecting) return;
        if (!r.st.shown) go(r); else if (r.st.dirty) r.play(false);
      }), { threshold: 0.2 });
      all.forEach((r) => io.observe(r.canvas));
    } else all.forEach((r) => r.play(false));
    const wordmark = all.find((r) => r.canvas.dataset.dots === "wordmark");
    if (wordmark && document.fonts) document.fonts.load('700 64px "Anonymous Pro"').then(() => { if (wordmark.st.shown) wordmark.play(false); });

    let rt = 0;
    const widths = new Map(all.map((r) => [r, r.canvas.getBoundingClientRect().width]));
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => all.forEach((r) => {
        const w = r.canvas.getBoundingClientRect().width;
        if (Math.abs(w - (widths.get(r) || 0)) < 2) return;
        widths.set(r, w);
        if (!r.st.shown) return;
        if (w < 10) r.st.dirty = true; else r.play(false);
      }), 200);
    });
    return all;
  })();

  /* ---------- Client ticker: duplicate the list so the loop is seamless ---------- */
  const ticker = document.querySelector("[data-ticker]");
  if (ticker && !reduceMotion) {
    const track = ticker.querySelector(".ticker__track");
    track.innerHTML += track.innerHTML;
    [...track.children].slice(track.children.length / 2).forEach((li) => li.setAttribute("aria-hidden", "true"));
    ticker.classList.add("is-moving");
    const pause = document.querySelector(".ticker__pause");
    if (pause) {
      pause.hidden = false;
      pause.addEventListener("click", () => {
        const on = pause.getAttribute("aria-pressed") !== "true";
        pause.setAttribute("aria-pressed", on ? "true" : "false");
        pause.textContent = on ? "pokreni" : "pauza";
        ticker.classList.toggle("is-paused", on);
      });
    }
  }

  /* ---------- Tabs (projects and services) ---------- */
  document.querySelectorAll("[data-tabs]").forEach((box) => {
    const tablist = box.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));

    let current = -1;
    const select = (index, focus, user = true) => {
      if (index === current && !focus) return;
      current = index;
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      if (focus) {
        const t = tabs[index];
        t.focus();
        if (t.offsetLeft < tablist.scrollLeft || t.offsetLeft + t.offsetWidth > tablist.scrollLeft + tablist.clientWidth) tablist.scrollLeft = t.offsetLeft - 16;
      }
      box.dispatchEvent(new CustomEvent("tabchange", { detail: { index, user } }));
    };
    box._select = select;
    box._tabs = tabs;

    tablist.hidden = false;
    box.classList.add("is-tabbed");
    panels.forEach((p) => p.setAttribute("tabindex", "0"));
    select(0, false, false);

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });
  });

  /* ---------- Work: on wide screens the editor holds still and scrolling opens the next file ---------- */
  const work = document.querySelector("[data-work]");
  const workBox = work && work.querySelector("[data-tabs]");
  if (work && workBox && workBox._tabs) {
    const tabs = workBox._tabs, n = tabs.length;
    const count = work.querySelector("[data-count]"), branch = work.querySelector("[data-branch]"), hint = work.querySelector("[data-hint]");
    const pad = (v) => String(v).padStart(2, "0");
    let index = 0;
    workBox.addEventListener("tabchange", (e) => {
      index = e.detail.index;
      count.textContent = `${pad(index + 1)} / ${pad(n)}`;
      branch.textContent = tabs[index].dataset.slug || "";
      // a file chosen by hand moves the page to that file's stretch of the scroll
      if (pinned && e.detail.user) {
        const range = work.offsetHeight - window.innerHeight;
        window.scrollTo({ top: work.offsetTop + (range * (index + 0.5)) / n, behavior: "instant" });
      }
    });
    const mq = window.matchMedia("(min-width: 1101px) and (min-height: 700px)");
    let pinned = false;
    const setPin = () => {
      pinned = mq.matches;
      work.classList.toggle("is-pinned", pinned);
      work.style.setProperty("--files", n);
      hint.textContent = pinned ? "pomaknite stranicu za sljedeću datoteku" : "odaberite datoteku";
    };
    const onScroll = () => {
      if (!pinned) return;
      const range = work.offsetHeight - window.innerHeight;
      const p = Math.min(0.999, Math.max(0, -work.getBoundingClientRect().top / Math.max(1, range)));
      const i = Math.floor(p * n);
      if (i !== index) workBox._select(i, false, false);
    };
    setPin();
    mq.addEventListener("change", setPin);
    let wt = false;
    window.addEventListener("scroll", () => { if (wt) return; wt = true; requestAnimationFrame(() => { wt = false; onScroll(); }); }, { passive: true });
  }

  /* ---------- Services: a category lights its tiles ---------- */
  const cats = document.querySelector("[data-cats]"), tileList = document.querySelector("[data-tiles]");
  if (cats && tileList) {
    const tiles = [...tileList.querySelectorAll(".tile")];
    const show = (cat) => {
      tileList.classList.toggle("is-filtering", !!cat);
      tiles.forEach((t) => t.classList.toggle("is-on", t.dataset.cat === cat));
    };
    cats.querySelectorAll("a").forEach((a) => {
      a.addEventListener("pointerenter", () => show(a.dataset.cat));
      a.addEventListener("focus", () => show(a.dataset.cat));
      a.addEventListener("pointerleave", () => show(null));
      a.addEventListener("blur", () => show(null));
    });
  }

  /* ---------- Testimonials: a deck of notes; drag the top one away or use the arrows ---------- */
  const stack = document.querySelector("[data-notes]");
  if (stack) {
    const notes = [...stack.querySelectorAll(".note")];
    const ctrl = document.querySelector(".notes__ctrl");
    if (notes.length > 1 && ctrl) {
      let order = notes.map((_, i) => i);
      const paint = () => order.forEach((n, pos) => {
        const el = notes[n];
        el.dataset.pos = String(Math.min(pos, 2));
        el.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
        el.style.transform = "";
      });
      const next = () => { order.push(order.shift()); paint(); };
      const prev = () => { order.unshift(order.pop()); paint(); };
      stack.classList.add("is-stacked");
      ctrl.hidden = false;
      paint();
      ctrl.querySelector("[data-next]").addEventListener("click", next);
      ctrl.querySelector("[data-prev]").addEventListener("click", prev);

      // drag: the top note follows the pointer; far enough and it goes to the back of the deck
      let drag = null;
      stack.addEventListener("pointerdown", (e) => {
        const el = e.target.closest(".note");
        if (!el || el.dataset.pos !== "0" || e.button > 0) return;
        drag = { el, x: e.clientX, y: e.clientY, dx: 0, dy: 0, id: e.pointerId };
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-drag");
      });
      stack.addEventListener("pointermove", (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y;
        drag.el.style.transform = `translate(${drag.dx}px, ${drag.dy * 0.4}px) rotate(${-1 + drag.dx / 22}deg)`;
      });
      const end = (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const { el, dx } = drag;
        drag = null;
        el.classList.remove("is-drag");
        if (Math.abs(dx) > 110) {
          if (reduceMotion) { next(); return; }
          el.style.transform = `translate(${Math.sign(dx) * 520}px, 40px) rotate(${Math.sign(dx) * 16}deg)`;
          el.style.opacity = "0";
          setTimeout(() => { el.style.opacity = ""; next(); }, 260);
        } else el.style.transform = "";
      };
      stack.addEventListener("pointerup", end);
      stack.addEventListener("pointercancel", end);
    }
  }

  /* ---------- Process: a calendar of squares that fills as the section scrolls past ---------- */
  const cal = document.querySelector("[data-cal]");
  if (cal) {
    const grid = cal.querySelector("[data-cal-grid]");
    const box = cal.querySelector("[data-tabs]");
    const dayEl = cal.querySelector("[data-cal-day]"), phaseEl = cal.querySelector("[data-cal-phase]"), dayWrap = cal.querySelector("[data-cal-daywrap]");
    const weeks = [...cal.querySelectorAll(".cal__weeks span")];
    // an example of a smaller site: phase per working day, then the "after" column
    const PHASES = [
      { name: "javite se", from: 0, to: 0, a: 0.32 },
      { name: "dogovor", from: 1, to: 3, a: 0.46 },
      { name: "izrada", from: 4, to: 21, a: 0.62 },
      { name: "objava", from: 22, to: 24, a: 0.92 },
      { name: "nakon objave", from: 25, to: 29, a: 0.24 },
    ];
    const LAST = 24, TOTAL = 30;
    const phaseOf = (d) => PHASES.findIndex((p) => d >= p.from && d <= p.to);
    const sq = [];
    for (let d = 0; d < TOTAL; d++) {
      const el = document.createElement("span");
      el.className = "cal__sq";
      const ph = phaseOf(d);
      if (ph >= 0) el.style.setProperty("--a", PHASES[ph].a);
      grid.appendChild(el);
      sq.push({ el, ph });
    }
    let shown = -1, focus = -1;
    const render = (upto) => {
      // upto: index of the newest filled day; days 25-29 are the "after" column
      sq.forEach((s, d) => {
        const on = s.ph >= 0 && d <= upto;
        s.el.classList.toggle("is-on", on);
        s.el.classList.toggle("is-head", on && d === upto);
        s.el.classList.toggle("is-dim", focus >= 0 && s.ph !== focus);
      });
      // after launch there is no day count: the status names the phase alone
      const ph = phaseOf(upto);
      dayWrap.hidden = upto > LAST;
      dayEl.textContent = String(Math.min(upto, LAST) + 1);
      phaseEl.textContent = ph >= 0 ? PHASES[ph].name : "objava";
      weeks.forEach((w, i) => w.classList.toggle("is-now", Math.floor(upto / 5) === i));
      return ph;
    };
    const fillTo = (p) => {
      // map scroll progress onto the filled days, skipping the empty week
      const order = sq.map((s, d) => d).filter((d) => sq[d].ph >= 0);
      const k = Math.max(0, Math.min(order.length - 1, Math.round(p * (order.length - 1))));
      const upto = order[k];
      if (upto === shown) return;
      shown = upto;
      const ph = render(upto);
      if (box && box._select && ph >= 0 && focus < 0) box._select(ph, false, false);
    };
    if (box) box.addEventListener("tabchange", (e) => {
      if (!e.detail.user) return;
      focus = e.detail.index;   // a step chosen by hand highlights its own squares
      render(shown);
    });
    const progress = () => {
      const r = cal.getBoundingClientRect(), vh = window.innerHeight;
      return Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.2)));
    };
    if (reduceMotion) { shown = TOTAL - 1; render(TOTAL - 1); }
    else {
      fillTo(progress());
      let ct = false;
      window.addEventListener("scroll", () => { if (ct) return; ct = true; requestAnimationFrame(() => { ct = false; if (focus < 0) fillTo(progress()); }); }, { passive: true });
      cal.addEventListener("pointerleave", () => { if (focus >= 0) { focus = -1; render(shown); fillTo(progress()); } });
    }
  }

  /* ---------- About: the paragraph lights up word by word as it is read ---------- */
  const reveal = document.querySelector("[data-reveal]");
  if (reveal && !reduceMotion) {
    const words = [];
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const parts = ch.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            const w = document.createElement("span");
            w.className = "w"; w.textContent = t;
            frag.appendChild(w); words.push(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && !ch.classList.contains("about__pill")) walk(ch);
      });
    };
    walk(reveal);
    reveal.classList.add("is-reveal");
    let lit = -1;
    const update = () => {
      const r = reveal.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height + vh * 0.35)));
      const k = Math.round(p * 1.15 * words.length);
      if (k === lit) return;
      lit = k;
      words.forEach((w, i) => w.classList.toggle("is-lit", i < k));
    };
    update();
    let rt2 = false;
    window.addEventListener("scroll", () => { if (rt2) return; rt2 = true; requestAnimationFrame(() => { rt2 = false; update(); }); }, { passive: true });
  }

  /* ---------- Enquiry form ---------- */
  const form = document.querySelector("[data-form]");
  if (form) {
    // Endpoint odbija obrazac poslan brže od 1,5 s, kao zaštitu od botova.
    const otvorenU = Date.now();
    const kratki = form.hasAttribute("data-form-short");
    const status = form.querySelector("[data-status]");
    const button = form.querySelector('button[type="submit"]');
    const label = button.querySelector("[data-label]");
    const fields = { ime: form.querySelector("#ime"), kontakt: form.querySelector("#kontakt-polje") };
    const setStatus = (text, state) => { status.textContent = text; if (state) status.dataset.state = state; else delete status.dataset.state; };
    const markField = (input, ok) => {
      const err = document.getElementById(input.getAttribute("aria-describedby"));
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      if (err) err.hidden = ok;
    };
    const nameOk = (v) => v.trim().length > 1;
    const emailOk = (v) => /@.+\./.test(v);
    const telefonOk = (v) => /^\+?[\d(). /-]+$/.test(v) && /^\d{8,15}$/.test(v.replace(/\D/g, ""));
    const contactOk = (v) => emailOk(v) || (kratki && telefonOk(v));
    const validate = () => {
      const a = nameOk(fields.ime.value), b = contactOk(fields.kontakt.value.trim());
      markField(fields.ime, a); markField(fields.kontakt, b);
      if (!a) fields.ime.focus(); else if (!b) fields.kontakt.focus();
      return a && b;
    };
    fields.ime.addEventListener("input", () => { if (fields.ime.getAttribute("aria-invalid") === "true" && nameOk(fields.ime.value)) markField(fields.ime, true); });
    fields.kontakt.addEventListener("input", () => { if (fields.kontakt.getAttribute("aria-invalid") === "true" && contactOk(fields.kontakt.value.trim())) markField(fields.kontakt, true); });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (button.disabled) return;
      setStatus("");
      if (!validate()) return;
      button.disabled = true; label.textContent = "Šaljem…";
      try {
        // /api/contact.php prima JSON s engleskim ključevima; FormData bi vratio 415.
        const polje = (n) => { const el = form.elements.namedItem(n); return el ? String(el.value || "").trim() : ""; };
        const paket = polje("paket");
        const opis = polje("poruka");
        const kontakt = polje("kontakt");
        const tijelo = kratki ? {
          form: "short",
          name: polje("ime"),
          email: emailOk(kontakt) ? kontakt : "",
          phone: telefonOk(kontakt) ? kontakt : "",
          services: new FormData(form).getAll("usluga[]"),
          deadline: polje("rok"),
          description: opis,
          website: polje("web"),
          formStartedAt: otvorenU,
        } : {
          name: polje("ime"),
          email: kontakt,
          company: polje("tvrtka"),
          service: polje("usluga"),
          budget: polje("budzet"),
          // Odabrani paket nema svoje polje na endpointu, pa ide uz opis.
          description: paket ? `[paket: ${paket}]\n\n${opis}` : opis,
          website: polje("web"),
          formStartedAt: otvorenU,
        };
        const response = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(tijelo),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.ok) {
          // Endpoint vraća poruke po polju (npr. opis kraći od 20 znakova).
          // Korisniku je korisnije vidjeti njih nego općenitu grešku.
          const prvaGreska = data.errors && typeof data.errors === "object"
            ? Object.values(data.errors)[0] : null;
          throw new Error(prvaGreska || data.message || "send");
        }
        form.reset();
        setStatus("Upit je poslan. Javit ću vam se što prije.", "ok");
        // Samo potvrda dostave, jer endpoint i za blokirani spam vraća ok: true.
        if (data.sent === true && form.hasAttribute("data-ga4-lead")) {
          document.dispatchEvent(new Event("legatech:upit-poslan"));
        }
      } catch (e) {
        const poruka = e && e.message && e.message !== "send"
          ? e.message
          : "Slanje nije uspjelo. Pokušajte ponovno ili me nazovite ili mi pošaljite poruku na WhatsApp.";
        setStatus(poruka, "error");
      } finally {
        button.disabled = false; label.textContent = label.dataset.label || "Pošalji upit";
      }
    });
    const params = new URLSearchParams(location.search);
    if (params.get("upit") === "poslan") setStatus("Upit je poslan. Javit ću vam se što prije.", "ok");
    if (params.get("upit") === "greska") setStatus("Slanje nije uspjelo. Pokušajte ponovno ili me nazovite.", "error");
  }

  /* ---------- Local clock (Osijek) ---------- */
  const clocks = document.querySelectorAll("[data-clock]");
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat("hr-HR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zagreb" });
    const tick = () => { const s = fmt.format(new Date()); clocks.forEach((c) => (c.textContent = s)); };
    tick(); setInterval(tick, 30000);
  }

  /* ---------- Mobile dock: hidden while the hero actions, the form or the direct contacts are on screen ---------- */
  const dock = document.querySelector(".dock");
  const targets = [document.querySelector(".hero__actions"), document.getElementById("kontakt")].filter(Boolean);
  if (dock && "IntersectionObserver" in window) {
    dock.dataset.hidden = "true";
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      dock.dataset.hidden = seen.size > 0 ? "true" : "false";
    }, { threshold: 0 });
    targets.forEach((t) => io.observe(t));
  }
})();

/* --- Privola za analitičke kolačiće --------------------------------------
   Google Analytics se ne učitava dok posjetitelj izričito ne prihvati.
   Odabir se pamti šest mjeseci; promjena verzije politike traži novi odabir. */
(() => {
  const dlg = document.querySelector("[data-privola]");
  if (!dlg) return;

  const IME = "legatech_consent";
  const VERZIJA = dlg.dataset.verzija || "1";
  const GA = dlg.dataset.ga || "";
  const POLA_GODINE = 60 * 60 * 24 * 183;

  const procitaj = () => {
    const m = document.cookie.match(new RegExp("(?:^|;\\s*)" + IME + "=([^;]*)"));
    if (!m) return null;
    try { return JSON.parse(decodeURIComponent(m[1])); } catch (e) { return null; }
  };

  const zapisi = (odabir) => {
    const v = encodeURIComponent(JSON.stringify({ v: VERZIJA, s: odabir, t: new Date().toISOString() }));
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = IME + "=" + v + "; max-age=" + POLA_GODINE + "; path=/; SameSite=Lax" + secure;
  };

  // Povlačenje privole briše dostupne first-party Analytics kolačiće.
  const obrisiAnalytics = () => {
    const host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach((c) => {
      const ime = c.split("=")[0].trim();
      if (!/^_ga/.test(ime)) return;
      [null, host, "." + host, location.hostname].forEach((d) => {
        document.cookie = ime + "=; max-age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  };

  let ucitan = false;
  const ucitajAnalytics = () => {
    if (ucitan || !GA) return;
    ucitan = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA, { anonymize_ip: true });
  };

  const otvori = () => { if (typeof dlg.showModal === "function" && !dlg.open) dlg.showModal(); else dlg.setAttribute("open", ""); };
  const zatvori = () => { if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open"); };

  const stanje = procitaj();
  if (stanje && stanje.v === VERZIJA) {
    if (stanje.s === "da") ucitajAnalytics();
  } else {
    otvori();
  }

  const veze = (sel, fn) => dlg.querySelectorAll(sel).forEach((b) => b.addEventListener("click", fn));
  document.addEventListener("legatech:upit-poslan", () => {
    const privola = procitaj();
    if (!ucitan || privola?.v !== VERZIJA || privola.s !== "da") return;
    window.gtag("event", "generate_lead", {
      send_to: GA,
      page_location: location.origin + location.pathname,
    });
  });
  veze("[data-prihvati]", () => { zapisi("da"); ucitajAnalytics(); zatvori(); });
  veze("[data-odbij]", () => { zapisi("ne"); obrisiAnalytics(); zatvori(); });
  veze("[data-zatvori]", zatvori);
  document.querySelectorAll("[data-postavke]").forEach((b) =>
    b.addEventListener("click", (e) => { e.preventDefault(); otvori(); })
  );
})();

/* --- Filtriranje vodiča po temi --- */
(() => {
  const kutija = document.querySelector("[data-teme]");
  if (!kutija) return;
  const stavke = [...document.querySelectorAll(".clanak")];
  const prazno = document.querySelector("[data-prazno]");

  kutija.addEventListener("click", (e) => {
    const gumb = e.target.closest("[data-tema]");
    if (!gumb) return;
    const tema = gumb.dataset.tema;
    kutija.querySelectorAll("[data-tema]").forEach((b) => b.classList.toggle("is-odabrana", b === gumb));
    let vidljivih = 0;
    stavke.forEach((s) => {
      const da = tema === "sve" || s.dataset.kategorija === tema;
      s.hidden = !da;
      if (da) vidljivih++;
    });
    if (prazno) prazno.hidden = vidljivih > 0;
  });
})();

/* ---------- "Smanji animacije": ručni odabir uz postavku sustava ---------- */
(() => {
  const KLJUC = "legatech_animacije";
  const html = document.documentElement;
  const gumbi = document.querySelectorAll("[data-smanji]");
  if (!gumbi.length) return;

  const citaj = () => { try { return localStorage.getItem(KLJUC) || ""; } catch (e) { return ""; } };
  const sustav = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Prekidač može samo dodatno smanjiti kretanje; postavku sustava nikad ne nadjačava.
  const manje = () => citaj() === "manje" || sustav();

  const oznaci = () => {
    const m = manje();
    gumbi.forEach((g) => {
      g.setAttribute("aria-pressed", String(m));
      const t = g.querySelector("[data-smanji-tekst]");
      if (t) t.textContent = m ? "Animacije su smanjene" : "Smanji animacije";
      if (sustav()) {
        g.disabled = true;
        g.title = "Vaš uređaj već traži smanjeno kretanje.";
      }
    });
  };
  oznaci();

  gumbi.forEach((g) => g.addEventListener("click", () => {
    if (sustav()) return;
    const ukljuci = citaj() !== "manje";
    try { ukljuci ? localStorage.setItem(KLJUC, "manje") : localStorage.removeItem(KLJUC); } catch (e) {}
    if (ukljuci) html.dataset.animacije = "manje"; else delete html.dataset.animacije;
    oznaci();
    // Canvas prikazi pokreću se pri učitavanju, pa ih ponovno učitavanje zaustavlja odmah.
    location.reload();
  }));
})();

/* ---------- Izbornik na tabletu i mobitelu ---------- */
/* <dialog> donosi zamku fokusa, Escape i inertnu pozadinu bez dodatnog koda. */
(() => {
  const gumb = document.querySelector("[data-meni]");
  const panel = document.querySelector("[data-meni-panel]");
  if (!gumb || !panel || typeof panel.showModal !== "function") return;

  const zatvori = () => { if (panel.open) panel.close(); };

  gumb.addEventListener("click", () => {
    if (panel.open) { zatvori(); return; }
    panel.showModal();
    gumb.setAttribute("aria-expanded", "true");
  });

  // Nakon zatvaranja fokus se vraća na gumb, kako god je izbornik zatvoren.
  panel.addEventListener("close", () => {
    gumb.setAttribute("aria-expanded", "false");
    gumb.focus();
  });

  panel.querySelectorAll("[data-meni-zatvori], a[href]").forEach((el) =>
    el.addEventListener("click", zatvori));

  // Klik na zatamnjenu pozadinu zatvara izbornik.
  panel.addEventListener("click", (e) => { if (e.target === panel) zatvori(); });

  // Iznad 900px vraća se vodoravna navigacija, pa izbornik nema smisla držati otvorenim.
  const siroko = window.matchMedia("(min-width: 901px)");
  siroko.addEventListener("change", (e) => { if (e.matches) zatvori(); });
})();
