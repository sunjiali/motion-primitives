// bend — arc-bend displacement: the hero word curves into an arc,
// the sub-line smiles the other way, and the title unbends back to
// flat at the end — one primitive, three modes. Silent, 16:9, no
// loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81';
    const word = '<div style="position:absolute;left:640px;top:330px;transform:translate(-50%,-50%);font:800 120px system-ui;color:' + CORAL + ';white-space:nowrap;">BEND</div>';
    const sub = '<div style="position:absolute;left:640px;top:500px;transform:translate(-50%,-50%);font:500 36px system-ui;color:' + CREAM + ';white-space:nowrap;">a smile, or a frown</div>';
    // The title is a positioned div (not the inset:0 flex pattern
    // the sibling compositions use): inset:0 lays the text out
    // against the inner div's box, so inside a tight region the
    // text lands outside the region and the overflow clips it away
    // — the first stills round lost the title entirely this way.
    const title = '<div style="position:absolute;left:640px;top:164px;transform:translate(-50%,-50%);font:800 64px system-ui;color:' + CREAM + ';">BEND</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.bend(frame, { axis: \'x\', amp: 24 })</div>';
    // Regions are measured off the frame-0 still (hero ink
    // x 483–799 / y 291–376, sub ink x 483–795 / y 487–518, title
    // ink x 547–717 / y 142–187): tight on the bend axis so the
    // element spans the full parabola, expanded by amp on the
    // displacement axis so the edge falloff stays at 1 across the
    // ink and the bent ends are never clipped. A full-stage region
    // does NOT work here — the word sits near the parabola's flat
    // centre (u ≈ 0.32–0.68) and the arc reads as nothing (caught
    // on the first stills: frame 55 looked unbent at amount 1).
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      M.bend(frame, { html: title, at: 110, dur: 40, mode: 'out', axis: 'y', amp: 24, x: 517, y: 142, w: 231, h: 46 }) +
      M.bend(frame, { html: word, at: 10, dur: 45, axis: 'x', amp: 40, x: 473, y: 246, w: 337, h: 176 }) +
      M.bend(frame, { html: sub, at: 60, dur: 40, axis: 'x', amp: -32, x: 473, y: 450, w: 333, h: 106 }) +
      code;
  },
};
