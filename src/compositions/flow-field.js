// flow-field — silk currents stream around the word CURRENT:
// flowField integrates 150 streamlines through a seeded noise
// angle field, each growing along its own length on a hash
// stagger, the field drifting so the currents slowly re-route,
// then retracting the same way; a tighter-curl amber band runs
// along the bottom. Silent, 16:9. The beat is the generative
// flow-field staple (@jaev.gallery's "a grid of directions"
// explainer, @devtools.en's 30-lines-of-JS version).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.flowField(frame, { n: 150, curl: 2 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">flowField</div>';
    const word = '<div style="position:absolute;left:0;top:318px;width:1280px;text-align:center;font:800 92px system-ui;letter-spacing:14px;color:' + CREAM + ';">CURRENT</div>';
    const heroOpts = {
      n: 150, steps: 46, step: 9, scale: 0.0016, curl: 2, width: 2.2,
      colors: ['#4EA8FF', '#3FB6FF', '#BFE3FF', '#FF6B81'],
    };
    const hero = frame < 115
      ? M.flowField(frame, { ...heroOpts, mode: 'in', at: 10, dur: 45 })
      : M.flowField(frame, { ...heroOpts, mode: 'out', at: 115, dur: 30 });
    const subOpts = {
      n: 46, steps: 30, step: 8, scale: 0.0032, curl: 2.6, width: 2,
      y: 560, h: 110, color: '#FFC53D', seed: 7,
    };
    const sub = frame < 120
      ? M.flowField(frame, { ...subOpts, mode: 'in', at: 55, dur: 40 })
      : M.flowField(frame, { ...subOpts, mode: 'out', at: 120, dur: 25 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
