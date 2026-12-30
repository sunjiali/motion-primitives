// phyllotaxis — golden-angle seed spiral: 520 seeds bloom
// centre-out at 137.507764-degree divergence, radius growing
// with sqrt(index), colour grading brown centre to pink rim,
// the head turning slowly; a smaller head bottom-right runs at
// 137 degrees flat and collapses into spokes — half a degree
// off and the packing fails. Then both drain rim-first.
// Silent, 16:9. Filed by the 2026-12-28 sweep (@polyhop's
// Phyllotaxis Flow).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.phyllotaxis(frame, { n: 520 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">phyllotaxis</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:4px;color:' + CREAM + ';">137.5&deg;</div>';
    const heroOpts = { x: 430, y: 385, r: 248, n: 520 };
    const hero = frame < 118
      ? M.phyllotaxis(frame, { ...heroOpts, mode: 'in', at: 10, dur: 54 })
      : M.phyllotaxis(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 520, r: 105, n: 300, angle: 137,
      colors: ['#2B4A8A', '#4EA8FF', '#3FB6A8'],
    };
    const sub = frame < 122
      ? M.phyllotaxis(frame, { ...subOpts, mode: 'in', at: 55, dur: 40 })
      : M.phyllotaxis(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
