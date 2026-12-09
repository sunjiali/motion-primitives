// swipe-cover — a solid band sweeps across the frame, covering one
// scene and revealing the next behind it: the hero word SWIPE is
// covered rightward by a pearl band and COVER arrives, a gold stripe
// sweeps back leftward to STRIPE, and the whole stage closes
// downward onto the title — one primitive, three directions, two
// band widths (full cover vs travelling stripe). Silent, 16:9, no
// loop tricks. The swipe is @ginyboi's "top 5 transitions" #5 (an
// object swipes across the camera to cover and reveal the next
// scene).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const GROUND = '#141118', PLUM = '#241A2E', TEAL = '#12262B';
    const PEARL = '#F2EDE4', GOLD = '#E8B84B', CORAL = '#FF8A7A', BLUE = '#3FB6FF';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + PEARL + ';opacity:.55;">M.swipeCover(frame, { htmlA, htmlB })</div>';
    const scene = (ground, label, size, color, sub) =>
      '<div style="position:absolute;inset:0;background:' + ground + ';"></div>' +
      '<div style="position:absolute;left:0;top:250px;width:1280px;text-align:center;font:800 ' + size + 'px system-ui;color:' + color + ';white-space:nowrap;">' + label + '</div>' +
      '<div style="position:absolute;left:0;top:470px;width:1280px;text-align:center;font:500 30px system-ui;color:' + PEARL + ';white-space:nowrap;">' + sub + '</div>' +
      code;
    const sceneA = scene(PLUM, 'SWIPE', 150, CORAL, 'a band covers the scene');
    const sceneB = scene(TEAL, 'COVER', 150, BLUE, 'and the next one arrives');
    const sceneC = scene(GROUND, 'STRIPE', 120, PEARL, 'a stripe lets both scenes show');
    const sceneD = scene(GROUND, 'swipeCover', 64, PEARL, 'one band, two scenes');
    // Base: the scene on screen outside the active window. Later
    // calls are gated to their own window — before `at` a
    // swipeCover returns its htmlA, which would paint over the
    // earlier scene if it were layered unconditionally.
    let base = sceneA;
    if (frame >= 55) base = sceneB;
    if (frame >= 100) base = sceneC;
    stage.innerHTML = base +
      M.swipeCover(frame, { htmlA: sceneA, htmlB: sceneB, at: 10, dur: 45, color: PEARL }) +
      (frame >= 60 ? M.swipeCover(frame, { htmlA: sceneB, htmlB: sceneC, at: 60, dur: 40, dir: 'left', band: 640, color: GOLD }) : '') +
      (frame >= 110 ? M.swipeCover(frame, { htmlA: sceneC, htmlB: sceneD, at: 110, dur: 40, dir: 'down', color: PEARL }) : '');
  },
};
