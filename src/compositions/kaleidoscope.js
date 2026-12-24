// kaleidoscope — a mirrored mandala blooming centre-outward:
// kaleidoscope's seeded motif mirrored across each wedge and
// rotated into twelve copies, breathing and slowly turning; a
// smaller eight-segment mandala runs bottom-right, then both
// fold back in. Silent, 16:9. Filed by the 2026-12-24 research
// supplement (looping kaleidoscope mandala reels, e.g.
// @futuremaster7 https://www.facebook.com/reel/1343385117707414/).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.kaleidoscope(frame, { segments: 12 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">kaleidoscope</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">MANDALA</div>';
    const heroOpts = { segments: 12, x: 400, y: 375, r: 245 };
    const hero = frame < 118
      ? M.kaleidoscope(frame, { ...heroOpts, mode: 'in', at: 10, dur: 42 })
      : M.kaleidoscope(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      segments: 8, x: 1050, y: 520, r: 105, seed: 5, spin: -0.35,
      colors: ['#FFC53D', '#FF6B81', '#FBF6EC'],
    };
    const sub = frame < 122
      ? M.kaleidoscope(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.kaleidoscope(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
