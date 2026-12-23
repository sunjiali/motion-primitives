// topo-lines — a topographic map breathing: topoLines' contour
// rings grow peak-outward, the seeded harmonic field slowly
// morphing the terrain, index contours carrying elevation
// labels; a smaller amber hill runs bottom-right, then both
// drain plain-inward. Silent, 16:9. Filed by the 2026-12-18
// research supplement; corroborated 2026-12-23 by animated
// topographic contour tutorials (Cybliz Dcode's coded
// "TOPOGRAPHIC FLOW" contour effect).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.topoLines(frame, { n: 15 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">topoLines</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 84px system-ui;letter-spacing:12px;color:' + CREAM + ';">TOPO</div>';
    const heroOpts = {
      n: 15, x: 400, y: 375, r: 245,
      colors: ['#FFC53D', '#3FB6A8', '#4EA8FF'],
    };
    const hero = frame < 118
      ? M.topoLines(frame, { ...heroOpts, mode: 'in', at: 10, dur: 42 })
      : M.topoLines(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      n: 10, x: 1050, y: 520, r: 105, seed: 5, color: '#FFC53D',
    };
    const sub = frame < 122
      ? M.topoLines(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.topoLines(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
