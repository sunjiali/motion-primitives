// cursorReveal — a cursor-driven progressive reveal: the wrapped
// content is hidden until the brush passes over it, and what the
// cursor has uncovered stays uncovered — the text is written by the
// cursor itself. Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81', CYAN = '#3FB6FF', TEAL = '#2FD6A3';
    const heroPts = [[380, 300], [520, 268], [640, 300], [760, 332], [900, 300]];
    const subPts = [[400, 610], [560, 610], [720, 610], [880, 610]];
    const againPts = [[460, 470], [560, 440], [640, 470], [720, 500], [820, 470]];
    const title = '<div style="position:absolute;inset:0;display:flex;justify-content:center;padding-top:120px;font:800 64px system-ui;color:' + CREAM + ';">CURSOR REVEAL</div>';
    const hero = '<div style="position:absolute;left:640px;top:300px;transform:translate(-50%,-50%);font:800 110px system-ui;color:' + CORAL + ';white-space:nowrap;">REVEAL</div>';
    const sub = '<div style="position:absolute;left:640px;top:610px;transform:translate(-50%,-50%);font:500 32px system-ui;color:' + CYAN + ';white-space:nowrap;">only where the cursor has been</div>';
    const again = '<div style="position:absolute;left:640px;top:470px;transform:translate(-50%,-50%);font:800 72px system-ui;color:' + TEAL + ';white-space:nowrap;">AGAIN</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.cursorReveal(frame, { pts, r: 48 })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title +
      M.cursorReveal(frame, { html: hero, pts: heroPts, at: 10, dur: 45, r: 56 }) +
      M.cursorReveal(frame, { html: sub, pts: subPts, at: 60, dur: 40, r: 36 }) +
      M.cursorReveal(frame, { html: again, pts: againPts, at: 110, dur: 35, r: 24 }) +
      code;
  },
};
