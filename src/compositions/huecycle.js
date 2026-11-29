// hueCycle — CSS hue-rotate colour cycle: the hero word sweeps once
// through the whole spectrum and lands back on its own colour, while a
// rainbow ring cycles forever underneath — one filter, every colour.
// Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81', BLUE = '#3FB6FF';
    const title = '<div style="position:absolute;inset:0;display:flex;justify-content:center;padding-top:120px;font:800 64px system-ui;color:' + CREAM + ';">HUE CYCLE</div>';
    const word = '<div style="position:absolute;left:640px;top:300px;transform:translate(-50%,-50%);font:800 110px system-ui;color:' + CORAL + ';white-space:nowrap;">SPECTRUM</div>';
    const ring = '<div style="position:absolute;left:560px;top:390px;width:160px;height:160px;border-radius:50%;background:conic-gradient(from 0deg,#FF0000,#FFFF00,#00FF00,#00FFFF,#0000FF,#FF00FF,#FF0000);"><div style="position:absolute;left:30px;top:30px;width:100px;height:100px;border-radius:50%;background:' + INK + ';"></div></div>';
    const sub = '<div style="position:absolute;left:640px;top:610px;transform:translate(-50%,-50%);font:500 32px system-ui;color:' + BLUE + ';white-space:nowrap;">one filter, every colour</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.hueCycle(frame, { mode: \'cycle\', speed: 2 })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title +
      M.hueCycle(frame, { html: ring, mode: 'cycle', speed: 2 }) +
      M.hueCycle(frame, { html: word, at: 10, dur: 45 }) +
      M.hueCycle(frame, { html: sub, at: 60, dur: 40, to: 180 }) +
      code;
  },
};
