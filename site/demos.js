// Live demos + playground for the motion-primitives site.
// Everything below runs on the real library (window.Motion) — the same code
// that renders the MP4s — driven by a virtual frame counter at 30fps.
(function () {
  const M = window.Motion;
  if (!M) return;
  const INK = '#33302B';
  const C = { orange: '#FF8A4C', blue: '#3FB6FF', green: '#4ED06A', yellow: '#FFD93D', purple: '#C792EA', pink: '#FF6B81' };
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const runners = []; // {stage, cycle, draw(f) -> html}
  let lastF = 0; // latest virtual frame, for hover-replay (v0.61)
  const visibility = new Map(); // inner stage -> on screen?
  function apply(r, f) { r.stage.innerHTML = r.draw(((f % r.cycle) + r.cycle) % r.cycle); if (window.Motion && window.Motion.liquidMetalDraw) window.Motion.liquidMetalDraw(r.stage); }
  function addRunner(stage, cycle, draw) {
    const r = { stage, cycle, draw, t0: 0 };
    runners.push(r);
    apply(r, reduced ? Math.floor(cycle * 0.45) : 0);
    return r;
  }
  // Fixed-coordinate stage that scales to its container (mobile-safe) and
  // reports on-screen visibility so off-screen demos stop redrawing.
  function makeStage(outer, baseW, baseH) {
    const inner = document.createElement('div');
    inner.style.cssText = 'position:absolute;left:0;top:0;width:' + baseW + 'px;height:' + baseH +
      'px;transform-origin:0 0;overflow:hidden;';
    outer.insertBefore(inner, outer.firstChild); // stay under overlays like the code bar
    const fit = () => {
      const s = outer.clientWidth / baseW;
      inner.style.transform = 'scale(' + s + ')';
      outer.style.height = (baseH * s) + 'px';
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(outer);
    visibility.set(inner, true);
    if (window.IntersectionObserver) {
      new IntersectionObserver((es) => {
        es.forEach((e) => visibility.set(inner, e.isIntersecting));
      }, { rootMargin: '80px' }).observe(outer);
    }
    return inner;
  }

  // ---------- gallery demos (stage coordinate space: 560 x 260) ----------
  const W = 560, H = 260, CX = W / 2, CY = H / 2;
  const demos = [
    {
      name: 'pop', desc: 'Springy scale-in with physical overshoot.',
      code: 'M.pop(frame, { at: 10, stiffness: 120, damping: 11 })', cycle: 95,
      draw(f) {
        const s = M.pop(f, { at: 10, stiffness: 120, damping: 11 });
        return M.dot({ x: CX, y: CY, r: 62, color: C.orange, scale: Math.max(s, 0.001), candy: true });
      },
    },
    {
      name: 'fadeUp', desc: 'Fade + rise entrance, as a style string for any element.',
      code: "style = M.fadeUp(frame, { at: 8, dur: 22, dist: 52 })", cycle: 100,
      draw(f) {
        const st = M.fadeUp(f, { at: 8, dur: 22, dist: 52 });
        return '<div style="position:absolute;left:' + (CX - 130) + 'px;top:' + (CY - 42) + 'px;width:260px;' +
          'padding:24px 0;text-align:center;background:#fff;border:2px solid #EFE6D4;border-radius:16px;' +
          'font:700 24px sans-serif;color:' + INK + ';' + st + '">Hello, motion</div>';
      },
    },
    {
      name: 'pulse + targetSlot', desc: 'A breathing dashed slot that begs to be filled — then is.',
      code: 'M.targetSlot(frame, { r: 46, color }) · M.pulse(frame)', cycle: 130,
      draw(f) {
        if (f < 78) return M.targetSlot(f, { x: CX, y: CY, r: 46, color: C.blue });
        const s = M.pop(f, { at: 78, stiffness: 140, damping: 10 });
        return M.dot({ x: CX, y: CY, r: 46, color: C.blue, scale: Math.max(s, 0.001), candy: true }) +
          M.ripple(f, { x: CX, y: CY, at: 84, color: C.blue });
      },
    },
    {
      name: 'countUp', desc: 'Integer count-up for scores, totals and step counters.',
      code: 'M.countUp(frame, { at: 6, dur: 70, to: 100 })', cycle: 110,
      draw(f) {
        const n = M.countUp(f, { at: 6, dur: 70, from: 0, to: 100 });
        return '<div style="position:absolute;left:0;right:0;top:64px;text-align:center;">' +
          '<span style="font:800 120px sans-serif;color:' + C.purple + ';">' + n + '</span></div>';
      },
    },
    {
      name: 'stagger', desc: 'One delay helper turns a loop into a choreographed group entrance.',
      code: 'M.pop(frame, { at: M.stagger(i, { each: 9 }) })', cycle: 105,
      draw(f) {
        const cols = [C.orange, C.blue, C.green, C.yellow, C.purple, C.pink];
        let s = '';
        for (let i = 0; i < 6; i++) {
          const v = M.pop(f, { at: M.stagger(i, { base: 6, each: 9 }), stiffness: 130, damping: 10 });
          s += M.dot({ x: 88 + i * 78, y: CY, r: 34, color: cols[i], scale: Math.max(v, 0.001), candy: true });
        }
        return s;
      },
    },
    {
      name: 'fly + trail', desc: 'Eased arc flight between two points, with ghost trail positions.',
      code: 'M.fly(frame, { from, to, arc: 130 }) · M.trail(frame, …)', cycle: 115,
      draw(f) {
        const o = { at: 8, dur: 80, from: { x: 70, y: 205 }, to: { x: 490, y: 205 }, arc: 130 };
        let s = '';
        for (const t of M.trail(f, o)) s += M.dot({ x: t.x, y: t.y, r: 30, color: C.blue, scale: t.scale, opacity: t.opacity });
        const p = M.fly(f, o);
        return s + M.dot({ x: p.x, y: p.y, r: 32, color: C.blue, candy: true, glow: true });
      },
    },
    {
      name: 'smear', desc: 'Motion blur that follows velocity: the top ball flies bare, the bottom one smears — same speed.',
      code: 'M.smear(frame, { from, to, span: TUNE.blur })', cycle: 100,
      draw(f) {
        // TUNE — this card's knobs in one place (the six-knobs convention).
        const TUNE = { spacing: 420, blur: 6, dur: 38, at: 6 };
        const o = { at: TUNE.at, dur: TUNE.dur, from: { x: 70, y: 0 }, to: { x: 70 + TUNE.spacing, y: 0 }, arc: 0 };
        const label = (y, t) => '<div style="position:absolute;left:24px;top:' + y + 'px;font:600 12px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.08em;">' + t + '</div>';
        let s = label(26, 'NO BLUR') + label(140, 'SMEAR');
        const p1 = M.fly(f, { ...o, from: { ...o.from, y: 78 }, to: { ...o.to, y: 78 } });
        s += M.dot({ x: p1.x, y: p1.y, r: 26, color: C.pink, candy: true });
        const o2 = { ...o, from: { ...o.from, y: 192 }, to: { ...o.to, y: 192 } };
        for (const g of M.smear(f, { ...o2, span: TUNE.blur })) {
          s += M.dot({ x: g.x, y: g.y, r: 26, color: C.pink, scale: g.scale, opacity: g.opacity });
        }
        const p2 = M.fly(f, o2);
        return s + M.dot({ x: p2.x, y: p2.y, r: 26, color: C.pink, candy: true, glow: true });
      },
    },
    {
      name: 'counterRoll', desc: 'Odometer roll: every column spins forward and settles in a leftward cascade.',
      code: 'M.counterRoll(frame, { from: 0, to: 8848 })', cycle: 160,
      draw(f) {
        return '<div style="position:absolute;left:0;right:0;top:74px;text-align:center;">' +
          M.counterRoll(f, { at: 12, dur: 74, stagger: 5, from: 0, to: 8848, size: 74, color: INK }) +
          '<div style="margin-top:14px;font:600 13px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.22em;">METERS ABOVE SEA LEVEL</div></div>';
      },
    },
    {
      name: 'drawText', desc: 'Handwriting stroke text: the outlines draw themselves, then the fill settles in.',
      code: 'M.drawText(frame, { text: "Draw it." })', cycle: 170,
      draw(f) {
        return '<div style="position:absolute;inset:0;">' +
          M.drawText(f, { text: 'Draw it.', at: 14, dur: 84, size: 92, x: 280, y: 128, color: INK }) +
          '<div style="position:absolute;left:0;right:0;top:168px;text-align:center;font:600 13px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.22em;">ANY SCRIPT THE FONT COVERS</div></div>';
      },
    },
    {
      name: 'particleField', desc: 'Ambient particle layer — stars, dust, snow — pure atmosphere behind any scene.',
      code: 'M.particleField(frame, { mode: "snow" })', cycle: 220,
      draw(f) {
        return '<div style="position:absolute;inset:0;background:linear-gradient(170deg,#171233,#0B0916);">' +
          M.particleField(f, { n: 52, w: 560, h: 260, mode: 'snow', color: '#EAF2FF', rMin: 1.2, rMax: 3.2 }) +
          '<div style="position:absolute;left:0;right:0;top:196px;text-align:center;font:600 13px ui-monospace,Menlo,monospace;color:#9FB4D8;letter-spacing:.22em;">FIRST SNOW</div></div>';
      },
    },
    {
      name: 'morphShape', desc: 'Shape-to-shape morph — circle, star, heart — resampled and interpolated point by point.',
      code: 'M.morphShape(frame, { from: "circle", to: "heart" })', cycle: 180,
      draw(f) {
        let args;
        if (f < 60) args = { from: 'circle', to: 'star', at: 12, dur: 36 };
        else if (f < 120) args = { from: 'star', to: 'heart', at: 72, dur: 36 };
        else args = { from: 'heart', to: 'circle', at: 132, dur: 36 };
        return M.morphShape(f, { ...args, size: 78, x: 280, y: 116, color: C.orange }) +
          '<div style="position:absolute;left:0;right:0;top:214px;text-align:center;font:600 13px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.22em;">CIRCLE → STAR → HEART</div>';
      },
    },
    {
      name: 'glitch', desc: 'RGB-split glitch transition — sliced, channel-shifted, gone in half a second.',
      code: 'M.glitch(frame, { html })', cycle: 110,
      draw(f) {
        const html = '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 74px sans-serif;color:#F2EFE9;letter-spacing:.04em;">SIGNAL</div>';
        return '<div style="position:absolute;inset:0;background:#14101F;">' +
          M.glitch(f, { at: 30, dur: 18, html, amount: 16, blend: 'screen' }) + '</div>';
      },
    },
    {
      name: 'beatGrid', desc: 'BPM grid: a pulse on every beat and the frame numbers an SFX score needs.',
      code: 'M.beatGrid(frame, { bpm: 132 })', cycle: 218,
      draw(f) {
        const b = M.beatGrid(f, { bpm: 132, fps: 60 });
        const dots = [0, 1, 2, 3].map((i) =>
          '<span style="display:inline-block;width:13px;height:13px;border-radius:50%;margin:0 7px;background:' +
          (i === b.inBar ? C.orange : '#D8CFBB') + ';"></span>').join('');
        return '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;">' +
          '<div style="width:104px;height:104px;border-radius:50%;background:' + C.pink + ';transform:scale(' + (1 + 0.3 * b.pulse).toFixed(3) + ');"></div>' +
          '<div>' + dots + '</div>' +
          '<div style="font:600 13px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.22em;">132 BPM · BAR ' + (b.bar % 2 + 1) + '</div></div>';
      },
    },
    {
      name: 'morphPoly', desc: 'Morph between two raw polygon point sets — the engine behind morphShape, unboxed.',
      code: 'M.morphPoly(frame, { from: penta, to: house })', cycle: 150,
      draw(f) {
        const penta = [0, 1, 2, 3, 4].map((k) => {
          const a = (-90 + k * 72) * Math.PI / 180;
          return [Math.cos(a) * 82, Math.sin(a) * 82];
        });
        const house = [[0, -72], [58, -18], [58, 62], [-58, 62], [-58, -18]];
        const go = f < 75;
        return M.morphPoly(f, {
          from: go ? penta : house, to: go ? house : penta,
          at: go ? 14 : 89, dur: 44, x: 280, y: 122, color: C.blue,
        }) + '<div style="position:absolute;left:0;right:0;top:216px;text-align:center;font:600 13px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.22em;">PENTAGON ⇄ HOUSE</div>';
      },
    },
    {
      name: 'parallax', desc: 'One camera move, felt at four depths — near paper layers travel faster than far ones.',
      code: 'M.parallax(frame, keys, depth, stage)', cycle: 220,
      draw(f) {
        const keys = [{ f: 0, x: 280, y: 130, z: 1 }, { f: 110, x: 450, y: 130, z: 1 }, { f: 220, x: 280, y: 130, z: 1 }];
        const st = { w: 560, h: 260 };
        const L = (d, inner) => '<div style="position:absolute;inset:0;transform:' + M.parallax(f, keys, d, st) + '">' + inner + '</div>';
        const svg = (body) => '<svg style="position:absolute;left:-280px;top:0;" width="1120" height="260" viewBox="0 0 1120 260">' + body + '</svg>';
        const sun = '<div style="position:absolute;left:452px;top:24px;width:44px;height:44px;border-radius:50%;background:#F5C93F;"></div>';
        const far = svg('<path d="M0 190 L120 90 L260 190 L400 70 L540 190 L680 100 L820 190 L950 80 L1120 190 L1120 260 L0 260 Z" fill="#B9CFE4"/>');
        const mid = svg('<path d="M0 215 Q 180 160 360 210 T 720 205 T 1120 200 L1120 260 L0 260 Z" fill="#7FA36B"/>');
        const near = svg('<path d="M0 238 Q 280 218 560 236 T 1120 232 L1120 260 L0 260 Z" fill="#2F5233"/><path d="M180 236 l16 -44 l16 44 Z" fill="#26512B"/><path d="M760 240 l14 -38 l14 38 Z" fill="#26512B"/><path d="M980 238 l16 -44 l16 44 Z" fill="#26512B"/>');
        return '<div style="position:absolute;inset:0;background:#FBF3DF;overflow:hidden;">' +
          L(0, sun) + L(0.25, far) + L(0.55, mid) + L(1, near) +
          '<div style="position:absolute;left:0;right:0;top:14px;text-align:center;font:600 13px ui-monospace,Menlo,monospace;color:#8A7D68;letter-spacing:.22em;">ONE CAMERA · FOUR DEPTHS</div></div>';
      },
    },
    {
      name: 'splitText', desc: 'Split-text entrance: every character lands on its own stagger — rise, pop, fade.',
      code: 'M.splitText(frame, { text: "Split Text" })', cycle: 170,
      draw(f) {
        return M.splitText(f, { text: 'Split Text', at: 8, dur: 13, stagger: 3, size: 63, x: 280, y: 92, color: INK }) +
          M.splitText(f, { text: 'one letter at a time', at: 36, dur: 12, stagger: 2, size: 27, mode: 'pop', x: 280, y: 172, color: C.pink, weight: 700 });
      },
    },
    {
      name: 'wipeReveal', desc: 'Directional clip-path wipe: reveals any HTML in place — content lands, never slides.',
      code: 'M.wipeReveal(frame, { html, dir: "right" })', cycle: 170,
      draw(f) {
        const panel = '<div style="position:absolute;left:70px;top:40px;width:420px;height:100px;border-radius:18px;background:#2F6DB3;color:#fff;font:800 41px sans-serif;display:flex;align-items:center;justify-content:center;">WIPE REVEAL</div>';
        const sub = '<div style="position:absolute;left:0;right:0;top:168px;text-align:center;font:700 24px sans-serif;color:' + INK + ';">content lands, no slide</div>';
        return M.wipeReveal(f, { html: panel, at: 10, dur: 26 }) +
          M.wipeReveal(f, { html: sub, at: 46, dur: 22, dir: 'left' });
      },
    },
    {
      name: 'confetti', desc: 'Confetti cannon: seeded paper bits burst up, tumble, and fall under gravity.',
      code: 'M.confetti(frame, { x, y, seed })', cycle: 190,
      draw(f) {
        const cyc = f % 190;
        return M.splitText(cyc, { text: 'Ship it!', at: 4, dur: 12, stagger: 3, size: 58, x: 280, y: 74, color: INK }) +
          M.confetti(cyc, { at: 12, n: 42, x: 120, y: 212, seed: 3, power: 11 }) +
          M.confetti(cyc, { at: 24, n: 42, x: 440, y: 212, seed: 9, power: 11 });
      },
    },
    {
      name: 'cursor', desc: 'Animated mouse cursor: keyframed travel, click dip, expanding ring — for UI demos.',
      code: 'M.cursor(frame, { path, clicks })', cycle: 190,
      draw(f) {
        const done = f >= 62;
        const ui = '<div style="position:absolute;left:80px;top:24px;width:400px;height:172px;border-radius:14px;background:#fff;box-shadow:0 10px 30px rgba(38,34,31,.16);">' +
          '<div style="height:26px;border-radius:14px 14px 0 0;background:#E9E2D2;"></div>' +
          '<div style="position:absolute;left:118px;top:76px;width:164px;height:52px;border-radius:12px;background:' + (done ? '#39D98A' : '#2F6DB3') +
          ';color:#fff;font:800 22px sans-serif;display:flex;align-items:center;justify-content:center;">' + (done ? 'Done ✓' : 'Click me') + '</div></div>';
        return ui + M.cursor(f, {
          path: [{ f: 0, x: 36, y: 196 }, { f: 44, x: 268, y: 108 }, { f: 120, x: 268, y: 108 }, { f: 165, x: 516, y: 190 }],
          clicks: [62], size: 26,
        });
      },
    },
    {
      name: 'isoBox', desc: 'Isometric solids kit: boxes, cylinders & wedges on one fixed camera, face-shaded, sorted back to front.',
      code: 'M.isoBox({ w, d, h }) · M.isoCylinder({ r, h }) · M.isoWedge({ len, h })', cycle: 200,
      draw(f) {
        const base = { unit: 30, ox: 280, oy: 122 };
        const drop = (at, dur) => { const p = Math.min(Math.max((f - at) / dur, 0), 1); return Math.pow(1 - p, 3) * 3.2; }; // high above rest, settles in
        const parts = [
          { x: -2.4, y: -1.6, html: M.isoBox({ ...base, x: -2.4, y: -1.6, z: drop(0, 16), w: 4.8, d: 3.2, h: 0.35, color: '#3E4C63' }) },
          { x: -1.5, y: -0.7, html: M.isoCylinder({ ...base, x: -1.5, y: -0.7, z: 0.35 + drop(14, 16), r: 0.42, h: 1.5, color: '#8A93A6' }) },
          { x: 0.4, y: -1.2, html: M.isoBox({ ...base, x: 0.4, y: -1.2, z: 0.35 + drop(28, 16), w: 1.7, d: 2.2, h: 1.05, color: '#5B7BA5' }) },
          { x: 1.2, y: 0.4, html: M.isoCylinder({ ...base, x: 1.2, y: 0.4, z: 0.35 + drop(42, 16), r: 0.5, h: 0.5, color: '#FF8A4C' }) },
          { x: -1.9, y: 0.55, html: M.isoWedge({ ...base, x: -1.9, y: 0.55, z: 0.35 + drop(56, 16), len: 1.5, d: 1.0, h: 0.5, color: '#7A8699' }) },
        ];
        parts.push({ x: 2.0, y: 1.15, html: M.isoGear({ ...base, x: 2.0, y: 1.15, z: 0.35, r: 0.52, h: 0.3, teeth: 9, rot: f * 0.03, color: '#B08D57' }) });
        parts.push({ x: 0.35, y: 1.15, html: M.isoCone({ ...base, x: 0.35, y: 1.15, z: 0.35, r: 0.32, h: 0.85, color: '#C96F4A' }) });
        parts.push({ x: 1.0, y: -0.2, z: 1.4, html: M.isoBolt({ ...base, x: 1.0, y: -0.2, z: 1.4, r: 0.3, headH: 0.22, shaftH: 0.3, color: '#B9C2D0' }) });
        if (f > 64) { // the pipe run goes on last, floating down onto its ports
          const lift = drop(72, 14) * 0.5;
          parts.push({ x: 9, y: 9, html: M.isoPipe({ ...base, r: 0.13, color: '#9AA7BD', path: [
            [-1.5, -0.7, 1.85 + lift], [-1.5, -0.7, 2.35 + lift], [1.25, -0.1, 2.35 + lift], [1.25, -0.1, 1.4 + lift]] }) });
        }
        return M.isoSort(parts);
      },
    },
    {
      name: 'orbit', desc: 'Orbit pose helper: elliptical squash + depth scaling — satellites, loaders, orbiting badges.',
      code: 'const p = M.orbit(frame, { cx, cy, r, speed, squash, depth })', cycle: 200,
      draw(f) {
        const cx = 280, cy = 110;
        const moon = M.orbit(f, { cx, cy, r: 118, speed: 0.045, squash: 0.42, depth: true });
        const sat = M.orbit(f, { cx, cy, r: 60, speed: -0.075, phase: 2.1 });
        const ball = (p, r, color, s) =>
          '<div style="position:absolute;left:' + (p.x - r).toFixed(1) + 'px;top:' + (p.y - r).toFixed(1) +
          'px;width:' + r * 2 + 'px;height:' + r * 2 + 'px;border-radius:50%;background:' + color +
          ';transform:scale(' + (s || 1).toFixed(3) + ');"></div>';
        const ring = '<svg style="position:absolute;left:0;top:0;" width="560" height="220"><ellipse cx="280" cy="110" rx="118" ry="49.6" fill="none" stroke="#3A4152" stroke-width="1.5" stroke-dasharray="3 6"/></svg>';
        const planet = ball({ x: cx, y: cy }, 25, '#5B7BA5');
        const moonEl = ball(moon, 12, '#FF8A4C', moon.scale);
        const satEl = ball(sat, 6, '#E8E4DA');
        return ring + (Math.sin(moon.angle) < 0 ? moonEl + planet : planet + moonEl) + satEl;
      },
    },
    {
      name: 'swing', desc: 'Pendulum swing for hanging signs and mobiles — optional decay settles it to rest.',
      code: "transform: M.swing(frame, { maxDeg, period, decay })", cycle: 220,
      draw(f) {
        const t = M.swing(f, { maxDeg: 17, period: 74, decay: 0.0016 });
        return '<div style="position:absolute;left:232px;top:18px;width:96px;transform-origin:50% 0;transform:' + t + '">' +
          '<div style="width:3px;height:52px;background:#8A93A6;margin:0 auto;"></div>' +
          '<div style="background:#FF8A4C;color:#1C1A17;font:700 21px system-ui;text-align:center;padding:10px 0;border-radius:10px;letter-spacing:2px;">OPEN</div></div>' +
          '<div style="position:absolute;left:272px;top:12px;width:16px;height:16px;border-radius:50%;background:#E8E4DA;"></div>';
      },
    },
    {
      name: 'marquee', desc: 'Seamless infinite ticker — one unit of content, repeated and wrapped modulo its width.',
      code: 'M.marquee(frame, { content, unit, width, speed })', cycle: 200,
      draw(f) {
        const unitHtml = '<div style="font:700 20px system-ui;color:#E8E4DA;white-space:nowrap;padding:10px 0;">MOTION <span style="color:#FF8A4C;">✦</span> ISO KIT <span style="color:#FF8A4C;">✦</span> SFX <span style="color:#FF8A4C;">✦</span>&nbsp;</div>';
        return '<div style="position:absolute;left:0;top:86px;width:560px;border-top:1.5px solid #3A4152;border-bottom:1.5px solid #3A4152;">' +
          M.marquee(f, { content: unitHtml, unit: 306, width: 560, speed: 2.4 }) + '</div>';
      },
    },
    {
      name: 'marchingAnts', desc: 'The editor selection outline — dashes crawl around the region you mean.',
      code: 'M.marchingAnts(frame, { x, y, w, h })', cycle: 160,
      draw(f) {
        const bar = (top, w, c) => '<div style="position:absolute;left:176px;top:' + top + 'px;width:' + w + 'px;height:13px;border-radius:4px;background:' + c + ';"></div>';
        return bar(62, 208, '#3E4C63') + bar(90, 150, '#2C3547') + bar(118, 178, '#2C3547') +
          M.marchingAnts(f, { x: 160, y: 46, w: 240, h: 106, r: 10, color: '#FF8A4C', width: 2.5 }) +
          '<div style="position:absolute;left:176px;top:160px;font:600 13px system-ui;color:#8A93A6;">selected region</div>';
      },
    },
    {
      name: 'highlightBox', desc: 'A hand-drawn box sketches itself around the part that matters.',
      code: 'M.highlightBox(frame, { x, y, w, h, at, dur })', cycle: 170,
      draw(f) {
        const lf = f % 170;
        const phrase = (lf >= 34) ? '#FF8A4C' : '#E8E4DA';
        return '<div style="position:absolute;left:110px;top:88px;font:600 25px system-ui;color:#E8E4DA;">the one number that <span style="color:' + phrase + ';">actually matters</span></div>' +
          M.highlightBox(lf, { x: 350, y: 84, w: 208, h: 32, at: 12, dur: 20, seed: 7 });
      },
    },
    {
      name: 'waveLine', desc: 'Scrolling sine wave — voice, signal and divider duty, with a centre-swell taper.',
      code: 'M.waveLine(frame, { x, y, w, amp, wl, taper })', cycle: 200,
      draw(f) {
        const amp = 13 + 9 * Math.sin(f * 0.09);
        return '<div style="position:absolute;left:130px;top:52px;font:700 13px system-ui;letter-spacing:3px;color:#8A93A6;">SIGNAL</div>' +
          M.waveLine(f, { x: 130, y: 118, w: 300, amp, wl: 76, speed: 0.22, taper: 0.65, color: '#5B7BA5', width: 3.5 });
      },
    },
    {
      name: 'spotlight', desc: 'One lit hole in a dimmed stage, travelling exhibit to exhibit.',
      code: 'M.spotlight(frame, { keys: [{ f, x, y }], r })', cycle: 240,
      draw(f) {
        const exhibit = (x, label) =>
          '<div style="position:absolute;left:' + (x - 26) + 'px;top:84px;width:52px;height:52px;border-radius:14px;background:#2C3547;"></div>' +
          '<div style="position:absolute;left:' + (x - 40) + 'px;top:146px;width:80px;text-align:center;font:600 12px system-ui;color:#C9CFDA;">' + label + '</div>';
        const keys = [
          { f: 0, x: 110, y: 110 }, { f: 40, x: 110, y: 110 }, { f: 80, x: 280, y: 110 },
          { f: 120, x: 280, y: 110 }, { f: 160, x: 450, y: 110 }, { f: 200, x: 450, y: 110 }, { f: 240, x: 110, y: 110 },
        ];
        return exhibit(110, 'EXPLODE') + exhibit(280, 'ASSEMBLE') + exhibit(450, 'SHIP') +
          M.spotlight(f % 240, { keys, r: 62, feather: 46, alpha: 0.82 });
      },
    },
    {
      name: 'noiseGlow', desc: 'Boiling light — value-noise breathes the glow while sparkles burst where it is hottest.',
      code: 'M.noiseGlow(frame, { x, y, r, color })', cycle: 240,
      draw(f) {
        const orb = '<div style="position:absolute;left:252px;top:78px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 42% 38%,#FFF3D6,#FFC46B 55%,#E08E2B);"></div>' +
          '<div style="position:absolute;left:266px;top:134px;width:28px;height:8px;border-radius:4px;background:#3A3F52;"></div>' +
          '<div style="position:absolute;left:0;right:0;top:158px;text-align:center;font:600 12px system-ui;color:#C9CFDA;">LANTERN — the flame never sits still</div>';
        return orb + M.noiseGlow(f % 240, { x: 280, y: 106, r: 118, seed: 2 });
      },
    },
    {
      name: 'relay', desc: 'Swiss relay — one red hero persists across every cut, keyframed pose to pose on the beat.',
      code: 'M.relay(frame, { keys: [{ at, x, y, w, h }] })', cycle: 240,
      draw(f) {
        const lf = f % 240;
        const hero = M.relay(lf, { keys: [
          { at: 0, x: 424, y: 24, w: 84, h: 84 },
          { at: 60, x: 36, y: 224, w: 336, h: 40 },
          { at: 120, x: 36, y: 52, w: 148, h: 148 },
          { at: 180, x: 456, y: 40, w: 68, h: 204 },
          { at: 240, x: 424, y: 24, w: 84, h: 84 },
        ] });
        const titles = ['Swiss Style', 'One red hero.', 'No rounded corners.', 'Every cut on a beat.'];
        const scene = Math.min(3, Math.floor(lf / 60));
        return '<div style="position:absolute;inset:0;background:#F5F4F0;"></div>' +
          '<div style="position:absolute;left:36px;top:26px;font:600 12px system-ui;color:#7A7A78;letter-spacing:3px;">0' + (scene + 1) + ' · RELAY</div>' +
          '<div style="position:absolute;left:36px;top:274px;font:800 26px/1.05 system-ui;color:#111111;letter-spacing:-1px;">' + titles[scene] + '</div>' +
          '<div style="position:absolute;left:' + hero.x.toFixed(1) + 'px;top:' + hero.y.toFixed(1) + 'px;width:' + hero.w.toFixed(1) + 'px;height:' + hero.h.toFixed(1) + 'px;background:#E30613;"></div>';
      },
    },
    {
      name: 'maskReveal', desc: 'The next scene shows through a growing organic hole in this one.',
      code: 'M.maskReveal(frame, { at, dur, color })', cycle: 170,
      draw(f) {
        const lf = f % 170;
        const next = '<div style="position:absolute;inset:0;background:linear-gradient(135deg,#FFD93D,#F59E4C);"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px system-ui;color:#26221F;">SCENE 2</div>';
        return next + M.maskReveal(lf, { at: 55, dur: 55, w: 560, h: 315, color: '#26221F', seed: 3, x: 200, y: 170 });
      },
    },
    {
      name: 'portalWipe', desc: 'A flat disc blooms from a point, swallows the scene, then contracts to reveal the next.',
      code: 'M.portalWipe(frame, { html, at, dur, x, y, x2, y2, echo })', cycle: 170,
      draw(f) {
        const lf = f % 170;
        const a = '<div style="position:absolute;inset:0;background:#1D2733;"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px system-ui;color:#8E99AD;">SCENE 1</div>';
        const b = '<div style="position:absolute;inset:0;background:#E30613;"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px system-ui;color:#F5F4F0;">SCENE 2</div>';
        return b + M.portalWipe(lf, { html: a, at: 55, dur: 55, w: 560, h: 315, color: '#F5F4F0', x: 120, y: 160, x2: 440, y2: 150, echo: 2 });
      },
    },
    {
      name: 'rings', desc: 'Concentric thin rings around a focal point — one geometry, three tempers: pulse, breathe, spin.',
      code: 'M.rings(frame, { x, y, mode, count, gap })', cycle: 180,
      draw(f) {
        const lf = f % 180;
        const mode = lf < 62 ? 'pulse' : lf < 122 ? 'breathe' : 'spin';
        return '<div style="position:absolute;inset:0;background:#F5F4F0;"></div>' +
          M.rings(lf, { x: 280, y: 148, count: 4, r0: 24, gap: 30, color: '#7C8DA6', mode, dur: 78 }) +
          '<div style="position:absolute;left:268px;top:136px;width:24px;height:24px;border-radius:50%;background:#26221F;"></div>' +
          '<div style="position:absolute;left:0;right:0;top:266px;text-align:center;font:700 20px system-ui;color:#26221F;">' + mode + '</div>';
      },
    },
    {
      name: 'matchCut', desc: 'Ball becomes box mid-flight — pose and velocity matched, one motion reads through.',
      code: 'const { phase, p } = M.matchCut(frame, { out })', cycle: 130,
      draw(f) {
        const { phase, p } = M.matchCut(f % 130, { at: 15, out: 52 });
        const x = 46 + p * 428, y = 158;
        const el = phase === 'out'
          ? '<div style="position:absolute;left:' + (x - 19) + 'px;top:' + (y - 38) + 'px;width:38px;height:38px;border-radius:50%;background:#F59E4C;"></div>'
          : '<div style="position:absolute;left:' + (x - 19) + 'px;top:' + (y - 38) + 'px;width:38px;height:38px;border-radius:9px;background:#57C7D4;"></div>';
        return '<div style="position:absolute;left:30px;right:30px;top:' + y + 'px;height:3px;border-radius:2px;background:#2C3547;"></div>' +
          '<div style="position:absolute;left:' + (46 + 0.8 * 428 - 1) + 'px;top:' + (y - 52) + 'px;width:2px;height:52px;background:#46506A;"></div>' + el;
      },
    },
    {
      name: 'anticipate', desc: 'The puck crouches back before it launches — a wind-up dip, then the release overshoots home.',
      code: 'x = from + (to - from) * M.anticipate(f, o)', cycle: 120,
      draw(f) {
        const lf = f % 120;
        const m = M.anticipate(lf, { at: 14, wind: 12, dur: 26, depth: 0.16 });
        const x = 60 + (470 - 60) * m;
        return '<div style="position:absolute;left:52px;top:196px;width:486px;height:2px;background:#3A3F4A;"></div>' +
          '<div style="position:absolute;left:462px;top:182px;width:30px;height:30px;border-radius:50%;border:2px dashed #5B6472;"></div>' +
          M.dot({ x, y: 204, r: 17, color: '#F59E4C', candy: true });
      },
    },
    {
      name: 'followThrough', desc: 'Five beads chase one pop apiece — each starts later and swings wider, like a tail settling.',
      code: 'M.followThrough(f, { count, lag }).forEach(p => …)', cycle: 130,
      draw(f) {
        const lf = f % 130;
        const ps = M.followThrough(lf, { at: 12, dur: 20, count: 5, lag: 4 });
        let s = '<div style="position:absolute;left:60px;top:196px;width:440px;height:2px;background:#3A3F4A;"></div>';
        for (let i = 0; i < 5; i++) {
          s += M.dot({ x: 84 + i * 96, y: 204, r: 15, color: '#7BC96F', candy: true, scale: Math.max(0.05, ps[i]) }) +
            '<div style="position:absolute;left:' + (84 + i * 96 - 15) + 'px;top:196px;width:30px;height:30px;border-radius:50%;border:2px dashed #5B6472;opacity:.5"></div>';
        }
        return s;
      },
    },
    {
      name: 'velocitySkew', desc: 'Shear that follows velocity — the chip leans into its slide, top lagging the motion; below, a skew-shake impact.',
      code: 'M.velocitySkew(frame, { mode, from, to, maxSkew })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const r = M.velocitySkew(lf, { at: 12, dur: 26, from: 60, to: 440, maxSkew: 14 });
        const hit = M.velocitySkew(lf, { mode: 'impact', at: 92, dur: 14, maxSkew: 16 });
        return '<div style="position:absolute;left:52px;top:152px;width:470px;height:2px;background:#3A3F4A;"></div>' +
          '<div style="position:absolute;left:' + r.pos + 'px;top:98px;width:110px;height:54px;border:2px dashed #5B6472;border-radius:12px;opacity:.45"></div>' +
          '<div style="position:absolute;left:0;top:98px;width:110px;height:54px;border-radius:12px;background:linear-gradient(120deg,#F59E4C,#F2B134);display:flex;align-items:center;justify-content:center;font:700 20px system-ui;color:#26221F;transform:' + r.css + ';transform-origin:center;">SKEW</div>' +
          '<div style="position:absolute;left:56px;top:66px;font:600 15px ui-monospace,monospace;color:#8B93A3;">skew ' + r.skew.toFixed(1) + '&deg;</div>' +
          '<div style="position:absolute;left:0;top:228px;width:180px;height:54px;border-radius:12px;background:#2F6DB3;display:flex;align-items:center;justify-content:center;font:700 20px system-ui;color:#FBF6EC;transform:' + hit.css + ';transform-origin:center;">HIT ME</div>' +
          '<div style="position:absolute;left:196px;top:246px;font:600 15px ui-monospace,monospace;color:#8B93A3;">impact &plusmn;' + hit.skew.toFixed(1) + '&deg;</div>';
      },
    },
    {
      name: 'inertia', desc: 'A thrown puck glides to a stop — the ring marks v0 / k, physics lands it there.',
      code: 'M.inertia(frame, { x0, vx, k })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const s = M.inertia(lf, { x0: 52, y0: 150, vx: 13.2, vy: -2.6, k: 0.055, at: 12 });
        const landX = 52 + 13.2 / 0.055, landY = 150 + -2.6 / 0.055;
        let trail = '';
        for (let b = 1; b <= 5; b++) {
          const p = M.inertia(Math.max(12, lf - b * 2), { x0: 52, y0: 150, vx: 13.2, vy: -2.6, k: 0.055, at: 12 });
          if (lf - b * 2 >= 12) trail += '<div style="position:absolute;left:' + (p.x - 4) + 'px;top:' + (p.y - 4) + 'px;width:8px;height:8px;border-radius:50%;background:#F59E4C;opacity:' + (0.4 - b * 0.06) + ';"></div>';
        }
        return '<div style="position:absolute;left:' + (landX - 17) + 'px;top:' + (landY - 17) + 'px;width:34px;height:34px;border-radius:50%;border:3px dashed #57C7D4;"></div>' + trail +
          '<div style="position:absolute;left:' + (s.x - 13) + 'px;top:' + (s.y - 13) + 'px;width:26px;height:26px;border-radius:50%;background:#F59E4C;"></div>';
      },
    },
    {
      name: 'mosaic', desc: 'The orderly counterpart to glitch — tiles flip A→B at hash-staggered frames, swelling as they turn.',
      code: 'M.mosaic(frame, { htmlA, htmlB, at, dur, cols, rows })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const sceneA = '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px system-ui;color:#FBF6EC;">MOSAIC</div>';
        const sceneB = '<div style="position:absolute;inset:0;background:linear-gradient(120deg,#2F6DB3,#57C7D4);"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px system-ui;color:#FBF6EC;">SCENE TWO</div>';
        return sceneB + M.mosaic(lf, { at: 35, dur: 70, w: 560, h: 260, cols: 14, rows: 8, htmlA: sceneA, htmlB: sceneB, gap: 2, seed: 7 });
      },
    },
    {
      name: 'sliceWave', desc: 'A wave packet travels down the scene — strips near the front slide sideways on a sine field, the rest sit still, and the scene comes back whole.',
      code: 'M.sliceWave(frame, { html, at, dur, slices, amp })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const scene = '<div style="position:absolute;inset:0;background:#FBF6EC;"></div>' +
          '<div style="position:absolute;left:0;right:0;top:70px;height:26px;background:#FFD93D;"></div>' +
          '<div style="position:absolute;left:0;right:0;top:120px;height:26px;background:#57C7D4;"></div>' +
          '<div style="position:absolute;left:0;right:0;top:196px;height:26px;background:#FF6B81;"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 46px system-ui;color:#26221F;">WAVE</div>';
        return M.sliceWave(lf, { html: scene, at: 35, dur: 70, slices: 14, amp: 26, waves: 2, width: 0.28 });
      },
    },
    {
      name: 'speedLines', desc: 'Anime speed lines — thin streaks radiating from a point during a fast window: a full impact burst, or a narrow cone trailing behind a moving dot.',
      code: 'M.speedLines(frame, { angle, spread, gap })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#FBF6EC;"></div>' +
          '<div style="position:absolute;left:280px;top:157px;width:14px;height:14px;margin:-7px;border-radius:50%;background:#FF6B81;"></div>' +
          M.speedLines(lf, { x: 280, y: 157, at: 35, dur: 70, n: 16, gap: 24, minLen: 20, maxLen: 70, color: '#26221F', seed: 5 });
      },
    },
    {
      name: 'shine', desc: 'Shine sweep — one band of light travels across the content on an angle, the classic logo shine: the word washes pale as the band crosses it, then comes back.',
      code: 'M.shine(frame, { html, angle, width, amount })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">SHINE</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.shine(lf, { html: word, at: 35, dur: 70, amount: 0.9 });
      },
    },
    {
      name: 'frost', desc: 'Frosted-glass blur — the content starts behind frosted glass and clears into focus, or sinks back behind it when reversed: a blur radius animated from `from` to `to`.',
      code: 'M.frost(frame, { html, from, to, fn })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">FROST</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.frost(lf, { html: word, at: 0, dur: 75, from: 16 });
      },
    },
    {
      name: 'edgeBoil', desc: 'Hand-drawn boiling-line wobble — an SVG turbulence filter displaces the wrapped content while its seed re-rolls every few frames, so outlines shiver like redrawn cartoon lines; `amp` sets the wobble, `step` the redraw rate.',
      code: 'M.edgeBoil(frame, { html, amp, step })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">BOIL</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.edgeBoil(lf, { html: word, amp: 3, step: 4 });
      },
    },
    {
      name: 'dominoReveal', desc: 'Domino topple-chain reveal — a row of standing tiles falls one after another, each rotating ~90° around its base edge and fading once flat, uncovering the content as the wave passes.',
      code: 'M.dominoReveal(frame, { html, count, fall, dir })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">DOMINO</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.dominoReveal(lf, { html: word, at: 35, dur: 70, count: 10, color: '#FBF6EC', x: 0, y: 118, w: 560, h: 78 });
      },
    },
    {
      name: 'clockWipe', desc: 'Radial clock-hand sector reveal — the content is revealed as a pie sector sweeping 0 → 360° around a point, like a clock hand; `mode` winds it back, `dir` sweeps counter-clockwise, `start` moves the hand\'s home angle (0 = 12 o\'clock).',
      code: 'M.clockWipe(frame, { html, mode, dir, start })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">CLOCK</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.clockWipe(lf, { html: word, at: 35, dur: 80, x: 280, y: 157, w: 560, h: 315 });
      },
    },
    {
      name: 'textWarp', desc: 'Field-warped kinetic type — a whole string typeset along a 2-D deformation field, each letter placed on the field and rotated to its tangent; `arch` bends the line into a breathing parabola, `ripple` sends mirrored waves outward from the centre.',
      code: 'M.textWarp(frame, { text, field, amp, wl, speed })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.textWarp(lf, { text: 'WARP', x: 280, y: 157, size: 64, amp: 30, speed: 0.08, color: '#FF6B81' });
      },
    },
    {
      name: 'varFont', desc: 'Variable-font kinetic type — no keyframes, no transforms: each letter\'s weight and width ride a travelling sine, so the word itself breathes as the wave passes; heavy pairs with narrow, thin with wide.',
      code: 'M.varFont(frame, { text, wght, wdth, wl, speed })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.varFont(lf, { text: 'FLEX', x: 280, y: 157, size: 64, wght: [150, 1000], wdth: [60, 145], wl: 4, speed: 0.12, color: '#FF6B81' });
      },
    },
    {
      name: 'tvOff', desc: 'CRT power-off/on — the picture squashes vertically into a glowing horizontal line, pinches to a phosphor dot, and dies to black; `mode` runs it backwards, dot → line → full picture.',
      code: 'M.tvOff(frame, { html, mode, glow })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">TV OFF</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">the tube dies to a dot</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.tvOff(lf, { html: word, at: 35, dur: 55, glow: '#FF6B81', x: 280, y: 140, w: 560, h: 315 }) +
          M.tvOff(lf, { html: sub, at: 100, dur: 45, mode: 'on', x: 280, y: 220, w: 560, h: 315 });
      },
    },
    {
      name: 'venetianBlinds', desc: 'Classic blinds transition — the frame is cut into equal horizontal slats and every slat wipes at the same moment, so the scene arrives in N simultaneous strips; `dir` opens each slat from its centre line, its top edge, or its bottom edge, `mode` closes them back over the content.',
      code: 'M.venetianBlinds(frame, { html, slats, dir })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">BLINDS</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">eight slats, one wipe</div>';
        // One word, two windows: 'in' opens it, 'out' closes it — the
        // branch swaps calls at frame 100 so the two never render the
        // same word at once (the 'out' opens fully visible at 100,
        // exactly where the 'in' left it).
        const hero = lf < 100
          ? M.venetianBlinds(lf, { html: word, at: 10, dur: 35, slats: 8, x: 0, y: 80, w: 560, h: 120 })
          : M.venetianBlinds(lf, { html: word, at: 100, dur: 40, mode: 'out', slats: 8, x: 0, y: 80, w: 560, h: 120 });
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          hero +
          M.venetianBlinds(lf, { html: sub, at: 55, dur: 30, slats: 12, dir: 'down', x: 0, y: 195, w: 560, h: 50 });
      },
    },
    {
      name: 'shatter', desc: 'Shatter — the content breaks into tiles that fling outward from a force centre with rotation under gravity and fade; `pattern` picks square, brickwork, or diagonal triangles, and a negative `strength` implodes instead.',
      code: 'M.shatter(frame, { html, strength, gravity })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">SHATTER</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">tiles fly, gravity wins</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.shatter(lf, { html: word, at: 30, dur: 45, strength: 200, gravity: 180, fx: 280, fy: 140, x: 0, y: 80, w: 560, h: 120 }) +
          M.shatter(lf, { html: sub, at: 85, dur: 40, pattern: 'bricks', strength: 170, gravity: 150, fx: 280, fy: 220, x: 0, y: 195, w: 560, h: 50 });
      },
    },
    {
      name: 'flicker', desc: 'Neon-sign flicker — the content stutters on/off on a hash pattern with a decaying off-probability, then settles on with a glow; `mode` keeps it broken, breathes it on a sine pulse, or blinks it on a square wave, `glow` sets the neon colour.',
      code: 'M.flicker(frame, { html, mode, glow })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">NEON</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">broken, then burning</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.flicker(lf, { html: word, at: 30, dur: 45, glow: '#FF2E88' }) +
          M.flicker(lf, { html: sub, at: 85, mode: 'sustain', glow: '#FFD166' });
      },
    },
    {
      name: 'echo', desc: 'AE Echo-style ghost stack — the wrapped content is repeated as fading copies at fixed offsets along an angle; `mode` stretches the train out, collapses it back in, or holds it standing, `decay` fades each ghost.',
      code: 'M.echo(frame, { html, echoes, step, angle })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">ECHO</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">ghosts that trail behind</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.echo(lf, { html: word, at: 30, dur: 45, echoes: 8, step: 12, angle: 0, decay: 0.8 }) +
          M.echo(lf, { html: sub, at: 85, dur: 40, echoes: 6, step: 8, angle: 90, decay: 0.75 });
      },
    },
    {
      name: 'fisheye', desc: 'Radial lens distortion — the picture bends as if shot through a fisheye lens, the centre bulging toward the viewer while the edges hold; `mode` bends it in, unbends it back to flat, or holds the bend standing, `strength` sets the lens power (negative is pincushion).',
      code: 'M.fisheye(frame, { html, strength })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">LENS</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">bent light, flat edges</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.fisheye(lf, { html: word, at: 30, dur: 45, strength: 0.6 }) +
          M.fisheye(lf, { html: sub, at: 85, dur: 40, strength: -0.6 });
      },
    },
    {
      name: 'waveWarp', desc: 'Smooth sinusoidal displacement — the picture ripples as if seen through travelling water, the displacement running perpendicular to the wave\'s travel direction and the phase scrolling with the frame; `mode` warps it in, unwraps it back to flat, or holds the travelling wave standing, `angle` picks the travel direction, `wl` the wavelength, `amp` the peak displacement.',
      code: 'M.waveWarp(frame, { html, angle, wl, amp })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">WAVE</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">sine in the picture, not slices</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.waveWarp(lf, { html: word, at: 30, dur: 45, angle: 0, wl: 80, amp: 12, speed: 0.12 }) +
          M.waveWarp(lf, { html: sub, at: 85, dur: 40, angle: 90, wl: 80, amp: 12, speed: 0.12 });
      },
    },
    {
      name: 'ribbedGlass', desc: 'Ribbed / fluted-glass displacement — the picture refracts as if seen through reeded glass, a periodic stripe field whose triangle-wave profile is the square-ish cousin of waveWarp’s sine; `mode` ribs it in, unribs it back to flat, or holds the fluted look standing, `axis` picks the rib direction, `spacing` the rib pitch, `scroll` slides the ribs.',
      code: 'M.ribbedGlass(frame, { html, axis, spacing, amp })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:140px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">RIBBED</div>';
        const sub = '<div style="position:absolute;left:280px;top:220px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">flutes, not slices</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.ribbedGlass(lf, { html: word, at: 30, dur: 45, axis: 'x', spacing: 12, amp: 12, scroll: 0.4 }) +
          M.ribbedGlass(lf, { html: sub, at: 85, dur: 40, axis: 'y', spacing: 12, amp: 12, scroll: 0.4 });
      },
    },
    {
      name: 'bend', desc: 'Arc-bend displacement — the whole picture curves into a parabolic arc, so a straight banner smiles or frowns; `mode` bends it in, unbends it back to flat, or holds the arc standing, `axis` picks the bend direction, `amp` the peak bend at the arc ends (positive lifts them, negative droops them).',
      code: 'M.bend(frame, { html, axis, amp })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:125px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">BEND</div>';
        const sub = '<div style="position:absolute;left:280px;top:205px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">a smile, or a frown</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.bend(lf, { html: word, at: 30, dur: 45, axis: 'x', amp: 16, x: 205, y: 80, w: 150, h: 90 }) +
          M.bend(lf, { html: sub, at: 85, dur: 40, axis: 'x', amp: -12, x: 190, y: 175, w: 180, h: 60 });
      },
    },
    {
      name: 'meshWarp', desc: 'Free-form lattice warp — a grid of control points displaced hash-seeded (border pinned) or by caller `pts`, the picture bending elastically between them with no creases along the lattice lines; `mode` warps it in, unwarps it flat, or holds it standing, `wobble` breathes each point for the jelly sustain.',
      code: 'M.meshWarp(frame, { html, cols, rows, amp })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:110px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">MESH</div>';
        const sub = '<div style="position:absolute;left:280px;top:200px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">elastic, not lumpy</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.meshWarp(lf, { html: word, at: 30, dur: 45, cols: 5, rows: 4, amp: 16, seed: 3, x: 175, y: 62, w: 210, h: 96 }) +
          M.meshWarp(lf, { html: sub, at: 85, dur: 40, cols: 6, rows: 3, amp: 9, seed: 5, wobble: 0.7, speed: 0.1, x: 165, y: 168, w: 230, h: 64 });
      },
    },
    {
      name: 'gooey', desc: 'Liquid blobs that melt into one mass — circles passed through an SVG blur + alpha-threshold filter, so overlapping halos fuse into one continuous membrane with a curved neck; `mode` pulls the ring into one breathing mass, breaks it apart, or keeps the blobs orbiting and merging as they pass.',
      code: 'M.gooey(frame, { mode, blobs, r, spread })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.gooey(lf, { mode: 'merge', at: 30, dur: 45, blobs: 5, r: 30, spread: 80, cx: 280, cy: 135, w: 560, h: 260 }) +
          M.gooey(lf, { mode: 'orbit', blobs: 3, r: 12, spread: 28, cx: 110, cy: 205, colors: ['#3FB6FF', '#FBF6EC', '#3FB6FF'], speed: 0.03, w: 560, h: 260 });
      },
    },
    {
      name: 'radialBlur', desc: 'CC Radial Blur (zoom) — the content is repeated as scaled copies radiating from a focal point at falling opacity, the sharp original on top, so the streaks read as a zoom-blur burst while the centre stays sharp; `mode` bursts it in, collapses it back, or holds the blur standing.',
      code: 'M.radialBlur(frame, { html, copies, maxScale, decay })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:125px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">ZOOM</div>';
        const sub = '<div style="position:absolute;left:280px;top:205px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">streaks from a single point</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.radialBlur(lf, { html: word, at: 30, dur: 45, cx: 280, cy: 125, w: 560, h: 260 }) +
          M.radialBlur(lf, { html: sub, at: 85, dur: 40, maxScale: 1.25, cx: 280, cy: 125, w: 560, h: 260 });
      },
    },
    {
      name: 'hudTrack', desc: 'HUD tracking overlay — corner brackets + a live label ride a keyframed path, a dotted trace marking where the subject has been; `mode` follows the path (`track`) or snaps the reticle locked onto one point (`lock`).',
      code: 'M.hudTrack(frame, { pts, label })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const pts = [[90, 130], [280, 100], [430, 160]];
        const p = M.pathFly(lf, { pts, at: 30, dur: 60 });
        const dot = '<div style="position:absolute;left:' + p.x.toFixed(1) + 'px;top:' + p.y.toFixed(1) + 'px;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:#FF6B81;"></div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          dot +
          M.hudTrack(lf, { pts, at: 30, dur: 60, label: 'TRACK 01', w: 130, h: 90 });
      },
    },
    {
      name: 'cursorReveal', desc: 'Cursor-driven progressive reveal — a brush travels a keyframed path and uncovers the wrapped content only where it has passed, the revealed region persisting; the cursor arrow rides the head of the trail.',
      code: 'M.cursorReveal(frame, { html, pts, r })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const pts = [[90, 130], [190, 112], [280, 130], [370, 148], [470, 130]];
        const word = '<div style="position:absolute;left:280px;top:130px;transform:translate(-50%,-50%);font:800 56px system-ui;color:#FF6B81;white-space:nowrap;">REVEAL</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.cursorReveal(lf, { html: word, pts, at: 30, dur: 60, r: 34, w: 560, h: 260 });
      },
    },
    {
      name: 'pixelate', desc: 'Retro pixelation resolve — the wrapped content is rendered as chunky square pixels that refine to sharp (or pixelate back out to blocks); `mode` resolves it in, pixelates it out, or holds a fixed pixel size.',
      code: 'M.pixelate(frame, { html, mode, size })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:120px;transform:translate(-50%,-50%);font:800 56px system-ui;color:#FF6B81;white-space:nowrap;">PIXEL</div>';
        const sub = '<div style="position:absolute;left:280px;top:195px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#3FB6FF;white-space:nowrap;">chunky pixels, then sharp</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.pixelate(lf, { html: word, at: 30, dur: 60, size: 24 }) +
          M.pixelate(lf, { html: sub, at: 95, dur: 40, mode: 'out', size: 16 });
      },
    },
    {
      name: 'pillSlide', desc: 'Two-spring stretching tab pill — the pill slides between slots and stretches mid-hop, because its leading edge rides a fast spring and its trailing edge a slow one; `omegaF` / `omegaB` set the two edge frequencies.',
      code: 'M.pillSlide(frame, { x0, x1, omegaF, omegaB })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const slots = [146, 280, 413];
        const labels = ['Overview', 'Analytics', 'Reports'];
        const hop = lf < 75 ? [0, 1, 30] : lf < 120 ? [1, 2, 75] : [2, 0, 120];
        const bar = '<div style="position:absolute;left:80px;top:98px;width:400px;height:64px;background:rgba(251,246,236,0.07);border-radius:32px;"></div>';
        const tabs = labels.map((t, i) =>
          '<div style="position:absolute;left:' + slots[i] + 'px;top:130px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#FBF6EC;white-space:nowrap;">' + t + '</div>').join('');
        const sub = '<div style="position:absolute;left:280px;top:205px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#2FD6A3;white-space:nowrap;">two springs, not one</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' + bar +
          M.pillSlide(lf, { x0: slots[hop[0]], x1: slots[hop[1]], y: 130, w: 110, h: 48, at: hop[2], dur: 30, color: '#3FB6FF' }) +
          tabs + sub;
      },
    },
    {
      name: 'hueCycle', desc: 'CSS hue-rotate colour cycle — the wrapped content sweeps through the spectrum and lands back on its own colours; `mode` sweeps it in, unwinds it, holds a fixed offset, or spins it forever.',
      code: 'M.hueCycle(frame, { html, mode, speed })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const ring = '<div style="position:absolute;left:85px;top:75px;width:110px;height:110px;border-radius:50%;background:conic-gradient(from 0deg,#FF0000,#FFFF00,#00FF00,#00FFFF,#0000FF,#FF00FF,#FF0000);"><div style="position:absolute;left:20px;top:20px;width:70px;height:70px;border-radius:50%;background:#26221F;"></div></div>';
        const word = '<div style="position:absolute;left:350px;top:110px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">HUE</div>';
        const sub = '<div style="position:absolute;left:350px;top:185px;transform:translate(-50%,-50%);font:500 20px system-ui;color:#3FB6FF;white-space:nowrap;">one filter, every colour</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.hueCycle(lf, { html: ring, mode: 'cycle', speed: 3 }) +
          M.hueCycle(lf, { html: word, at: 30, dur: 45 }) +
          M.hueCycle(lf, { html: sub, at: 85, dur: 40, to: 180 });
      },
    },
    {
      name: 'dotText', desc: 'Halftone dot-filled text — the letterforms are a field of dots clipped by a text mask, so the word reads as a printed poster; `mode` grows the dots in on a hash stagger, breathes them on a pulse, or shrinks them away.',
      code: 'M.dotText(frame, { text, mode, gap, dot })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.dotText(lf, { text: 'DOTS', x: 280, y: 157, size: 64, color: '#FF6B81', at: 35, dur: 80, gap: 12, w: 560, h: 260 });
      },
    },
    {
      name: 'iris', desc: 'Circular-aperture reveal — the content is clipped to a circle whose radius animates from a point to the farthest stage corner, so the scene arrives through an opening camera iris; `mode` closes it back to a dot or blinks it shut and open again, `feather` softens the rim.',
      code: 'M.iris(frame, { html, mode, feather })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#FF6B81;white-space:nowrap;">IRIS</div>';
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.iris(lf, { html: word, at: 35, dur: 80, mode: 'blink', hold: 12, feather: 12, x: 280, y: 157, w: 560, h: 315 });
      },
    },
    {
      name: 'chroma', desc: 'Chromatic aberration — the clean content stays centred while red and cyan channel ghosts drift apart, so the scene reads as shot through a cheap lens; pulse spikes on a beat, sustain holds a permanent grade.',
      code: 'M.chroma(frame, { html, amount, mode, angle })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const word = '<div style="position:absolute;left:280px;top:157px;transform:translate(-50%,-50%);font:800 46px system-ui;color:#26221F;white-space:nowrap;">CHROMA</div>';
        return '<div style="position:absolute;inset:0;background:#FBF6EC;"></div>' +
          M.chroma(lf, { html: word, at: 35, dur: 70, amount: 8 });
      },
    },
    {
      name: 'waveText', desc: 'A sentence ripples on a travelling sine wave — each letter drifts sideways on its own phase, so the line itself waves instead of entering.',
      code: 'M.waveText(frame, { text, amp, wl, speed, axis })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#FBF6EC;"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">' +
          M.waveText(lf, { text: 'WAVE', x: 280, y: 157, amp: 12, wl: 5, speed: 0.15, size: 46, color: '#26221F' }) +
          '</div>';
      },
    },
    {
      name: 'letterTrack', desc: 'A word arrives with its letters spread wide and settles into its resting spacing — tracking, animated as one unit.',
      code: 'M.letterTrack(frame, { text, at, dur, from, to })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#FBF6EC;"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">' +
          M.letterTrack(lf, { text: 'TRACK', at: 35, dur: 70, from: 24, to: 0, size: 46, color: '#26221F' }) +
          '</div>';
      },
    },
    {
      name: 'springSheet', desc: 'A dock bar springs open into a full sheet — overshoot bounce, icons popping in staggered — then collapses back to the dock.',
      code: 'M.springSheet(frame, { at, closeAt, icons, stagger })', cycle: 180,
      draw(f) {
        const lf = f % 180;
        return '<div style="position:absolute;inset:0;background:#FBF6EC;"></div>' +
          M.springSheet(lf, { x: 130, bottom: 260, w: 300, h: 200, dockH: 36, at: 20, closeAt: 120,
            icons: [{ glyph: '★', color: '#FFD93D' }, { glyph: '♪', color: '#57C7D4' }, { glyph: '♥', color: '#FF6B81' }],
            stagger: 5, iconSize: 36, color: '#FFFFFF', dockColor: '#EDE8DC', radius: 18 });
      },
    },
    {
      name: 'pixelDissolve', desc: 'The scene dissolves cell by cell, each swelling a beat before it flips.',
      code: 'M.pixelDissolve(frame, { at, dur, cols, rows })', cycle: 170,
      draw(f) {
        const lf = f % 170;
        const next = '<div style="position:absolute;inset:0;background:linear-gradient(120deg,#2F6DB3,#57C7D4);"></div>' +
          '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px system-ui;color:#FBF6EC;">DISSOLVED</div>';
        return next + M.pixelDissolve(lf, { at: 50, dur: 55, w: 560, h: 315, cols: 14, rows: 8, color: '#26221F', seed: 5 });
      },
    },
    {
      name: 'charGrid', desc: 'A living wall of glyphs flipping at staggered intervals — data ambience.',
      code: 'M.charGrid(frame, { cols, rows, chars })', cycle: 9999,
      draw(f) {
        return '<div style="position:absolute;inset:0;background:#0B0F0C;"></div>' +
          M.charGrid(f, { cols: 37, rows: 11, size: 21, x: 14, y: 16, color: '#5C9467', accent: '#C6F16D', seed: 4, interval: 5 });
      },
    },
    {
      name: 'assembleText', desc: 'Letters fly in from a scatter and land typeset — then disperse.',
      code: "M.assembleText(frame, { text, mode })", cycle: 190,
      draw(f) {
        const lf = f % 190;
        const mode = lf > 120 ? 'out' : 'in';
        const local = mode === 'out' ? lf - 120 : lf;
        return M.assembleText(local, { text: 'ASSEMBLE', at: 12, dur: 26, x: 88, y: 118, size: 62, color: '#E8E4DA', seed: 2, mode });
      },
    },
    {
      name: 'textOnPath', desc: 'Type rides a curve by arc length, flowing along it like a ribbon.',
      code: 'M.textOnPath(frame, { text, pts, speed, loop })', cycle: 9999,
      draw(f) {
        const pts = [[16, 210], [140, 60], [290, 190], [430, 50], [544, 160]];
        const guide = '<svg style="position:absolute;inset:0;" width="560" height="315"><path d="M 16 210 Q 78 60 140 60 T 290 190 T 430 50 T 544 160" fill="none" stroke="#2C3547" stroke-width="2" stroke-dasharray="5 6"/></svg>';
        return guide + M.textOnPath(f, { text: 'TYPE ON A PATH — IT FLOWS — ', pts, size: 25, color: '#FFD93D', speed: 1.6, loop: true });
      },
    },
    {
      name: 'isoTerrain', desc: 'A column landscape with a gaussian hill that wanders the grid.',
      code: 'M.isoTerrain(frame, { cols, rows, auto: true })', cycle: 9999,
      draw(f) {
        return M.isoTerrain(f, { cols: 11, rows: 11, unit: 15.5, ox: 282, oy: 108, amp: 2.6, sigma: 2.1, auto: true, speed: 0.016, color: '#2E86AB' });
      },
    },
    {
      name: 'patternField', desc: 'One motif, tiled seamlessly — a wave of motion travels the wall.',
      code: "M.patternField(frame, { motif, motion: 'wave' })", cycle: 9999,
      draw(f) {
        return M.patternField(f, { w: 560, h: 315, tile: 52, motif: 'diamond', motion: 'wave', color: '#46608C', bg: '#141A26', speed: 0.05 });
      },
    },
    {
      name: 'slitScan', desc: 'A smooth streak warp — every band of the scene slides on a sine field.',
      code: 'M.slitScan(frame, { html, bands, amp })', cycle: 9999,
      draw(f) {
        const scene = '<div style="position:absolute;inset:0;background:linear-gradient(160deg,#1D2733,#10151D);"></div>' +
          '<div style="position:absolute;left:60px;top:96px;font:800 74px system-ui;color:#E8E4DA;">STREAK</div>' +
          '<div style="position:absolute;left:64px;top:196px;width:330px;height:10px;border-radius:5px;background:#F59E4C;"></div>';
        return M.slitScan(f, { html: scene, h: 315, bands: 16, amp: 24, waves: 1.4, speed: 0.09 });
      },
    },
    {
      name: 'liquidMetal', desc: 'Raymarched SDF chrome — blobs merge and split like liquid metal (WebGL).',
      code: "M.liquidMetal(frame, { palette: 'chrome' })", cycle: 9999,
      draw(f) {
        return '<div style="position:absolute;inset:0;background:radial-gradient(120% 120% at 50% 30%,#1A2230,#07090D);"></div>' +
          M.liquidMetal(f, { w: 560, h: 315, palette: 'chrome', seed: 2, speed: 0.9 });
      },
    },
    {
      name: 'flipIn', desc: '3D flip entrance with an overshoot settle — flashcards, tiles, reveals.',
      code: 'M.flipIn(frame, { at, axis: "Y" })', cycle: 130,
      draw(f) {
        let s = '';
        const tiles = [['A', C.orange], ['B', C.blue], ['C', C.green]];
        tiles.forEach((t, i) => {
          s += '<div style="position:absolute;left:' + (92 + i * 138) + 'px;top:64px;width:114px;height:130px;' +
            M.flipIn(f, { at: 12 + i * 14, dur: 24 }) + '">' +
            '<div style="width:100%;height:100%;border-radius:14px;background:' + t[1] +
            ';color:#fff;display:flex;align-items:center;justify-content:center;font:800 54px Georgia,serif;box-shadow:0 10px 24px rgba(51,48,43,.18);">' + t[0] + '</div></div>';
        });
        return s;
      },
    },
    {
      name: 'pathFly', desc: 'Constant-speed flight along any path — the paper plane holds its pace through every curve.',
      code: 'M.pathFly(frame, { pts: loop, dur: 108 })', cycle: 120,
      draw(f) {
        const pts = [];
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          pts.push([280 + Math.cos(a) * 190, 130 + Math.sin(a) * 82]);
        }
        let s = '';
        for (let i = 0; i < pts.length - 1; i += 2) s += M.dot({ x: pts[i][0], y: pts[i][1], r: 3, color: INK, opacity: 0.22 });
        const pos = M.pathFly(f, { at: 4, dur: 108, pts, fn: 'linear' });
        s += M.paperEl({ x: pos.x, y: pos.y, w: 36, h: 20, color: C.orange, radius: 9, rot: pos.angle });
        return s + M.dot({ x: pos.x, y: pos.y, r: 5, color: '#FFF6E8' });
      },
    },
    {
      name: 'whip', desc: 'Whip-pan transition: the strip slingshots sideways, blur peaking where the cut hides.',
      code: 'M.whip(frame, { at, dur: 16, width: 560 })', cycle: 120,
      draw(f) {
        const w = M.whip(f, { at: 46, dur: 16, width: 560 });
        const panel = (left, bg, dotC, label) =>
          '<div style="position:absolute;left:' + left + 'px;top:0;width:560px;height:260px;background:' + bg + ';">' +
          M.dot({ x: 280, y: 118, r: 44, color: dotC, candy: true }) +
          '<div style="position:absolute;left:0;right:0;top:188px;text-align:center;font:700 17px ui-monospace,Menlo,monospace;color:#33302B;letter-spacing:.14em;">' + label + '</div></div>';
        return '<div style="position:absolute;left:0;top:0;width:1120px;height:260px;transform:translateX(' +
          w.x.toFixed(1) + 'px);filter:blur(' + w.blur.toFixed(1) + 'px);">' +
          panel(0, '#FBF0DC', C.orange, 'SCENE A') + panel(560, '#BFE3DD', C.pink, 'SCENE B') + '</div>';
      },
    },
    {
      name: 'paper-cut', desc: 'A cut-paper world: thickness shadows, a puppet-joint flag, everything shot on twos.',
      code: 'M.paperEl(...) · M.pivot(frame, { steps }) · M.onTwos(frame)', cycle: 130,
      draw(f) {
        const f2 = M.onTwos(f); // the whole card runs on stop-motion time
        let s = '';
        s += M.paperEl({ x: 118, y: 248, w: 350, h: 96, color: '#2E6E6A', rot: -2, radius: 42 });
        s += M.paperEl({ x: 445, y: 254, w: 370, h: 104, color: '#3E8E7E', rot: 1.5, radius: 46 });
        // Sun: paper disc + a ray cross turning on a pivot, stepped stiffly.
        s += '<div style="position:absolute;left:64px;top:12px;width:96px;height:96px;transform-origin:48px 48px;transform:' +
          M.pivot(f2, { at: 0, dur: 128, from: 0, to: 360, fn: 'linear', steps: 24 }) + ';">' +
          M.paperEl({ x: 48, y: 9, w: 11, h: 28, color: '#FFB84D', radius: 5 }) +
          M.paperEl({ x: 48, y: 87, w: 11, h: 28, color: '#FFB84D', radius: 5 }) +
          M.paperEl({ x: 9, y: 48, w: 28, h: 11, color: '#FFB84D', radius: 5 }) +
          M.paperEl({ x: 87, y: 48, w: 28, h: 11, color: '#FFB84D', radius: 5 }) + '</div>';
        s += M.paperEl({ x: 112, y: 60, w: 62, h: 62, color: '#FFCF5C', shape: 'circle' });
        // Clouds drift on twos.
        const cx1 = 330 + ((f2 * 2) % 300);
        const cx2 = 180 + ((f2 * 1) % 340);
        s += M.paperEl({ x: cx1 - 150, y: 52, w: 110, h: 40, color: '#FFF6E8', shape: 'blob' });
        s += M.paperEl({ x: cx2, y: 108, w: 84, h: 32, color: '#FFF6E8', shape: 'blob', rot: 2 });
        // A paper flag fluttering on its pole joint, out and back in steps.
        const flagRot = f2 < 70
          ? M.pivot(f2, { at: 6, dur: 54, from: 0, to: 14, steps: 5 })
          : M.pivot(f2, { at: 70, dur: 54, from: 14, to: 0, steps: 5 });
        s += M.paperEl({ x: 486, y: 168, w: 9, h: 118, color: '#8A5A33', radius: 4 });
        s += '<div style="position:absolute;left:488px;top:112px;width:56px;height:30px;transform-origin:0 6px;transform:' + flagRot + ';">' +
          M.paperEl({ x: 28, y: 15, w: 56, h: 30, color: '#E4572E', radius: 4 }) + '</div>';
        return s;
      },
    },
    {
      name: 'squash + ripple', desc: 'Drop, land, squash-and-settle, and a ripple to mark the moment.',
      code: 'M.squash(framesSinceLanding) · M.ripple(frame, { at })', cycle: 105,
      draw(f) {
        const fall = M.ease(f, { at: 6, dur: 36, fn: 'cubicIn' });
        const y = 52 + (196 - 52) * fall;
        let s = '<div style="position:absolute;left:180px;right:180px;top:192px;height:7px;border-radius:4px;background:#E5DCC8;"></div>';
        if (fall >= 1) {
          const sq = M.squash(f - 42);
          s += M.ripple(f, { x: CX, y: 200, at: 42, color: C.green });
          s += '<div style="position:absolute;left:' + (CX - 36 * sq.sx) + 'px;top:' + (200 - 72 * sq.sy) +
            'px;width:' + (72 * sq.sx) + 'px;height:' + (72 * sq.sy) + 'px;border-radius:50%;' +
            'background:radial-gradient(circle at 32% 28%,#ffffffcc 0%,#ffffff22 32%,transparent 55%),' + C.green + ';"></div>';
        } else {
          s += M.dot({ x: CX, y, r: 36, color: C.green, candy: true });
        }
        return s;
      },
    },
    {
      name: 'burst + badge', desc: 'Confetti burst plus a pill badge that pops in — the “correct answer” combo.',
      code: 'M.burst(frame, { at: 12, n: 16 }) · M.badge(frame, { … })', cycle: 115,
      draw(f) {
        let s = M.burst(f, { x: CX, y: CY, at: 12, n: 16, dist: 165 });
        const v = M.pop(f, { at: 6, stiffness: 120, damping: 10 });
        s += M.dot({ x: CX, y: CY, r: 40, color: C.yellow, scale: Math.max(v, 0.001), candy: true });
        s += M.badge(f, { right: 118, top: 26, text: 'Nice!', color: C.green, at: 30, size: 24 });
        return s;
      },
    },
    {
      name: 'wiggle', desc: 'A decaying rotational shake — “look at this one”, or the wrong-answer wobble.',
      code: "transform: M.wiggle(frame, { at: 12, amp: 10 })", cycle: 110,
      draw(f) {
        const t = M.wiggle(f, { at: 12, dur: 30, amp: 10 });
        return '<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) ' + t + ';">' +
          '<span style="display:inline-block;background:' + C.orange + ';color:#fff;font:800 26px sans-serif;' +
          'padding:18px 34px;border-radius:999px;box-shadow:0 10px 26px #FF8A4C55;">Look here</span></div>';
      },
    },
    {
      name: 'typewriter', desc: 'Text that types itself, character by character, with a blinking caret.',
      code: "M.typewriter(frame, { text, cpf: 3, caret: true })", cycle: 150,
      draw(f) {
        const s = M.typewriter(f, { at: 8, cpf: 3, text: 'Hello, primitives.', caret: true });
        return '<div style="position:absolute;left:56px;top:104px;font:700 34px ui-monospace,Menlo,monospace;color:' +
          INK + ';">' + s + '</div>';
      },
    },
    {
      name: 'scramble', desc: 'Text that decodes out of a glyph pool — the launch-video title move.',
      code: "M.scramble(frame, { text: 'MOTION', cpf: 3 })", cycle: 130,
      dark: true,
      draw(f) {
        const s = M.scramble(f, { at: 10, cpf: 3, text: 'MOTION' });
        return '<div style="position:absolute;inset:0;background:' + M.meshBg(f, {}) + ';">' +
          '<div style="position:absolute;left:0;top:96px;width:' + W + 'px;text-align:center;' +
          'font:800 54px ui-monospace,Menlo,monospace;color:#F5EFE2;letter-spacing:4px;">' + s + '</div></div>';
      },
    },
    {
      name: 'splitFlap', desc: 'Airport split-flap board — characters cycle through an ordered charset and clack into place.', code: "M.splitFlap(frame, { text: 'BOARDING' })", cycle: 300,
      dark: true,
      draw(f) {
        function cells(s, size, color) {
          let out = '';
          for (const ch of s) {
            out += '<span style="display:inline-block;min-width:' + (size * 0.72) + 'px;margin-right:3px;padding:2px 0;text-align:center;' +
              'background:linear-gradient(#2C2F36,#22252B);border-bottom:3px solid #0B0C0E;border-radius:4px;' +
              'font:800 ' + size + 'px ui-monospace,Menlo,monospace;color:' + color + ';">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>';
          }
          return out;
        }
        const l1 = M.splitFlap(f, { at: 8, text: 'BOARDING' });
        const l2 = M.splitFlap(f, { at: 42, text: 'GATE 07 ON TIME' });
        return '<div style="position:absolute;inset:0;background:#101215;">' +
          '<div style="position:absolute;left:0;top:26px;width:' + W + 'px;text-align:center;font:700 15px ui-monospace,Menlo,monospace;color:#8A8F98;letter-spacing:5px;">DEPARTURES · SHANGHAI</div>' +
          '<div style="position:absolute;left:0;top:64px;width:' + W + 'px;text-align:center;">' + cells(l1, 40, '#FFD94D') + '</div>' +
          '<div style="position:absolute;left:0;top:138px;width:' + W + 'px;text-align:center;">' + cells(l2, 19, '#E8E4D8') + '</div></div>';
      },
    },
    {
      name: 'camera', desc: 'A virtual camera: keyframed focus and zoom over a still world.',
      code: 'M.camera(frame, [{f, x, y, z}, …], stage)', cycle: 180,
      draw(f) {
        const keys = [
          { f: 0, x: 280, y: 130, z: 1 }, { f: 60, x: 280, y: 130, z: 1 },
          { f: 105, x: 400, y: 120, z: 1.9 }, { f: 140, x: 400, y: 120, z: 1.9 },
          { f: 175, x: 280, y: 130, z: 1 },
        ];
        let inner = '';
        const pts = [[120, 70], [280, 170], [430, 80]];
        const pl = M.poly(pts);
        inner += '<svg style="position:absolute;left:0;top:0;" width="' + W + '" height="' + H + '">' +
          '<polyline points="' + pl.attr + '" fill="none" stroke="#B83A8C" stroke-width="5" stroke-linejoin="round"/></svg>';
        pts.forEach((p, i) => { inner += M.dot({ x: p[0], y: p[1], r: 15, color: ['#FF8A4C', '#3ED97E', '#4CC9F0'][i], candy: true }); });
        inner += '<div style="position:absolute;left:330px;top:150px;font:800 25px sans-serif;color:' + INK + ';">zoom target</div>';
        return '<div style="position:absolute;left:0;top:0;width:' + W + 'px;height:' + H +
          'px;transform-origin:0 0;transform:' + M.camera(f, keys, { w: W, h: H }) + ';">' + inner + '</div>';
      },
    },
    {
      name: 'drawOn + bars', desc: 'A line that draws itself and bars that grow — data, drawn by code.',
      code: 'M.drawOn(frame, { len }) · M.bars(frame, { data, … })', cycle: 170,
      draw(f) {
        let s = M.bars(f, {
          at: 8, data: [{ k: 'A', v: 35 }, { k: 'B', v: 70 }, { k: 'C', v: 52 }],
          x: 58, y: 218, h: 130, bw: 44, gap: 30, stagger: 5, dur: 18, color: '#4CC9F0', label: INK,
        });
        const pts = [[330, 200], [400, 130], [462, 158], [522, 74]];
        const pl = M.poly(pts);
        s += '<svg style="position:absolute;left:0;top:0;" width="' + W + '" height="' + H + '">' +
          '<polyline points="' + pl.attr + '" fill="none" stroke="#FF8A4C" stroke-width="5" ' +
          'stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="' +
          M.drawOn(f, { at: 16, dur: 55, len: pl.len }) + '"/></svg>';
        return s;
      },
    },
    {
      name: 'beat + drop', desc: 'Anticipation entrance, then a gravity drop that lands with squash and shake.',
      code: 'M.beat(frame, { at }) · M.drop(...) + M.squash(...)', cycle: 170,
      draw(f) {
        let s = '';
        const b = M.beat(f, { at: 10, dist: 130 });
        s += M.dot({ x: 130 + b.x, y: 130, r: 30, color: C.orange, scale: Math.max(b.s, 0.001), candy: true });
        const sh = M.shake(f, { at: 96, amp: 7, dur: 12, seed: 2 });
        const dy = M.drop(f, { at: 84, from: 150, dur: 11 });
        const sq = M.squash(f - 95);
        s += '<div style="position:absolute;inset:0;transform:translate(' + sh.x.toFixed(1) + 'px,' + sh.y.toFixed(1) + 'px);">' +
          M.dot({ x: 400, y: 168 + dy, r: 30, color: C.yellow, sx: sq.sx, sy: sq.sy, candy: true }) + '</div>';
        s += M.ripple(f, { x: 400, y: 178, at: 95, color: C.yellow });
        s += '<div style="position:absolute;left:290px;top:196px;width:220px;height:4px;border-radius:2px;background:#33302B22;"></div>';
        return s;
      },
    },
    {
      name: 'letterSquash', desc: 'Per-letter squash & stretch wave — each glyph scales x/y in opposition as a travelling wave passes, volume-preserving (sx·sy = 1), so the word itself flexes; `amp` sets the peak squash, `wl` the letters per wave, `axis` the squash direction, `gap` the breathing room between letters.',
      code: 'M.letterSquash(frame, { amp, wl, axis, gap })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#26221F;"></div>' +
          M.letterSquash(lf, { text: 'SQUASH', x: 280, y: 125, size: 46, weight: 800, color: '#FF6B81', amp: 0.35, wl: 4, speed: 0.12, gap: 6 }) +
          M.letterSquash(lf, { text: 'every letter flexes', x: 280, y: 205, size: 20, weight: 500, color: '#FBF6EC', amp: 0.2, wl: 6, speed: 0.1, gap: 2 });
      },
    },
    {
      name: 'threadPull', desc: 'A thread pulls through cursive letterforms — one thread draws the word stroke by stroke, its glowing head leading, the finished letters trailing behind it; playable forward and in reverse. `mode` picks the direction, `flow` the baseline wave, `dip` how far the thread dips between letters.',
      code: 'M.threadPull(frame, { mode, flow, dip })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#4A2B6B;"></div>' +
          M.threadPull(lf, { text: 'elise', x: 280, y: 120, size: 54, weight: 500, color: '#FBF6EC', thread: '#E8B84B', at: 0, dur: 75, w: 560, h: 260 }) +
          M.threadPull(lf, { text: 'thread & ink', x: 280, y: 205, size: 20, weight: 500, color: '#FBF6EC', thread: '#E8B84B', at: 70, dur: 60, w: 560, h: 260 });
      },
    },
    {
      name: 'particleAssemble', desc: 'A particle swarm condenses into a word — hundreds of hash-seeded particles flow in from a polar scatter and land dot by dot into the letterforms, so the logo condenses out of a swarm instead of fading in; playable in reverse. `n` caps the swarm, `shape` picks dot / square / diamond, `spread` the scatter radius.',
      code: 'M.particleAssemble(frame, { n, shape, spread })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' +
          M.particleAssemble(lf, { text: 'SWARM', x: 280, y: 120, size: 54, weight: 800, colors: ['#F2EDE4', '#E8B84B', '#3FB6FF', '#FF8A7A'], at: 0, dur: 75, n: 150, w: 560, h: 260 }) +
          M.particleAssemble(lf, { text: 'a swarm becomes a word', x: 280, y: 205, size: 20, weight: 500, color: '#E8B84B', shape: 'square', at: 70, dur: 60, n: 90, w: 560, h: 260 });
      },
    },
    {
      name: 'borderBeam', desc: 'A luminous gradient segment orbits a rounded-rect border, with a fading trail and a soft outer glow — the "thinking" / premium-button look: the beam travels the perimeter forever at a steady speed, so a pill always looks alive without any state change. `trail` is the beam arc, `speed` deg/frame, `glow` the blurred halo.',
      code: 'M.borderBeam(frame, { colors, trail, speed })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const pill = (x, y, w, h, r, label, size, weight) =>
          '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;background:#211D2B;color:#F2EDE4;font:' + weight + ' ' + size + 'px system-ui;display:flex;align-items:center;justify-content:center;">' + label + '</div>';
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' +
          pill(80, 64, 400, 72, 36, 'Thinking...', 28, 600) +
          M.borderBeam(lf, { x: 80, y: 64, w: 400, h: 72, r: 36, border: 3, colors: ['#3FB6FF', '#B388FF', '#FF8A7A'], speed: 2 }) +
          pill(180, 168, 200, 56, 28, 'Subscribe', 20, 600) +
          M.borderBeam(lf, { x: 180, y: 168, w: 200, h: 56, r: 28, border: 2, colors: ['#E8B84B', '#FF8A7A'], mode: 'in', at: 70, dur: 60, speed: 2 });
      },
    },
    {
      name: 'swipeCover', desc: 'A solid band sweeps across the frame, covering scene A and revealing scene B behind it — the classic swipe transition: the swap happens under the band, so the frame is never half-empty. `band` is the band width (default the full stage — a full cover at the midpoint), `dir` the travel direction, `color` the band.',
      code: 'M.swipeCover(frame, { htmlA, htmlB, dir })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const sceneA = '<div style="position:absolute;inset:0;background:#241A2E;"></div>' +
          '<div style="position:absolute;left:0;top:78px;width:560px;text-align:center;font:800 64px system-ui;color:#FF8A7A;">SWIPE</div>' +
          '<div style="position:absolute;left:0;top:170px;width:560px;text-align:center;font:500 20px system-ui;color:#F2EDE4;">a band covers the scene</div>';
        const sceneB = '<div style="position:absolute;inset:0;background:#12262B;"></div>' +
          '<div style="position:absolute;left:0;top:78px;width:560px;text-align:center;font:800 64px system-ui;color:#3FB6FF;">COVER</div>' +
          '<div style="position:absolute;left:0;top:170px;width:560px;text-align:center;font:500 20px system-ui;color:#F2EDE4;">and the next one arrives</div>';
        // The second call is gated to its own window — before `at`
        // a swipeCover returns its htmlA, which would paint over
        // the first scene if layered unconditionally.
        return M.swipeCover(lf, { htmlA: sceneA, htmlB: sceneB, at: 10, dur: 60, w: 560, h: 260, color: '#F2EDE4' }) +
          (lf >= 90 ? M.swipeCover(lf, { htmlA: sceneB, htmlB: sceneA, at: 90, dur: 60, dir: 'left', band: 280, w: 560, h: 260, color: '#E8B84B' }) : '');
      },
    },
    {
      name: 'dotFill', desc: 'A travelling light fills each letter as it passes — the word stands in outline, a glowing dot walks a dotted arc above it, and each letter fills solid behind the light; `mode` fills it in, drains it back to outline, or holds it standing, `arc` bows the path, `fill` is the per-letter fill time.',
      code: 'M.dotFill(frame, { text, mode, arc })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' +
          M.dotFill(lf, { text: 'MOTION', at: 10, dur: 60, size: 64, x: 280, y: 125, color: '#FBF6EC', dot: '#FFC53D', arc: 50, w: 560, h: 260 }) +
          M.dotFill(lf, { text: 'light fills', at: 80, dur: 50, size: 28, weight: 500, gap: -3, x: 280, y: 212, color: '#FF8A7A', dot: '#FFC53D', arc: 24, w: 560, h: 260 });
      },
    },
    {
      name: 'flame', desc: 'Abstract fire from bobbing bars — rounded rectangles of hash-varied heights stand on a baseline, tallest and hottest at the centre, each bobbing on its own phase with a paler core in front and embers rising; `mode` grows it in, dies it down, or holds the burn, `colors` is the heat palette cold to hot.',
      code: 'M.flame(frame, { cols, colors, mode })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const BLUE = ['#1D4ED8', '#2563EB', '#38BDF8', '#BAE6FD', '#FFFFFF'];
        const hero = lf < 118
          ? M.flame(lf, { at: 10, dur: 45, mode: 'in', x: 280, y: 228, width: 240, height: 150, cols: 24, seed: 7, w: 560, h: 260 })
          : M.flame(lf, { at: 118, dur: 30, mode: 'out', x: 280, y: 228, width: 240, height: 150, cols: 24, seed: 7, w: 560, h: 260 });
        return '<div style="position:absolute;inset:0;background:#1D1024;"></div>' + hero +
          M.flame(lf, { at: 62, dur: 34, mode: 'in', x: 92, y: 228, width: 96, height: 84, cols: 14, seed: 21, colors: BLUE, sparks: 10, w: 560, h: 260 }) +
          M.flame(lf, { at: 74, dur: 34, mode: 'in', x: 468, y: 228, width: 96, height: 84, cols: 14, seed: 33, colors: BLUE, sparks: 10, w: 560, h: 260 });
      },
    },
    {
      name: 'foldPlane', desc: 'Perspective accordion fold — the picture is cut into strips, alternate strips hinged and rotated in perspective with alternate shading, so it folds like a paper fan; `mode` folds it in, unfolds it, or holds the fold breathing, `axis` picks horizontal or vertical strips, `angle` is the peak fold.',
      code: 'M.foldPlane(frame, { html, folds, angle, mode })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const heroHtml = '<div style="position:absolute;left:60px;top:36px;width:440px;height:128px;background:#F4604E;display:flex;align-items:center;justify-content:center;font:800 84px system-ui;color:#FBF6EC;letter-spacing:4px;">FOLD</div>';
        const subHtml = '<div style="position:absolute;left:140px;top:196px;width:280px;height:44px;background:#1F8A8C;display:flex;align-items:center;justify-content:center;font:700 24px system-ui;color:#FBF6EC;">paper fan</div>';
        const hero = lf < 110
          ? M.foldPlane(lf, { html: heroHtml, at: 10, dur: 45, mode: 'in', x: 60, y: 36, w: 440, h: 128, folds: 6, angle: 42, perspective: 620 })
          : M.foldPlane(lf, { html: heroHtml, at: 110, dur: 40, mode: 'out', x: 60, y: 36, w: 440, h: 128, folds: 6, angle: 42, perspective: 620 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          M.foldPlane(lf, { html: subHtml, mode: 'sustain', speed: 0.05, axis: 'y', x: 140, y: 196, w: 280, h: 44, folds: 10, angle: 32, perspective: 900 });
      },
    },
    {
      name: 'tileScroll', desc: 'Seamless tiling of arbitrary html — the tile repeats in a grid and the whole field scrolls, wrapping on the tile period; `mirror` flips alternate cells so edges always match, `vx`/`vy` set the drift.',
      code: 'M.tileScroll(frame, { html, tileW, vx, mirror })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const tile = '<div style="position:absolute;inset:0;background:#F4604E;"><div style="position:absolute;left:18px;top:14px;width:44px;height:44px;border-radius:50%;background:#FBF6EC;"></div><div style="position:absolute;left:74px;top:52px;font:800 30px system-ui;color:#FBF6EC;">TILE</div></div>';
        const strip = '<div style="position:absolute;inset:0;background:#1F8A8C;"><div style="position:absolute;left:0;top:0;width:36px;height:52px;background:#FFC53D;"></div><div style="position:absolute;left:72px;top:10px;font:800 24px system-ui;color:#FBF6EC;">scroll</div></div>';
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' +
          M.tileScroll(lf, { html: tile, tileW: 140, tileH: 90, vx: 2, vy: 1, mirror: true, mode: 'sustain', x: 40, y: 24, w: 480, h: 150 }) +
          M.tileScroll(lf, { html: strip, tileW: 150, tileH: 52, vx: -3, mode: 'sustain', x: 40, y: 192, w: 480, h: 52 });
      },
    },
    {
      name: 'vegasStroke', desc: 'Contour light segments racing around letter outlines — the word stands as a faint outline and bright neon segments chase along the glyph contours, glow layers under a bright core; `segs`/`len` shape the segments, `speed` signs the direction.',
      code: 'M.vegasStroke(frame, { text, segs, speed })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const hero = lf < 110
          ? M.vegasStroke(lf, { text: 'VEGAS', x: 280, y: 92, size: 104, segs: 3, speed: 5, color: '#4EA8FF', mode: 'in', at: 10, dur: 30, w: 560, h: 260 })
          : M.vegasStroke(lf, { text: 'VEGAS', x: 280, y: 92, size: 104, segs: 3, speed: 5, color: '#4EA8FF', mode: 'out', at: 110, dur: 35, w: 560, h: 260 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          M.vegasStroke(lf, { text: 'neon contour', x: 280, y: 205, size: 44, segs: 5, len: 0.4, speed: -3, color: '#FFC53D', core: '#FFF6DE', glow: 0.55, mode: 'sustain', w: 560, h: 260 });
      },
    },
    {
      name: 'particleTunnel', desc: 'Particles streaming through a tunnel — dots spawn near the vanishing point and rush outward past the camera on a perspective scale, small and faint at the centre, large and streaking at the edges; `mode` rides the stream density.',
      code: 'M.particleTunnel(frame, { n, speed })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { n: 150, speed: 0.012, spin: 0.0012, x: 280, y: 130, w: 560, h: 260, colors: ['#4EA8FF', '#FFC53D', '#FF6B81', '#BFE3FF'] };
        const hero = lf < 110
          ? M.particleTunnel(lf, { ...opts, mode: 'in', at: 10, dur: 40 })
          : M.particleTunnel(lf, { ...opts, mode: 'out', at: 110, dur: 35 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:0;top:104px;width:560px;text-align:center;font:800 40px system-ui;letter-spacing:8px;color:#FBF6EC;">TUNNEL</div>';
      },
    },
    {
      name: 'emitterTrail', desc: 'A particle emitter riding a path — sparks are born at the moving producer, then age in place, drifting, shrinking and fading over their life, so the trail is a decaying wake behind the traveller.',
      code: 'M.emitterTrail(frame, { pts, rate, life })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const pts = [[50, 195], [180, 95], [340, 160], [510, 70]];
        const hero = M.emitterTrail(lf, { pts, at: 10, dur: 65, rate: 3, life: 55, r: 5, spread: 6, vy: -0.25, colors: ['#FFC53D', '#FF6B81', '#4EA8FF'], w: 560, h: 260 });
        let plane = '';
        if (lf >= 10 && lf <= 75) {
          const q = M.pathFly(lf, { pts, at: 10, dur: 65 });
          plane = '<svg style="position:absolute;left:0;top:0;" width="560" height="260" viewBox="0 0 560 260">' +
            '<polygon points="18,0 -12,9 -5,0 -12,-9" fill="#FBF6EC" transform="translate(' +
            q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ') rotate(' + q.angle.toFixed(1) + ')"/></svg>';
        }
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' +
          '<div style="position:absolute;left:0;top:104px;width:560px;text-align:center;font:800 40px system-ui;letter-spacing:8px;color:#FBF6EC;">WAKE</div>' +
          hero + plane;
      },
    },
    {
      name: 'flowField', desc: 'Streamlines through a seeded noise angle field — silk currents integrated step by step, growing along their own length, the field drifting so they slowly re-route.',
      code: 'M.flowField(frame, { n, curl })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { n: 80, steps: 36, step: 8, scale: 0.0028, curl: 2, width: 2, colors: ['#4EA8FF', '#3FB6FF', '#BFE3FF', '#FF6B81'], w: 560, h: 260 };
        const hero = lf < 115
          ? M.flowField(lf, { ...opts, mode: 'in', at: 10, dur: 45 })
          : M.flowField(lf, { ...opts, mode: 'out', at: 115, dur: 30 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:0;top:104px;width:560px;text-align:center;font:800 40px system-ui;letter-spacing:8px;color:#FBF6EC;">CURRENT</div>';
      },
    },
    {
      name: 'donutChart', desc: 'An animated donut chart — each datum sweeps its share of the ring in on a stagger while the centre counts up by exactly what has landed.',
      code: 'M.donutChart(frame, { data, r })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = {
          data: [{ v: 42, k: 'Video' }, { v: 27, k: 'Audio' }, { v: 18, k: 'Code' }, { v: 13, k: 'Docs' }],
          x: 210, y: 130, r: 90, labelSize: 15, centerLabel: 'SHARE', suffix: '%', highlight: 0, w: 560, h: 260,
        };
        const hero = lf < 115
          ? M.donutChart(lf, { ...opts, mode: 'in', at: 10, dur: 42, stagger: 7 })
          : M.donutChart(lf, { ...opts, mode: 'out', at: 115, dur: 18, stagger: 3 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:360px;top:104px;width:190px;text-align:center;font:800 40px system-ui;letter-spacing:6px;color:#FBF6EC;">SHARE</div>';
      },
    },
    {
      name: 'waveform', desc: 'An audio spectrum visualizer — seeded bars bounce on hash phases with peak caps hanging over them and a mirrored reflection under the baseline.',
      code: 'M.waveform(frame, { n: 36 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { n: 36, x: 28, y: 66, w: 344, h: 142, colors: ['#4EA8FF', '#FF6B81'] };
        const hero = lf < 118
          ? M.waveform(lf, { ...opts, mode: 'in', at: 10, dur: 30 })
          : M.waveform(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:392px;top:104px;width:160px;text-align:center;font:800 38px system-ui;letter-spacing:5px;color:#FBF6EC;">VOICE</div>';
      },
    },
    {
      name: 'constellation', desc: 'A plexus network — nodes drift on hash orbits while proximity links kindle and fade by distance, packets travelling a subset of the hairlines.',
      code: 'M.constellation(frame, { n: 30 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { n: 30, x: 24, y: 36, w: 344, h: 168, linkDist: 82, colors: ['#7FD4FF', '#3FB6A8', '#FF6B81'] };
        const hero = lf < 118
          ? M.constellation(lf, { ...opts, mode: 'in', at: 10, dur: 36 })
          : M.constellation(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:386px;top:108px;width:180px;text-align:center;font:800 32px system-ui;letter-spacing:4px;color:#FBF6EC;">PLEXUS</div>';
      },
    },
    {
      name: 'gauge', desc: 'A dial gauge — the needle sweeps past its mark on an overshoot ease and settles, arc fill and readout riding it against a redline zone.',
      code: 'M.gauge(frame, { value: 86 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { value: 86, x: 170, y: 128, r: 92, label: 'LOAD %', colors: ['#4EA8FF', '#3FB6A8', '#FFC53D'], zones: [{ from: 90, to: 100, color: '#FF6B81' }] };
        const hero = lf < 118
          ? M.gauge(lf, { ...opts, mode: 'in', at: 10, dur: 42 })
          : M.gauge(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:386px;top:108px;width:180px;text-align:center;font:800 32px system-ui;letter-spacing:4px;color:#FBF6EC;">GAUGE</div>';
      },
    },
    {
      name: 'topoLines', desc: 'A topographic map breathing — contour rings grow peak-outward, index contours carrying elevation labels, the seeded terrain slowly morphing.',
      code: 'M.topoLines(frame, { n: 15 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { n: 15, x: 170, y: 128, r: 98, colors: ['#FFC53D', '#3FB6A8', '#4EA8FF'] };
        const hero = lf < 118
          ? M.topoLines(lf, { ...opts, mode: 'in', at: 10, dur: 42 })
          : M.topoLines(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:386px;top:108px;width:180px;text-align:center;font:800 32px system-ui;letter-spacing:4px;color:#FBF6EC;">TOPO</div>';
      },
    },
    {
      name: 'kaleidoscope', desc: 'A mirrored mandala — a seeded motif mirrored across each wedge and rotated into twelve copies, breathing and slowly turning.',
      code: 'M.kaleidoscope(frame, { segments: 12 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { segments: 12, x: 170, y: 128, r: 98 };
        const hero = lf < 118
          ? M.kaleidoscope(lf, { ...opts, mode: 'in', at: 10, dur: 42 })
          : M.kaleidoscope(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:386px;top:108px;width:180px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">MANDALA</div>';
      },
    },
    {
      name: 'heatmap', desc: 'A calendar contribution grid — seeded activity cells pop in on a diagonal wave over a five-green intensity scale, a light band sweeping the columns.',
      code: 'M.heatmap(frame, { cols: 18 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { cols: 18, rows: 7, cell: 17, gap: 4, x: 240, y: 128, legend: true, peak: true };
        const hero = lf < 118
          ? M.heatmap(lf, { ...opts, mode: 'in', at: 10, dur: 48 })
          : M.heatmap(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:446px;top:108px;width:114px;text-align:center;font:800 24px system-ui;letter-spacing:2px;color:#FBF6EC;">STREAK</div>';
      },
    },
    {
      name: 'radarChart', desc: 'A spider chart — two skill profiles grow out axis by axis over a polygon web, vertices overshooting as they land.',
      code: 'M.radarChart(frame, { series })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = {
          x: 180, y: 128, r: 88,
          series: [[88, 64, 78, 52, 71, 90], [58, 82, 46, 86, 64, 55]],
        };
        const hero = lf < 118
          ? M.radarChart(lf, { ...opts, mode: 'in', at: 10, dur: 42 })
          : M.radarChart(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:380px;top:108px;width:170px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">SKILLS</div>';
      },
    },
    {
      name: 'candlestick', desc: 'An OHLC trading chart — seeded candles land one by one, a moving average draws over them, volume along the bottom.',
      code: 'M.candlestick(frame, { trend: 0.5 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { x: 200, y: 128, cw: 300, ch: 185, n: 20, seed: 7, trend: 0.5, volume: true, live: true };
        const hero = lf < 118
          ? M.candlestick(lf, { ...opts, mode: 'in', at: 10, dur: 48 })
          : M.candlestick(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:440px;top:108px;width:110px;text-align:center;font:800 24px system-ui;letter-spacing:2px;color:#FBF6EC;">TREND</div>';
      },
    },
    {
      name: 'spirograph', desc: 'A hypotrochoid rosette drawing itself — a pen rides a toothed wheel rolling inside a ring, three nested pens, gear fading as it completes.',
      code: 'M.spirograph(frame, { ring: 84, wheel: 36 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { x: 190, y: 128, r: 92, ring: 84, wheel: 36, pen: 0.78, pens: 3 };
        const hero = lf < 118
          ? M.spirograph(lf, { ...opts, mode: 'in', at: 10, dur: 72 })
          : M.spirograph(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:380px;top:108px;width:170px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">ROSETTE</div>';
      },
    },
    {
      name: 'voronoi', desc: 'Seeded sites drift slowly and their stained-glass cells are recomputed every frame — borders breathe as cells trade area.',
      code: 'M.voronoi(frame, { n: 30 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { x: 190, y: 128, cw: 320, ch: 190, n: 24, seed: 7 };
        const hero = lf < 118
          ? M.voronoi(lf, { ...opts, mode: 'in', at: 10, dur: 48 })
          : M.voronoi(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:380px;top:108px;width:170px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">CELLS</div>';
      },
    },
    {
      name: 'phyllotaxis', desc: 'Golden-angle seed spiral — 137.507764 degrees between seeds packs a sunflower head with no gaps and no spokes.',
      code: 'M.phyllotaxis(frame, { n: 520 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { x: 190, y: 128, r: 92, n: 340 };
        const hero = lf < 118
          ? M.phyllotaxis(lf, { ...opts, mode: 'in', at: 10, dur: 54 })
          : M.phyllotaxis(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:380px;top:108px;width:170px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">137.5&deg;</div>';
      },
    },
    {
      name: 'boids', desc: 'Reynolds flocking — separation, alignment, cohesion integrated deterministically from frame 0; the flock follows an orbiting attractor.',
      code: 'M.boids(frame, { n: 90 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { x: 190, y: 128, cw: 340, ch: 200, n: 60, size: 6 };
        const hero = lf < 118
          ? M.boids(lf, { ...opts, mode: 'in', at: 10, dur: 40 })
          : M.boids(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:380px;top:108px;width:170px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">FLOCK</div>';
      },
    },
    {
      name: 'pendulumWave', desc: 'The pendulum-wave apparatus — graded pendulums released in phase drift into travelling waves, then snap back into unison.',
      code: 'M.pendulumWave(frame, { n: 15 })', cycle: 150,
      draw(f) {
        const lf = f % 150;
        const opts = { x: 215, y: 62, cw: 300, n: 15, length: 165, bob: 9, amp: 22, base: 36, cycle: 420, release: 10, w: 560, h: 315 };
        const hero = lf < 118
          ? M.pendulumWave(lf, { ...opts, mode: 'in', at: 10, dur: 36 })
          : M.pendulumWave(lf, { ...opts, mode: 'out', at: 118, dur: 20 });
        return '<div style="position:absolute;inset:0;background:#141118;"></div>' + hero +
          '<div style="position:absolute;left:380px;top:108px;width:170px;text-align:center;font:800 28px system-ui;letter-spacing:3px;color:#FBF6EC;">PHASE</div>';
      },
    },
  ];

  const grid = document.getElementById('demo-grid');
  if (grid) {
    demos.forEach((d, i) => {
      const el = document.createElement('div');
      el.className = 'demo';
      el.innerHTML = '<div class="demo-stage" id="demo-' + i + '"></div>' +
        '<div class="demo-meta"><h3>' + d.name + '</h3><p>' + d.desc + '</p><code>' + d.code + '</code></div>';
      grid.appendChild(el);
      const r = addRunner(makeStage(el.querySelector('.demo-stage'), W, H), d.cycle, d.draw);
      // Hover replays the card from frame 0 — the preview motion of the v0.61 hover pass.
      if (!reduced) el.addEventListener('mouseenter', () => { r.t0 = lastF; });
    });
  }

  // ---------- playground ----------
  const playStage = document.getElementById('play-stage');
  const playCode = document.getElementById('play-code');
  const playControls = document.getElementById('play-controls');
  const PW = 640, PH = 340, PCX = PW / 2, PCY = PH / 2;

  const playDefs = {
    pop: {
      label: 'pop — spring entrance', cycle: 100,
      params: [
        { k: 'stiffness', label: 'stiffness', min: 40, max: 260, step: 5, val: 120 },
        { k: 'damping', label: 'damping', min: 4, max: 26, step: 1, val: 11 },
        { k: 'size', label: 'radius', min: 30, max: 100, step: 2, val: 64 },
      ],
      draw(f, p) {
        const s = M.pop(f, { at: 10, stiffness: p.stiffness, damping: p.damping });
        return M.dot({ x: PCX, y: PCY, r: p.size, color: C.orange, scale: Math.max(s, 0.001), candy: true });
      },
      code(p) { return 'M.pop(frame, { at: 10, stiffness: ' + p.stiffness + ', damping: ' + p.damping + ' })'; },
    },
    fly: {
      label: 'fly — arc flight with trail', cycle: 120,
      params: [
        { k: 'arc', label: 'arc height', min: 0, max: 220, step: 5, val: 150 },
        { k: 'dur', label: 'duration (frames)', min: 30, max: 110, step: 2, val: 76 },
        { k: 'ghosts', label: 'trail ghosts', min: 0, max: 9, step: 1, val: 5 },
      ],
      draw(f, p) {
        const o = { at: 8, dur: p.dur, from: { x: 80, y: 270 }, to: { x: 560, y: 270 }, arc: p.arc, ghosts: p.ghosts };
        let s = '';
        for (const t of M.trail(f, o)) s += M.dot({ x: t.x, y: t.y, r: 30, color: C.blue, scale: t.scale, opacity: t.opacity });
        const q = M.fly(f, o);
        return s + M.dot({ x: q.x, y: q.y, r: 33, color: C.blue, candy: true, glow: true });
      },
      code(p) { return 'M.fly(frame, { at: 8, dur: ' + p.dur + ', from, to, arc: ' + p.arc + ' })\nM.trail(frame, { …, ghosts: ' + p.ghosts + ' })'; },
    },
    burst: {
      label: 'burst — particle burst', cycle: 110,
      params: [
        { k: 'n', label: 'particles', min: 4, max: 28, step: 1, val: 14 },
        { k: 'dist', label: 'distance', min: 60, max: 260, step: 5, val: 170 },
      ],
      draw(f, p) {
        let s = M.burst(f, { x: PCX, y: PCY, at: 14, n: p.n, dist: p.dist });
        const v = M.pop(f, { at: 6, stiffness: 120, damping: 10 });
        return s + M.dot({ x: PCX, y: PCY, r: 38, color: C.yellow, scale: Math.max(v, 0.001), candy: true });
      },
      code(p) { return 'M.burst(frame, { at: 14, n: ' + p.n + ', dist: ' + p.dist + ' })'; },
    },
    countUp: {
      label: 'countUp — number counter', cycle: 115,
      params: [
        { k: 'to', label: 'count to', min: 10, max: 999, step: 1, val: 100 },
        { k: 'dur', label: 'duration (frames)', min: 20, max: 100, step: 2, val: 70 },
      ],
      draw(f, p) {
        const n = M.countUp(f, { at: 6, dur: p.dur, from: 0, to: p.to });
        return '<div style="position:absolute;left:0;right:0;top:96px;text-align:center;">' +
          '<span style="font:800 130px sans-serif;color:' + C.purple + ';">' + n + '</span></div>';
      },
      code(p) { return 'M.countUp(frame, { at: 6, dur: ' + p.dur + ', from: 0, to: ' + p.to + ' })'; },
    },
  };

  let playKey = 'pop';
  const playState = {};
  Object.keys(playDefs).forEach((k) => {
    playState[k] = {};
    playDefs[k].params.forEach((pr) => { playState[k][pr.k] = pr.val; });
  });
  const playInner = playStage ? makeStage(playStage, PW, PH) : null;
  let playRunner = null;

  function renderControls() {
    const def = playDefs[playKey];
    let h = '<h3>Primitive</h3><div class="ctl"><select id="play-select">' +
      Object.keys(playDefs).map((k) => '<option value="' + k + '"' + (k === playKey ? ' selected' : '') + '>' + playDefs[k].label + '</option>').join('') +
      '</select></div>';
    def.params.forEach((pr) => {
      h += '<div class="ctl"><label>' + pr.label + '<output id="out-' + pr.k + '">' + playState[playKey][pr.k] + '</output></label>' +
        '<input type="range" id="rng-' + pr.k + '" min="' + pr.min + '" max="' + pr.max + '" step="' + pr.step + '" value="' + playState[playKey][pr.k] + '"></div>';
    });
    playControls.innerHTML = h;
    document.getElementById('play-select').addEventListener('change', (e) => {
      playKey = e.target.value;
      renderControls();
      mountPlayground();
    });
    def.params.forEach((pr) => {
      document.getElementById('rng-' + pr.k).addEventListener('input', (e) => {
        playState[playKey][pr.k] = Number(e.target.value);
        document.getElementById('out-' + pr.k).textContent = e.target.value;
        updatePlayCode();
      });
    });
  }
  function updatePlayCode() {
    if (playCode) playCode.textContent = playDefs[playKey].code(playState[playKey]);
  }
  function mountPlayground() {
    if (playRunner) {
      const i = runners.indexOf(playRunner);
      if (i >= 0) runners.splice(i, 1);
    }
    const def = playDefs[playKey];
    playRunner = { stage: playInner, cycle: def.cycle, draw: (f) => def.draw(f, playState[playKey]) };
    runners.push(playRunner);
    apply(playRunner, reduced ? Math.floor(def.cycle * 0.45) : 0);
    updatePlayCode();
  }
  if (playStage && playControls) {
    renderControls();
    mountPlayground();
  }

  // ---------- one rAF loop for everything (30 virtual fps) ----------
  if (!reduced) {
    const t0 = performance.now();
    (function tick(now) {
      const f = Math.floor((now - t0) / (1000 / 30));
      lastF = f;
      for (const r of runners) {
        if (visibility.get(r.stage) === false) continue; // off-screen: don't redraw
        apply(r, f - (r.t0 || 0));
      }
      requestAnimationFrame(tick);
    })(t0);
  }
})();
