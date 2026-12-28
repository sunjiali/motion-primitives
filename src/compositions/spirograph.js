// spirograph — a hypotrochoid rosette drawing itself: a pen
// riding a toothed wheel (36 teeth) rolling inside a toothed
// ring (84 teeth) traces a 7-petal curve, three nested pens in
// pink/amber/teal, the gear ring and rolling wheel visible
// while it draws and fading as it completes; a smaller
// 10-petal rosette runs bottom-right, then both retract back
// along themselves. Silent, 16:9. Filed by the 2026-12-24
// research supplement (gap analysis; harmonograph read).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.spirograph(frame, { ring: 84, wheel: 36 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">spirograph</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">ROSETTE</div>';
    const heroOpts = { x: 430, y: 365, r: 205, ring: 84, wheel: 36, pen: 0.78, pens: 3 };
    const hero = frame < 118
      ? M.spirograph(frame, { ...heroOpts, mode: 'in', at: 10, dur: 72 })
      : M.spirograph(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 545, r: 105, ring: 60, wheel: 42, pen: 0.6, pens: 2,
      colors: ['#FFC53D', '#4EA8FF'],
    };
    const sub = frame < 122
      ? M.spirograph(frame, { ...subOpts, mode: 'in', at: 55, dur: 40 })
      : M.spirograph(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
