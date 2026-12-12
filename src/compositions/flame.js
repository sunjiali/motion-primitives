// flame — abstract fire from bobbing bars: a hero flame grows up
// from the baseline and burns with a paler core and rising
// embers, two smaller blue flames ignite at its sides, then the
// hero dies down while the side flames keep burning — one
// primitive, both directions. Silent, 16:9, no loop tricks. The
// beat is @dash_nc's "Fire Breakdown" bar construction.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#1D1024', CREAM = '#FBF6EC';
    const BLUE = ['#1D4ED8', '#2563EB', '#38BDF8', '#BAE6FD', '#FFFFFF'];
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.flame(frame, { cols: 30, mode: \'in\' })</div>';
    const title = '<div style="position:absolute;left:0;top:56px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">flame</div>';
    // The hero is gated to its window: before `at` an 'in' flame is
    // empty anyway, but after the 'out' dies it must not regrow.
    const hero = frame < 118
      ? M.flame(frame, { at: 10, dur: 45, mode: 'in', x: 640, y: 612, width: 520, height: 340, cols: 30, seed: 7 })
      : M.flame(frame, { at: 118, dur: 30, mode: 'out', x: 640, y: 612, width: 520, height: 340, cols: 30, seed: 7 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title + hero +
      M.flame(frame, { at: 62, dur: 34, mode: 'in', x: 238, y: 612, width: 190, height: 168, cols: 16, seed: 21, colors: BLUE, sparks: 14 }) +
      M.flame(frame, { at: 74, dur: 34, mode: 'in', x: 1042, y: 612, width: 190, height: 168, cols: 16, seed: 33, colors: BLUE, sparks: 14 }) +
      code;
  },
};
