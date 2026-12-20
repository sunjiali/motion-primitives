// waveform — a voice-note spectrum bounces: waveform's seeded
// bars ride hash phases under hanging peak caps, mirrored under
// the baseline, colours grading blue to pink with level; a
// smaller fall-profile analyser runs bottom-right, then both
// ramp down. Silent, 16:9. Filed by the 2026-12-18 research
// supplement (pairs with the sfx score for podcast pieces).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.waveform(frame, { n: 44 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">waveform</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 84px system-ui;letter-spacing:12px;color:' + CREAM + ';">VOICE</div>';
    const heroOpts = {
      n: 44, x: 70, y: 240, w: 780, h: 310,
      colors: ['#4EA8FF', '#FF6B81'],
    };
    const hero = frame < 118
      ? M.waveform(frame, { ...heroOpts, mode: 'in', at: 10, dur: 30 })
      : M.waveform(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      n: 24, x: 880, y: 470, w: 340, h: 130,
      profile: 'fall', mirror: 0, caps: false, color: '#3FB6A8', seed: 5,
    };
    const sub = frame < 122
      ? M.waveform(frame, { ...subOpts, mode: 'in', at: 55, dur: 24 })
      : M.waveform(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
