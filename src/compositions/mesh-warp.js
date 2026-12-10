// mesh-warp — free-form lattice warp: the hero word bends
// elastically on a 5×4 control lattice, the sub-line keeps
// wobbling like jelly on its own seeded phases, and the title
// unwarps back to flat at the end — one primitive, three modes.
// Silent, 16:9, no loop tricks. The lattice is @tcastro.motion's
// Mesh Warp beat (rows/columns manipulated into wavy, elastic
// text).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81';
    const word = '<div style="position:absolute;left:640px;top:330px;transform:translate(-50%,-50%);font:800 120px system-ui;color:' + CORAL + ';white-space:nowrap;">MESH</div>';
    const sub = '<div style="position:absolute;left:640px;top:500px;transform:translate(-50%,-50%);font:500 36px system-ui;color:' + CREAM + ';white-space:nowrap;">elastic, not lumpy</div>';
    // Positioned div, not inset:0 flex — inside a tight region
    // flex lays out against the region box and the text clips
    // away (the bend lesson).
    const title = '<div style="position:absolute;left:640px;top:164px;transform:translate(-50%,-50%);font:800 64px system-ui;color:' + CREAM + ';">MESH</div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.meshWarp(frame, { cols: 5, rows: 4, amp: 36 })</div>';
    // Regions confine the lattice to the element (expanded by amp
    // on every side so the edge falloff stays at 1 across the ink
    // and warped strokes are never clipped); a full-stage lattice
    // would put the word between two control points and barely
    // bend it.
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      M.meshWarp(frame, { html: title, at: 110, dur: 40, mode: 'out', cols: 4, rows: 3, amp: 20, seed: 7, x: 510, y: 122, w: 260, h: 86 }) +
      M.meshWarp(frame, { html: word, at: 10, dur: 45, cols: 5, rows: 4, amp: 36, seed: 3, x: 425, y: 238, w: 430, h: 186 }) +
      M.meshWarp(frame, { html: sub, at: 60, dur: 40, cols: 6, rows: 3, amp: 18, seed: 5, wobble: 0.7, speed: 0.1, x: 445, y: 448, w: 390, h: 106 }) +
      code;
  },
};
