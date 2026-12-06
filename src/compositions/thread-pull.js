// thread-pull — a golden thread pulls through cursive letterforms:
// the hero word 'elise' is stitched into being by a thread whose
// glowing head leads and whose finished letters trail behind it, the
// sub-line pulls in after, and the title retracts at the close —
// one primitive, three modes ('in' / 'in' / 'out'). Silent, 16:9,
// no loop tricks. The purple ground and gold thread follow the
// source reel (@sheikhsohel.in, 'elise' on purple).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const PURPLE = '#4A2B6B', CREAM = '#FBF6EC', GOLD = '#E8B84B';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.threadPull(frame, { mode: \'in\' })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + PURPLE + ';"></div>' +
      M.threadPull(frame, { text: 'threadPull', x: 640, y: 150, size: 40, weight: 500, color: CREAM, thread: GOLD, at: 110, dur: 40, mode: 'out' }) +
      M.threadPull(frame, { text: 'elise', x: 640, y: 340, size: 150, weight: 500, color: CREAM, thread: GOLD, at: 10, dur: 45 }) +
      M.threadPull(frame, { text: 'a thread pulls the word', x: 640, y: 520, size: 40, weight: 500, color: CREAM, thread: GOLD, at: 60, dur: 40 }) +
      code;
  },
};
