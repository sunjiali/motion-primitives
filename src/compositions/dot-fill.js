// dot-fill — a travelling light fills each letter as it passes:
// the hero word stands in outline while a gold dot walks a dotted
// arc above it and each letter fills solid behind the light, the
// sub-line fills the same way smaller, and the title drains back
// to outline at the close as its dot walks home — one primitive,
// both directions. Silent, 16:9, no loop tricks. The beat is
// @salar.aliyani7's outline word + travelling dot.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC', GOLD = '#FFC53D', CORAL = '#FF8A7A';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.dotFill(frame, { text: \'MOTION\', mode: \'in\' })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      M.dotFill(frame, { text: 'dotFill', at: 110, dur: 40, mode: 'out', size: 56, x: 640, y: 140, color: CREAM, dot: GOLD, arc: 62 }) +
      M.dotFill(frame, { text: 'MOTION', at: 10, dur: 60, mode: 'in', size: 150, x: 640, y: 370, color: CREAM, dot: GOLD, arc: 70 }) +
      M.dotFill(frame, { text: 'the light fills each letter', at: 70, dur: 40, mode: 'in', size: 40, weight: 500, gap: -6, x: 640, y: 560, color: CORAL, dot: GOLD, arc: 44 }) +
      code;
  },
};
