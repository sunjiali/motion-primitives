// radialBlur — CC Radial Blur (zoom): the hero word bursts into
// radial streaks from one focal point, the sub-line follows with a
// gentler burst, and the title sharpens out of its standing blur at
// the close — one primitive, three modes, one focal point for the
// whole film (the honest CC Radial Blur behaviour).
// Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81';
    const word = '<div style="position:absolute;left:640px;top:330px;transform:translate(-50%,-50%);font:800 120px system-ui;color:' + CORAL + ';white-space:nowrap;">ZOOM</div>';
    const sub = '<div style="position:absolute;left:640px;top:500px;transform:translate(-50%,-50%);font:500 36px system-ui;color:' + CREAM + ';white-space:nowrap;">streaks from a single point</div>';
    const title = '<div style="position:absolute;inset:0;display:flex;justify-content:center;padding-top:120px;font:800 64px system-ui;color:' + CREAM + ';">RADIAL BLUR</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.radialBlur(frame, { copies: 16, decay: 0.75 })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      M.radialBlur(frame, { html: title, at: 110, dur: 40, mode: 'out', cx: 640, cy: 360, copies: 64, decay: 0.92 }) +
      M.radialBlur(frame, { html: word, at: 10, dur: 45, cx: 640, cy: 330 }) +
      M.radialBlur(frame, { html: sub, at: 60, dur: 40, maxScale: 1.25, cx: 640, cy: 330, copies: 48, decay: 0.9 }) +
      code;
  },
};
