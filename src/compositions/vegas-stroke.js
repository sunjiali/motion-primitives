// vegas-stroke — contour light segments racing around letter
// outlines: VEGAS stands as a faint blue outline, bright segments
// with a neon glow chase around the glyph contours, fade out, and
// a smaller gold line below races the other way throughout — one
// primitive, both directions. Silent, 16:9. The beat is
// @mayankg.design's AE Vegas process breakdown.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.vegasStroke(frame, { text: \'VEGAS\', segs: 3, speed: 9 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">vegasStroke</div>';
    // Hero segments fade in, race, then fade out on the same
    // primitive gated by frame (dash phase rides the raw frame,
    // so the segments never jump at the gate); the base outline
    // stands throughout.
    const hero = frame < 110
      ? M.vegasStroke(frame, { text: 'VEGAS', x: 640, y: 330, size: 230, segs: 3, len: 0.32, speed: 9, color: '#4EA8FF', mode: 'in', at: 10, dur: 30 })
      : M.vegasStroke(frame, { text: 'VEGAS', x: 640, y: 330, size: 230, segs: 3, len: 0.32, speed: 9, color: '#4EA8FF', mode: 'out', at: 110, dur: 35 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title + hero +
      M.vegasStroke(frame, { text: 'neon contour', x: 640, y: 560, size: 84, segs: 5, len: 0.4, speed: -5, color: '#FFC53D', core: '#FFF6DE', glow: 0.55, mode: 'sustain' }) +
      code;
  },
};
