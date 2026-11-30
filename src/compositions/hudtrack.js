// hudTrack — HUD tracking overlay: corner brackets + a live label ride
// two travelling subjects across the frame, then the reticle snaps
// locked onto the title — the tracking overlay, not the footage, does
// the following. Silent, 16:9, no loop tricks.
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#26221F', CREAM = '#FBF6EC', CORAL = '#FF6B81', CYAN = '#3FB6FF', TEAL = '#2FD6A3', AMBER = '#FFB020';
    const PTS1 = [[240, 300], [640, 260], [1040, 420]];
    const PTS2 = [[1040, 540], [640, 580], [240, 500]];
    const p1 = M.pathFly(frame, { pts: PTS1, at: 10, dur: 45 });
    const p2 = M.pathFly(frame, { pts: PTS2, at: 60, dur: 40 });
    const title = '<div style="position:absolute;inset:0;display:flex;justify-content:center;padding-top:120px;font:800 64px system-ui;color:' + CREAM + ';">HUD TRACK</div>';
    const dot = '<div style="position:absolute;left:' + p1.x.toFixed(1) + 'px;top:' + p1.y.toFixed(1) + 'px;width:36px;height:36px;transform:translate(-50%,-50%);border-radius:50%;background:' + CORAL + ';"></div>';
    const box = '<div style="position:absolute;left:' + p2.x.toFixed(1) + 'px;top:' + p2.y.toFixed(1) + 'px;width:40px;height:40px;transform:translate(-50%,-50%);background:' + TEAL + ';"></div>';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.hudTrack(frame, { pts, label: \'SUBJECT 01\' })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      title +
      dot + box +
      M.hudTrack(frame, { pts: PTS1, at: 10, dur: 45, label: 'SUBJECT 01', w: 150, h: 110 }) +
      M.hudTrack(frame, { pts: PTS2, at: 60, dur: 40, label: 'TARGET 02', color: AMBER, w: 150, h: 110 }) +
      M.hudTrack(frame, { pts: [[640, 152]], mode: 'lock', at: 110, dur: 24, label: 'TITLE', w: 560, h: 110 }) +
      code;
  },
};
