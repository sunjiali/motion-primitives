// radar-chart — a spider chart comparing two skill profiles: axes
// radiate over a polygon web, both series grow out axis by axis
// with a backOut overshoot, legend swatches under the hero; a
// smaller five-axis chart runs bottom-right, then both drain back
// in reverse axis order. Silent, 16:9. Filed by the 2026-12-24
// research supplement (Brik.space's morphing radial chart
// https://www.instagram.com/p/Dd8imWwDg2i/).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.radarChart(frame, { series })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">radarChart</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">SKILLS</div>';
    const heroOpts = {
      x: 430, y: 355, r: 200,
      labels: ['PWR', 'SPD', 'RNG', 'CTL', 'END', 'ACC'],
      series: [[88, 64, 78, 52, 71, 90], [58, 82, 46, 86, 64, 55]],
      names: ['YOU', 'RIVAL'], legend: true,
    };
    const hero = frame < 118
      ? M.radarChart(frame, { ...heroOpts, mode: 'in', at: 10, dur: 42 })
      : M.radarChart(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 545, r: 100, seed: 5, color: '#FFC53D',
      labels: ['ATK', 'DEF', 'HP', 'MP', 'AGI'],
    };
    const sub = frame < 122
      ? M.radarChart(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.radarChart(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
