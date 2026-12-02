// pixelate — a retro pixelation resolve: the wrapped content is
// rendered as chunky square pixels that refine to sharp, and sharp
// content can pixelate back out to blocks. Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81', CYAN = '#3FB6FF', TEAL = '#2FD6A3';
    const title = '<div style="position:absolute;inset:0;display:flex;justify-content:center;padding-top:120px;font:800 64px system-ui;color:' + CREAM + ';">PIXELATE</div>';
    const hero = '<div style="position:absolute;left:640px;top:300px;transform:translate(-50%,-50%);font:800 110px system-ui;color:' + CORAL + ';white-space:nowrap;">PIXEL</div>';
    const sub = '<div style="position:absolute;left:640px;top:610px;transform:translate(-50%,-50%);font:500 32px system-ui;color:' + CYAN + ';white-space:nowrap;">chunky pixels, then sharp</div>';
    const sharp = '<div style="position:absolute;left:640px;top:470px;transform:translate(-50%,-50%);font:800 72px system-ui;color:' + TEAL + ';white-space:nowrap;">SHARP</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.pixelate(frame, { mode: \'in\', size: 24 })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title +
      M.pixelate(frame, { html: hero, at: 10, dur: 45, size: 32 }) +
      M.pixelate(frame, { html: sub, at: 60, dur: 40, size: 24 }) +
      M.pixelate(frame, { html: sharp, at: 110, dur: 35, mode: 'out', size: 20 }) +
      code;
  },
};
