// gauge — a dial needle sweeps past its mark and settles:
// gauge's needle rides an overshoot ease to 86 against a redline
// zone, arc fill and readout following the needle exactly; a
// smaller FPS dial runs bottom-right, then both sweep back.
// Silent, 16:9. Filed by the 2026-12-18 research supplement;
// corroborated 2026-12-22 by @juanpablo.editss' speedometer
// breakdown (45 -> 240 FPS gauge).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.gauge(frame, { value: 86 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">gauge</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 84px system-ui;letter-spacing:12px;color:' + CREAM + ';">GAUGE</div>';
    const heroOpts = {
      value: 86, x: 400, y: 370, r: 230, label: 'LOAD %',
      colors: ['#4EA8FF', '#3FB6A8', '#FFC53D'],
      zones: [{ from: 90, to: 100, color: '#FF6B81' }],
    };
    const hero = frame < 118
      ? M.gauge(frame, { ...heroOpts, mode: 'in', at: 10, dur: 42 })
      : M.gauge(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      value: 240, max: 300, ticks: 30, x: 1050, y: 520, r: 105,
      label: 'FPS', color: '#FFC53D',
    };
    const sub = frame < 122
      ? M.gauge(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.gauge(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
