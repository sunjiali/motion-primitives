// heatmap — a calendar contribution grid popping in on a diagonal
// wave: twenty week-columns of seeded activity on a five-green
// intensity scale, weekday labels and a Less->More legend, a light
// band sweeping the columns; a smaller amber grid runs bottom-
// right, then both drain back along the diagonal. Silent, 16:9.
// Filed by the 2026-12-24 research supplement (midudev's Mono
// Charts activity heatmaps
// https://www.threads.com/@midu.dev/post/DcJUeY0CmFr).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.heatmap(frame, { cols: 20 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">heatmap</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">STREAK</div>';
    const heroOpts = { cols: 20, rows: 7, cell: 28, gap: 6, x: 430, y: 350, labels: true, legend: true, peak: true };
    const hero = frame < 118
      ? M.heatmap(frame, { ...heroOpts, mode: 'in', at: 10, dur: 48 })
      : M.heatmap(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      cols: 14, rows: 5, cell: 14, gap: 4, x: 1050, y: 545, seed: 5,
      colors: ['#2A2118', '#6B4A12', '#B07D1E', '#FFC53D', '#FFE9A8'],
    };
    const sub = frame < 122
      ? M.heatmap(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.heatmap(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
