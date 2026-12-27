// candlestick — an OHLC trading chart: seeded candles land one by
// one on a price axis, bodies growing open -> close with wicks to
// the high/low, a 7-candle moving average drawing over them, a
// volume strip along the bottom and the last close dashed into a
// price tag with a live dot; a smaller down-trending chart runs
// bottom-right, then both drain back in reverse order. Silent,
// 16:9. Filed by the 2026-12-24 research supplement (gap analysis
// next to bars/donutChart/gauge/radarChart).
window.Composition = {
  meta: { width: 1280, height: 720, fps: 30, durationInFrames: 150 },
  render(frame, stage) {
    const M = window.Motion;
    const INK = '#141118', CREAM = '#FBF6EC';
    const code = '<div style="position:absolute;left:40px;bottom:28px;font:500 22px ui-monospace,Menlo,monospace;color:' + CREAM + ';opacity:.55;">M.candlestick(frame, { trend: 0.5 })</div>';
    const title = '<div style="position:absolute;left:0;top:48px;width:1280px;text-align:center;font:800 56px system-ui;color:' + CREAM + ';">candlestick</div>';
    const word = '<div style="position:absolute;left:880px;top:190px;width:340px;text-align:center;font:800 66px system-ui;letter-spacing:8px;color:' + CREAM + ';">TREND</div>';
    const heroOpts = {
      x: 430, y: 360, cw: 620, ch: 380, n: 26, seed: 7, trend: 0.5,
      volume: true, live: true,
    };
    const hero = frame < 118
      ? M.candlestick(frame, { ...heroOpts, mode: 'in', at: 10, dur: 54 })
      : M.candlestick(frame, { ...heroOpts, mode: 'out', at: 118, dur: 20 });
    const subOpts = {
      x: 1050, y: 545, cw: 330, ch: 170, n: 18, seed: 11, trend: -0.55,
      labels: false, last: false,
    };
    const sub = frame < 122
      ? M.candlestick(frame, { ...subOpts, mode: 'in', at: 55, dur: 36 })
      : M.candlestick(frame, { ...subOpts, mode: 'out', at: 122, dur: 16 });
    stage.innerHTML =
      '<div style="position:absolute;inset:0;background:' + INK + ';"></div>' +
      hero + sub + word + title + code;
  },
};
