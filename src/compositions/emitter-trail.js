// emitter-trail — a paper plane swoops across the stage leaving
// a decaying spark wake: emitterTrail births sparks at the
// moving producer (the pathFly walk), each ageing in place —
// drifting up, shrinking, fading over its life — while a second,
// smaller emitter runs a straight line underneath. Silent,
// 16:9. The beat is @vishy_visuals' airplane smoke trail (CC
// Particle Systems II producer linked to the plane).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.emitterTrail(frame, { pts, rate: 3, life: 55 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">emitterTrail</div>';
    const word = '<div style="position:absolute;left:0;top:318px;width:1280px;text-align:center;font:800 92px system-ui;letter-spacing:14px;color:' + CREAM + ';">WAKE</div>';
    const pts = [[140, 520], [420, 300], [760, 430], [1140, 220]];
    const hero = M.emitterTrail(frame, {
      pts, at: 10, dur: 65, rate: 3, life: 55, r: 7, spread: 8,
      vy: -0.35, colors: ['#FFC53D', '#FF6B81', '#4EA8FF'],
    });
    // The traveller rides the same pathFly walk the producer
    // uses, so the plane sits exactly at the head of its wake.
    let plane = '';
    if (frame >= 10 && frame <= 75) {
      const q = M.pathFly(frame, { pts, at: 10, dur: 65 });
      plane = '<svg style="position:absolute;left:0;top:0;" width="1280" height="720" viewBox="0 0 1280 720">' +
        '<polygon points="26,0 -18,13 -8,0 -18,-13" fill="' + CREAM + '" transform="translate(' +
        q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ') rotate(' + q.angle.toFixed(1) + ')"/></svg>';
    }
    const sub = M.emitterTrail(frame, {
      pts: [[180, 630], [1100, 630]], at: 70, dur: 40, rate: 4, life: 34,
      r: 4.5, spread: 5, vy: -0.2, color: '#3FB6FF', seed: 5,
    });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      word + hero + sub + plane + title + code;
  },
};
