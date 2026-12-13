// fold-plane — perspective accordion fold: a coral FOLD panel
// folds flat -> folded like a paper fan (six horizontal strips,
// alternate hinges, alternate shading), a teal sub-panel stands
// folded on the vertical axis breathing slowly, then the hero
// unfolds back to flat — one primitive, both directions and both
// axes. Silent, 16:9, no loop tricks. The beat is
// @sebastian_jelic's CC Power Pin folding text loop.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.foldPlane(frame, { html, folds: 6, mode: \'in\' })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">foldPlane</div>';
    const heroHtml = '<div style="position:absolute;left:140px;top:190px;width:1000px;height:300px;background:#F4604E;display:flex;align-items:center;justify-content:center;font:800 190px system-ui;color:' + CREAM + ';letter-spacing:8px;">FOLD</div>';
    const subHtml = '<div style="position:absolute;left:340px;top:530px;width:600px;height:104px;background:#1F8A8C;display:flex;align-items:center;justify-content:center;font:700 52px system-ui;color:' + CREAM + ';">paper fan</div>';
    // The hero is gated to its window: before `at` an 'in' fold is
    // flat anyway, but after the 'out' unfolds it must not refold.
    const hero = frame < 110
      ? M.foldPlane(frame, { html: heroHtml, at: 10, dur: 45, mode: 'in', x: 140, y: 190, w: 1000, h: 300, folds: 6, angle: 42 })
      : M.foldPlane(frame, { html: heroHtml, at: 110, dur: 40, mode: 'out', x: 140, y: 190, w: 1000, h: 300, folds: 6, angle: 42 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title + hero +
      M.foldPlane(frame, { html: subHtml, mode: 'sustain', speed: 0.05, axis: 'y', x: 340, y: 530, w: 600, h: 104, folds: 10, angle: 32, perspective: 1500 }) +
      code;
  },
};
