// tile-scroll — seamless tiling: a coral TILE motif repeats in a
// mirrored grid drifting diagonally (edges always match), a teal
// strip below scrolls the other way unmirrored, then the hero
// field fades out — one primitive, both wrap modes. Silent, 16:9.
// The beat is @adobevideo's CC RepeTile seamless ceiling loop.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.tileScroll(frame, { html, tileW: 250, vx: 3, mirror: true })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">tileScroll</div>';
    const tile = '<div style="position:absolute;inset:0;background:#F4604E;">' +
      '<div style="position:absolute;left:28px;top:24px;width:72px;height:72px;border-radius:50%;background:' + CREAM + ';"></div>' +
      '<div style="position:absolute;left:118px;top:88px;font:800 52px system-ui;color:' + CREAM + ';letter-spacing:2px;">TILE</div></div>';
    const strip = '<div style="position:absolute;inset:0;background:#1F8A8C;">' +
      '<div style="position:absolute;left:0;top:0;width:52px;height:104px;background:#FFC53D;"></div>' +
      '<div style="position:absolute;left:104px;top:26px;font:800 44px system-ui;color:' + CREAM + ';">scroll</div></div>';
    // Hero fades in, drifts mirrored, then fades out on the same
    // primitive gated by frame (scroll phase rides the raw frame,
    // so the field never jumps at the gate).
    const hero = frame < 110
      ? M.tileScroll(frame, { html: tile, tileW: 250, tileH: 160, vx: 3, vy: 1.5, mirror: true, mode: 'in', at: 10, dur: 30, x: 140, y: 150, w: 1000, h: 320 })
      : M.tileScroll(frame, { html: tile, tileW: 250, tileH: 160, vx: 3, vy: 1.5, mirror: true, mode: 'out', at: 110, dur: 35, x: 140, y: 150, w: 1000, h: 320 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title + hero +
      M.tileScroll(frame, { html: strip, tileW: 300, tileH: 104, vx: -4, mode: 'sustain', x: 140, y: 510, w: 1000, h: 104 }) +
      code;
  },
};
