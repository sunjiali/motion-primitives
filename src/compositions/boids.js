// boids — Reynolds flocking: 90 triangular agents steer by
// separation / alignment / cohesion, integrated deterministically
// from frame 0, following an attractor that orbits the panel;
// a smaller amber/blue flock bottom-right runs follow:false and
// mills on its own. Then both shrink away. Silent, 16:9.
// Filed by the 2026-12-30 sweep (@arpita_techai's 4,000-particle
// boids, @dariendrito's TouchDesigner flocking study).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.boids(frame, { n: 90 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">boids</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">FLOCK</div>';
    const heroOpts = { x: 430, y: 385, cw: 720, ch: 420, n: 90, size: 8 };
    const hero = frame < 118
      ? M.boids(frame, { ...heroOpts, mode: 'in', at: 10, dur: 40 })
      : M.boids(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 545, cw: 330, ch: 190, n: 36, size: 6, seed: 11,
      follow: false, colors: ['#FFC53D', '#4EA8FF'],
    };
    const sub = frame < 122
      ? M.boids(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.boids(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
