// pendulum-wave — the pendulum-wave apparatus: 15 pendulums of
// graded length released together in phase drift into travelling
// waves and braids (each completes base+i swings per cycle); a
// smaller 9-bob amber/blue rig bottom-right runs a faster cycle.
// Then both shrink away. Silent, 16:9.
// Filed by the 2027-01-01 research supplement (pendulum-wave
// explainers: @mathbagel, @equationsinmotion, @sciencevisualised).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.pendulumWave(frame, { n: 15 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">pendulumWave</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">PHASE</div>';
    const heroOpts = { x: 480, y: 185, cw: 620, n: 15, length: 360, amp: 22, base: 36, cycle: 420, release: 10 };
    const hero = frame < 118
      ? M.pendulumWave(frame, { ...heroOpts, mode: 'in', at: 10, dur: 36 })
      : M.pendulumWave(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 430, cw: 300, n: 9, length: 170, bob: 11,
      base: 24, cycle: 300, amp: 22, release: 55, colors: ['#FFC53D', '#4EA8FF'],
    };
    const sub = frame < 122
      ? M.pendulumWave(frame, { ...subOpts, mode: 'in', at: 55, dur: 30 })
      : M.pendulumWave(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
