// particle-assemble — a swarm condenses into a word: hundreds of
// hash-seeded particles flow in from a polar scatter and land dot
// by dot into the letterforms, the hero word assembling out of the
// swarm, the sub-line following on square particles, and the title
// dispersing back to scatter at the close — one primitive, three
// modes ('in' / 'in' / 'out'). Silent, 16:9, no loop tricks. The
// dark ground and four-material palette follow the source reel
// (a Blender logo reveal: thousands of small objects in four
// material passes flowing and assembling into a stylised dark logo).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const GROUND = '#141118', PEARL = '#F2EDE4', GOLD = '#E8B84B', TEAL = '#3FB6FF', CORAL = '#FF8A7A';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + PEARL + ';opacity:.55;">M.particleAssemble(frame, { mode: \'in\' })</div>';
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + GROUND + ';"></div>' +
      M.particleAssemble(frame, { text: 'particleAssemble', x: 640, y: 150, size: 40, weight: 500, color: PEARL, at: 110, dur: 40, mode: 'out', n: 220 }) +
      M.particleAssemble(frame, { text: 'ASSEMBLE', x: 640, y: 330, size: 130, weight: 800, colors: [PEARL, GOLD, TEAL, CORAL], at: 10, dur: 60, n: 320, spread: 420 }) +
      M.particleAssemble(frame, { text: 'a swarm becomes a word', x: 640, y: 520, size: 36, weight: 500, color: GOLD, shape: 'square', at: 70, dur: 40, n: 140, spread: 300 }) +
      code;
  },
};
