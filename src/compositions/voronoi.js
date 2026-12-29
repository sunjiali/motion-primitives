// voronoi — seeded sites drifting slowly, cells recomputed per
// frame by half-plane clipping: 30 Lloyd-relaxed sites grow their
// stained-glass cells centre-first, borders breathing as the sites
// orbit their anchors; a smaller 16-site panel in amber/blue runs
// bottom-right, then both drain back into their sites. Silent,
// 16:9. Filed by the 2026-12-24 research supplement (stained-glass
// / cell read).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.voronoi(frame, { n: 30 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">voronoi</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">CELLS</div>';
    const heroOpts = { x: 430, y: 375, cw: 720, ch: 420, n: 30, seed: 7 };
    const hero = frame < 118
      ? M.voronoi(frame, { ...heroOpts, mode: 'in', at: 10, dur: 48 })
      : M.voronoi(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 545, cw: 330, ch: 190, n: 16, seed: 11,
      colors: ['#FFC53D', '#4EA8FF'],
    };
    const sub = frame < 122
      ? M.voronoi(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.voronoi(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
