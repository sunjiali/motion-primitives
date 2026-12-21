// constellation — a plexus web drifts: constellation's nodes
// ride hash orbits while proximity links kindle and fade by
// distance, packets travelling a subset of the hairlines; a
// smaller amber web runs bottom-right, then both fade away.
// Silent, 16:9. Filed by the 2026-12-18 research supplement
// (the network / AI / data backdrop).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.constellation(frame, { n: 54 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">constellation</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 84px system-ui;letter-spacing:12px;color:' + CREAM + ';">PLEXUS</div>';
    const heroOpts = {
      n: 54, x: 60, y: 170, w: 760, h: 430, linkDist: 150,
      colors: ['#7FD4FF', '#3FB6A8', '#FF6B81'],
    };
    const hero = frame < 118
      ? M.constellation(frame, { ...heroOpts, mode: 'in', at: 10, dur: 36 })
      : M.constellation(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      n: 22, x: 880, y: 470, w: 340, h: 130, linkDist: 95,
      color: '#FFC53D', seed: 5,
    };
    const sub = frame < 122
      ? M.constellation(frame, { ...subOpts, mode: 'in', at: 55, dur: 24 })
      : M.constellation(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
