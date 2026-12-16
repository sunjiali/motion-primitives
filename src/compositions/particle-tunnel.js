// particle-tunnel — particles streaming through a tunnel: dots
// spawn near the vanishing point behind the word and rush outward
// past the camera on a perspective scale, streaking as they near,
// the stream density ramping in, holding, then draining out.
// Silent, 16:9. The beat is @danzeyss's particle tunnel tutorial.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.particleTunnel(frame, { n: 220, speed: 0.011 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">particleTunnel</div>';
    const word = '<div style="position:absolute;left:0;top:318px;width:1280px;text-align:center;font:800 92px system-ui;letter-spacing:14px;color:' + CREAM + ';">TUNNEL</div>';
    // Stream density ramps in, holds, then drains — the same
    // primitive gated by frame (depth phase rides the raw frame,
    // so no particle jumps at the gate).
    const opts = { n: 220, speed: 0.011, spin: 0.0012, x: 640, y: 368, colors: ['#4EA8FF', '#FFC53D', '#FF6B81', '#BFE3FF'] };
    const hero = frame < 110
      ? M.particleTunnel(frame, { ...opts, mode: 'in', at: 10, dur: 40 })
      : M.particleTunnel(frame, { ...opts, mode: 'out', at: 110, dur: 35 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + title + word + code;
  },
};
