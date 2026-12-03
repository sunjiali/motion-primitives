// pillSlide — a tab pill that slides between slots and stretches
// while it travels, because its leading and trailing edges ride two
// different springs (front ω₀ 19, back ω₀ 11): the pill elongates
// mid-hop and snaps back to its rest width as the slow edge catches
// up. Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CYAN = '#3FB6FF', TEAL = '#2FD6A3';
    const slots = [415, 640, 865];
    const labels = ['Overview', 'Analytics', 'Reports'];
    const hop = frame < 55 ? [0, 1, 10] : frame < 100 ? [1, 2, 55] : [2, 0, 100];
    const title = '<div style="position:absolute;inset:0;display:flex;justify-content:center;padding-top:120px;font:800 64px system-ui;color:' + CREAM + ';">PILL SLIDE</div>';
    const bar = '<div style="position:absolute;left:190px;top:252px;width:900px;height:96px;background:rgba(251,246,236,0.07);border-radius:48px;"></div>';
    const tabs = labels.map((t, i) =>
      '<div style="position:absolute;left:' + slots[i] + 'px;top:300px;transform:translate(-50%,-50%);font:500 28px system-ui;color:' + CREAM + ';white-space:nowrap;">' + t + '</div>').join('');
    const sub = '<div style="position:absolute;left:640px;top:470px;transform:translate(-50%,-50%);font:500 32px system-ui;color:' + TEAL + ';white-space:nowrap;">two springs, not one — the pill stretches mid-hop</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.pillSlide(frame, { x0, x1, omegaF: 19, omegaB: 11 })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title + bar +
      M.pillSlide(frame, { x0: slots[hop[0]], x1: slots[hop[1]], y: 300, w: 170, h: 64, at: hop[2], dur: 30, color: CYAN }) +
      tabs + sub + code;
  },
};
