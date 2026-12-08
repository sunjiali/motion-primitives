// border-beam — a luminous gradient segment orbits a rounded-rect
// border: the "Thinking..." hero pill wears a continuously orbiting
// multicolor beam, the Subscribe pill fades its beam in, and the
// title pill's beam fades out at the close — one primitive, three
// modes ('orbit' / 'in' / 'out'). Silent, 16:9, no loop tricks. The
// dark ground and multicolor beam follow the source post (a
// "Thinking..." input pill wearing a continuously shifting
// multicolor gradient border, plus a hover glow on a Subscribe
// button, @aicoffeechat on Threads).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const GROUND = '#141118', PILL = '#211D2B', PEARL = '#F2EDE4', GOLD = '#E8B84B', CORAL = '#FF8A7A', BLUE = '#3FB6FF', VIOLET = '#B388FF';
    const pill = (x, y, w, h, r, label, size, weight, color) =>
      '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;background:' + PILL + ';color:' + color + ';font:' + weight + ' ' + size + 'px system-ui;display:flex;align-items:center;justify-content:center;">' + label + '</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + PEARL + ';opacity:.55;">M.borderBeam(frame, { mode: \'orbit\' })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + GROUND + ';"></div>' +
      pill(420, 118, 440, 64, 32, 'borderBeam', 40, 500, PEARL) +
      M.borderBeam(frame, { x: 420, y: 118, w: 440, h: 64, r: 32, border: 2, colors: [PEARL, GOLD], mode: 'out', at: 110, dur: 40, speed: 2 }) +
      pill(340, 280, 600, 120, 60, 'Thinking...', 54, 600, PEARL) +
      M.borderBeam(frame, { x: 340, y: 280, w: 600, h: 120, r: 60, border: 3, colors: [BLUE, VIOLET, CORAL], speed: 2 }) +
      pill(440, 470, 400, 72, 36, 'Subscribe', 36, 600, PEARL) +
      M.borderBeam(frame, { x: 440, y: 470, w: 400, h: 72, r: 36, border: 2, colors: [GOLD, CORAL], mode: 'in', at: 60, dur: 40, speed: 2 }) +
      code;
  },
};
