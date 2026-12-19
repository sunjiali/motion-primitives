// donut-chart — a share-of-whole donut sweeps in slice by slice:
// donutChart gives each datum its share of the ring, staggered
// clockwise from the top, the centre counting up by exactly what
// has landed; a smaller second donut runs bottom-right, then both
// drain in reverse stagger. Silent, 16:9. The chart gap next to
// `bars` (remotion-bits ships charts as a headline category).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.donutChart(frame, { data, r: 190 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">donutChart</div>';
    const word = '<div style="position:absolute;left:800px;top:190px;width:450px;text-align:center;font:800 92px system-ui;letter-spacing:14px;color:' + CREAM + ';">SHARE</div>';
    const heroOpts = {
      data: [
        { v: 42, k: 'Video' }, { v: 27, k: 'Audio' },
        { v: 18, k: 'Code' }, { v: 13, k: 'Docs' },
      ],
      x: 470, y: 385, r: 190, centerLabel: 'SHARE', suffix: '%', highlight: 0,
    };
    const hero = frame < 115
      ? M.donutChart(frame, { ...heroOpts, mode: 'in', at: 10, dur: 42, stagger: 7 })
      : M.donutChart(frame, { ...heroOpts, mode: 'out', at: 115, dur: 18, stagger: 3 });
    const subOpts = {
      data: [{ v: 55 }, { v: 30 }, { v: 15 }],
      x: 1025, y: 520, r: 88, labels: false, centerLabel: 'DONE', suffix: '%',
      colors: ['#3FB6A8', '#FFC53D', '#FF6B81'],
    };
    const sub = frame < 120
      ? M.donutChart(frame, { ...subOpts, mode: 'in', at: 55, dur: 30, stagger: 5 })
      : M.donutChart(frame, { ...subOpts, mode: 'out', at: 120, dur: 16, stagger: 3 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
