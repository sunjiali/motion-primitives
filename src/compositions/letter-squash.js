// letter-squash — per-letter squash & stretch wave: the hero word
// flexes as a travelling wave passes (each glyph squashes one way
// and stretches the other, volume-preserving), the sub-line rides a
// gentler wave, and the title squashes horizontally instead — one
// primitive, two axes. Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.letterSquash(frame, { amp: 0.3, wl: 4 })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      M.letterSquash(frame, { text: 'SQUASH', x: 640, y: 164, size: 64, weight: 800, color: CREAM, amp: 0.2, wl: 5, speed: 0.08, axis: 'x', gap: 8 }) +
      M.letterSquash(frame, { text: 'SQUASH', x: 640, y: 330, size: 120, weight: 800, color: CORAL, amp: 0.35, wl: 4, speed: 0.12, gap: 16 }) +
      M.letterSquash(frame, { text: 'every letter flexes', x: 640, y: 500, size: 36, weight: 500, color: CREAM, amp: 0.2, wl: 6, speed: 0.1, gap: 4 }) +
      code;
  },
};
