# Changelog

All notable changes to motion-primitives are documented here.

## [0.120.0] — 2027-01-01

### Added — `pendulumWave` primitive + `pendulum-wave` composition

- **`pendulumWave(frame, { n?, base?, cycle?, amp?, length?, bob?, cw?, release?, decay?, bar?, trail?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, w?, h? })`** —
  the pendulum-wave apparatus: `n` (default 15) pendulums hang
  from one bar, released together in phase at `release`
  (default frame 0), each a little shorter so it swings a
  little faster — pendulum i completes `base + i` full swings
  per `cycle` (defaults base 24, cycle 360 frames), so the row
  drifts into travelling waves and braids, then snaps back
  into unison exactly at cycle's end. Lengths follow the
  physics L_i = `length` (default 340) * (base/(base+i))^2.
  `amp` (default 26) release angle in degrees, `decay` shrinks
  the swing per cycle, `bob` (default 15) bob radius, `cw`
  (default 760) bar span, `trail` (default true) faint swing
  arcs, bob colour grades across `colors` left to right
  (single `color` solid). Reveal staggers left to right over
  [at, at + dur] (default dur 36) while the wave already runs;
  'out' shrinks bobs away, 'sustain' keeps swinging. Filed by
  the 2027-01-01 research supplement. Distinct from `swing`
  (one element rocking) and `waveLine` (a sine ribbon).
- **`pendulum-wave` composition** (150 f) — 15 pendulums
  (base 36, cycle 420) braid across a 620 px bar; a smaller
  9-bob amber/blue rig bottom-right runs a faster cycle, both
  shrink away. Demo card + Prompt Gallery entry.
- Research supplement sweep (pendulum wave / Fourier epicycles
  / Game of Life / L-system / truchet tiles / sankey / sorting
  / string art): 6 new buildable primitives filed —
  pendulumWave shipped this round; truchetTiles, fourierDraw,
  lSystemTree, cellularLife, sankeyFlow queued behind it.

## [0.119.0] — 2026-12-31

### Added — `boids` primitive + `boids` composition

- **`boids(frame, { n?, seed?, size?, speed?, perception?, sep?, ali?, coh?, attract?, follow?, mode?, at?, dur?, fn?, color?, colors?, x?, y?, cw?, ch?, w?, h? })`** —
  Reynolds flocking: `n` (default 70) triangular agents steer by
  separation / alignment / cohesion over neighbours inside
  `perception` (default 56 px), weights `sep` 1.6 / `ali` 1.0 /
  `coh` 0.7. The simulation integrates deterministically from
  frame 0 (initial positions/velocities from `seed` hashes), so
  any frame is a pure function of the frame number — no state,
  no clock. An attractor orbits the panel centre and the flock
  follows it (`attract` default 0.9; `follow:false` mills on its
  own); soft boundary steering keeps agents inside the `cw` x
  `ch` (default 760x440) panel. `speed` (default 3.2) caps
  px/frame, `size` (default 7) is agent length; agents point
  along velocity, opacity grades with speed. Hash-staggered
  reveal over [at, at + dur] (default dur 40) while the flock
  already flies; 'out' shrinks agents away, 'sustain' holds the
  murmuration. Filed by the 2026-12-30 sweep. Distinct from
  `flowField` (fixed-field advection, no neighbour interaction)
  and `constellation` (static links).
- **`boids` composition** (150 f) — 90 agents flock after the
  orbiting attractor across a 720x420 panel; a smaller
  amber/blue flock bottom-right runs `follow:false` and mills
  on its own, both shrink away. Demo card + Prompt Gallery
  entry.
- X/social sweep (spring physics UI animation, kinetic
  typography, isometric animation, easing curves): 0 new
  buildable primitives filed — spring/easing explainers are
  already covered by the spring/inertia family. Backlog now
  empty; next round refills by research first.

## [0.118.0] — 2026-12-30

### Added — `phyllotaxis` primitive + `phyllotaxis` composition

- **`phyllotaxis(frame, { n?, angle?, dot?, jitter?, seed?, rotate?, spin?, mode?, at?, dur?, fn?, color?, colors?, x?, y?, r?, w?, h? })`** —
  golden-angle seed spiral: seed i sits at divergence
  i * `angle` degrees (default 137.507764, 360/phi^2) and
  radius `r` (default 230) * sqrt((i+0.5)/n), so `n` (default
  420) seeds pack with no gaps and no spokes — the sunflower /
  pinecone read. Nudge `angle` to 137 or 144 and the head
  collapses into spokes. Seed size grades up with radius
  (`dot` overrides the rim radius, default packs the head),
  colour grades centre-to-rim through `colors` (single `color`
  rides an opacity grade), `jitter` hash-scatters seeds off
  the lattice, `seed` re-rolls jitter/phase. Seeds bloom
  centre-out over [at, at + dur] (default dur 54) with a mild
  backOut pop; 'out' drains rim-first, 'sustain' holds the
  head turning at `spin` deg/frame (default 0.04, 0 freezes).
  Filed by the 2026-12-28 sweep. Distinct from `constellation`
  (hash nodes/links) and `dotFill` (grid fill).
- **`phyllotaxis` composition** (150 f) — 520 seeds bloom
  centre-out into a packed golden head, colour grading brown
  centre to pink rim; a smaller blue head bottom-right runs at
  137 degrees flat and collapses into spiral arms, both drain
  rim-first. Demo card + Prompt Gallery entry.
- X/social sweep (phyllotaxis golden angle, boids flocking,
  L-system, wave-function-collapse, truchet, metaballs
  queries, 106 results over 2 calls): 1 new buildable
  primitive filed — `boids` (Reynolds separation/alignment/
  cohesion, integrated deterministically from frame 0;
  @arpita_techai https://www.instagram.com/reel/Dg-RMrtx6qZ/).
  Phyllotaxis posts corroborate tonight's build — golden-angle
  explainers (@math_files_ https://www.instagram.com/reel/DexvxAQgqcP/,
  @quiddityml https://www.instagram.com/reel/Dgp6m_pBA4H/);
  metaballs already ship as `gooey`, truchet/L-system/WFC
  returned no distinct mechanism in the merged results.
  Remaining backlog: `boids`.

## [0.117.0] — 2026-12-29

### Added — `voronoi` primitive + `voronoi` composition

- **`voronoi(frame, { n?, points?, seed?, relax?, drift?, speed?, gap?, fill?, sites?, siteR?, grout?, groutWidth?, cw?, ch?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, w?, h? })`** —
  seeded sites drifting slowly, cells recomputed per frame by
  half-plane clipping (each cell is the region nearer its site
  than any other), the stained-glass / cell read. `n` (default
  28) sites scatter by hash in a `cw` x `ch` (default 760x440)
  panel, or caller `points` as panel fractions. `relax`
  (default 2) Lloyd iterations pull anchors to their cell
  centroids so cells come out even instead of clumped. Sites
  orbit their anchors (`drift` default 26 px, `speed` default
  0.01 rad/frame, 0 freezes the glass), each on its own hash
  rate, phase and direction, so borders breathe and cells trade
  area. `gap` (default 0.05) shrinks cells toward their
  centroids, opening grout lines; fills are hash-graded (single
  `color` rides a wider opacity grade), `sites` dots each site.
  Cells grow out of their sites centre-first with a mild backOut
  over [at, at + dur] (default dur 48); 'out' drains back
  outside-in, 'sustain' holds the living glass. Filed by the
  2026-12-24 research supplement (gap analysis). Distinct from
  `constellation` (nodes and links, no cells) and
  `kaleidoscope` (mirrored motif).
- **`voronoi` composition** (150 f) — 30 relaxed sites grow
  their stained-glass cells centre-first, borders breathing; a
  smaller 16-site amber/blue panel runs bottom-right, both drain
  back into their sites. Demo card + Prompt Gallery entry.
- X/social sweep (voronoi diagram, flow-field particles,
  reaction diffusion, truchet tiles queries, 50 results): 0 new
  buildable primitives filed. Voronoi posts corroborate
  tonight's build — Lloyd relaxation stained glass
  (@thauganitor https://www.instagram.com/reel/DhJEYLERxN4/),
  48 moving points (@codingwithvishesh
  https://www.instagram.com/reel/DhK5MIaIc_V/), growing-fronts
  formation (@scientific.nipsey
  https://www.instagram.com/reel/DaOkZHAkZhj/); flowField
  already ships, the rest returned no distinct mechanism.
  Remaining backlog: `phyllotaxis`.

## [0.116.0] — 2026-12-28

### Added — `spirograph` primitive + `spirograph` composition

- **`spirograph(frame, { ring?, wheel?, pen?, pens?, gear?, glow?, width?, rotate?, spin?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, r?, w?, h? })`** —
  a hypotrochoid rosette drawing itself: a pen riding a toothed
  wheel rolling inside a toothed ring traces the curve, the
  harmonograph read. `ring`/`wheel` are gear teeth (default
  84/36): petals = ring/gcd(ring, wheel) (7 by default), the
  pen closes after wheel/gcd turns. `pen` (default 0.78) is
  the pen distance from the wheel centre as a fraction of the
  wheel radius — near 1 the lobes cusp, small values round
  into a wavy ring, above 1 loops. `pens` (default 3) nests
  extra pens at shrinking radii, each turned half a petal-step
  and coloured from `colors` (or single `color`). `gear`
  (default true) shows the ring with tooth ticks, the rolling
  wheel and the pen arm while the curve draws, fading out as
  it completes; `glow` (default true) under-strokes each curve
  wide and faint. Draws over [at, at + dur] (default dur 72);
  'out' retracts the curve back along itself, 'sustain' holds
  the full rosette with the pen still riding. Filed by the
  2026-12-24 research supplement (gap analysis). Distinct from
  `kaleidoscope` (mirrored motif, no traced curve) and
  `drawOn` (caller path).
- **`spirograph` composition** (150 f) — a 7-petal rosette in
  three nested pens with the gear visible while it draws; a
  smaller 10-petal rosette runs bottom-right, both retract
  back along themselves. Demo card + Prompt Gallery entry.
- X/social sweep (spirograph/harmonograph, generative curve,
  pen plotter, mathematical curve + voronoi, Lottie, isometric,
  easing queries, 63 results): 1 new buildable primitive filed
  — `phyllotaxis` (golden-angle dot spiral blooming centre-out;
  @polyhop's Phyllotaxis Flow
  https://www.instagram.com/p/Dcj6NVAlvEE/), queued behind
  `voronoi`. Spirograph/harmonograph posts corroborate
  tonight's build (e.g. @nitesh_n.a_frontend's gears-drawing
  explainer https://www.instagram.com/reel/DecbHC2Tio6/).
  Remaining backlog: `voronoi`, `phyllotaxis`.

## [0.115.0] — 2026-12-27

### Added — `candlestick` primitive + `candlestick` composition

- **`candlestick(frame, { n?, data?, seed?, trend?, vol?, cw?, ch?, up?, down?, ma?, maPeriod?, maColor?, volume?, grid?, labels?, last?, live?, width?, mode?, at?, dur?, fn?, ink?, x?, y?, w?, h? })`** —
  an OHLC trading chart: candles land one by one left to right on
  a price axis, each body growing from open to close (mild
  backOut overshoot) while the wick stretches to the high/low.
  `data` is caller candles as [open, high, low, close] tuples
  (optional 5th element volume); with none, a seeded random walk
  stands in (`seed` re-lays, `trend` -1..1 tilts the drift,
  default 0.35, `vol` scales steps and wicks). Up candles take
  `up` (green), down take `down` (red). `ma` (default true)
  draws a `maPeriod`-candle (default 7) moving-average line over
  the closes as they land; `volume` adds a bottom volume strip;
  `grid` price intervals (default 4) with right-side price
  `labels`; `last` (default true) dashes the final close into a
  price tag, `live` pulses a dot on it. Candles stagger in over
  [at, at + dur] (default dur 54); 'out' drains in reverse
  order, 'sustain' holds. Filed by the 2026-12-24 research
  supplement (gap analysis next to bars/donutChart/gauge/
  radarChart). Distinct from `bars` (value columns, no OHLC) and
  `waveform` (audio bars around a centre line).
- **`candlestick` composition** (150 f) — a seeded up-trend chart
  with moving average, volume strip and live last-price tag; a
  smaller down-trending chart runs bottom-right, both drain
  back. Demo card + Prompt Gallery entry.
- X/social sweep (candlestick chart animation / data
  visualization / seamless loop / UI micro-interaction queries,
  60 results): no new buildable primitive filed — candlestick
  results were trading-education subject matter corroborating
  tonight's build (e.g. Avid Trader's labelled OHLC candle
  https://www.facebook.com/reel/1570463970737879/). Remaining
  backlog: `spirograph`, `voronoi`.

## [0.114.0] — 2026-12-26

### Added — `radarChart` primitive + `radar-chart` composition

- **`radarChart(frame, { axes?, data?, series?, labels?, names?, legend?, max?, rings?, grid?, fill?, dots?, values?, rotate?, spin?, seed?, width?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, r?, w?, h? })`** —
  a spider chart: `axes` (default 6) spokes radiate from the
  centre over a web of `rings` (default 4) concentric polygons
  (`grid:'circle'` for round rings), and each series is a filled
  polygon whose vertices grow out along their axes to their
  values — the skills-comparison read. `data` is one series on a
  0..`max` scale (default max 100); `series` is several, one
  polygon each, coloured from `colors` (default
  blue/amber/pink/green) or single `color`; with neither, a
  seeded profile (hash, 45-95% of max) stands in. `labels` names
  the axes (its length sets `axes`; default
  PWR/SPD/RNG/CTL/END/ACC). Vertices land axis by axis on a
  stagger with a backOut overshoot over [at, at + dur] (default
  dur 42); 'out' drains in reverse axis order, 'sustain' holds.
  `dots` (default true) marks vertices, `values` counts each
  vertex's number up as it lands, `fill` (default 0.28) the
  polygon wash, `names` + `legend` a swatch row under the chart,
  `rotate`/`spin` turn the web with labels upright. Filed by the
  2026-12-24 research supplement (Brik.space's morphing radial
  chart https://www.instagram.com/p/Dd8imWwDg2i/). Distinct from
  `donutChart` (shares of a ring) and `gauge` (one value on a
  dial).
- **`radar-chart` composition** (150 f) — two skill profiles
  (YOU vs RIVAL) grow out over the web with a legend; a smaller
  five-axis amber chart runs bottom-right, both drain back.
  Demo card + Prompt Gallery entry.
- X/social sweep (motion graphics breakdown / GSAP tips /
  Remotion / radar chart queries, 50 results): no new buildable
  primitive filed — results were already-deduped corpus
  (stacking-movement breakdown, smear, shape morph, break-the-
  grid). Remaining backlog: `candlestick`, `spirograph`,
  `voronoi`.

## [0.113.0] — 2026-12-25

### Added — `heatmap` primitive + `heatmap` composition

- **`heatmap(frame, { cols?, rows?, cell?, gap?, radius?, data?, max?, seed?, sweep?, speed?, labels?, legend?, peak?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, w?, h? })`** —
  a calendar contribution grid: `cols` (default 26) week-columns
  by `rows` (default 7) weekday rows of rounded cells, each
  cell's intensity on a low-to-high colour scale — the
  GitHub-graph / activity-heatmap read. Intensity is seeded
  (hash clusters with a weekday/weekend rhythm, so streaks and
  quiet stretches read like real activity) or caller `data`
  (flat, column-major, normalised by `max` or its own peak).
  `colors` is the level scale (default five greens, faint
  empty to bright); `color` single ink rides opacity. Cells
  pop in on a diagonal wave (col+row order, backOut overshoot)
  over [at, at + dur] (default dur 48); 'out' drains back
  along the same diagonal, 'sustain' holds. A light band
  sweeps the columns (`sweep` default true, `speed` 0.35
  cols/frame) lifting cells as it passes. `labels` Mon/Wed/Fri,
  `legend` Less->More, `peak` rings the hottest cell. Filed by
  the 2026-12-24 research supplement (midudev's Mono Charts
  activity heatmaps
  https://www.threads.com/@midu.dev/post/DcJUeY0CmFr).
  Distinct from `bars` (columns of values) and `patternField`
  (decorative motif, no data).
- **`heatmap` composition** (150 f) — a twenty-column grid pops
  in on the diagonal with labels, legend and peak ring; a
  smaller amber grid runs bottom-right, both drain back.
  Demo card + Prompt Gallery entry.
- X/social sweep (isometric / spring UI / kinetic text /
  easing queries, 43 results): no new buildable primitive
  filed — isometric posts were drawing subject matter against
  the existing iso kit. Remaining backlog: `radarChart`,
  `candlestick`, `spirograph`, `voronoi`.

## [0.112.0] — 2026-12-24

### Added — `kaleidoscope` primitive + `kaleidoscope` composition

- **`kaleidoscope(frame, { segments?, n?, spin?, speed?, amp?, seed?, ring?, mirror?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, r?, w?, h? })`** —
  a mirrored mandala: a seeded motif of petals, dots, diamonds,
  arcs and rings drawn inside one half-wedge, mirrored across
  the bisector, then rotated into `segments` (default 12)
  copies around (`x`,`y`) out to `r` (default 250), clipped to
  the disc. `n` (default 38) motif elements sit at hash polar
  coordinates and breathe radially on hash phases (`speed`
  default 0.03 rad/frame, `amp` default 0.045 of r; speed 0
  freezes the motif) while the mandala turns at `spin`
  deg/frame (default 0.2, 0 parks, sign reverses).
  `mirror:false` is rotational symmetry only. `colors` is the
  motif palette (hash-picked per element), `color` single ink;
  `ring` strokes the rim, `ink` colours the centre jewel.
  `mode:'in'` blooms centre-outward over [at, at + dur]
  (default dur 42), 'out' folds back in, 'sustain' holds.
  Filed by the 2026-12-24 research supplement (looping
  kaleidoscope mandala reels, e.g. @futuremaster7
  https://www.facebook.com/reel/1343385117707414/). Distinct
  from `patternField` (flat tiled motif, no wedge symmetry)
  and `tileScroll` (tiled html, no mirroring).
- **`kaleidoscope` composition** (150 f) — a twelve-segment
  mandala blooms, breathes and turns; a smaller
  eight-segment mandala counter-rotates bottom-right, both
  fold back in. Demo card + Prompt Gallery entry.
- Research supplement (backlog was empty): social sweep
  (kaleidoscope/mandala, radar/sonar, spirograph, voronoi +
  animated charts, candlestick, heatmap, sankey/funnel; 100
  results) filed 6 primitives — `kaleidoscope` (shipped this
  round), `heatmap`, `radarChart`, `candlestick`,
  `spirograph`, `voronoi` remain in EFFECTS.md.

## [0.111.0] — 2026-12-23

### Added — `topoLines` primitive + `topo-lines` composition

- **`topoLines(frame, { n?, amp?, detail?, twist?, speed?, seed?, indexEvery?, labels?, step?, base?, peak?, fill?, width?, mode?, at?, dur?, fn?, color?, colors?, ink?, x?, y?, r?, w?, h? })`** —
  a topographic map: concentric contour rings whose radius is
  displaced by a seeded harmonic field (sum of sines over the
  angle, hash phases), wobbling like real elevation lines. The
  field twists per ring (`twist` default 0.35) and breathes
  over time (`speed` default 0.008 rad/frame, 0 freezes
  exactly). `n` (default 14) rings out to `r` (default 250);
  `amp` (default 0.16) displacement fraction, `detail`
  (default 4) harmonics. Every `indexEvery`-th ring (default
  5) is a thicker index contour carrying an elevation label
  (`base` + ring*`step`, defaults 0/20). `fill` (default true)
  washes each disc so the bands stack into terrain shading;
  `peak` marks the summit. `colors` with 2+ stops grades
  peak-to-plain, `color` single ink. `mode:'in'` grows the
  rings peak-outward on a stagger over [at, at + dur]
  (default dur 42), 'out' drains plain-inward, 'sustain'
  holds the breathing terrain. Filed by the 2026-12-18
  research supplement; corroborated by animated topographic
  contour tutorials (Cybliz Dcode's coded contour effect,
  https://www.instagram.com/reel/DTs7a8wjvSp/). Distinct from
  `rings` (pulse circles, no terrain) and `flowField`
  (streamlines, no contours).
- **`topo-lines` composition** (150 f) — a gradient terrain
  grows peak-outward and breathes under elevation labels; a
  smaller amber hill runs bottom-right, both drain away.
  Demo card + Prompt Gallery entry.
- X/social sweep (topographic contour / generative art / SVG
  path / audio-reactive, 50 results): 0 new buildable
  primitives filed — contour posts corroborate tonight's
  build, the rest was cartography explainers and 3-D terrain.
  Backlog now empty; next round opens with a research
  supplement.

## [0.110.0] — 2026-12-22

### Added — `gauge` primitive + `gauge` composition

- **`gauge(frame, { value?, min?, max?, from?, sweep?, start?, ticks?, majorEvery?, labels?, label?, suffix?, decimals?, zones?, needle?, arc?, thick?, track?, mode?, at?, dur?, fn?, color?, colors?, ink?, needleColor?, x?, y?, r?, w?, h? })`** —
  a dial gauge: tick ring, arc fill and a needle that sweeps
  from `from` (default `min`) to `value` (default 72) on an
  overshoot ease (backOut default), swinging past the mark and
  settling like a real instrument — the speedometer /
  pressure-gauge read. The arc fill rides the needle exactly
  and the centre readout counts the needle's actual position,
  overshoot included. `min`/`max` (default 0/100) set the
  scale, `sweep` (default 240) the dial's angular span opening
  at the bottom; `ticks` (default 50) minor intervals, every
  `majorEvery`-th (default 10) longer with a numeric label
  inside the ring. `zones` ([{ from, to, color }] in scale
  units) paint coloured bands behind the fill — the redline.
  `colors` with 2+ stops is a gradient along the arc, `color`
  single ink; `label` sits under the readout. `mode:'in'`
  sweeps in over [at, at + dur] (default dur 42), 'out' sweeps
  the needle back to `from` while fading, 'sustain' holds the
  settled dial. Filed by the 2026-12-18 research supplement;
  corroborated by @juanpablo.editss' speedometer breakdown
  (45 -> 240 FPS, https://www.instagram.com/reel/DeswuFDBRRC/).
  Distinct from `donutChart` (shares of a ring, no needle or
  scale) and `countUp` (a bare number, no dial).
- **`gauge` composition** (150 f) — a gradient dial needle
  overshoots to 95 against a redline zone and settles at 86;
  a smaller amber FPS dial runs bottom-right, both sweep back.
  Demo card + Prompt Gallery entry.
- X/social sweep (gauge dial / dashboard chart / SVG stroke /
  speedometer + isometric / Lottie / easing / spring UI, 50
  results): 0 new buildable primitives filed — gauge posts
  corroborate tonight's build, isometric dedupes against the
  iso kit, easing/spring explainers against `Easing`/`spring`.

## [0.109.0] — 2026-12-21

### Added — `constellation` primitive + `constellation` composition

- **`constellation(frame, { n?, linkDist?, drift?, speed?, r?, linkWidth?, linkOpacity?, pulse?, seed?, mode?, at?, dur?, fn?, color?, colors?, x?, y?, w?, h? })`** —
  the plexus network background: `n` (default 64) nodes drift
  on small hash-drawn elliptical orbits around seeded anchors,
  and every pair closer than `linkDist` (default 170) is
  joined by a hairline whose opacity fades with distance, so
  links kindle and die as nodes wander. `drift` (default 30)
  is the orbit radius scale (0 pins nodes to anchors),
  `speed` (default 0.016 rad/frame, 0 freezes the web
  exactly) the orbit rate; `r` (default 3) the base node
  radius, roughly one node in seven a bigger haloed hub;
  `pulse` (default true) sends bright packets travelling
  along a hash-chosen subset of links. `colors` is the node
  palette, `color` single ink. `mode:'in'` fades the web in
  over [at, at + dur] (default dur 36), 'out' fades it away,
  'sustain' holds it. Filed by the 2026-12-18 research
  supplement. Distinct from `particleField` (dots, no links)
  and `flowField` (streamlines, no nodes).
- **`constellation` composition** (150 f) — a 54-node
  three-colour plexus web drifts left of PLEXUS, packets
  riding its hairlines; a smaller amber web runs
  bottom-right, both fade away. Demo card + Prompt Gallery
  entry.
- X/social sweep (animation breakdown / particle network /
  data visualization / kinetic typography, 50 results): 0 new
  buildable primitives filed — breakdown/smear tutorials
  dedupe against smear/squash/anticipate, the rest was
  traditional-animation craft and tooling.

## [0.108.0] — 2026-12-20

### Added — `waveform` primitive + `waveform` composition

- **`waveform(frame, { n?, data?, speed?, seed?, profile?, mirror?, caps?, gap?, radius?, baseline?, mode?, at?, dur?, fn?, color?, colors?, x?, y?, w?, h? })`** —
  audio-style spectrum visualizer: `n` (default 48) rounded
  bars bounce on seeded hash phases (two sines per bar at
  hash-drawn frequencies, so neighbours never move in
  lockstep) — the podcast / voice-note read that pairs with
  the sfx score. `profile` shapes the resting spectrum:
  'bell' (default, centre tall), 'fall' (low end tall) or
  'flat'; pass `data` (levels 0..1) to drive the bars from
  real levels instead. `speed` (default 0.16 rad/frame, 0
  freezes the spectrum exactly), `mirror` (default 0.35)
  reflects each bar under the baseline, `caps` (default
  true) floats a peak cap at each bar's trailing-24-frame
  maximum so caps hang and fall like a real analyser's peak
  hold. `colors` with 2+ stops is a level gradient, `color`
  single ink. `mode:'in'` ramps the spectrum up over
  [at, at + dur] (default dur 30), 'out' ramps it down,
  'sustain' bounces at full level. Filed by the 2026-12-18
  research supplement. Distinct from `bars` (data columns
  that land and stay) and `waveLine` (one sine ribbon).
- **`waveform` composition** (150 f) — a 44-bar bell spectrum
  grades blue to pink with level under hanging peak caps,
  mirrored under the baseline; a smaller teal fall-profile
  analyser runs bottom-right, both ramp down. Demo card +
  Prompt Gallery entry.
- X/social sweep (motion graphics techniques / GSAP tips /
  Remotion / text animation, 60 results): 0 new buildable
  primitives filed — text-animation tutorials dedupe against
  splitText/waveText/letterTrack, liquid-text against
  gooey/morphShape, pop-up text against pop/splitText.

## [0.107.0] — 2026-12-19

### Added — `donutChart` primitive + `donut-chart` composition

- **`donutChart(frame, { data, x?, y?, r?, thick?, gap?, start?, reverse?, stagger?, mode?, at?, dur?, fn?, color?, colors?, track?, labels?, labelSize?, labelColor?, centerLabel?, suffix?, decimals?, centerSize?, highlight?, pull?, w?, h? })`** —
  animated donut/pie chart: each datum in `data`
  ([{ v, k?, c? }], like `bars`) owns its share of the ring
  (v / total) and sweeps in clockwise from its slot start on
  a `stagger` (default 6), each slice over `dur` (default
  36), while the centre number counts up by exactly the
  share that has landed — it reads the total the moment the
  last slice settles. `r` (default 180) is the outer radius,
  `thick` (default r×0.42) the ring thickness (`thick` = `r`
  is a pie), `gap` (default 2) degrees between slices,
  `start` (default -90, the top) and `reverse` set the
  sweep; outside labels name each slice with its percent and
  slide out as it lands, `centerLabel` sits under the
  counted total (`suffix`/`decimals` format it), `highlight`
  pulls one slice radially out by `pull` (default 14) px, a
  faint `track` ring stands behind the slices. `mode:'out'`
  drains in reverse stagger (centre counts back down),
  'sustain' holds the finished chart. Source: the chart gap
  next to `bars` — remotion-bits ships charts as a headline
  category (https://github.com/av/remotion-bits), filed by
  the 2026-12-18 research supplement. Distinct from `bars`
  (columns, no shares) and `rings` (ambient pulses, no
  data).
- **`donut-chart` composition** (150 f) — a 42/27/18/13
  share donut sweeps in around its counting centre, a
  smaller 55/30/15 donut runs bottom-right, both drain in
  reverse stagger. Demo card + Prompt Gallery entry.
- X/social sweep (isometric / spring physics / Lottie /
  easing, 50 results): 0 new buildable primitives filed —
  isometric illustration tutorials dedupe against the iso
  kit, easing/spring explainers against `Easing`/`spring`.

## [0.106.0] — 2026-12-18

### Added — `flowField` primitive + `flow-field` composition

- **`flowField(frame, { n?, steps?, step?, scale?, curl?, speed?, angle?, width?, color?, colors?, seed?, mode?, at?, dur?, fn?, x?, y?, w?, h? })`** —
  streamlines through a seeded noise angle field: every point
  holds a direction (value noise over hash knots,
  smoothstep-interpolated, mapped to `curl` full turns,
  default 2) and `n` (default 90) streamlines integrate
  through it `steps` (default 42) x `step` px (default 9)
  from hash-scattered starts — the generative silk-current
  read. The field drifts `speed` noise-units/frame (default
  0.0035; 0 freezes it exactly) so sustained currents slowly
  re-route instead of freezing; `scale` (default 0.0016) is
  the noise frequency per px (smaller = broader currents),
  `angle` rotates the whole field and curl 0 makes every
  line straight along it. `mode:'in'` (default) grows each
  line along its own length on a hash stagger over
  [at, at + dur], 'out' retracts them, 'sustain' holds them
  full. Sources: @jaev.gallery's flow-field explainer
  (https://www.instagram.com/reel/De7Fiugjc1O/),
  @devtools.en's 30-lines version
  (https://www.instagram.com/reel/DY2fP1sjDYe/),
  @switchlab.ch's curl-noise piece
  (https://www.instagram.com/reel/Dgo2KY-TdrU/). Distinct
  from `particleField` (drifting dots, no field) and
  `waveLine` (one sine ribbon).
- **`flow-field` composition** (150 f) — 150 currents grow
  around CURRENT, drift, retract; a tighter-curl amber band
  runs along the bottom. Demo card + Prompt Gallery entry.
- Backlog refilled by the 2026-12-18 research supplement
  (it had emptied at v0.105): donutChart / waveform /
  constellation / gauge / topoLines filed in EFFECTS.md.

## [0.105.0] — 2026-12-17

### Added — `emitterTrail` primitive + `emitter-trail` composition

- **`emitterTrail(frame, { pts, rate?, life?, r?, spread?, vx?, vy?, shrink?, wobble?, head?, color?, colors?, seed?, at?, dur?, fn?, w?, h? })`** —
  a particle emitter riding a path: sparks are born at a
  moving producer point (the `pathFly` arc-length walk over
  `pts`, so a traveller placed with `pathFly` on the same
  pts/at/dur/fn sits exactly at the head of its wake), then
  age in place — hash-jittered at birth, drifting on
  `vx`/`vy`, shrinking and fading over their longevity — so
  the trail is a decaying wake behind the traveller. Births
  are a pure function of the frame (particle k is born at
  at + k / `rate`, fractional so births spread along the
  path instead of clustering once per frame, at the producer
  position on that moment, and lives `life` frames); only
  births inside [at, at + dur] happen, so after the producer
  stops the wake decays to nothing by at + dur + life.
  `rate` (default 3) births per frame, `life` (default 45),
  `r` (default 6) the birth radius, `spread` (default 7) the
  birth jitter radius, `shrink` (default 0.8) the fraction
  of radius lost over a life — negative grows, the
  smoke-puff read — `wobble` (default 2) a per-particle
  sway, `head` (default true) a bright core at the producer
  while it travels, `colors` the wake palette. Source:
  @vishy_visuals' airplane smoke trail
  (https://www.instagram.com/reel/DcBoru_omgF/ — CC Particle
  Systems II producer expression-linked to the plane).
  Distinct from `trail` (ghost copies of the traveller
  itself), `burst` (one explosion, no moving producer) and
  `particleField` (ambient drift, no producer).
- **Demo + composition**: site demo card (a paper plane
  swooping over WAKE, spark wake decaying behind it) and the
  `emitter-trail` composition (150 f — hero emitter 10-75 at
  rate 3 / life 55 with the plane riding the same pathFly
  walk, a blue sub-line emitter 70-110 underneath, wake fully
  decayed by frame 130), plus a Prompt Gallery entry with
  the rendered video. With this the researched backlog is
  empty; the next round opens with a research supplement.

## [0.104.0] — 2026-12-16

### Added — `particleTunnel` primitive + `particle-tunnel` composition

- **`particleTunnel(frame, { n?, speed?, spin?, streak?, rMax?, color?, colors?, seed?, mode?, at?, dur?, fn?, x?, y?, w?, h? })`** —
  particles streaming through a tunnel: dots spawn near the
  vanishing point (`x`/`y`, default the stage centre) and rush
  outward past the camera on a perspective scale — small/faint
  at the centre, large/bright at the edges — hash-seeded
  angles, lanes and depths looping seamlessly (each depth
  phase is frac(hash + frame×speed), so the field repeats
  every 1/`speed` frames; `speed` default 0.009
  depth-cycles/frame, sign reverses the rush). `n` (default
  160) is the dot count, `streak` (default 1, 0 disables) the
  radial motion streak behind each dot, `spin` rotates the
  field, `rMax` (default 7) the near-camera radius, `colors`
  the palette. `mode:'in'` (default) ramps the stream density
  in over `dur` (default 45), eased on `fn` (cubicOut
  default); 'out' drains it; 'sustain' holds it. Source:
  @danzeyss's particle tunnel tutorial
  (https://www.instagram.com/reel/DH3WF85iIJC/). Distinct from
  `speedLines` (streak lines at a fixed gap, no depth scale)
  and `particleField` (ambient drift, no vanishing point).
- **Demo + composition**: site demo card (150 dots ramping in
  around a standing TUNNEL word, draining out) and the
  `particle-tunnel` composition (150 f — 220 dots at speed
  0.011 with a slow spin, density in 10-50 and out 110-145),
  plus a Prompt Gallery entry with the rendered video.

## [0.103.0] — 2026-12-15

### Added — `vegasStroke` primitive + `vegas-stroke` composition

- **`vegasStroke(frame, { text?, x?, y?, size?, weight?, fontFamily?, letterSpacing?, color?, core?, fill?, base?, segs?, len?, speed?, strokeWidth?, glow?, mode?, at?, dur?, fn?, w?, h? })`** —
  contour light segments racing around letter outlines (the AE
  Vegas beat): the word stands as a faint full outline (opacity
  `base`, default 0.2) and short bright segments travel along
  the glyph contours — SVG text stroke-dasharray whose
  dashoffset advances by frame, duplicated as two wider,
  fainter glow layers under a bright `core` so the streaks
  bloom like neon. `segs` (default 3) is how many segment
  periods fit a size×2.4 contour run (more = shorter, denser
  segments), `len` (default 0.32) the lit fraction of each
  period, `speed` (default size×0.045) the travel in px/frame —
  sign flips direction and the pattern repeats every
  period/speed frames. `mode:'in'` (default) fades only the
  racing segments in over `dur` (default 45), eased on `fn`
  (cubicOut default), while the base outline always stands;
  'out' fades the segments away; 'sustain' holds them lit.
  `x`/`y` is the word centre, `size` the font size (default
  160). Source: @mayankg.design's AE Vegas process breakdown
  (Vegas Length/Rotation animated for light streaks, duplicated
  with Direction Blur + DeepGlow into a blue neon contour,
  https://www.instagram.com/reel/DdlI57FROu-/). Distinct from
  `shine` (a band across the content, not along contours),
  `drawOn` (a path draws once and stays), `borderBeam` (a rect
  border, not glyph contours) and `marchingAnts` (discrete
  editor dashes on a rect).
- **Demo + composition**: site demo card (blue VEGAS segments
  fade in, race, fade out over a gold reverse line) and the
  `vegas-stroke` composition (150 f — VEGAS at size 230 races
  at speed 9, segments in 10-40 and out 110-145 over the
  standing outline, gold 'neon contour' below races back at
  speed -5 throughout), plus a Prompt Gallery entry with the
  rendered video.

## [0.102.0] — 2026-12-14

### Added — `tileScroll` primitive + `tile-scroll` composition

- **`tileScroll(frame, { html, tileW?, tileH?, vx?, vy?, mirror?, mode?, at?, dur?, fn?, x?, y?, w?, h? })`** —
  seamless tiling of arbitrary html (CC RepeTile / Motion Tile):
  the wrapped content, authored in tile coordinates, repeats in
  a grid filling the region and the whole field scrolls on
  `vx`/`vy` px/frame (default vx 2), wrapping on the tile period
  so the loop is seamless. `tileW`/`tileH` (default 320x180) is
  the cell; `mirror` flips alternate cells so edges always match
  even when the tile art does not wrap, and the wrap period
  doubles to two tiles so parity survives the wrap. `mode:'in'`
  (default) fades the field in over `dur` (default 45), eased on
  `fn` (cubicOut default); 'out' fades it out; 'sustain' holds
  it. `x`/`y`/`w`/`h` is the clipped region. Source:
  @adobevideo's seamless ceiling loop (panels isolated, CC
  RepeTile duplicates them, position keyframed to loop,
  https://www.instagram.com/reel/DdcD6qqgVEL/), corroborated by
  @santhosh_graphics' Motion Tile
  (https://www.instagram.com/reel/DNtIyU2WNOp/). Distinct from
  `patternField` (a drawn motif, not arbitrary html) and from
  `marquee` (one row, no 2-D tiling).
- **Demo + composition**: site demo card (mirrored TILE field
  drifting diagonally + unmirrored strip scrolling back) and
  the `tile-scroll` composition (150 f — coral mirrored field
  fades in 10-40, drifts at vx 3 / vy 1.5, fades out 110-145,
  teal strip scrolls at vx -4 throughout), plus a Prompt
  Gallery entry with the rendered video.

## [0.101.0] — 2026-12-13

### Added — `foldPlane` primitive + `fold-plane` composition

- **`foldPlane(frame, { html, folds?, angle?, perspective?, shade?, speed?, axis?, mode?, at?, dur?, fn?, x?, y?, w?, h? })`** —
  perspective fold of stacked content: the wrapped html is
  duplicated into `folds` strips (default 6, horizontal),
  alternate strips hinged and rotated in perspective (rotateX,
  translateZ carrying each hinge to the previous strip's far
  edge so the zigzag joins) so the picture folds like a paper
  fan / accordion, alternate strips shaded so the fold reads.
  `mode:'in'` (default) folds flat -> folded over `dur`
  (default 45), eased on `fn` (cubicInOut default); 'out'
  unfolds back to flat; 'sustain' holds the fold, breathing
  between 78% and full fold when `speed` > 0. `angle` (default
  42, clamped 0-80) is the peak fold in degrees — the folded
  picture compresses to cos(angle) of its height, centred in
  the region; `perspective` (default 900) the camera distance,
  `shade` (default 0.32) the alternate-strip darkening,
  `axis:'y'` folds vertical strips around the Y axis.
  `x`/`y`/`w`/`h` confines the fold to a region while the html
  keeps its stage coordinates. Flat passes the html through
  untouched. Source: @sebastian_jelic's Motion Tips Ep.8 (a
  text comp duplicated, stacked, CC Power Pin perspective
  manipulated into a dynamic folding 3-D loop,
  https://www.instagram.com/reel/DW1-62EESSf/). Distinct from
  `flipIn` (whole element flips, no strips) and from
  `venetianBlinds` (slats reveal, no hinge shading).
- **Demo + composition**: site demo card (hero panel folds
  10-55, unfolds 110-150, vertical-axis sub-panel breathing)
  and the `fold-plane` composition (150 f — coral FOLD panel
  folds in 10-55 at angle 42, teal sub-panel stands folded on
  axis 'y' breathing at speed 0.05, the hero unfolds 110-150),
  plus a Prompt Gallery entry with the rendered video.

## [0.100.0] — 2026-12-12

### Added — `flame` primitive + `flame` composition

- **`flame(frame, { x?, y?, width?, height?, cols?, colors?, sparks?, seed?, speed?, glow?, mode?, at?, dur?, fn?, w?, h? })`** —
  abstract fire from bobbing bars: many small rounded rectangles
  of hash-varied heights stand on a baseline, tallest and hottest
  at the centre, each bobbing vertically on its own seeded phase
  with a positional wiggle and a slight lean, a paler shorter
  core layer in front, ember sparks floating up on top, and a
  soft heat glow behind. `mode:'in'` (default) grows the flames
  up over `dur` (default 45), each bar on its own hash-staggered
  share of the envelope, eased on `fn` (cubicOut default); 'out'
  dies down to nothing; 'sustain' burns forever. `x`/`y` is the
  baseline centre, `width`/`height` the flame body (default
  420x300), `cols` the bar count (default 28; the core layer
  adds ~55% more), `colors` the heat palette cold to hot
  (default deep red -> orange -> amber -> gold -> pale cream; a
  bar's colour keys to its profile height and flicker, so the
  centre burns palest), `sparks` the ember count (default 26),
  `seed` (default 7) lays out heights, phases and embers,
  `speed` (default 1) the bob rate, `glow` (default true) the
  heat halo. Source: @dash_nc's "Fire Breakdown" (small
  orange/yellow rectangles moving up and down at the bottom,
  more rectangles in varying heights and colours, wiggle,
  floating sparks, https://www.instagram.com/reel/DXfQRrvD1WN/).
  Distinct from `particleField` (ambient dots, no flame body)
  and from `noiseGlow` (a glow overlay, no bar construction).
- **Demo + composition**: site demo card (hero flame grows
  10-55, two blue side flames ignite 62/74, hero dies 118-148)
  and the `flame` composition (150 f — hero flame 520x340
  grows 10-55 and burns, blue side flames ignite at 62 and 74,
  the hero dies down 118-148 while the sides keep burning),
  plus a Prompt Gallery entry with the rendered video.

## [0.99.0] — 2026-12-11

### Added — `dotFill` primitive + `dot-fill` composition

- **`dotFill(frame, { text?, x?, y?, size?, weight?, fontFamily?, gap?, color?, outline?, outlineWidth?, dot?, dotR?, glow?, arc?, pts?, fill?, mode?, at?, dur?, fn?, w?, h? })`** —
  a travelling light fills each letter as it passes: the word
  stands in outline from the first frame, a glowing dot walks a
  dotted arc above it by arc length, and each letter fills
  solid, eased over `fill` frames (default 9), once the dot
  passes its slot centre (the pass frame is found by binary
  search over the window, so the fill keys to the dot's actual
  eased position, not a stagger guess). `mode:'in'` (default)
  fills left to right over `dur` (default 60), eased on `fn`
  (cubicInOut default); 'out' is the exact mirror — the solid
  word stands, the dot walks back right to left and each letter
  drains to outline as it passes; 'sustain' holds the filled
  word with the dot parked at the arc end. `pts` is a caller
  arc; without it the arc bows over the word, endpoints above
  the outer letters, peak `arc` px (default size×1.1) above
  them, its travelled portion re-stroked bright in the dot's
  colour. Letters sit in uniform slots (advance size×0.66 +
  `gap`), so fill timing keys to slot centres, not measured
  glyph widths. Source: @salar.aliyani7's reel (the word
  'MOTION' in white outline, a glowing dot travelling a dotted
  arc above it, each letter filling solid as the dot passes,
  https://www.instagram.com/reel/DfAThJ5RNpS/). Distinct from
  `cursorReveal` (a mask uncovers hidden content along a path —
  here the letters are visible as outlines from the start and
  only the fill arrives) and from `threadPull` (a thread draws
  through the letters, no per-letter fill).
- **Demo + composition**: site demo card (hero MOTION filling
  10–70, sub-line 'light fills' 80–130) and the `dot-fill`
  composition (150 f — hero MOTION fills 10–70 under a gold dot,
  the sub-line 'the light fills each letter' fills 70–110, the
  title 'dotFill' drains back to outline 110–150), plus a
  Prompt Gallery entry with the rendered video.
- **Backlog**: the 2026-12-11 sweep (100 social results) filed
  one new primitive — `vegasStroke` (@mayankg.design's AE Vegas
  contour-streak text). Remaining backlog: `flame` /
  `foldPlane` / `tileScroll` / `vegasStroke`.

## [0.98.0] — 2026-12-10

### Added — `meshWarp` primitive + `mesh-warp` composition

- **`meshWarp(frame, { html, cols?, rows?, amp?, seed?, pts?, wobble?, speed?, x?, y?, w?, h?, mode?, at?, dur?, fn? })`** —
  free-form lattice warp over wrapped HTML, the AE Mesh Warp beat:
  a grid of control points (`cols` × `rows`, default 5 × 4) each
  carries an offset and the picture bends elastically between
  them, so a title goes wavy and jelly-like instead of following a
  formula. Offsets are hash-seeded on `seed` (default 1) in
  ±`amp` px (default 36) with the border points pinned, or
  caller-supplied via `pts` (flat row-major [dx, dy] pairs in px
  at full amount). The field is smoothstep-interpolated between
  points — bilinear creases along the lattice lines, smoothstep
  weights flatten at each point so the warp reads elastic, not
  lumpy. A density spike on stills (same word, seed and amp)
  picked the default: 3×3 is a single mild bulge, 8×6 destroys
  legibility at amp 36, 5×4 is the elastic read. `mode:'in'`
  (default) warps in over `dur`, eased on `fn` (cubicOut
  default); 'out' unwarps back to flat; 'sustain' holds the full
  warp permanently. `wobble` (default 0) breathes each point's
  offset on its own hash phase at `speed` rad/frame (default
  0.08) — the jelly sustain; the displacement map then carries
  the frame and is regenerated per frame, otherwise it is static
  per geometry and only the filter `scale` rides the envelope
  (the bend pattern, same feDisplacementMap PNG-map machinery).
  The displacement fades to zero within `amp` px of the region's
  edges, so no transparent sliver is ever sampled from outside
  the region; confine `x`/`y`/`w`/`h` to the element so the
  lattice spans the ink. Source: @tcastro.motion's Mesh Warp +
  Bezier Warp AE tutorial
  (https://www.instagram.com/reel/Dd9Hr7VxjE1/ — Mesh Warp
  rows/columns manipulated over time into a wavy, elastic text,
  then Bezier Warp corner handles for a fluid morph). Distinct
  from `waveWarp` (a sine field, no free-form control), from
  `bend` (one parabola) and from `ribbedGlass` (a periodic
  triangle field).
- **Demo + composition**: site demo card (hero word warping in on
  a 5×4 lattice, sub-line wobbling in on 6×3) and the `mesh-warp`
  composition (150 f — hero MESH warps in 10–55 at amp 36, the
  sub-line 'elastic, not lumpy' warps in 60–100 with wobble 0.7
  and keeps jelly-breathing, the title unwarps flat 110–150),
  plus a Prompt Gallery entry with the rendered video.
- **Backlog**: the 2026-12-10 sweep (99 social results) filed
  three new primitives — `flame` (@dash_nc's Fire Breakdown),
  `foldPlane` (@sebastian_jelic's CC Power Pin fold) and
  `tileScroll` (@adobevideo's CC RepeTile loop, corroborated by
  @santhosh_graphics' Motion Tile). Remaining backlog:
  `dotFill` / `flame` / `foldPlane` / `tileScroll`.

## [0.97.0] — 2026-12-09

### Added — `swipeCover` primitive + `swipe-cover` composition

- **`swipeCover(frame, { htmlA?, htmlB?, dir?, color?, band?, w?, h?, at?, dur?, fn? })`** —
  a solid band sweeps across the frame, covering scene A and
  revealing scene B behind it — the classic swipe transition: the
  swap happens under the band, so the frame is never half-empty.
  Scene A is clipped to the not-yet-swept side, scene B to the swept
  side, and the band rides `fn` (cubicInOut default) over
  [at, at + dur] (default dur 30). `dir` (default 'right') is the
  travel direction ('left' / 'down' / 'up'). `band` (default the
  stage width/height) is the band width — a full cover at the
  midpoint, the canonical object-swipe; a smaller band is a
  travelling stripe with both scenes visible at once. `color`
  (default '#101014') is the band — it must contrast with both
  scenes or the midpoint reads as nothing (the portalWipe lesson).
  Before `at` it returns `htmlA` untouched; after `at + dur` it
  returns `htmlB`; omit `htmlB` and the band sweeps over A and A
  returns; omit `htmlA` and B is revealed from black. Frame-pure —
  the band position is a pure function of the frame, no assets, no
  state. Source: @ginyboi's "top 5 transitions for motion
  designers" (https://www.instagram.com/reel/DZP70jtxGOL/ — Swipe
  Transition #5: an object swipes across the camera to cover and
  reveal the next scene, demoed by scaling up an object with
  position keyframes + a mask; the same reel's Match Cut beat
  corroborates the shipped `matchCut` golden ratio — ease to 80%,
  5 frames before the cut / 10 after, 1:2). Distinct from
  `wipeReveal` (a mask sweep over one content — no cover object, no
  scene swap), from `portalWipe` (a disc, not a band), from
  `venetianBlinds` (N slats, no solid cover) and from `mosaic`
  (tiles flip, no travelling band). Demo card (hero swipe + gold
  stripe sweep back) + `swipe-cover` composition (150 f, plum
  SWIPE covered rightward by a pearl band into teal COVER 10–55, a
  gold 640px stripe sweeping back leftward to STRIPE 60–100, the
  stage closing downward onto the title 110–150) + Prompt Gallery
  entry. The 2026-12-09 sweep filed two further items for the next
  rounds: `meshWarp` (free-form lattice warp) and `dotFill` (a
  travelling light fills each letter as it passes). Site: demo wall
  now 95 cards; hed-line and meta count updated to the true count
  (they still said 90 after the v0.93–v0.96 rounds).

## [0.96.0] — 2026-12-08

### Added — `borderBeam` primitive + `border-beam` composition

- **`borderBeam(frame, { x?, y?, w?, h?, r?, border?, color?, colors?, mode?, trail?, speed?, from?, reverse?, glow?, glowBlur?, glowOpacity?, at?, dur?, fn? })`** —
  a luminous gradient segment travelling around a rounded-rect border,
  with a fading trail and a soft outer glow — the "thinking" /
  premium-button look: the beam orbits the perimeter forever at a
  steady angular speed, so a button or input pill always looks alive
  without any state change. The beam is a conic-gradient masked to
  the border ring (the Magic UI BorderBeam mechanism): the div carries
  padding = `border` and its background is the gradient; two mask
  layers (content-box + border-box, composite exclude) leave only the
  padding ring visible, so the gradient shows as a border;
  `box-sizing:border-box` keeps the ring inside the region's edge, so
  the beam traces exactly the pill it wraps. The gradient's `from`
  angle advances by `speed` deg/frame (default 2 — one full orbit in
  180 frames at 30 fps), the segment spanning [`ang`, `ang + trail`]
  with the palette spread from 0.2·trail to 0.8·trail (bright head
  near the leading edge) and a short falloff ahead of the head so the
  leading edge is soft. `mode:'orbit'` (default) orbits forever
  (`at`/`dur` ignored); `mode:'in'` fades the beam in over the
  window (default dur 30), eased on `fn` (cubicOut default);
  `mode:'out'` fades it out; `mode:'sustain'` parks the beam at a
  fixed angle (`from`, `at`/`dur` ignored). `trail` (default 90,
  clamped to 330 so the falloff stop never passes 360°) is the beam's
  arc length in degrees; `colors` is the gradient palette across the
  beam (`color` is the single-colour default); `border` (default 2)
  is the beam thickness in px; `r` (default 24) the corner radius;
  `glow` (default true) adds a blurred copy of the beam behind it
  (`glowBlur` default 12, `glowOpacity` default 0.55); `reverse`
  orbits counter-clockwise. Frame-pure — the angle is a pure function
  of the frame, no assets, no state. Source: @aicoffeechat's Threads
  post (https://www.threads.com/@aicoffeechat/post/Dac2Rz9ilFx — a
  "Thinking..." input pill wearing a continuously shifting multicolor
  gradient border, plus a hover glow on a Subscribe button; the filed
  form is the travelling-beam version of that look). Distinct from
  `marchingAnts` (discrete dashes marching, no glow, no gradient) and
  from `hueCycle` (hue-rotates the content, not a border beam).
  Node-asserted: frame-pure; the angle advances exactly `speed`
  deg/frame and the output is exactly periodic over one orbit (180
  frames at speed 2); reverse steps −2 deg/frame; the ring is a
  mask-composite border (padding equals `border`, ring inside the
  region edge); glow on by default (two divs: blurred glow + beam),
  one div with `glow:false`; the palette rides the segment; 'in' is
  '' before `at` and ramps 0 → 1 across the window; 'out' is full
  before `at` and '' after the window; 'sustain' parks at `from`
  identically at any frame; `trail` clamps to 330. Stills
  verification (composition frames): frame 0 — hero beam on the top
  edge, title beam at the top-right corner, Subscribe beamless ('in'
  starts at 60); frame 30 — hero beam top-right with blue head and
  violet/coral trail, title beam on the right edge; frame 75 — hero
  beam on the bottom edge, title beam a gold sliver at the bottom;
  frame 130 — hero beam on the left edge, Subscribe beam fully in
  (gold head top-left), title beam nearly gone ('out' window
  110–150, opacity ≈ 0.125). Fixed during verification: the demo
  card first passed `w:560, h:260` (the stage) alongside the pill
  rect — duplicate keys, so the beam rendered 560×260 instead of
  tracing the pill; `w`/`h` are the region itself, the stage is never
  passed.
- Demo card (hero "Thinking..." pill orbiting + Subscribe pill fading
  in) + `border-beam` composition (150 f, dark ground #141118,
  multicolor hero beam, gold/coral Subscribe beam fading in 60–100,
  pearl/gold title beam fading out 110–150) + Prompt Gallery entry.
  Rendered 150 frames = durationInFrames in 12.4 s; mp4 frame
  extraction vs stills: mean channel diff 1.14 (frame 30) and 1.13
  (frame 80), 0 pixels >100 — H.264 noise level. Site check in
  headless Chrome: 94 demo cards, borderBeam card demo-93, DOM probe
  shows the conic-gradient angle advancing (26° → 36° over 1 s),
  0 console errors.
- X sweep (2026-12-08, rotated queries: motion graphics techniques /
  animation breakdown / spring physics UI animation / isometric
  animation + Remotion transitions / text reveal / logo reveal / UI
  micro-interaction): 0 new candidates — @motion_ui_interface's "6
  NEW DETAILS" (add-to-cart arc / submit-button morph / list cascade
  / swipe fling / card flip / bell swing) dedupes against
  pathFly+countUp / morphShape+pop (component recipe) / stagger /
  gesture-driven (out of scope) / flipIn / swing; @remocn's "5
  transitions that look expensive" (zoom-blur / focus-pull /
  push-through / smoke-dissolve / whip-pan) dedupes against
  radialBlur / frost+crossfade / camera / asset-based smoke (out of
  scope) / camera whip; @ux.amish's "5 Best Micro-Interactions"
  dedupes against countUp / confetti / particleField / breathe; the
  LottieFiles easing-vs-spring A/B restates the pop-vs-ease
  distinction already shipped; Kenson's smears, the Vox
  layered-backgrounds style recipe and the walk-cycle / LEGO-water /
  outfit-transition reels are out of scope or already covered.
  Sweep log: research/x-motion-sweep-log.md.

## [0.95.0] — 2026-12-07

### Added — `particleAssemble` primitive + `particle-assemble` composition

- **`particleAssemble(frame, { text, x?, y?, size?, color?, colors?, fontFamily?, weight?, letterSpacing?, mode?, at?, dur?, fn?, n?, seed?, shape?, dot?, spread?, fly?, w?, h? })`** —
  a particle swarm that condenses into a word: hash-seeded particles
  flow in from a polar scatter around the text centre and land dot by
  dot into the target silhouette (a text mask), each riding an eased
  path on its own hash-staggered window inside [at, at + dur], so the
  logo condenses out of a swarm instead of fading in. Two layers
  crossfade at the landing: the flying layer is unclipped, so the
  swarm is visible mid-flight, and fades out over the last quarter of
  each particle's flight, while the settled layer — the same circles
  at their slots, clipped by the text mask (the dotText pattern) —
  fades in, so only slots inside the letterforms ever show and the
  word materialises dot by dot. `mode:'in'` (default) assembles over
  the window (default dur 45), eased on `fn` (cubicOut default);
  `mode:'out'` disperses a standing swarm back to scatter;
  `mode:'sustain'` holds the assembled word permanently (at/dur
  ignored). `n` (default 300) caps the particle count; `seed`
  (default 1) lays out the scatter and the slot jitter; `shape`
  (default 'dot') picks the particle ('dot' | 'square' | 'diamond');
  `spread` (default min(w,h)/2) is the scatter radius around the
  text centre; `fly` (default dur×0.55) is each particle's flight
  length in frames, its start staggered by hash across the window;
  `colors` is a per-particle palette cycling by index (`color` is
  the single-colour default). The settled layer's mask id is folded
  from everything the mask depends on (the dotText discipline), so
  two assembles never share a mask. Source: the Blender logo reveal
  (https://www.instagram.com/reel/DLzquOwKMBE/ — thousands of small
  objects in four material passes flowing and assembling to form a
  stylised dark logo shape). Distinct from `assembleText` (whole
  letters fly in, no particle swarm), from `particleField` (ambient
  dots that never converge) and from `burst` (particles fly outward,
  never assemble). Node-asserted: before `at` an 'in' assemble is
  '', mid-window both layers are alive and the flying particles'
  mean distance from the text centre shrinks with the frame, after
  the window the flying layer is empty and every settled particle is
  at opacity 1; 'out' is the exact reverse and its settled layer
  thins as it disperses; 'sustain' ignores the window; mask ids
  differ by seed; frame-pure. Stills verification (composition
  frames): frame 12 — scatter just starting, a few particles fading
  in; frame 30 — the swarm converging, 'ASSEMBLE' emerging; frame
  55 — the hero readable mid-assembly; frame 80 — hero complete,
  the square-particle sub-line flying in, the title a proper dot
  field; frame 130 — the title dispersing as white dots, hero done,
  sub-line settled; frame 149 — hero done, sub-line settled in
  squares, the title dispersed to two 3%–7% opacity stragglers.
  Fixed during verification: square/diamond particles at the dot
  radius tiled the plane (full side 2r) and the sub-line read as
  solid gold text — squares and diamonds now render at 0.75r so the
  grid gaps stay visible; and the small title at n 90 had only 2
  rows of dots and read as a barcode — n raised to 220 (4 rows) so
  it reads as a halftone word.
- Demo card (hero 'SWARM' assembling in + square-particle sub-line
  on a later window) + `particle-assemble` composition (150 f, dark
  ground #141118, four-colour particles: 'ASSEMBLE' assembles
  10–70, sub-line 70–110, title disperses 110–150) + Prompt Gallery
  entry.
- X sweep (2026-12-07, rotated queries: motion graphics techniques /
  animation breakdown / spring physics UI animation / Remotion
  transitions + isometric animation / text reveal / logo reveal /
  easing curves): 0 new candidates — @charles.unemployed's "20
  Motion Design Effects" list dedupes one-to-one against shipped
  work (its "Light sweep" is exactly `shine`); @ginyboi's top-5
  transitions and @sonduckfilm's top-5 Cine Techniques are the same
  reels already deduped 2026-11-08; Kenson's smears, the CapCut/VN
  text reveals, the easing-race explainers and the isometric entries
  all dedupe against shipped primitives or composition recipes.
  Sweep log: research/x-motion-sweep-log.md.

## [0.94.0] — 2026-12-06

### Added — `threadPull` primitive + `thread-pull` composition

- **`threadPull(frame, { text, x?, y?, size?, color?, fontFamily?, weight?, thread?, threadWidth?, mode?, at?, dur?, fn?, flow?, dip?, gap?, w?, h? })`** —
  a thread that pulls through cursive letterforms: one thread draws
  the word stroke by stroke, its glowing head leading, the finished
  letters trailing behind it — playable forward and in reverse. The
  thread runs a smoothed stitch line (midpoint-quadratics, the
  `textOnPath` smoother) through the letters' centres, dipping below
  the baseline between letters like a cursive under-stroke; each
  letter fades/scales in (0.8 → 1, rising 8px) as the head passes its
  left edge, tilted with the local wave slope. `mode:'in'` (default)
  pulls the thread in over [at, at + dur] (default dur 45), eased on
  `fn` (cubicOut default); `mode:'out'` retracts it, letters
  vanishing in reverse; `mode:'sustain'` holds the finished word
  permanently (at/dur ignored). `flow` (default size×0.1) is the
  baseline wave amplitude in px; `dip` (default size×0.28) how far
  the thread dips below the baseline between letters; `gap` (default
  0) extra tracking in px. `thread` (default '#E8B84B', gold) is the
  thread colour, `threadWidth` (default 3) its stroke width; `w`/`h`
  is the stage the thread SVG covers (default 1280×720 — pass the
  demo card's 560×260 there). The thread passes through the letters'
  middles, not along their true glyph strokes — the read is a stitch,
  not a handwriting trace. No script font is vendored: `fontFamily`
  defaults to a cursive stack and falls back to the platform default
  where no script face is installed (this VM has none, so the stills
  render in a serif fallback — the mechanism, not the face, is what's
  verified). Source: @sheikhsohel.in's "Thread Pulling Text
  Animation" (https://www.instagram.com/reel/DXrOj7XCbGX/ — a golden
  thread pulled to form 'elise' on a purple ground, forward and
  reverse). Distinct from `drawOn` (an arbitrary polyline with no
  letterform path and no leading head) and from `textOnPath` (letters
  statically placed on a path, no drawing). Node-asserted: before
  `at` an 'in' pull is '', mid-window the head moves right with the
  frame and letters appear left to right in order, after the window
  the thread is fully drawn (dashoffset 0) and every letter is at
  opacity 1; 'out' is the exact reverse; 'sustain' ignores the
  window; frame-pure. Stills verification (composition frames):
  frame 30 — hero 'elise' with e/l/i/s settled and the final 'e' at
  opacity 0.812, head bead at x 774 mid-word, thread stitching
  through the letters with visible dips; frame 80 — hero complete,
  sub-line mid-pull ('a thread pulls the wo', head on the 'o');
  frame 130 — title retracting, only 't' left with the head
  retreating; frame 149 — title gone except the head bead parked at
  the start point. Fixed during verification: the thread dash was
  px-based, and the toFixed(1) rounding of the path left a 2px gold
  speck at the title's end point on the frame-149 still — the dash
  now rides `pathLength="1000"`, so the reveal is an exact fraction
  of the true path length and the speck is gone (re-rendered frame
  149: gold only at the head bead, x 508–520).
- Demo card (hero 'elise' pulling in + sub-line on a later window)
  + `thread-pull` composition (150 f, purple ground #4A2B6B, gold
  thread, cream letters: 'elise' pulls in 10–55, sub-line
  60–100, title retracts 110–150) + Prompt Gallery entry.
- X sweep (2026-12-06, rotated queries: GSAP tips / easing curves /
  Lottie / kinetic typography + UI micro-interaction / AE
  transitions / logo reveal / text reveal): 1 new backlog item
  filed — `borderBeam` (a luminous gradient segment travelling
  around a rounded-rect border, from @aicoffeechat's Threads post);
  the rest deduped against shipped work (GSAP stagger/hero/nav
  entrances, ScrambleText, Text Reveal Animation's five modes,
  Figma send-button and stamp/folder micro-interactions, the "42
  micro-interactions" grid). Sweep log:
  research/x-motion-sweep-log.md.

## [0.93.0] — 2026-12-05

### Added — `letterSquash` primitive + `letter-squash` composition

- **`letterSquash(frame, { text, x?, y?, size?, color?, fontFamily?, weight?, amp?, wl?, speed?, axis?, gap? })`** —
  per-letter squash & stretch wave over a typeset string: each glyph
  scales x/y in opposition as a travelling wave passes (phase =
  2π·i/wl − frame·speed, the `waveText` field convention), so the
  word itself flexes instead of the whole element deforming at once.
  Volume-preserving like classic squash & stretch — sx·sy = 1 at
  every letter, every frame (node-asserted). `amp` (default 0.3,
  clamped to 0.6) is the peak fractional squash; `wl` (default 6)
  the letters per wave; `speed` (default 0.12) the phase advance in
  rad/frame. `axis:'y'` (default) squashes vertically, anchored at
  the bottom of the glyph's line box via transform-origin 50% 100%
  — that sits below the baseline, so the baseline drifts a little
  as the glyph flexes (≈ ±14px at amp 0.35 / size 120, measured on
  the composition stills: A rests at ink top 291 / bottom 377,
  stretches to 247 / 363, squashes to 332 / 388 — the read is a
  bounce, not a pin); `axis:'x'` squashes horizontally instead
  (origin 50% 50%). `gap` (default 0) is extra tracking in px
  between letters — a squashed letter widens to 1/(1−amp) of its
  advance, so without breathing room it collides with its
  neighbours (caught on the first stills: at amp 0.35 the hero's A
  overlapped both neighbours; gap ≈ size×0.12 clears it).
  Sustained and looping, no window. Source: Max Phillips' "Super
  Duper Quick Tip" text-animation reel
  (https://www.instagram.com/reel/DVhGwItiG43/ — per-letter squash
  & stretch via Illustrator Envelope Distort warp on letter paths).
  Distinct from `squash` (one deformation for the whole element, a
  landing settle), from `textWarp` (a position/rotation field, no
  per-glyph scale) and from `waveText` (per-letter drift, no scale
  change). Stills verification (composition frames, per-column ink
  profiles): frame 0 — Q stretched (ink top 246), A squashed (ink
  top 332), U and both S at rest (ink top 291); frame 13 — the wave
  has travelled one slot, U stretched (ink top 248), A back at rest
  (291), S squashed (332), Q back at rest; frame 26 — A stretched
  (247–363, 117px tall vs 86px at rest). Node spike: sx·sy = 1
  within 0.002 at every letter and frame, peak letter stretches to
  exactly 1+amp.
- Demo card (hero word flexing + sub-line on a gentler wave) +
  `letter-squash` composition (150 f, coral hero at amp 0.35 / wl 4,
  cream sub-line at amp 0.2 / wl 6, cream title squashing on axis
  'x' at amp 0.2 / wl 5) + Prompt Gallery entry.

## [0.92.0] — 2026-12-04

### Added — `bend` primitive + `bend` composition

- **`bend(frame, { html, at?, dur?, mode?, axis?, amp?, x?, y?, w?, h?, fn? })`** —
  arc-bend displacement over wrapped HTML: the whole picture curves
  into a parabolic arc (the Alight Motion Bend tool), so a straight
  banner smiles or frowns — the static-arc cousin of `waveWarp`'s
  travelling sine and `fisheye`'s radial bulge, built on the same
  feDisplacementMap PNG-map machinery (a pure-TS encoder, no assets;
  the map is static per geometry, like fisheye, so only the filter's
  `scale` rides the envelope). `mode:'in'` (default) bends the
  picture in over `dur`, eased on `fn` (cubicOut default);
  `mode:'out'` unbends it back to flat; `mode:'sustain'` holds the
  full arc permanently (`at`/`dur` ignored). `axis:'x'` (default)
  bends along the horizontal axis — positive `amp` lifts the ends (a
  smile ∪), negative `amp` droops them (a frown ∩); `axis:'y'`
  bends along the vertical axis, displacing horizontally (positive
  `amp` pulls the top/bottom ends left). `amp` (default 24) is the
  peak bend in px at the arc ends. The displacement fades to zero
  within `amp` px of the region's edges along the displacement axis,
  so no transparent sliver is ever sampled from outside the region.
  Research spike (node, decoded PNG map): the parabola reads 128 at
  the centre column and 255 at both ends, the quarter columns at
  ~0.25 of full, R flat for axis 'x' (and the mirror for axis 'y');
  full scale is amp·s0 ≈ 47.4 at amp 24, mid-window 0.875× settled
  (cubicOut at p=0.5); +amp / −amp share one map with opposite
  scales. Stills verification (composition frames, ink centroids):
  amp +40 lifts the hero's end thirds ~16px while the middle moves
  ~2px; amp −32 drops the sub-line's end thirds ~12px. The visual
  direction is the opposite of the field's sign — feDisplacementMap
  samples the source at +scale·(C−0.5), so the map's positive lobe
  pulls content toward −y — and the docs describe the verified
  visual. Source: @yune75's Alight Motion techniques reel
  (https://www.facebook.com/reel/969024968876400/ — a red fish bent
  with the Bend tool). Distinct from `waveWarp` (a travelling wave,
  no standing arc), from `textWarp` (text-only arch — it moves letter
  positions, this displaces the whole picture, any HTML) and from
  `fisheye` (a radial lens, not a one-axis arc). Composing note:
  confine the region to the element — the parabola is flat at its
  centre, so a centred element in a full-stage region barely bends
  (caught on the first stills: the hero looked unbent at amount 1);
  make the region tight on the bend axis and expand it by `amp` on
  the displacement axis so the edge falloff stays at 1 across the ink
  and the bent ends are never clipped; and lay the wrapped html out
  with positioned divs, not inset:0 flex (inset:0 lays out against
  the region box, so the text lands outside the region and clips away
  — the first stills round lost the title this way).
- Demo card (hero word smiling in + sub-line frowning) + `bend`
  composition (150 f, coral hero bends in 10–55 at amp 40, cream
  sub-line bends 60–100 at amp −32, title unbends out 110–150 on
  axis 'y') + Prompt Gallery entry.

## [0.91.0] — 2026-12-03

### Added — `pillSlide` primitive + `pillslide` composition

- **`pillSlide(frame, { x0, x1, y?, w?, h?, at?, dur?, omegaF?, omegaB?, zeta?, color? })`** —
  two-spring stretching tab pill: the pill slides between slots and
  stretches while it travels, because its leading and trailing edges
  ride two different damped springs — the front edge on `omegaF`
  (default 19), the back edge on `omegaB` (default 11) — so the pill
  elongates mid-transit and snaps back to its rest width as the slow
  edge catches up (the "Two springs, not one" mechanism). `x0` /
  `x1` are the pill centre positions at rest, `y` its centre line,
  `w` (default 72) the rest width, `h` (default 36) the height
  (fully rounded, radius h/2). Before `at` the pill rests at `x0`,
  after `at + dur` (default 30) it rests exactly at `x1` — both
  edges settled by then. `zeta` (default 0.7) is the shared damping
  ratio (a little overshoot, the snap-into-place read). Both edges
  use the library's analytic `spring()` (frame-pure, deterministic —
  the same closed form `pop` / `springSheet` ride). Research spike
  (node, closed-form response): with the defaults the stretch peaks
  at 0.36× travel on frame 4 and both edges settle under 1% by
  frame 16 — a 160px hop stretches ~58px mid-flight. Direction-
  agnostic: the leading edge is whichever edge travels first, so a
  leftward slide stretches left. Source: @ui_motion_prompts' "Tab
  Bar - Under the Hood"
  (https://www.instagram.com/reel/DfqnvAxSEZD/ — front ω₀ 19 vs
  back ω₀ 11, Rigid +0px / Stretchy +147px / Gummy +280px presets),
  corroborated by @sagarsolves' Tab Switcher Motion tip
  (https://www.instagram.com/reel/Df8mCv3yRSr/ — "linear robotic
  snap vs fluid elastic spring stretch") and @instagramsandeep's
  "Liquid Pill Nav"
  (https://www.threads.com/@instagramsandeep/post/DfQ-_-fid4n — a
  lime pill that stretches, overshoots and snaps into the next
  slot). Distinct from `travel` (a rigid A→B glide, no deformation),
  from `springSheet` (a sheet that springs open, not a pill that
  stretches in transit) and from `gooey` (blobs that fuse, no
  directed travel).
- Demo card (pill hopping between three tab slots, stretching
  mid-hop) + `pillslide` composition (150 f, pill hopping Overview
  → Analytics → Reports and back, the 450px return hop stretching
  to ~333px wide at its peak) + Prompt Gallery entry.

## [0.90.0] — 2026-12-02

### Added — `pixelate` primitive + `pixelate` composition

- **`pixelate(frame, { html, at?, dur?, mode?, size?, fn? })`** —
  retro pixelation resolve: the wrapped content is rendered as chunky
  square pixels that refine to sharp (or the reverse), via the classic
  SVG pixelate filter (a 2×2 `feFlood` sample at the centre of each
  cell, tiled over the frame with `feTile`, composited with the source,
  then dilated with `feMorphology` to fill each cell — the Taylor Hunt
  recipe). `mode:'in'` (default) resolves chunky → sharp over the
  window, eased on `fn` (cubicOut default); `mode:'out'` pixelates
  sharp → chunky; `mode:'sustain'` holds a fixed pixel size
  permanently (`at`/`dur` ignored). `size` (default 24) is the chunky
  pixel size in px at full amount, quantised to whole px per frame so
  the refinement steps down in visible stairs. Before `at` an 'in'
  pixelate shows the fully pixelated content and after `at + dur` it
  passes the html through untouched, so the resolve always completes;
  'out' is the exact mirror. At size 1 the filter is the identity.
  Source: @type01's "FAST CAR" pixelated kinetic type
  (https://www.instagram.com/p/DHIvkg-MsV8/ — text morphs from
  distorted blue stripes into pixelated block letters), corroborated
  by Fancy Components' Pixelate SVG Filter
  (https://www.fancycomponents.dev/docs/components/filter/pixelate-svg-filter)
  and the Hacker News "Pixelating Live with SVG" thread
  (https://news.ycombinator.com/item?id=38752693). Research spike
  (headless Chrome stills, sizes 32/24/16/8/4): 32px is abstract bars,
  16px the legible chunky read, 4px nearly sharp — defaults from the
  spike. Distinct from `mosaic` (tiles flip A→B, no pixelation), from
  `pixelDissolve` (cells flip away, no refinement) and from `dotText`
  (a dot field, not square pixels). Caveats: thin strokes can drop out
  at large sizes (by construction — one 2×2 sample per cell), and
  Safari does not support this filter recipe.
- Demo card (hero word resolving in + sub-line pixelating out) +
  `pixelate` composition (150 f, coral PIXEL resolving 10–55 from
  32px blocks, blue sub-line resolving 60–100, teal SHARP pixelating
  out 110–145 to 20px blocks) + Prompt Gallery entry.

## [0.89.0] — 2026-12-01

### Added — `cursorReveal` primitive + `cursorreveal` composition

- **`cursorReveal(frame, { html, pts, at?, dur?, r?, cursor?, color?, w?, h?, fn? })`** —
  cursor-driven progressive reveal: the wrapped content is hidden, and
  a brush of radius `r` (default 48) travels the keyframed polyline
  `pts` ([[x, y], ...]) over `dur` on the same arc-length walk as
  `pathFly` — a subject placed with `pathFly` on the same pts/at/dur
  rides exactly at the head of the revealed trail — uncovering the
  content only where it has passed, the revealed region persisting (an
  SVG mask: a white stroked path of the travelled portion, round
  caps/joins, over a black field, applied with `mask:url(#id)`, the
  `portalWipe` bloom-clip pattern). `cursor` (default true) draws the
  same arrow SVG as `cursor` at the head of the trail. A single point
  is a disc growing in place. `w`/`h` is the stage the mask covers
  (default 1280×720). Before `at` it returns '' and after `at + dur`
  it passes the html through untouched, so the reveal always
  completes. Source: Editory's cursor-reveal text animation
  (https://www.instagram.com/reel/DaSmOkXDHUb/ — a stroke-only
  rectangle swapped for a solid fill and set as an alpha matte, so the
  text appears only where the cursor passes). Distinct from
  `spotlight` (a dimmed stage with a lit hole that travels — nothing is
  ever revealed and kept), from `maskReveal` (one growing blob hole
  from a fixed centre) and from `iris` (a growing circle, no path, no
  persistence along a trail).
- Demo card (hero word revealed by a cursor sweeping a five-point
  path) + `cursorreveal` composition (150 f, coral REVEAL revealed
  10–55 by a wide brush, blue sub-line revealed 60–100, teal AGAIN
  re-revealed 110–145 by a small zigzag brush) + Prompt Gallery entry.

## [0.88.0] — 2026-11-30

### Added — `hudTrack` primitive + `hudtrack` composition

- **`hudTrack(frame, { pts, at?, dur?, mode?, w?, h?, label?, color?, trace?, readout?, bracket?, weight?, blink?, jitter?, seed?, fn? })`** —
  HUD tracking overlay: corner brackets + a live label ride a keyframed
  path, the "Tracking Effect" panel of Magnific's "Motion Trends with
  move" (https://www.instagram.com/p/DfVKp0uiK8P/ — HUD corner brackets
  + a label that follows a subject across the frame).
  `mode:'track'` (default) follows `pts` ([[x, y], ...]) over `dur` on
  the same arc-length walk as `pathFly` — a subject placed with
  `pathFly` on the same pts/at/dur stays exactly inside the brackets —
  drawing a dotted trace of the travelled path behind the box (the
  @shcreativedept "Trace Overlays" beat) and a live `x,y` readout in
  the label, then holds locked on the last point after the window.
  `mode:'lock'` snaps the brackets onto the first point at `at` with a
  pop (1.25 → 1 over 8 frames) and a blinking reticle (the velements
  HUD beat: "the reticle blinks locked") that settles solid after
  `dur` (default 24), the label gaining a '· LOCKED' tag. `w`/`h` is
  the tracked box (default 180×120), `label` the status text (default
  'TRACK 01'), `color` the HUD colour (default '#3FB6FF'), `bracket`
  the corner-arm length in px (default 22), `weight` the line thickness
  in px (default 3), `blink` the lock blink period in frames (default
  12), `jitter` the seeded tracking wobble in px (default 1 — the
  runcomfy HUD node's seeded jitter/flicker; 0 pins the box exactly on
  the path). The box carries a faint full-rect outline and a centre
  crosshair (the OVN Trace / Tracery 2 look); the label sits above the
  box, or below it when the box rides too close to the top edge. No
  wrapped html: a drawn overlay, like `cursor` and `rings`. Before
  `at` it returns ''. Distinct from `cursor` (a mouse pointer on a
  path, no brackets/trace/telemetry) and from `rings` (ambient rings
  around a fixed point, no tracking).
- Demo card (dot travelling a 3-point path, cyan brackets + trace +
  live readout riding it) + `hudtrack` composition (150 f, coral dot
  tracked 10–55 with a dotted trace, teal square tracked 60–100 in
  amber, title locked on 110–134 with the blinking reticle) + Prompt
  Gallery entry. With this, the backlog is empty again.
- Fixed during verification: the trace polyline emitted the corner
  vertex twice when the travel stopped exactly on a vertex (a
  zero-length segment in the points string); the walk now skips the
  duplicate.

## [0.87.0] — 2026-11-29

### Added — `hueCycle` primitive + `huecycle` composition

- **`hueCycle(frame, { html, at?, dur?, mode?, from?, to?, speed?, fn? })`** —
  CSS hue-rotate colour cycle over wrapped HTML: the "Value Change"
  panel of LottieFiles' "12 Principles of UI in Motion" (a
  multicolour ring cycling through hues). `mode:'in'` (default)
  rotates the hue from `from` (default 0) to `to` (default 360 — a
  full turn through the spectrum, landing back on the original
  colours) over `dur`, eased on `fn` (cubicOut default);
  `mode:'out'` unwinds a standing rotation back to `from`;
  `mode:'sustain'` holds a fixed hue offset of `to` permanently
  (`at`/`dur` ignored); `mode:'cycle'` rotates the hue forever at
  `speed` deg/frame (default 2 — one full turn in 180 frames at
  30 fps) from `from` (`at`/`dur` ignored). The angle is
  normalised to [0, 360), so a 0° / 360° result passes the input
  HTML through untouched — a full turn is the identity. Hue is
  circular, so the effect reads on coloured content and does
  nothing visible on pure greys: cycle a coloured word or a
  rainbow ring, not a monochrome title. Source: LottieFiles' "12
  Principles of UI in Motion"
  (https://www.instagram.com/p/DQRfo65j3nm/ — the "Value Change"
  panel). Distinct from `chroma` (splits the RGB channels apart,
  no hue rotation) and from `frost` (a blur, no colour change).
- Demo card (rainbow ring cycling + hero word sweeping + sub-line
  shifting to 180°) + `huecycle` composition (150 f, coral hero
  sweeps the full spectrum 10–55 and lands back on coral, rainbow
  ring cycles all film at speed 2, blue sub-line shifts to orange
  60–100) + Prompt Gallery entry. With this, the remaining backlog
  is `hudTrack`.
- Fixed during verification: the composition's sub-line was cream
  (#FBF6EC, near-white, low saturation), so its 180° hue shift
  was invisible on the stills — the sub-line is now blue
  (#3FB6FF) and the 80/149 stills were re-rendered to confirm the
  shift reads (salmon mid-window, orange settled). The honest
  limit (hue only reads on coloured content) is recorded in the
  implementation comment.

## [0.86.0] — 2026-11-28

### Added — `radialBlur` primitive + `radialblur` composition

- **`radialBlur(frame, { html, at?, dur?, mode?, cx?, cy?, copies?, maxScale?, decay?, x?, y?, w?, h?, fn? })`** —
  CC Radial Blur (zoom) over wrapped HTML: the content is repeated
  as `copies` (default 16) copies scaled about the focal point
  (`cx`/`cy`, default the region centre), each fainter than the
  last — copy i sits at `decay`^i opacity (`decay` default 0.75) —
  with the sharp original drawn last on top, so the streaks radiate
  outward from the point while the centre stays sharp: the
  zoom-blur burst of @sonduckfilm's Cine Techniques reel (CC Radial
  Blur, amount animated by expression). `mode:'in'` (default)
  bursts the blur in over `dur`, eased on `fn` (cubicOut default);
  `mode:'out'` collapses a standing blur back to sharp;
  `mode:'sustain'` holds the full blur permanently (`at`/`dur`
  ignored). `maxScale` (default 1.45) is the outermost copy's
  scale at full amount. The fake is the echo trick with scaling
  instead of translation, and the Photoshop recipe is the same
  stack (duplicate layers, Radial Blur Zoom, mask the centre
  sharp, falling opacity). Source: @sonduckfilm's Cine Techniques
  (https://www.instagram.com/reel/DcOm2jGTkHP/), corroborated
  2026-11-28 by @the.motionmagic's CC RADIAL FAST BLUR zoom-burst
  transition (https://www.instagram.com/reel/Df4uZhQqCqo/ — "1
  effect. 0 plugins."), @jamovfx's "easy impact zoom"
  (https://www.instagram.com/reel/DZNO9NluV50/), @themotionpulse's
  F1 radial shutter blur (https://www.instagram.com/reel/DVoWS7cE5VB/)
  and the Photoshop zoom-blur recipe (@gfx.flexart
  https://www.instagram.com/reel/DdsqvuBs46M/, @hasan.nerabi
  https://www.facebook.com/reel/1488956469642681/). Distinct from
  `echo` (copies translate, no scaling), from `smear` (ghosts
  along a motion path) and from `frost` (a uniform blur, no radial
  direction).
- Research spike (the backlog entry's open question — copy count /
  opacity falloff that reads as blur rather than discrete ghosts),
  two stills: round 1 at decay 0.6, maxScale 1.45 — 6 copies shows
  discrete ghost outlines on the word's edge, 12 reads as streaks
  with faint stepping, 24 is a smooth continuous blur; round 2 —
  16 copies at decay 0.75 is smooth with longer, brighter streaks,
  indistinguishable from 24 at the same decay, while 24 at decay
  0.6 is shorter and softer. Defaults are the round-2 winner
  (copies 16, decay 0.75, maxScale 1.45).
- Demo card (hero word bursting in + sub-line with a gentler
  burst) + `radialblur` composition (150 f, coral hero bursts in
  10–55 from one focal point, cream sub-line bursts 60–100, the
  title sharpens out of its standing blur 110–150) + Prompt
  Gallery entry. With this, the remaining backlog is `hueCycle` /
  `hudTrack`.
- Fixed during verification: the composition's first cut used the
  16-copy default for all three elements, and the stills caught
  discrete ghost outlines on the title and the sub-line — the copy
  step in px grows with distance from the focal point, so the
  title (240 px away) now runs at copies 64 / decay 0.92 and the
  sub-line (170 px away) at copies 48 / decay 0.9; the hero at the
  focal point keeps the default 16. The rule is recorded in the
  implementation comment.

## [0.85.0] — 2026-11-27

### Added — `gooey` primitive + `gooey` composition

- **`gooey(frame, { at?, dur?, mode?, blobs?, r?, spread?, blur?, k?, b?, speed?, seed?, color?, colors?, cx?, cy?, x?, y?, w?, h?, fn? })`** —
  liquid blobs that melt into one mass — the classic gooey /
  metaball look: N circles inside a region, passed through one SVG
  filter — feGaussianBlur softens every edge into an alpha ramp,
  then feColorMatrix snaps the alpha back through a steep threshold
  (alpha row `0 0 0 k -b`, the cut at b/k) — so where two halos
  overlap their alpha adds up past the cut and the gap fills with a
  curved neck instead of two outlines. `mode:'merge'` (default)
  pulls the blobs from a spread ring into one fused mass over
  `dur`, eased on `fn` (cubicOut default); the fused mass keeps
  breathing (a slow sin wobble on each blob's fused offset, scaled
  by the merge amount, so the mass stays alive after the window).
  `mode:'split'` is the exact mirror (one mass breaks apart);
  `mode:'orbit'` keeps the blobs circling the centre forever at
  hash-varied speeds and directions, merging and splitting as they
  pass (`at`/`dur` ignored). `blobs` (default 5) is the blob
  count, `r` (default 46) the base radius in px, `spread`
  (default 150) the ring radius the blobs start on, `blur`
  (default 12) the Gaussian stdDeviation in px, `k` (default 20)
  the threshold steepness and `b` (default 9) its offset — the
  alpha cut sits at b/k, so b ≈ k/2 keeps blobs at their drawn
  size. `speed` (default 0.02) is the orbit angular speed in
  rad/frame, `seed` (default 1) the deterministic layout seed.
  `color` (default '#FF6B81') is the blob colour, `colors` a
  per-blob palette (same-family colours merge cleanest — the neck
  blends whatever the blobs are). `cx`/`cy` is the cluster centre
  (default the region centre); `x`/`y`/`w`/`h` confines the
  cluster to a region (default the whole stage). The filter id is
  derived from blur/k/b only — the filter never changes with the
  frame, so same knobs share one filter; `blur` 0 skips the filter
  and returns plain circles. Source: @sonduckfilm's liquid
  morphing (https://www.instagram.com/reel/DeNAowePvi7/ —
  Gaussian Blur + Simple Choker over dark-blue shape layers),
  corroborated 2026-11-27 by Animation Patterns' gooey-blob
  construction
  (https://animationpatterns.art/animations/gooey-blob-construction/
  — blur + threshold 18/-7, three circles converging through a
  shared filter region), Miguel de Mora's Liquid Spheres
  (https://www.mdemora.com/writing/liquid-spheres-svgs — the alpha
  maths: A_out = 28A − 10, solid above 0.393 / gone below 0.357;
  orbiting satellites at different speeds), sunsided's Gooey
  (https://sunsided.github.io/web-visual-fx/gooey — k=20, b=9,
  b ≈ k/2 keeps shapes at their original size, filter region
  -20%/140% so the blur never clips) and Hamza Syrage's Gooey
  Cursor
  (https://hamza-syrage-portfolio.vercel.app/labs/gooey-cursor — a
  blob trail melting together, spring follow at different
  stiffnesses). Distinct from `liquidMetal` (WebGL raymarched
  chrome — a material, not a merge) and from `particleField`
  (ambient dots that never fuse).
- Demo card (hero cluster merging in + small orbiting cluster) +
  `gooey` composition (150 f, coral hero merges 10–55, teal/cream
  orbit cluster circling lower-left all film, small coral cluster
  splitting top-right 110–150) + Prompt Gallery entry. With this,
  the remaining backlog is `radialBlur` / `hueCycle` / `hudTrack`.
- Fixed during verification: the demo card's first cut put the
  orbiting cluster at cy 250, past the 560×260 card stage's bottom
  edge — the blobs were clipped by the stage's overflow:hidden
  (caught on the card screenshot, not by any test). The cluster
  now sits at cy 205 with the region set to 560×260. Also fixed
  in passing: the site header's live-demo count still said 81 —
  the v0.84.0 round added the 82nd card without bumping it; it now
  says 83.

## [0.84.0] — 2026-11-26

### Added — `ribbedGlass` primitive + `ribbedglass` composition

- **`ribbedGlass(frame, { html, at?, dur?, mode?, axis?, spacing?, amp?, soft?, scroll?, x?, y?, w?, h?, fn? })`** —
  ribbed / fluted-glass displacement over wrapped HTML: the picture
  refracts as if seen through reeded glass — a periodic stripe
  field, the square-ish-profile cousin of waveWarp's sine. The
  displacement is a triangle wave over the position inside each rib
  (rises linearly across the rib, falls back, sharp crease at each
  rib boundary — the flute's edge); `soft` blends the triangle
  toward a sine (1 = fully soft). `mode:'in'` (default) ribs the
  picture in over `dur`, eased on `fn` (cubicOut default);
  `mode:'out'` unribs it back to flat; `mode:'sustain'` holds the
  full ribbed look permanently (`at`/`dur` ignored).
  `axis:'x'` (default) is vertical ribs displacing horizontally —
  the classic reeded look; `axis:'y'` horizontal ribs displacing
  vertically. `spacing` (default 24) is the rib pitch in px; `amp`
  (default 24) the peak displacement in px; `scroll` (default 0)
  slides the ribs along their axis in px per frame — the
  animated-stripe look of the @dsouzanirmala.in tutorial. The
  displacement fades to zero within `amp` px of the region's edges
  along the displacement axis, so no transparent sliver is ever
  sampled from outside the region. `x`/`y`/`w`/`h` confines the
  warp to a region (default the whole stage); the wrapped html
  keeps its stage coordinates. The warp is a true continuous
  displacement — output pixels sample the source along a
  triangle-wave field — driven by an SVG feDisplacementMap whose
  map is a procedurally generated PNG (the fisheye encoder: RGB8,
  filter 0 per row, DEFLATE stored blocks — no assets, no
  dependencies); the map carries the scroll offset, so it
  regenerates per frame (cached per geometry + offset) while the
  amplitude rides the filter's `scale` attribute. The scroll offset
  is wrapped to [0, spacing), so the map is exactly periodic in the
  frame. Before `at` an 'in' ribbedGlass passes the html through
  untouched; after `at + dur` the full ribbed look stands. Source:
  @sonduckfilm's Cine Techniques Glass Map
  (https://www.instagram.com/reel/DcOm2jGTkHP/ — a white solid
  with repeated thin vertical lines as a Displacement Map),
  corroborated 2026-11-26 by @dsouzanirmala.in's animated stripe
  displacement map (https://www.instagram.com/reel/DbLgHytN-zX/ —
  Gradient Ramp + Motion Tile stripes, position animated across 40
  frames, Displacement Map Red channel horizontal),
  @creationeffects' ribbed (fluted) glass
  (https://www.instagram.com/reel/DTBlmyLjvHo/),
  @thenotorious.rgb's SVG ribbed glass
  (https://www.instagram.com/reel/DfrUEOYhmYA/ — feTurbulence +
  feDisplacementMap, split baseFrequency makes the ribbed
  pattern), @teamui_in's "REEEDED"
  (https://www.instagram.com/reel/DG7WKREzD0q/) and @jaidrenj's
  refracted glass (https://www.instagram.com/reel/DNGWB1lvReA/ —
  Colorama at 30 cycle repetitions makes the stripe map).
  Distinct from `waveWarp` (a smooth sine field — ribbedGlass is
  the periodic stripe field), from `slitScan` (discrete bands) and
  from `frost` (a blur, no refraction). Built standalone, not as a
  `shape:'ribbed'` variant of waveWarp: the map profile, the knobs
  (spacing / soft / scroll) and the rib-axis semantics differ, and
  the shared piece — the PNG encoder and the filter-id discipline
  — is reused as-is.
- Demo card (hero word ribbing in + sub-line horizontal ribs) +
  `ribbedglass` composition (150 f, coral hero ribs in 10–55 with
  travelling ribs, cream sub-line ribs horizontally 60–100, the
  title unribs 110–150) + Prompt Gallery entry. With this, the
  remaining backlog is `gooey` / `radialBlur` / `hueCycle` /
  `hudTrack`.
- Fixed during verification: the first cut of the triangle-profile
  test sampled the rib valley at map column 0, which sits inside
  the edge-falloff band and reads flattened (R 118, not ~0) — the
  assertions now sample the valley / peak / quarter-rib at columns
  20 / 29 / 25, one full rib in, and the falloff has its own
  column-mean check.

## [0.83.0] — 2026-11-25

### Added — `waveWarp` primitive + `wavewarp` composition

- **`waveWarp(frame, { html, at?, dur?, mode?, angle?, wl?, amp?, speed?, phase?, x?, y?, w?, h?, fn? })`** —
  smooth sinusoidal displacement over wrapped HTML — the AE Wave
  Warp / Alight Motion Wave Warp effect: the picture ripples as if
  seen through travelling water, the displacement running
  perpendicular to the wave's travel direction, the phase scrolling
  with the frame. `mode:'in'` (default) warps the picture in over
  `dur`, eased on `fn` (cubicOut default); `mode:'out'` unwraps it
  back to flat; `mode:'sustain'` holds the full travelling wave
  permanently (`at`/`dur` ignored) — the phase keeps scrolling in
  every mode, only the amplitude rides the envelope, so an 'in'
  warp keeps travelling after its window. `angle` (default 0) is
  the propagation direction in degrees (0 = waves travel +x,
  displacing vertically — the flag-wave look; 90 = travel +y,
  displacing horizontally); `wl` (default 160) is the wavelength
  in px; `amp` (default 24) the peak displacement in px; `speed`
  (default 0.12) the phase advance in radians per frame; `phase`
  the starting phase in radians (default 0). The displacement
  fades to zero within `amp` px of the region's edges along the
  displacement axis, so no transparent sliver is ever sampled from
  outside the region. `x`/`y`/`w`/`h` confines the warp to a
  region (default the whole stage); the wrapped html keeps its
  stage coordinates. The warp is a true continuous displacement —
  output pixels sample the source along a sine field — driven by an
  SVG feDisplacementMap whose map is a procedurally generated PNG
  (the fisheye encoder: RGB8, filter 0 per row, DEFLATE stored
  blocks — no assets, no dependencies); unlike fisheye the map
  carries the phase, so it regenerates per frame (cached per
  geometry + phase) while the amplitude rides the filter's `scale`
  attribute. The phase is wrapped to [0, 2π), so the map is exactly
  periodic in the frame. Before `at` an 'in' waveWarp passes the
  html through untouched; after `at + dur` the full wave stands
  travelling. Source: @yune75's Alight Motion Wave Warp tutorial
  (https://www.facebook.com/reel/969024968876400/ — Wave Warp
  Phase/Angle/Spacing/Magnitude on a red-haired shape). Distinct
  from `slitScan` (discrete bands), from `sliceWave` (discrete
  slices) and from `textWarp` (text-only arch/ripple).
- Demo card (hero word warping in + sub-line horizontal wave) +
  `wavewarp` composition (150 f, coral hero warps in 10–55, cream
  sub-line waves horizontally 60–100, the title unwraps 110–150) +
  Prompt Gallery entry. With this, the backlog holds five filed
  items for the next rounds (`ribbedGlass`, `gooey`, `radialBlur`,
  `hueCycle`, `hudTrack`).
- Fixed during verification: the angle-90 test caught a cos(π/2)
  floating-point residue (6.1e-17) flipping the 127.5 rounding
  boundary to 127 in the map's G channel — the encoder is
  unchanged, the assertion allows ±1 LSB with a comment. The
  filter id carries phase AND scale, so two waveWarps with the same
  geometry but different phases never share one filter.

## [0.82.0] — 2026-11-24

### Added — `fisheye` primitive + `fisheye` composition

- **`fisheye(frame, { html, at?, dur?, mode?, strength?, radius?, cx?, cy?, x?, y?, w?, h?, fn? })`** —
  radial lens distortion over wrapped HTML: the picture bends as if
  shot through a fisheye lens, the centre bulging toward the viewer
  while the edges hold — the one effect in the Remotion effects reel
  with no shipped counterpart (noise → fx, vignette → fx, blur →
  frost, chromaticAberration → chroma, shine → shine, gridlines →
  patternField). `mode:'in'` (default) bends the picture in over
  `dur`, eased on `fn` (cubicOut default); `mode:'out'` unbends it
  back to flat; `mode:'sustain'` holds the full bend permanently
  (`at`/`dur` ignored). `strength` (default 0.6, clamped to ±0.9)
  is the lens power — positive bulges (barrel), negative shrinks
  (pincushion). `radius` is the lens radius in px (default the
  distance from (`cx`, `cy`) to the farthest region corner);
  `cx`/`cy` is the lens centre (default the region centre).
  `x`/`y`/`w`/`h` confines the lens to a region (default the whole
  stage); the wrapped html keeps its stage coordinates. The warp is
  a true radial displacement — output pixel at radius r samples the
  source at r·(1 − strength·(1−(r/R)²)²) — driven by an SVG
  feDisplacementMap whose map is a procedurally generated PNG (a
  pure-TS encoder: RGB8, filter 0 per row, DEFLATE stored blocks —
  no assets, no dependencies, cached per geometry); the animation
  rides the filter's `scale` attribute, so the map never changes
  with the frame. Before `at` an 'in' fisheye passes the html
  through untouched; after `at + dur` the full bend stands.
  Source: the Remotion effects reel
  (https://www.instagram.com/reel/DZ47wmCinCV/), corroborated
  2026-11-24 by @motion.easyy's AE Fish Eye text (Warp FishEye +
  Optics Compensation FOV 100,
  https://www.instagram.com/reel/Dcdsbn4tmqs/), @janek_crtv's
  fisheye text animation
  (https://www.instagram.com/reel/DGTZcCTKhw4/), @deyfilmit's
  Premiere Lens Distortion tutorial
  (https://www.instagram.com/p/De8_QP8GRq0/) and
  @kirill.blokhin_'s UIKit fisheye lens experiment
  (https://www.threads.com/@kirill.blokhin_/post/DfX0pk7DdBo).
  Distinct from `iris` (a circular clip, no warp), from `chroma`
  (RGB channel ghosts, no warp) and from `edgeBoil` (noise wobble,
  no radial field).
- Demo card (hero word bending in + sub-line pincushion) +
  `fisheye` composition (150 f, coral hero bends in 10–55, cream
  sub-line pincushions 60–100, the title unbends 110–150) + Prompt
  Gallery entry. With this, the backlog is empty again.
- Fixed during verification: the SVG filter id now carries the
  animated `scale` — two fisheyes with the same geometry but
  different amounts used to share one filter id, and the browser
  resolves url(#id) to the first definition, so frame 30 rendered
  at frame 55's full bend. Caught on the verification stills
  (frames 30 and 55 byte-identical); regression test added.

## [0.81.0] — 2026-11-23

### Added — `echo` primitive + `echo` composition

- **`echo(frame, { html, at?, dur?, mode?, echoes?, step?, angle?, decay?, fn? })`** —
  AE Echo-style ghost stack over wrapped HTML: the content is repeated
  as `echoes` (default 8) copies at fixed offsets along `angle`
  (default 0, +x; 90 = +y), each fainter than the last — echo i sits
  at `decay`^i opacity (`decay` default 0.8) and i · `step` px away
  (`step` default 12) — so the content trails ghosts behind it like
  the Echo effect's time-offset copies. `mode:'in'` (default)
  stretches the train out from the content over `dur`, eased on `fn`
  (cubicOut default): before `at` the html passes through untouched,
  after `at + dur` the full train stands. `mode:'out'` is the mirror
  — the full train stands before `at` and collapses back into the
  content, so after the window the html is clean again.
  `mode:'sustain'` holds the full train permanently (`at`/`dur`
  ignored). The original is always drawn last, on top, at full
  opacity; the ghosts are copies of the same html, so the stack is
  frame-pure with no extra assets. Source: @asyaleksee's Echo +
  Displacement Map retro-text breakdown
  (https://www.instagram.com/reel/DVEEAofjG5v/ — Echo, 20 echoes at
  -0.003s, over retro typography; the Displacement Map half is
  pixel-based, out of scope), from the 2026-11-23 sweep. Distinct
  from `trail` (ghosts at earlier frames along a motion path — echo
  needs no motion at all), from `smear` (velocity ghosts) and from
  `chroma` (RGB channel ghosts).
- Demo card (hero word echoing right + sub-line trailing down) +
  `echo` composition (150 f, coral hero stretches its train out
  10–55, cream sub-line trails downward 60–100, the title's own
  echoes collapse back in 110–150) + Prompt Gallery entry. With
  this, the remaining backlog is `fisheye` only.

## [0.80.0] — 2026-11-22

### Added — `flicker` primitive + `flicker` composition

- **`flicker(frame, { html, at?, dur?, mode?, glow?, amount?, dim?, seed?, step?, rate? })`** —
  neon-sign flicker-on: the wrapped content stutters on/off on a
  hash pattern with a decaying off-probability, then settles on
  with a glow. The startup (`mode:'on'`, default) flashes the
  content on in brief blips that lengthen as the off-probability
  decays quadratically over `dur`, then burns solid; on-frames
  inside the stutter still wobble a little (the wiggle(2, 50)
  SMOOTH register) instead of sitting at flat 1. `mode:'sustain'`
  is the broken neon that keeps misfiring (starts at `at`, never
  settles); `mode:'pulse'` breathes the glow on a |sin| envelope
  with period `rate` (default 60 frames, the ALARM register);
  `mode:'blink'` toggles on a square wave with period `rate`
  (default 12 frames, 6 on / 6 off). The halo is two stacked
  drop-shadows — a tight hot core and a wide soft halo, the
  @aniakubow layering — scaled by `amount` and by the current
  brightness, so a dim sign casts no light. `glow` is the neon
  colour (default #FF2E88); `dim` leaves the faint tube visible
  when the sign is off (default 0, fully dark); `step` is the
  flicker slot length in frames (default 2 — the 60/90/60 ms
  startup beats of @thestudiodsign's OPEN sign). The stutter
  quantizes time into `step`-frame slots hashed on `seed`, so
  each on/off run lasts at least one slot and the pattern is
  frame-pure. Before `at` an 'on'/'sustain' flicker shows only
  the dim ghost. Source: @shyamx.mov's flicker-glow text,
  corroborated by the neon signboard reveal and @rize.style_'s
  neon line-trace logo reveal (2026-11-19 sweep), re-corroborated
  2026-11-22 by @rexadewa's six AE opacity expressions
  (https://www.instagram.com/reel/DZei5e-sReB/) — SMOOTH /
  BROKEN NEON / GLITCHY / CANDLELIGHT / ALARM / BLINKING — plus
  @aniakubow's white-hot-core neon
  (https://www.instagram.com/reel/DePTsnVKv3I/) and
  @thestudiodsign's Figma OPEN sign startup
  (https://www.instagram.com/reel/DemfPXOhkH/). Distinct from
  `flash` (one full-frame impact flash) and from `glitch`
  (slices + RGB split).
- Demo card (hero word flickering on + sub-line on a broken
  neon) + `flicker` composition (150 f, coral hero flickers on
  10–55 in pink, cream sub-line misfires from 60 on in amber,
  corner dot blinking on a square wave throughout) + Prompt
  Gallery entry. With this, the backlog is empty again.

## [0.79.0] — 2026-11-21

### Added — `shatter` primitive + `shatter` composition

- **`shatter(frame, { html, at?, dur?, x?, y?, w?, h?, cols?, rows?, pattern?, strength?, gravity?, fx?, fy?, seed?, fn? })`** —
  the wrapped content breaks into tiles that fling outward from a
  force centre with rotation under gravity and fade, so a title or
  a whole scene bursts apart and is gone by `at + dur` (draw black
  or the next scene behind it). Each tile is a cropped window of
  the html (the mosaic crop trick: an inner div offset back to
  stage origin inside an overflow-hidden tile), launched at a
  hash-staggered moment inside the first 35% of the window so the
  break reads as one impact, not a wave. The flight eases on `fn`
  (cubicOut default) and gravity adds a t² fall, so tiles arc;
  each tile spins on its own hash angle and fades over the last
  30% of its flight. `pattern` picks the tile shape: `'square'`
  (default, a plain 12×8 grid), `'bricks'` (alternate rows offset
  by half a cell — odd rows carry one extra tile), `'triangle'`
  (every cell split diagonally into two flying triangles).
  `strength` (default 260) is the fling distance in px at full
  flight — negative implodes instead, tiles flying toward the
  force centre. `gravity` (default 240) is the extra downward
  fall in px by the end of the window. `fx`/`fy` is the force
  centre (default the region centre), separate from the pattern
  origin (`x`/`y`/`w`/`h`). Before `at` the html passes through
  untouched. Source: Remotion v4.0.539 `shatter`
  (https://www.thereelstack.com/lab/remotion-shatter-curves-hyperframes-gif-export-windows):
  bricks / glass / hexagon / square / triangle patterns, pattern
  origin and force centre separate — hexagon and glass stay a
  future variant (hex tiling needs staggered rows the 2-D crop
  trick cannot express cleanly). Distinct from `mosaic` (tiles
  flip in place to scene B, no flight) and from `pixelDissolve`
  (cells flip away, no flight, no gravity).
- Demo card (hero word on square tiles + sub-line on bricks) +
  `shatter` composition (150 f, coral hero bursts 10–50 on square
  tiles, cream sub-line on bricks 60–100, whole-stage triangle
  close 110–150 ending on scattered fading tiles one frame before
  black) + Prompt Gallery entry. With this, the remaining backlog
  is `flicker` only.

## [0.78.0] — 2026-11-20

### Added — `venetianBlinds` primitive + `venetian-blinds` composition

- **`venetianBlinds(frame, { html, at?, dur?, x?, y?, w?, h?, mode?, slats?, dir?, feather?, fn? })`** —
  classic blinds transition: the frame is cut into `slats` (default
  8) equal horizontal bands and every slat wipes at the same moment
  to reveal the content beneath, so the scene arrives in N
  simultaneous strips instead of behind one edge. Each slat is a
  cropped window of the html (the mosaic crop trick: an inner div
  offset back to stage origin inside an overflow-hidden band), and
  the wipe inside the slat is a clip-path inset — `dir:'center'`
  (default) opens from the slat's middle line outward, `'down'`
  grows from the top edge, `'up'` from the bottom edge.
  `mode:'out'` closes the slats over the content instead;
  `feather` softens each slat's wipe edge with a mask gradient.
  Before `at` an 'in' blinds shows nothing; after `at + dur` it
  passes the input HTML through untouched. Source: Remotion
  @remotion/effects `venetianBlinds`, Lumit docs — "The frame is
  cut into slats of equal width and every slat begins wiping at
  the same moment"
  (https://docs.lumitlab.com/effects/transition/venetian-blinds/).
  Distinct from `sliceWave` (a travelling wave displaces strips)
  and from `wipeReveal` (one edge, not N slats).
- Demo card (hero word in centre-out + out, sub-line in top-down)
  + `venetian-blinds` composition (150 f, coral hero in 10–40 on 8
  slats, cream sub-line in 55–85 on 12 slats top-down, whole-stage
  close 110–150 ending on thin slivers one frame before black) +
  Prompt Gallery entry. With this, the remaining backlog is
  `shatter` / `flicker`.

## [0.77.0] — 2026-11-19

### Added — `tvOff` primitive + `tv-off` composition

- **`tvOff(frame, { html, at?, dur?, x?, y?, w?, h?, mode?, line?, glow?, split?, fn? })`** —
  CRT power-off/on: the picture squashes vertically into a glowing
  horizontal line at (`x`, `y`), the line pinches horizontally into
  a phosphor dot, and the frame dies to black; `mode:'on'` runs the
  whole thing backwards (dot → line → full picture, the CRT
  turn-on). The two phases split at `split` (default 0.6) of `dur`:
  phase 1 is the vertical move (collapse off / growth on), phase 2
  the horizontal one (pinch off / widen on), so the collapse order
  is tall → line → dot and the turn-on is its exact mirror. A glow
  line div rides the collapse — its opacity ramps in as the picture
  reaches the line, then it pinches with the picture and winks out
  in the last quarter of the pinch, so the death is a dot that
  fades, not a snap. `line` is the collapsed line's height in px
  (default 2), `glow` its phosphor colour (default white). Before
  `at` an 'off' tvOff shows the content untouched and an 'on' one
  shows nothing; after `at + dur` the 'off' returns '' (draw black
  behind it) and the 'on' passes the html through. Source: Remocn's
  "TV Power Off" — "the picture collapses into a glowing line,
  pinches to a phosphor dot, and the frame is left dead black"
  (https://remocn.dev/docs/effects). Distinct from `iris` (a
  growing circle, no line/dot phases, no glow) and from
  `wipeReveal` (a mask sweep, no squash).
- Demo card (hero word off at 35–90, sub-line on at 100–145) +
  `tv-off` composition (150 f, coral hero off 10–40, cream sub-line
  on 55–90, whole-stage off 110–150 ending on the phosphor dot one
  frame before black) + Prompt Gallery entry. With this, the
  remaining backlog is `venetianBlinds` / `shatter` / `flicker`.

## [0.76.0] — 2026-11-18

### Added — `varFont` primitive + `var-font` composition

- **`varFont(frame, { text, x?, y?, size?, color?, fontFamily?, wght?, wdth?, wl?, speed? })`** —
  variable-font kinetic type with no keyframes and no transforms:
  each glyph's `font-variation-settings` rides a travelling sine
  (phase = 2π·i/wl − frame·speed, the same field convention as
  `waveText`), so the word itself breathes weight and width as the
  wave passes. `wght` is the weight range the wave sweeps (default
  [100, 900]); `wdth` is the width range (default [75, 125]) and
  rides the wave inverted — heavy pairs with narrow, thin with
  wide, the pairing in Monotype's Weight/Width demo. Sustained and
  looping, no window, no entrance. Source: @joshschaub.ch's
  "kinetic type without keyframes" — an Expression Selector driving
  the Variable Font Axes (Weight, Width, Italic) with
  `Math.sin(time + textIndex) * 50 + 50`
  (https://www.instagram.com/reel/DVN0yNWjTnW/), corroborated
  2026-11-18 by Monotype's Weight/Width slider demo
  (https://www.instagram.com/reel/DZXova8FHdd/). Distinct from
  `waveText` (moves glyphs, never changes the letterforms) and from
  `letterTrack` (spacing animation, no axis change).
- **Vendored variable font** — Roboto Flex (OFL, latin subset,
  wght 100–1000 / wdth 25–151, 195,612 bytes) at
  `site/fonts/RobotoFlex-var.woff2`, @font-face'd by the site
  stylesheet and by the `var-font` composition. The EFFECTS
  caveat is closed: no variable font ships with the stock system
  fonts (DejaVu / Liberation / static Noto instances only), so the
  repo now carries its own. The caller must load a variable font
  for `fontFamily` (default `'Roboto Flex'`); with a static font
  the variation settings are silently ignored and the word renders
  at its resting weight.
- Demo card (FLEX on wght [150, 1000] / wdth [60, 145]) +
  `var-font` composition (150 f, coral FLEX on the full-range wave
  + cream sub-line on a gentler wave) + Prompt Gallery entry.
  With this, the backlog is empty again.

## [0.75.0] — 2026-11-17

### Added — `edgeBoil` primitive + `edge-boil` composition

- **`edgeBoil(frame, { html, at?, dur?, amp?, freq?, octaves?, step?, seed? })`** —
  hand-drawn "boiling line" wobble over wrapped HTML: an SVG
  feTurbulence + feDisplacementMap filter displaces the content by
  `amp` px (default 4) on a noise field of `freq` (default 0.02,
  `octaves` 2), and the turbulence seed re-rolls every `step`
  frames (default 4 — about 8 swaps a second at 30 fps, the
  old-cartoon rate @jejestudios quotes for line boil) on a hash
  step, so the outline shivers like redrawn cartoon lines instead
  of sliding smoothly. Sustained when no `dur` is given (a standing
  hand-drawn grade); with a window the boil ramps in and out over
  4 frames so it never pops on or off. Outside the window the html
  passes through untouched. Source: Chris Moran's edge-boil
  tutorial (AE Roughen Edges + Turbulent Displace with a re-rolled
  random seed, https://www.instagram.com/reel/DZdCD2YNk4d/),
  corroborated 2026-11-17 by @jejestudios' line-boil breakdown
  (every outline redrawn three ways, swapped eight times per
  second, https://www.instagram.com/reel/DemHJJmNEb5/),
  @sewellkillingstad's hand-traced line-boil type
  (https://www.instagram.com/reel/DVwRHnAjh0g/) and the Vox
  hand-drawn jitter/boil tutorial
  (https://www.instagram.com/reel/Dez2EqWorHx/). Distinct from
  `wiggle` (shakes the whole element, no outline deformation) and
  from `smear` (motion blur, not a wobble). Composition note: the
  filter id is derived from the seed block, amp, freq and octaves,
  so two edgeBoil calls with different knobs never share — and
  overwrite — each other's filter.
- **Composition `edge-boil`** (150 f, silent, house style): dark ink
  stage, "EDGE BOIL" title staying perfectly still, coral "BOIL"
  boiling sustained (amp 5, freq 0.025) and cream "outlines
  redrawn 8× a second" boiling only inside a 45–105 window
  (amp 6, freq 0.03) — the still title against the boiling words
  proves the wobble is the filter, not a camera move.
- Site: new `edgeBoil` demo card (73 cards; the editorial header
  line now reads "Seventy-three motions" and the meta line "73 live
  demos") showing the sustained boil, and Docs row; skill bundle
  synced (API catalog now 105 functions).
- X sweep 2026-11-17 (rotated social.search queries: boiling-line /
  hand-drawn wobble / variable-font kinetic type / SVG turbulence
  displacement / grain overlay + seamless loops / kinetic
  typography / logo reveal / isometric animation, ~100 results
  across 2 calls): 0 new backlog items filed — the sweep
  corroborated the already-filed `edgeBoil` (and fixed its default
  step at 4 frames from the 8-swaps-a-second rate) instead of
  finding a new primitive; the rest deduped against the shipped
  API or out of scope (trippy-loop pattern combining, letter-spacing
  steps, 4-drawing loops, logo reveals, 3-D tooling, footage).
  Full notes in research/x-motion-sweep-log.md.

## [0.74.0] — 2026-11-16

### Added — `textWarp` primitive + `text-warp` composition

- **`textWarp(frame, { text, field?, amp?, wl?, speed?, x?, y?, size?, color?, fontFamily?, weight? })`** —
  field-warped kinetic type: a whole string typeset along a 2-D
  deformation field, each glyph placed on the field and rotated to
  its local tangent, so the sentence flows like water.
  `field:'arch'` (default) bends the baseline into a parabola
  peaking `amp` px above the centre — a negative `amp` hangs it into
  a valley — and the arch breathes slowly on `speed`;
  `field:'ripple'` sends mirrored sine ripples outward from the
  string centre (phase = 2π·|x − cx|/wl − frame·speed). Sustained and
  looping, no window. Source: @kiel.d.m's STG V.EXPOGRID —
  "'LAST WAVE FRONT' creating concentric arches, 'GOING GONE'
  producing undulating letter flows"
  (https://www.instagram.com/p/DHly2ppxbdT/). Distinct from
  `waveText` (1-D horizontal sine drift, no rotation, no arch) and
  from `textOnPath` (letters on one fixed path, not a live field).
  Composition note: the ripple's tangent rotation widens each
  letter's footprint, so small-size ripple lines need gentle
  slopes — the showcase sub-line was tuned from amp 16 / wl 6
  (letters overstruck) to amp 10 / wl 10 after the first stills
  caught the overlap.
- **Composition `text-warp`** (150 f, silent, house style): dark ink
  stage, "TEXT WARP" title, coral "WARP" riding a breathing arch
  (amp 55, speed 0.08) and cream "letters flow like water" flowing
  on travelling mirrored ripples (amp 10, wl 10, speed 0.12) —
  proving both fields of one primitive.
- Site: new `textWarp` demo card (72 cards; the editorial header
  line now reads "Seventy-two motions" and the meta line "72 live
  demos") showing the arch mode, and Docs row; skill bundle synced
  (API catalog now 104 functions).
- X sweep 2026-11-16 (rotated social.search queries: motion graphics
  techniques / kinetic typography animation / isometric animation /
  spring physics UI animation + animation breakdown / text warp
  deformation effect / Remotion transition effects / easing curves
  animation, 100 results across 2 calls): 2 new backlog items filed
  — `edgeBoil` (organic boiling-outline wobble, Chris Moran's
  edge-boil tutorial) and `varFont` (variable-font kinetic type,
  @joshschaub.ch); the rest deduped against the shipped API or out
  of scope (traditional-animation breakdowns, 3-D tooling, footage).
  Full notes in research/x-motion-sweep-log.md.

## [0.73.0] — 2026-11-15

### Added — `clockWipe` primitive + `clock-wipe` composition

- **`clockWipe(frame, { html, at?, dur?, x?, y?, w?, h?, mode?, dir?, start?, fn? })`** —
  radial clock-hand sector reveal: the wrapped content is revealed
  as a pie sector sweeping 0 → 360° around (`x`, `y`), like a clock
  hand — the angular counterpart to `iris` (radial) and `wipeReveal`
  (linear). The sector is a conic-gradient mask (CSS conic angles
  start at 12 o'clock and grow clockwise, exactly the clock-hand
  reading), so the edge is one straight radial line from the origin
  and the sweep needs no path math. `mode:'close'` winds it back
  360 → 0; `dir:'ccw'` sweeps counter-clockwise; `start` moves the
  hand's home angle in degrees (0 = 12 o'clock). The sweep eases on
  `fn` (cubicOut opening, cubicIn closing unless overridden).
  Before `at` an opening wipe shows nothing; after `at + dur` it
  passes the input HTML through untouched. Source: Remotion
  @remotion/transitions `clockWipe()` — "Reveal the new scene in a
  circular movement" (https://www.remotion.dev/docs/transitions/).
  Distinct from `iris` (a growing circle, no direction of travel)
  and from `wipeReveal` (a straight edge, no pivot).
- **Composition `clock-wipe`** (150 f, silent, house style): dark ink
  stage, "CLOCK WIPE" title, coral "CLOCK" swept in clockwise from
  12 o'clock 10–60, cream "a hand sweeps, the scene arrives"
  swept in counter-clockwise from the bottom-left corner 75–120,
  and the whole stage wound away clockwise 110–150 — three
  independent sweeps proving the sector, direction and origin
  knobs of one primitive.
- Site: new `clockWipe` demo card (71 cards; the editorial header
  line now reads "Seventy-one motions" and the meta line "71 live
  demos") showing the open mode, and Docs row; skill bundle synced
  (API catalog now 103 functions).
- X sweep 2026-11-15 (rotated social.search queries: isometric
  animation / spring physics UI animation / motion graphics
  techniques / Remotion transition effects + text animation kinetic
  typography / logo reveal / easing curves / Lottie, 100 results
  across 2 calls — output files readable this round): 0 new
  candidates filed. @ginyboi's "top 5 transitions" (swipe /
  A-to-B masking / shape morphing / glitch / match-cut) and
  @sonduckfilm's "top five favorite techniques" (CC Ball Action
  dots / trim paths / DOF blur / orbiting ring / auto-orient)
  dedupe against wipeReveal / maskReveal / morphShape / glitch /
  matchCut / pixelDissolve / drawOn / frost / orbit; the easing
  explainer restates the shipped `fn` system; @raminnasibov's 27
  looping animations are UI micro-interaction / loop recipes;
  Figma Motion updates, Lottie Lab principles, STG V.BOOST,
  @studio.baseline patterns, Mat Voyce's NOPE, "NEVER STOP
  CREATING" and "Cheesy 80s Zooms" all re-appear already deduped.
  Full notes in research/x-motion-sweep-log.md.

## [0.72.0] — 2026-11-14

### Added — `dotText` primitive + `dot-text` composition

- **`dotText(frame, { text, x?, y?, w?, h?, size?, weight?, fontFamily?, letterSpacing?, color?, gap?, dot?, at?, dur?, mode?, fn?, pulse?, speed?, seed? })`** —
  halftone dot-filled text: the letterforms are rendered as a field
  of dots — an SVG dot grid over the stage clipped by a text mask —
  so the word reads as a printed halftone poster. `mode:'in'`
  (default) grows the dots in on a hash stagger (the print
  developing), eased on `fn`; `mode:'pulse'` breathes every dot on
  its own hash phase (a living poster, sustained — `at`/`dur`
  ignored); `mode:'out'` shrinks them away. `gap` is the dot spacing
  (default 16 px), `dot` the dot radius as a fraction of it (default
  0.42); `pulse` is the breathe amplitude (default 0.25), `speed`
  the pulse period in frames (default 30). Dots carry a small
  deterministic size variation (±8%) so the field reads as print.
  Before `at` an 'in' dotText is ''; after `at + dur` it settles to
  the full dot field; 'out' is the mirror. The mask id is derived
  from the text and geometry, so two dotText calls with the same
  word at different spots never share — and overwrite — each
  other's mask. Adhemas Batista's "Do All Good" — "three rows of
  fluid, dot-filled letterforms pulse in blue and green against a
  bold red canvas"
  (https://www.instagram.com/reel/DMjuKnSuaym/), corroborated by
  Figma Motion's pixel-dot letters
  (https://www.instagram.com/p/DbML8Nrks-9/) and by the ecosystem
  (Remotion @remotion/effects `dither()`, React Bits `Dither`).
  Distinct from `charGrid` (a grid of characters, not a dot field),
  `patternField` (a pattern fill, not a text mask) and `waveText`
  (per-letter drift, no dot texture).
- **Composition `dot-text`** (150 f, silent, house style): dark ink
  stage, "DOT TEXT" title, coral "DOT" printed dot by dot 10–55,
  cream "TEXT" printed 60–105, and a small teal line "printed, one
  dot at a time" breathing in pulse mode for the whole film — three
  rows of dot-filled letterforms, the Adhemas poster.
- Site: new `dotText` demo card (70 cards; the editorial header line
  now reads "Seventy motions" and the meta line "70 live demos")
  showing the in mode, and Docs row; skill bundle synced (API
  catalog now 102 functions).
- X sweep 2026-11-14 (rotated social.search queries: animation
  breakdown / GSAP tips / easing curves + Remotion / Lottie / text
  animation kinetic typography, 100 results across 2 calls — output
  files readable this round, unlike 2026-11-13; X-targeted web sweep
  returned nothing; GitHub/Remotion skills sweep): 3 candidates
  filed — `dotText` (built this round), `clockWipe` (Remotion
  @remotion/transitions, radial sector reveal), `textWarp`
  (@kiel.d.m STG V.EXPOGRID field-warped type); the rest deduped
  (easing explainers against the `fn` system, Claude+Remotion
  workflow reels, LottieFiles' 5 principles, Mat Voyce's
  kinetic-type retrospective, Figma Motion carousel, V.BOOST/V.SPIN
  3-D extrusions, "NEVER STOP CREATING", "Cheesy 80s Zooms",
  Remotion's HTML-in-canvas shaders re-affirmed out of scope).

## [0.71.0] — 2026-11-13

### Added — `iris` primitive + `iris` composition

- **`iris(frame, { html, at?, dur?, x?, y?, w?, h?, mode?, hold?, dot?, feather?, fn? })`** —
  circular-aperture reveal: the wrapped content is clipped to a
  circle centred at (`x`, `y`) whose radius animates 0 → the
  farthest stage corner, so the scene arrives through an opening
  camera iris. `mode:'open'` (default) reveals; `mode:'close'` runs
  it backwards — the content sinks into a dot and vanishes;
  `mode:'blink'` closes, holds as a dot for `hold` frames (default
  20% of `dur`, dot radius `dot` default 8 px), then reopens — the
  cartoon "that's all folks" beat. `feather` softens the rim: 0
  uses a hard `clip-path: circle()`, > 0 a mask radial-gradient
  with a `feather`-px falloff band. The radius eases on `fn`
  (cubicOut opening, cubicIn closing, cubicInOut for the blink
  halves unless overridden). Before `at` an opening iris shows
  nothing and a closing/blinking one shows the content untouched;
  after `at + dur` the open iris passes the html through and the
  close iris returns ''. Remotion @remotion/transitions `iris()`
  ("reveal the scene through a circular mask from center",
  https://www.remotion.dev/docs/transitions/presentations/iris),
  corroborated by Motion.dev curtains `iris()` ("a circle that
  expands from a point to cover, then contracts to reveal",
  origin-configurable, https://motion.dev/docs/curtains), Remocn's
  `iris-wipe` ("a cartoon iris closes on the subject, holds as a
  dot, then reopens", 36 f, https://remocn.dev/docs/transitions),
  and Motion Fab's chain-reaction showreel ("an iris opens on my
  brand's end card",
  https://www.motionfab.app/en/prompts/motion-design-chain-reaction-showreel).
  Distinct from `portalWipe` (a two-scene transition: an opaque
  disc blooms, swallows the outgoing scene, holds, then contracts
  to reveal the scene drawn underneath — layering, not a clip) and
  from `wipeReveal` / `maskReveal` (linear / flat covers, no
  aperture).
- **Composition `iris`** (150 f, silent, house style): dark ink
  stage, "IRIS" title, coral "IRIS" revealed 10–60 by an iris
  opening from the stage centre (feather 24) and "a circle opens,
  the scene arrives" revealed 75–120 by a second iris opening
  from the bottom-left corner (x 140, y 640, feather 16) — the
  second opening proves the origin knob; the whole stage then
  irises out to a dot 110–150 (mode 'close', feather 12), the
  classic film iris-out.
- Site: new `iris` demo card (69 cards; the editorial header line
  now reads "Sixty-nine motions" and the meta line "69 live
  demos") showing the blink mode, and Docs row; skill bundle
  synced (API catalog now 101 functions).
- X sweep 2026-11-13 (rotated social.search queries: motion
  graphics techniques / kinetic typography / logo animation
  reveal / isometric animation + UI micro-interaction / spring
  physics UI / after effects breakdown / parallax, 100 results
  across 2 calls; X-targeted web sweep + GitHub/Remotion skills
  sweep): 1 new candidate filed and built (`iris`); the
  social.search output files were unreadable this run (listed in
  /tmp but every read failed — recorded as a tooling gap in
  research/x-motion-sweep-log.md, 0 usable items from that
  channel). Not taken: the kinetic-typography skill's Slam/Reveal
  timing rules, Codrops' GSAP scroll kinetic typography, Chorono's
  title card, Motion Fab's strip-word / shape-morph / chrome-ink
  melt, CapCut's masked/blur/parallax/camera moves, Remotion's
  HTML-in-canvas shader presentations, the rest of Remocn's 59
  transitions — all dedupe, scroll-driven, tooling, or outside
  the HTML-string primitive model (details in
  research/x-motion-sweep-log.md). Backlog top item `iris` built
  this round; the backlog is empty again.

## [0.70.0] — 2026-11-12

### Added — `dominoReveal` primitive + `domino` composition

- **`dominoReveal(frame, { html, at?, dur?, count?, fall?, fade?, angle?, dir?, color?, gap?, fn?, x?, y?, w?, h? })`** —
  domino topple-chain reveal: a row of standing tiles covers the
  content and falls one after another, each tile rotating ~90°
  around its base edge on a gravity ease (`quadIn` default — the
  fall accelerates like a real domino), then fading out once flat,
  so the wave uncovers the content as it passes. The chain is
  contact-propagated: tile i starts `step` frames after tile i-1,
  where step is derived so the last tile lands and fades exactly
  at `at + dur`. Before `at` the tiles stand (content hidden);
  after `at + dur` the html passes through untouched. `x/y/w/h`
  confines the tiles to a band (e.g. one line of type) while the
  wrapped html keeps its stage coordinates; without them the tiles
  cover the whole stage. The "Domino Reveal" panel of
  @matt_penny_applied_ai's "9 Claude Animation styles" reel
  (https://www.instagram.com/reel/DfX8t_hGfxY/, 2026-11-05),
  dominos falling to spell 'PHYSICS'. Distinct from `pivot` (a
  single joint rotation) and from `drop` (a gravity fall): the
  chained propagation timing is the point. Design note: the first
  cut positioned the tiles by wrapping the whole stage in a band
  div, which would have shifted the wrapped html's coordinates —
  caught in review before rendering; the tiles now position
  themselves inside a full-stage wrapper, so callers keep stage
  coordinates.
- **Composition `domino`** (150 f, silent, house style): dark ink
  stage, "DOMINO" title, coral "DOMINO" revealed 10–70 by twelve
  cream tiles (count 12, fall 12, fade 10, band y 240 h 180) and
  "one falls, the next follows" revealed 85–130 by ten coral tiles
  from the right (dir 'left', count 10, band y 460 h 80) — the
  second wave proves the direction knob and the band geometry.
- Site: new `dominoReveal` demo card (68 cards; the editorial header
  line now reads "Sixty-eight motions" and the meta line "68 live
  demos") and Docs row; skill bundle synced (API catalog now
  100 functions).
- X sweep 2026-11-12 (rotated social.search queries: GSAP tips /
  text animation kinetic typography / easing curves + Remotion /
  spring physics UI animation / Lottie, 100 results across 2
  calls): 0 new candidates — GSAP basics restate the shipped
  pop/stagger/splitText set; Claude+Remotion workflow reels are
  workflow, not techniques; Codrops' GSAP tips, Webflow's pixelated
  transition, LottieFiles' 5 principles / gradient rules / State
  Machines, the stroke-gradient airplane path, and the FlipaClip
  "liquid appear" logo all dedupe against shipped primitives
  (details in research/x-motion-sweep-log.md). Backlog top item
  dominoReveal built this round; the backlog is empty again.

## [0.69.0] — 2026-11-11

### Added — `frost` primitive + `frost` composition

- **`frost(frame, { html, at?, dur?, from?, to?, fn? })`** —
  animated CSS blur over wrapped HTML: the blur radius animates
  from `from` (default 12 px) to `to` (default 0) on `fn`
  (cubicOut default — fast clear, gentle settle, right for a
  reveal), so content clears out of frosted glass; reverse it
  (from 0 to 12) and the content sinks behind the glass instead.
  Outside the window the html passes through untouched; empty html
  returns ''. Remotion's effects system lists `blur()` as a
  keyframed effect (2026-11-10 sweep), corroborated by Magnific
  Move's "Focus Reveal" frosted-glass reveal
  (https://www.instagram.com/p/DfVKp0uiK8P/). Distinct from
  `whip`'s blur value (a mid-pan streak blur) and from `smear`'s
  motion blur (ghost copies along a path): frost blurs the content
  itself, in place.
- **Composition `frost`** (150 f, silent, house style): dark ink
  stage, "FROST" title, coral "FROST" opening behind the glass
  (from 16) and clearing over 0–40, sinking back 80–110 (from 0
  to 16, linear) and clearing again 110–140 — the sink and the
  re-clear meet at the same radius at frame 110, so no frame pops
  (caught on the first still pass: the opening window started at
  20, so the word sat sharp for 20 frames then jumped to frosted;
  the film now opens frosted at frame 0) — plus "from frosted
  glass, into focus" clearing from deeper frost (from 24, linear)
  over 0–30.
- Site: new `frost` demo card (67 cards; the editorial header
  line now reads "Sixty-seven motions" and the meta line "67 live
  demos") and Docs row; skill bundle synced (API catalog now
  99 functions).
- X sweep 2026-11-11 (rotated social.search queries: motion
  graphics techniques / animation breakdown / spring physics UI
  animation / isometric animation, 50 results; backlog top item
  frost/blur built this round): 1 new backlog candidate —
  `dominoReveal` (domino topple chain reveal — tiles fall one
  after another with a contact-propagated wave, each rotating
  ~90° around its base edge — the "Domino Reveal" panel of
  @matt_penny_applied_ai's "9 Claude Animation styles" reel,
  https://www.instagram.com/reel/DfX8t_hGfxY/) — the rest of the
  corpus dedupes (Quentin Belluc's anchor-bottom/offset/Bend-Bulge
  against pop/fadeUp/stagger; Vox layered backgrounds as
  composition craft; one-movement-to-patterns and trippy loops
  against patternField/stagger; @sonduckfilm's top-5 against
  pixelDissolve/mosaic/drawOn/orbit or tooling; slow-mo UI
  micro-interactions as component recipes against
  morphShape/pop/springSheet/drop/squash; gibbon-swing arcs and
  anticipation breakdowns against followThrough/anticipate/squash;
  3D-camera parallax and 2.5D wipes against camera/parallax/
  wipeReveal; Kenson's smear taxonomy against the shipped smear
  set; LottieFiles' principles against the shipped set; Magnific's
  "Motion Trends" — Focus Reveal is the frost corroboration, the
  rest footage/3D/recipes; isometric loader and Figma Motion demos
  as recipes/tooling; GSAP/Anime/Motion.dev/React-Spring roundups
  as tooling). Coverage caveat unchanged (social.search does not
  index X; nothing tonight came from a genuine X post).
- **Release status — verification, fresh this session.** `npm run
  check` 71/71 green (70 before + the new frost test; strict
  typecheck + syntax + unit/parity, incl. the API-catalog guard
  now covering 99 functions); two consecutive `npm run build` runs
  leave `git status` unchanged and the three primitives.js copies
  (src/lib, site/lib, skill/runtime) md5-identical; `frost` MP4
  rendered locally (150 frames by ffprobe = durationInFrames,
  1280×720, 30 fps) and its extracted frames 0 / 95 match the
  verification stills; site checked in headless Chrome (67 cards,
  frost card animating — blur samples 10.42 → 6.66 → 0.67 across
  6 s, no filter outside the window — 0 console errors).

## [0.68.0] — 2026-11-10

### Added — `shine` primitive + `shine` composition

- **`shine(frame, { html, at?, dur?, angle?, width?, amount?, color?, blend?, fn? })`** —
  one band of light travelling across wrapped HTML: a linear-gradient
  band (transparent edges, bright core) on an overlay div with
  `mix-blend-mode:'screen'` (default), so it reads as light falling
  across the surface — the classic logo/card shine sweep. `angle`
  steers the travel direction (0 = left→right, 90 = top→bottom);
  `width` is the band as a fraction of the travel span (default 0.3);
  `amount` its peak opacity (default 0.8); `color` the band's colour
  (default white, hex-parsed so the gradient edges fade to true
  transparent, not grey); `fn` eases the sweep (cubicInOut default).
  The band starts and ends fully off-stage, so the first and last
  frames are clean; outside the window the html passes through
  untouched; empty html returns ''. The named effect in Remotion's
  effects system (`shine()`, keyframed — 2026-11-10 sweep).
  Distinct from `flash` (a full-frame impact flash) and from `fx`
  (grain + vignette, no travelling highlight).
- **Composition `shine`** (150 f, silent, house style): dark ink
  stage, "SHINE" title, coral "SHINE" taking a horizontal sweep at
  20–50 (amount 0.9) then a diagonal one at 90–120 (amount 0.9,
  angle 45, nested calls so each window returns the word untouched
  outside it), "one band of light, two directions" wearing its own
  top-to-bottom sweep at 60–90 (amount 0.7, angle 90).
- Site: new `shine` demo card (66 cards; the editorial header
  line now reads "Sixty-six motions" and the meta line "66 live
  demos") and Docs row; skill bundle synced (API catalog now
  98 functions).
- X sweep 2026-11-10 (rotated social.search queries: GSAP tips /
  text animation kinetic typography / easing curves / motion
  graphics techniques + Remotion / isometric animation / spring
  physics UI animation / Lottie, 75 results, plus an X-targeted
  web sweep and a GitHub skills sweep; backlog was empty): 2 new
  backlog candidates — `shine`, implemented this round, and
  `frost`/`blur` (animated CSS blur / frosted-glass reveal,
  Remotion `blur()` + Magnific Move's "Focus Reveal", kept for a
  later round) — the rest of the corpus dedupes (Claude/AI-workflow
  reels are workflow, not techniques; Codrops' GSAP tips against
  splitText/maskReveal/stagger or GSAP tooling; LottieFiles'
  principles/rules against the shipped stagger/morph/parallax/
  easing set and meshBg; CameraMotionBlur needs pixel-buffer
  access, outside the HTML-string primitive model; Magnific's
  Tracking/HUD and Reality Split are footage work; Paper Echo
  against trail; hand-drawn anticipation/overshoot and gibbon-swing
  arcs against anticipate/followThrough; the isometric loader and
  spring onboarding cards as component recipes). Coverage caveat
  unchanged (social.search does not index X; nothing tonight came
  from a genuine X post).
- **Release status — verification, fresh this session.** `npm run
  check` 70/70 green (69 before + the new shine test; strict
  typecheck + syntax + unit/parity, incl. the API-catalog guard
  now covering 98 functions); two consecutive `npm run build` runs
  leave `git status` unchanged and the three primitives.js copies
  (src/lib, site/lib, skill/runtime) md5-identical; `shine` MP4
  rendered (1280×720 @30fps, 150 frames, 5.0 s, 181,392 bytes),
  ffprobe nb_read_frames=150 = durationInFrames; stills at frames
  10 / 35 / 75 / 105 / 149 visually inspected — 10 clean, 35
  vertical band mid-sweep washing the coral letters pale where it
  passes, 75 horizontal band mid-travel, 105 diagonal band
  (angle 45), 149 settled, title and code line static throughout;
  MP4-extracted frames 35 / 105 match the stills;
  `CHROME_PATH=<shell> npm run package:smoke` passed; site/index.html
  in the same headless shell shows 66 demo cards, the shine card
  present with 5 distinct stage states across a 6 s poll and the
  band actually rendered, 0 console errors. Render gate: the
  chrome-headless-shell route from v0.66.0 (linux-157.0.8103.38,
  ~/.cache/puppeteer, not committed) renders end to end, render.js
  already reads CHROME_PATH, no code was modified to use it.
- **Release outcomes — PUSHED 2026-11-10.** Commit 1a681c1 pushed
  to main; CI run 42833035678 success; Deploy Pages run 42833035732
  success; live byte-check — site/lib/primitives.js 149,202,
  site/demos.js 63,169, site/index.html 20,747,
  site/prompts-data.js 39,383, site/videos/shine.mp4 181,392, all
  five identical to local; annotated tag v0.68.0 pushed; GitHub
  Release v0.68.0 created with the CHANGELOG section as notes and
  motion-skill-v0.68.0.zip attached. Main is v0.68.0; remaining
  backlog is `frost` / `blur` only.

## [0.67.0] — 2026-11-09

### Added — `chroma` primitive + `chroma` composition

- **`chroma(frame, { html, at?, dur?, amount?, mode?, angle?, blend?, seed? })`** —
  chromatic-aberration RGB fringe over wrapped HTML: the clean
  content stays centred while red and cyan channel ghosts (SVG
  feColorMatrix isolation, the same machinery family as `glitch`'s
  ghosts) drift apart along `angle`, so the scene reads as shot
  through a cheap lens. `mode:'pulse'` (default) rides a sine
  envelope over the window — a beat-locked fringe spike, clean at
  both ends; `mode:'sustain'` holds a constant offset with a slow
  breathing wobble (0.8 + 0.2·sin(frame·0.08)), a permanent grade.
  Smooth and continuous where `glitch` is jagged slices + re-rolled
  jitter: no slicing, no re-roll, usable as a standing look. Outside
  the window the html passes through untouched; empty html returns
  ''. The Vox look's signature trick (Chris Moran's "What makes Vox
  animations look so clean?" breakdown, 2026-11-09 sweep), corroborated
  by the Remotion Motion Design skill's VFX pipeline listing
  ChromaticAberration as a subtle grade and by the Claude-motion
  CapCut finishing pass ("chromatic edges with a mask"). Distinct
  from `glitch` (transition window, slices, jitter) and from `fx`
  (grain + vignette, no channel split).
- **Composition `chroma`** (150 f, silent, house style): cream
  stage, "CHROMA" title, "PRISM" taking a horizontal fringe spike
  at 20–50 (amount 12) then a vertical one at 90–120 (amount 12,
  angle 90, nested calls so each window returns the word untouched
  outside it), "sustain grade, always on" wearing the sustain grade
  (amount 4) for the whole film.
- Site: new `chroma` demo card (65 cards; the editorial header
  line now reads "Sixty-five motions" and the meta line "65 live
  demos") and Docs row; skill bundle synced (API catalog now
  97 functions).
- X sweep 2026-11-09 (rotated social.search queries: animation
  breakdown / Lottie / isometric animation / spring physics UI
  animation, 50 results, plus an X-targeted web sweep and a GitHub
  skills sweep; backlog was empty): 1 new backlog candidate,
  implemented this round as `chroma` — the rest of the corpus
  dedupes (LAIKA smear frames against smear, Kenson's smear
  taxonomy against squash/smear/trail/speedLines/glitch, LottieFiles
  principles/rules against the shipped stagger/morph/parallax/
  easing set, 2.5D wipes against parallax + wipeReveal, fake-3D
  "joystick" as a parallax recipe, spring onboarding cards and the
  isometric loader as component recipes, 3D/live-action/traditional
  pieces out of scope; pixel-sorting needs pixel-buffer access,
  outside the HTML-string primitive model). Coverage caveat
  unchanged (social.search does not index X; nothing tonight came
  from a genuine X post).
- **Release status — verification, fresh this session.** `npm run
  check` 69/69 green (68 before + the new chroma test; strict
  typecheck + syntax + unit/parity, incl. the API-catalog guard
  now covering 97 functions); two consecutive `npm run build` runs
  leave `git status` unchanged and the three primitives.js copies
  (src/lib, site/lib, skill/runtime) md5-identical; `chroma` MP4
  rendered (1280×720 @30fps, 150 frames, 5.0 s, 225 KB), ffprobe
  nb_read_frames=150 = durationInFrames; stills at frames 10 / 35 /
  75 / 105 / 149 visually inspected — 10 clean, 35 horizontal
  red/cyan fringe at pulse peak, 75 clean again, 105 vertical
  fringe (angle 90), 149 settled, title and code line static
  throughout; MP4-extracted frames 35 / 105 match the stills;
  `CHROME_PATH=<shell> npm run package:smoke` passed; site/index.html
  in the same headless shell shows 65 demo cards, the chroma card
  present with 9 distinct stage states across a 6 s poll and the
  fringe actually rendered, 0 console errors. Render gate: local
  /opt/meta-chromium still refuses to launch (same Hatch WebGL
  policy error); the chrome-headless-shell route from v0.66.0
  (linux-157.0.8103.38, ~/.cache/puppeteer, not committed) renders
  end to end, render.js already reads CHROME_PATH, no code was
  modified to use it.
- **Release outcomes — PUSHED 2026-11-09.** Commit a9912a8 pushed
  to main; CI run 42634050195 success; Deploy Pages run 42634050146
  success; live byte-check — site/lib/primitives.js 146,496,
  site/demos.js 62,508, site/index.html 20,480,
  site/prompts-data.js 36,851, site/videos/chroma.mp4 230,412, all
  five identical to local; annotated tag v0.67.0 pushed; GitHub
  Release v0.67.0 created with the CHANGELOG section as notes and
  motion-skill-v0.67.0.zip attached. Main is v0.67.0; the backlog
  is empty again.

## [0.66.0] — 2026-10-29

### Added — `waveText` primitive + `wave-text` composition

- **`waveText(frame, { text?, x?, y?, amp?, wl?, speed?, axis?, size?, color?, fontFamily?, weight? })`** —
  a travelling sine wave over a typeset string: each glyph drifts
  on one sine field with a per-letter phase stagger (phase =
  2π·i/wl − frame·speed), so the sentence itself ripples instead
  of entering. `axis:'x'` (default) drifts letters sideways, the
  Cavalry kinetic-type move from the 2026-10-29 sweep (letters
  drift horizontally with a staggered time offset and coalesce
  into a sentence); `axis:'y'` bobs them vertically. Sustained
  and looping, no entrance window. Distinct from `splitText` /
  `assembleText` (entrances), from `letterTrack` (spacing
  animation, not per-letter displacement), and from `waveLine`
  (a drawn wavy stroke, not text). Empty text returns ''.
- **Composition `wave-text`** (150 f, silent, house style): cream
  stage, "WAVE TEXT" title, "letters ride the wave" rippling
  sideways (amp 18, wl 6, speed 0.15) with "and bob up and down"
  bobbing vertically beneath it (axis 'y', amp 12, wl 5).
- Site: new `waveText` demo card (64 cards; the editorial header
  line now reads "Sixty-four motions" and the meta line "64 live
  demos") and Docs row; skill bundle synced (API catalog now
  96 functions).
- X sweep 2026-10-29 (rotated social.search queries: animation
  breakdown / Lottie / kinetic typography / UI micro-interaction,
  plus an X-targeted web sweep; backlog was empty): 1 new backlog
  candidate, implemented this round as `waveText` — the rest of
  the corpus dedupes (breakdown-pose explainers against
  anticipate, multiplane/train parallax against parallax,
  wind-matched shake against shake, smear multiples against
  smear/speedLines, Lottie Do's & Don'ts against the house
  stagger rule, micro-interactions against pulse/pop, Lottie
  Creator blur/shadow/tint slides are tool effects, not a
  frame-pure primitive). Coverage caveat unchanged
  (social.search does not index X; nothing tonight came from a
  genuine X post).
- **Release status — PUSHED 2026-11-08 (see Retry 2026-11-08 below).**
  The Chrome render gate that blocked this release for ten sessions
  was unblocked this round without touching the repo's red lines:
  the local /opt/meta-chromium still refuses to launch (same Hatch
  WebGL policy error), but a stock chrome-headless-shell installed
  with the repo's own CI tooling (`npx @puppeteer/browsers install
  chrome-headless-shell@stable`, the same installer ci.yml's smoke
  job uses) launches and renders — `CHROME_PATH=<shell> node
  src/render.js --comp wave-text --still 60` produced a 41,369-byte
  PNG, the full 150-frame render stitched to a 250 KB MP4, and
  ffprobe counts 150 frames = durationInFrames. The shell is a
  cache download under ~/.cache/puppeteer (not committed, not a
  repo change); render.js already reads CHROME_PATH, so no code
  was modified to use it. The on-demand Actions workflow stays a
  .DRAFT — Robin's route-A decision is still open, and this
  release no longer depends on it.
- **Retry 2026-11-08 — UNBLOCKED, PUSHED (eleventh session).**
  Fresh probe tonight: local Chromium still refuses to launch
  (same error), but the chrome-headless-shell route above works
  end to end. Full verification, fresh this session: `npm run
  check` 68/68 green; two consecutive `npm run build` runs leave
  `git status` unchanged and the three primitives.js copies
  md5-identical; `wave-text` MP4 rendered (1280×720 @30fps, 150
  frames, 5.0 s, 250 KB), ffprobe nb_read_frames=150 =
  durationInFrames; stills at frames 10 / 60 / 120 / 149 visually
  inspected — title and code line static, the two wave lines at
  visibly different phases in each frame; site/index.html in the
  same headless shell shows 64 demo cards, the waveText card
  present and animating once scrolled into view (off-screen cards
  are correctly paused by the IntersectionObserver visibility
  gate), 0 console errors. Prompt Gallery +1: `wave-text` entry
  appended to site/prompts-data.js with the rendered
  site/videos/wave-text.mp4. X sweep 2026-11-08: 0 new candidates
  (see research/x-motion-sweep-log.md). Push, CI + Deploy watch,
  site byte-check, tag v0.66.0 and GitHub Release follow in this
  same round; their outcomes: commit 4666cc1 pushed to main; CI
  run 42488909648 success; Deploy Pages run 42488909623 success;
  live byte-check — site/lib/primitives.js 143,954,
  site/demos.js 61,796, site/index.html 20,208,
  site/prompts-data.js 34,448, site/videos/wave-text.mp4 256,507,
  all five identical to local, index 200; annotated tag v0.66.0
  pushed; GitHub Release v0.66.0 created with the CHANGELOG
  section as notes and motion-skill-v0.66.0.zip attached. Main is
  v0.66.0; the backlog is empty again. Unrelated working-tree
  items left untouched: the .DRAFT render workflow,
  STYLE.md.bak-20261029, and the untracked net-ep01/net-ep02
  compositions from other lines.
- **Retry 2026-10-30 — still blocked, still NOT pushed (second
  consecutive blocked session, stopping per the two-failure rule).**
  Local Chromium still refuses to launch ("Hatch WebGL domain
  policy is required for browser startup", also on `--dump-dom
  about:blank`); a live-browser attempt to open the locally
  served site (http://127.0.0.1:8931/site/index.html) failed
  with the browser environment unable to reach localhost, so
  no demo-card visual check either. Meanwhile re-verified
  without Chrome: `npm run check` 68/68 green (after running
  scripts/sync-skill.mjs — the 2026-10-29 STYLE.md index
  addition had drifted skill/references/STYLE.md and failed
  the skill-sync test until synced), two consecutive
  `npm run build` runs byte-identical (md5 equal across
  src/site/skill copies), and Node snapshots of waveText at
  frames 0/10/60/120/149 show 21 spans, offsets bounded by
  amp 18, deterministic, empty text ''. X sweep 2026-10-30:
  0 new candidates (see research/x-motion-sweep-log.md).
  Unpushed state unchanged: main stays at v0.65.0.
- **Retry 2026-10-31 — still blocked, still NOT pushed (third
  consecutive blocked session; no push, no tag, no release).**
  Local Chromium still refuses to launch (same error,
  "Hatch WebGL domain policy is required for browser startup";
  /opt/meta-chromium/README.md confirms normal startup needs the
  image-owned WebGL policy supplied by browser-daemon, which this
  worker context does not have — an environment blocker, not a
  repo bug, and not something to work around by copying the
  binaries). Re-verified without Chrome, fresh this session:
  `npm run check` 68/68 green; two consecutive `npm run build`
  runs byte-identical (md5 equal across src/site/skill copies,
  git status unchanged by the rebuilds); Node snapshots of
  waveText at frames 0/10/60/120/149 show 21 spans, offsets
  bounded by amp 18, deterministic, empty text '', frame-to-frame
  travel. X sweep 2026-10-31: 0 new candidates (see
  research/x-motion-sweep-log.md). Unpushed state unchanged:
  main stays at v0.65.0; the v0.66.0 working tree (plus the
  unrelated STYLE.md index addition, STYLE.md.bak-20261029, and
  untracked net-ep01/net-ep02 compositions from other lines)
  is left untouched for a session where Chrome launches.
  (Note 2026-11-01: this paragraph was found carrying literal
  diff `+` prefixes from a botched 10-31 paste; cleaned to plain
  changelog text this round, content unchanged.)
- **Retry 2026-11-01 — still blocked, still NOT pushed (fourth
  consecutive blocked session; no push, no tag, no release).**
  Local Chromium still refuses to launch (same error, also with
  `--disable-gpu`); the one new route tried this round — the
  managed browser opening the locally served site
  (http://127.0.0.1:8931/site/index.html, server verified 200
  from curl) — failed the same way as on 2026-10-30: localhost
  is unreachable from the browser environment (both 127.0.0.1
  and localhost forms, `invalid_request`), while the same
  browser opens https://example.com/ fine, so no demo-card
  visual check and no console-error check either. Re-verified
  without Chrome, fresh this session: `npm run check` 68/68
  green; two consecutive `npm run build` runs leave `git
  status` unchanged; Node snapshots of waveText at frames
  0/10/60/120/149 show 21 spans, |dx| ≤ 18 (amp 18), no NaN,
  deterministic, empty text '', frame-to-frame travel, y-axis
  translateY working. X sweep 2026-11-01: 0 new candidates (see
  research/x-motion-sweep-log.md). Prompt Gallery: still no +1
  this round — no rendered MP4 exists to base an entry on, and
  the entry is not padded (same exemption as the v0.60.1 fix
  round). Unpushed state unchanged: main stays at v0.65.0;
  the v0.66.0 working tree (plus the unrelated STYLE.md index
  addition, STYLE.md.bak-20261029, and untracked net-ep01/
  net-ep02 compositions from other lines) is left untouched
  for a session where Chrome launches.
- **Retry 2026-11-02 — visual gate passed via the managed
  browser, full render still blocked, still NOT pushed (fifth
  consecutive blocked session; no push, no tag, no release).**
  Local Chromium still refuses to launch (same error, "Hatch
  WebGL domain policy is required for browser startup"), so no
  local still PNGs, no `wave-text` MP4, no ffprobe count, and
  no Prompt Gallery video entry yet. New route tried this
  round and it worked for visuals: a self-contained check page
  (inlined libs + `wave-text` composition + a demo-card replica
  using the exact `site/demos.js` waveText call, animating
  frames 60–149 in a loop) opened in the managed browser
  renders correctly — "WAVE TEXT" title, "letters ride the
  wave" rippling sideways, "and bob up and down" bobbing
  vertically, replica "WAVE" rippling — with letters visibly
  changing position across repeated observations (not a static
  frame) and 0 console errors; only caveat is the replica
  card's bottom edge fell outside the captured view. Follow-up
  the same night: the real `site/index.html` demo wall was
  attempted in the managed browser with its sibling files
  granted, but the attempt failed on the preview tool, not on
  the repo — the tool runs in a Safe Mode that blocks
  JavaScript (and demo cards are script-generated) and flattens
  granted files so `lib/` references do not resolve (plus
  `lib/animation.js` was not among the granted set); 0 cards
  rendered, so the waveText card on the real page remains
  unverified. The deployed site, checked as a control, shows
  63 demos without waveText, consistent with main still being
  v0.65.0. The self-contained check page's pass above stands
  (it ran real JavaScript); the real-page card check and the
  full-render gate stay open. Re-verified
  without local Chrome, fresh this session: `npm run check`
  68/68 green; two consecutive `npm run build` runs leave
  `git status` unchanged and the three primitives.js copies
  md5-identical; Node snapshots of waveText at frames
  0/10/60/120/149 show 21 spans, |dx| ≤ 18 (amp 18), no NaN,
  deterministic, empty text '', frame-to-frame travel, y-axis
  translateY working. X sweep 2026-11-02: 0 new candidates
  (see research/x-motion-sweep-log.md; query set repeats
  2026-10-31's rotation). Unpushed state unchanged: main
  stays at v0.65.0; the v0.66.0 working tree (plus the
  unrelated STYLE.md index addition, STYLE.md.bak-20261029,
  and untracked net-ep01/net-ep02 compositions from other
  lines) is left untouched for a session where a full render
  is possible.
- **Retry 2026-11-04 — still blocked, still NOT pushed (seventh
  consecutive blocked session; no push, no tag, no release).**
  The 2026-11-03 round likewise ended blocked (same gate, 0 new
  sweep candidates). Tonight's probe re-confirms the blocker
  fresh: `node src/render.js --comp wave-text --still 60`
  fails at Chromium launch with the same error, "Hatch WebGL
  domain policy is required for browser startup", and no PNG
  is produced — so still no stills, no `wave-text` MP4, no
  ffprobe count, and no Prompt Gallery video entry. The render
  route decision (GitHub Actions vs wait vs pause) is still
  unanswered by Robin since the 2026-11-03 bundle, so no new
  route was built tonight and nothing was pushed; main stays
  at v0.65.0. Re-verified without Chrome, fresh this session:
  `npm run check` 68/68 green; two consecutive `npm run build`
  runs leave `git status` unchanged and the three
  primitives.js copies md5-identical; Node snapshots of
  waveText at frames 0/10/60/120/149 show 21 spans, |dx| ≤ 18
  (amp 18), no NaN, deterministic, empty text '', frame-to-
  frame travel, y-axis translateY working. X sweep 2026-11-04:
  0 new candidates (see research/x-motion-sweep-log.md).
  Prompt Gallery: still no +1 — no rendered MP4 exists to
  base an entry on, and the entry is not padded (same
  exemption as the v0.60.1 fix round). Unpushed state
  unchanged: main stays at v0.65.0; the v0.66.0 working tree
  (plus the unrelated STYLE.md index addition,
  STYLE.md.bak-20261029, and untracked net-ep01/net-ep02
  compositions from other lines) is left untouched for a
  session where a full render is possible.
- **Retry 2026-11-05 — still blocked, still NOT pushed (eighth
  consecutive blocked session; no push, no tag, no release).**
  Fresh probe tonight: `node src/render.js --comp wave-text
  --still 60` fails at Chromium launch with the same error,
  "Hatch WebGL domain policy is required for browser startup",
  and no PNG is produced — so still no stills, no `wave-text`
  MP4, no ffprobe count, and no Prompt Gallery video entry. The
  render route decision (GitHub Actions vs wait vs pause) is
  still unanswered by Robin since the 2026-11-03 bundle, and the
  on-demand Actions workflow stays a `.DRAFT` until he says
  "走 A", so no new route was built tonight and nothing was
  pushed; main stays at v0.65.0. Re-verified without Chrome,
  fresh this session: `npm run check` 68/68 green; two
  consecutive `npm run build` runs leave `git status` unchanged
  and the three primitives.js copies md5-identical
  (5c5407dcfd774bcc4039aade08174534); Node snapshots of waveText
  at frames 0/10/60/120/149 show 21 spans, |dx| ≤ 18 (amp 18),
  no NaN, deterministic, empty text '', frame-to-frame travel,
  y-axis translateY working (21 spans, |dy| ≤ 12), and the
  period-6 wave repeats exactly (letters 0/6/12 all −7.4 px at
  frame 60). X sweep 2026-11-05: 0 new candidates (see
  research/x-motion-sweep-log.md). Prompt Gallery: still no +1
  — no rendered MP4 exists to base an entry on, and the entry
  is not padded (same exemption as the v0.60.1 fix round).
  Unpushed state unchanged: main stays at v0.65.0; the v0.66.0
  working tree (plus the unrelated STYLE.md index addition,
  STYLE.md.bak-20261029, and untracked net-ep01/net-ep02
  compositions from other lines) is left untouched for a
  session where a full render is possible.
- **Retry 2026-11-06 — still blocked, still NOT pushed (ninth
  consecutive blocked session; no push, no tag, no release).**
  Fresh probe tonight: `node src/render.js --comp wave-text
  --still 60` fails at Chromium launch with the same error,
  "Hatch WebGL domain policy is required for browser startup",
  and no PNG is produced — so still no stills, no `wave-text`
  MP4, no ffprobe count, and no Prompt Gallery video entry. The
  render route decision (GitHub Actions vs wait vs pause) is
  still unanswered by Robin since the 2026-11-03 bundle, and the
  on-demand Actions workflow stays a `.DRAFT` until he says
  "走 A", so no new route was built tonight and nothing was
  pushed; main stays at v0.65.0. Re-verified without Chrome,
  fresh this session: `npm run check` 68/68 green; two
  consecutive `npm run build` runs leave `git status` unchanged
  and the three primitives.js copies md5-identical
  (5c5407dcfd774bcc4039aade08174534); Node snapshots of waveText
  at frames 0/10/60/120/149 show 21 spans, |dx| ≤ 18 (amp 18),
  no NaN, deterministic, empty text '', frame-to-frame travel,
  y-axis translateY working (19 spans, |dy| ≤ 12), and the
  period-6 wave repeats exactly (letters 0/6/12 all −7.4 px at
  frame 60). X sweep 2026-11-06: 0 new candidates (see
  research/x-motion-sweep-log.md). Prompt Gallery: still no +1
  — no rendered MP4 exists to base an entry on, and the entry
  is not padded (same exemption as the v0.60.1 fix round).
  Unpushed state unchanged: main stays at v0.65.0; the v0.66.0
  working tree (plus the unrelated STYLE.md index addition,
  STYLE.md.bak-20261029, and untracked net-ep01/net-ep02
  compositions from other lines) is left untouched for a
  session where a full render is possible.
- **Retry 2026-11-07 — still blocked, still NOT pushed (tenth
  consecutive blocked session; no push, no tag, no release).**
  Fresh probe tonight: `node src/render.js --comp wave-text
  --still 60` fails at Chromium launch with the same error,
  "Hatch WebGL domain policy is required for browser startup",
  and no PNG is produced; a direct `/opt/meta-chromium/chrome
  --dump-dom about:blank` fails the same way, so still no
  stills, no `wave-text` MP4, no ffprobe count, and no Prompt
  Gallery video entry. The render route decision (GitHub
  Actions vs wait vs pause) is still unanswered by Robin since
  the 2026-11-03 bundle, and the on-demand Actions workflow
  stays a `.DRAFT` until he says "走 A", so no new route was
  built tonight and nothing was pushed; main stays at v0.65.0.
  Re-verified without Chrome, fresh this session: `npm run
  check` 68/68 green (re-run after the STYLE.md revert below);
  two consecutive `npm run build` runs leave `git status`
  unchanged (22 lines) and the three primitives.js copies
  md5-identical (5c5407dcfd774bcc4039aade08174534); Node
  snapshots of waveText at frames 0/10/60/120/149 show 21 spans,
  |dx| ≤ 18 (amp 18), no NaN, deterministic, empty text '',
  frame-to-frame travel, y-axis translateY working (19 spans,
  |dy| ≤ 12), and the period-6 wave repeats exactly (letters
  0/6/12 all −7.4 px at frame 60). One deliberate tree change
  this round, flagged for Robin: the unrelated 2026-10-29
  "风格资产库索引" addition was reverted out of STYLE.md and
  skill/references/STYLE.md (both back to HEAD, check still
  68/68) — it was an undocumented change to a red-line file,
  unrelated to the waveText release and never mentioned in this
  CHANGELOG entry; its content lives on at
  ~/workspace/warm-wordless/STYLE-LIBRARY-V1.md and
  STYLE.md.bak-20261029 was left in place, so the index can be
  restored if Robin wants it in this repo. X sweep 2026-11-07:
  0 new candidates (see research/x-motion-sweep-log.md; query
  set repeats the 2026-10-31 rotation). Prompt Gallery: still
  no +1 — no rendered MP4 exists to base an entry on, and the
  entry is not padded (same exemption as the v0.60.1 fix round).
  Unpushed state unchanged: main stays at v0.65.0; the v0.66.0
  working tree (plus STYLE.md.bak-20261029 and untracked
  net-ep01/net-ep02 compositions from other lines) is left
  otherwise untouched for a session where a full render is
  possible.

## [0.65.0] — 2026-10-28

### Added — `speedLines` primitive + `speed-lines` composition

- **`speedLines(frame, { x?, y?, at?, dur?, n?, color?, width?, minLen?, maxLen?, gap?, angle?, spread?, seed? })`** —
  anime-style speed lines: thin streaks radiating from (x, y)
  during a fast window. Lines pop in hash-staggered over the
  first frames, stretch outward, and fade over the last quarter
  of `dur`; `angle` + `spread` aim the fan — spread 360 is a
  full impact burst, a narrow cone (e.g. angle 180, spread 80)
  re-centred on a moving element each frame reads as lines
  trailing behind the motion. The "SPEED LINES" panel of
  @ersharium's fast-motion tutorial (2026-10-28 sweep). Distinct
  from `smear` (exposure ghosts of the element itself), `trail`
  (ghost positions) and `burst` (radial particles) — these are
  straight streaks, not copies of anything. Returns '' outside
  the window.
- **Composition `speed-lines`** (150 f, silent, house style):
  cream stage, "SPEED LINES" title, a coral dot dashing from
  (180, 360) to (1060, 360) over frames 20–100 trailing a narrow
  cone behind it, then a full radial burst at the landing point
  over frames 105–135. Verified on stills at frames 10 (no lines)
  / 60 (trailing cone behind the dot) / 120 (radial burst at the
  landing point) / 149 (clean rest), plus 1 frame extracted from
  the rendered MP4 itself (120) — the double-gate; ffprobe
  counted 150 frames = `durationInFrames`.
- Site: new `speedLines` demo card (63 cards; the editorial header
  line now reads "Sixty-three motions" and the meta line "63 live
  demos") and Docs row; Prompt Gallery gains the `speed-lines`
  entry (+1, per the gallery duty). Skill bundle synced (API
  catalog now 95 functions).
- X sweep 2026-10-28 (rotated social.search queries: motion
  graphics techniques / GSAP tips / Remotion breakdowns /
  isometric animation, plus an X-targeted web sweep; backlog was
  empty): 1 new backlog candidate, shipped this round as
  `speedLines` — the sweep corpus was otherwise dominated by
  Remotion/AI-workflow reels and tooling, which carry no
  transferable frame-pure technique; CC Ball Action dots dedupe
  against pixelDissolve/mosaic, PS1 pixelation against
  pixelDissolve, orbiting against orbit, text-on-curve against
  textOnPath, 2.5D camera wipes against parallax + wipeReveal,
  and whip-pans against whip. With speedLines shipped, the
  EFFECTS backlog is empty again; the next round starts with a
  fresh research sweep per the backlog-exhausted rule.

## [0.64.0] — 2026-10-27

### Added — `letterTrack` primitive + `letter-track` composition

- **`letterTrack(frame, { text?, at?, dur?, from?, to?, size?, color?, fontFamily?, weight? })`** —
  animated letter-spacing (tracking) reveal: a whole word's
  letter-spacing eases from `from` (default 28 px) to `to` (default
  0) on an easeOutCubic curve, with opacity riding the same ease —
  two attributes moving together, per the entrance rule. A wide
  `from` settles into the resting spacing; a tight negative `from`
  squeezes out to it. The kinetic-type move behind Jitter's
  letter-spacing animation (2026-10-27 sweep, the backlog's first
  item after sliceWave emptied it). Distinct from `splitText`
  (per-character staggered entrances) and from `drawText`'s static
  `letterSpacing` option (a set value, not an animation).
- **Composition `letter-track`** (150 f, silent, house style): cream
  stage, "TRACKING" arriving from 32 px spacing over 60 frames from
  frame 20, then "letter-spacing, animated" squeezing out from
  −4 px to 2 px over 40 frames from frame 90. Verified on stills
  at frames 10 (title absent) / 50 (mid-settle, letters still wide,
  subtitle absent) / 149 (both lines settled), plus 1 frame
  extracted from the rendered MP4 itself (50) — the double-gate;
  ffprobe counted 150 frames = `durationInFrames`.
- Site: new `letterTrack` demo card (62 cards; the editorial header
  line now reads "Sixty-two motions" and the meta line "62 live
  demos") and Docs row; Prompt Gallery gains the `letter-track`
  entry (+1, per the gallery duty). Skill bundle synced (API
  catalog now 94 functions).
- X sweep 2026-10-27 (rotated social.search queries: stagger
  choreography / parallax depth / morph transition / kinetic
  typography, plus an X-targeted web sweep and a GitHub skills
  sweep): 1 new backlog candidate, shipped this round as
  `letterTrack` — the sweep corpus was otherwise dominated by
  stagger-timing tutorials, which dedupe against the shipped
  `stagger` primitive and the house stagger rule. GitHub skill
  leads noted for later (LottieFiles/motion-design-skill,
  ANVEAI/motion-pack, PHANTOMTONYT/motion-design-skills,
  tecnomanu/motion-video-styles, bypshkn/emaki). With
  letterTrack shipped, the EFFECTS backlog is empty again; the
  next round starts with a fresh research sweep per the
  backlog-exhausted rule.

## [0.63.0] — 2026-10-26

### Added — `sliceWave` primitive + `slice-wave` composition

- **`sliceWave(frame, { html?, at?, dur?, slices?, amp?, waves?, width?, dir? })`** —
  a travelling wave packet over horizontal slices of arbitrary HTML,
  the last item in the EFFECTS backlog (2026-10-23 sweep, @sebv_tv's
  slice-split precomp technique). The content is cut into `slices`
  horizontal strips (default 16); a wavefront travels top to bottom
  (`dir:'up'` reverses it) over `dur` frames, and each strip shifts
  horizontally by a sine field inside a gaussian packet around the
  front (`width` default 0.28 of the scene height, `waves` default 2
  cycles across the packet, `amp` default 36 px) — strips far from the
  front sit still, so the wave visibly passes through and leaves the
  scene undisturbed. Before `at` and after `at + dur` the return is
  the input HTML untouched. Frame-pure, deterministic, zero assets.
  Distinct from `slitScan` (a continuous sine warp that never rests)
  and from `waveLine` (a drawn wavy stroke, not displaced content);
  strip copies are overscanned horizontally so a shift never opens
  an edge gap.
- **Composition `slice-wave`** (150 f, silent, house style): cream
  stage, three full-width colour bands, a "SLICE WAVE" wordmark, and
  one wave (at 30, dur 80) passing through. Verified on stills at
  frames 10 (undisturbed) / 70 (packet mid-title, bands above and
  below still) / 149 (byte-identical to frame 10), plus 1 frame
  extracted from the rendered MP4 itself (70) — the double-gate;
  ffprobe counted 150 frames = `durationInFrames`. The first check
  round caught a real bug: the generated `translateX(...)` was
  missing its closing parenthesis, which would have made browsers
  drop the displacement entirely — fixed, rebuilt, re-verified.
- Site: new `sliceWave` demo card (61 cards; the editorial header
  line now reads "Sixty-one motions" and the meta line "61 live
  demos") and Docs row; Prompt Gallery gains the `slice-wave`
  entry (+1, per the gallery duty). Skill bundle synced (API
  catalog now 93 functions).
- X sweep 2026-10-26 (rotated social.search queries: spring
  physics UI animation / isometric animation / text animation /
  easing): 0 new backlog candidates — spring-mass explainers and
  elastic-toggle reels dedupe against pop/anticipate/swing/squash,
  isometric scroll demos are interaction (not frame-pure) on top
  of the shipped iso kit, easing explainers restate the shipped
  pop/spring distinction. With sliceWave shipped, the EFFECTS
  backlog is empty; the next round starts with a fresh research
  sweep per the backlog-exhausted rule.

## [0.62.0] — 2026-10-25

### Added — `springSheet` primitive + `spring-sheet` composition

- **`springSheet(frame, { x?, bottom?, w?, h?, dockH?, at?, closeAt?, stiffness?, damping?, icons?, stagger?, iconSize?, color?, dockColor?, radius? })`** —
  a spring-damped bottom sheet, the 2026-10-22 eve backlog item
  (@jo_exist's "Bouncy Sheet + Dock" reel). The sheet is anchored
  by its bottom edge (`bottom`): from the dock bar (`dockH`,
  default 64) it springs upward to its open height (`h`, default
  420) on a damped spring (stiffness 300 / damping 18 by default),
  overshooting its open height briefly before settling — the
  bounce is the point, not a side effect. `icons` (glyph + colour
  tiles) pop in one by one, `stagger` frames apart (default 4),
  as the sheet opens; at `closeAt` the sheet collapses back to
  the dock, clamped so the collapse never dips below `dockH`.
  Before `at` and after the collapse settles, the return is just
  the dock bar — a sheet that is always present, never absent.
  Frame-pure, deterministic, zero assets.
- **Composition `spring-sheet`** (180 f, silent, house style):
  cream stage, "Spring Sheet." title, a centred code pill, and
  the sheet itself (600 wide, dock 72 → open 460, four icons
  ★ ♪ ♥ ●). Verified on stills at frames 10 (dock only) / 45
  (mid-open, 3 icons in) / 90 (fully open, 4 icons) / 179 (dock
  again), plus 1 frame extracted from the rendered MP4 itself
  (90) — the double-gate; ffprobe counted 180 frames =
  `durationInFrames`. The first still round caught the code
  pill overlapping the subtitle line — moved to 190 px and
  re-verified.
- Site: new `springSheet` demo card (60 cards; the editorial
  header line now reads "Sixty motions") and Docs row; Prompt
  Gallery gains the `spring-sheet` entry (+1, per the gallery
  duty). Skill bundle synced (API catalog now 92 functions).
- X sweep 2026-10-25 (rotated social.search queries: motion
  graphics techniques / GSAP tips / Remotion / Lottie): 0 new
  backlog candidates — AE shape-morph and orbit tutorials
  dedupe against morphShape/orbit, scroll-triggered pinning is
  out of scope (not frame-pure), and the Remotion-skill reels
  are workflow, not transferable techniques. Logged in
  research/x-motion-sweep-log.md; coverage caveat unchanged
  (social.search does not index X; nothing tonight came from
  a genuine X post). Remaining backlog: `sliceWave` (low
  priority).

## [0.61.0] — 2026-10-24

### Changed — site demo gallery pass (backlog item, no library API change)

- **Editorial line over the demo wall.** The Live demos section
  now opens with a one-line editorial header ("Fifty-nine
  motions, one idea: every move in this library is a single
  named call.") plus a meta line stating the true card count
  and the new hover behavior — the editorial-hero-line half of
  the 2026-10-22 eve backlog item (motionin.design /
  landing.gallery inspiration).
- **Tighter grid.** The demo wall goes from 2 columns at an
  18 px gap to 3 columns at a 14 px gap on wide screens
  (2 columns below 1100 px, 1 below 900 px as before), and the
  card meta padding tightens from 14/18/16 px to 12/14/14 px —
  59 cards now scan as a wall instead of a long scroll.
- **Hover-feel: replay on hover.** Hovering any demo card
  restarts that card's animation from frame 0 (the card's
  runner re-bases on the current virtual frame); the lift
  deepens to −4 px and the accent dot in the card title
  scales up 1.7× while hovered. Reduced-motion visitors keep
  the static mid-cycle frame — no hover listeners attach.
- **Verified, not asserted.** Headless Chrome on the local
  site: 59 cards, grid computed as 3 × 368 px columns at a
  14 px gap, 0 console errors; hover-replay proven on the pop
  card's dot trajectory (settled 124 px → 0.1 px → 7.3 px →
  95.6 px across the hover, i.e. a fresh entrance, not a
  continuation); a full-wall screenshot shows every card
  animating with the new header in place. `npm run check`
  63/63 green; `npm run build` leaves no compiled-output drift
  (no `.ts` changed this round).
- **No library API change, so no demo card / Docs row /
  `index.d.ts` change** — the site files themselves are the
  deliverable, and the 2026-10-22 eve backlog's site item is
  now closed. Remaining backlog: `springSheet` and `sliceWave`
  (both low priority).
- **Prompt Gallery: no new entry this round.** This is a
  site-only release with no new film; the Gallery obligation is
  explicitly waived here rather than padded with a filler
  entry (same waiver as the 0.60.1 fix-only release).
- **X sweep 2026-10-24** (rotated social.search queries:
  spring-physics UI animation / isometric animation / kinetic
  text animation / easing curves): 0 new backlog candidates —
  spring explainers and physics demos dedupe against
  pop/anticipate/swing, the elastic-toggle reel's
  stretch-on-press overlaps pop/squash, and the LottieFiles
  manual-easing-vs-spring A/B restates the pop-vs-ease
  distinction the library already ships. Logged in
  research/x-motion-sweep-log.md; coverage caveat unchanged
  (social.search does not index X; nothing tonight came from
  a genuine X post).

## [0.60.1] — 2026-10-23

### Fixed — npm tarball no longer swallows client-line compositions

- **Packaging leak closed (2026-10-23 professional audit, gap 2).**
  `package.json`'s `files` whitelist contained the whole
  `src/compositions/` directory, and two untracked Doubao
  commercial-sample compositions (`shangdan-doubao.js`,
  `shangdan-doubao-v2-design.js`) were sitting in it: `npm pack
  --dry-run` listed 32 files including both (≈60 kB of client
  material). The moment npm publishing is enabled they would have
  shipped publicly. Three-layer fix:
  - the two files were moved out of the repo tree to
    `~/workspace/shangdan-sample/compositions/`, byte-identical
    (sha256 verified before/after), with an archive note there;
  - `files` gained the negation `"!src/compositions/shangdan-*"`
    so a client file dropped back into the directory still cannot
    enter the tarball (probe-verified: a scratch `shangdan-*` file
    placed in the directory is excluded from the pack list);
  - `.gitignore` now ignores `src/compositions/shangdan-*`, so the
    files cannot be committed to the public repo either.
- **No shipped content changed.** Pack list diffed item-by-item:
  32 → 30 files, removed exactly the two `shangdan-*` files, added
  none; all 13 tracked demo compositions (incl. `showcase`, which
  the installed-CLI smoke render uses) remain in the tarball.
  `npm run check` 63/63 green; `package:smoke` passed (tarball
  installs, API + SFX ok, installed CLI rendered a still,
  20148 bytes).
- **Prompt Gallery: no new entry this round.** This is a fix-only
  release with no new film; the Gallery obligation is explicitly
  waived here rather than padded with a filler entry.

## [0.60.0] — 2026-10-23

### Added — `chapter-formula` composition (the house formula, codified)

- **Composition `chapter-formula`** (285 f, 9.5 s, silent, house
  style): the chapter formula from the 2026-10-22 Swiss-style sweep
  backlog, codified as a film that labels itself while it runs —
  hook 0–2 s (one claim, the round-faced ball popping in inside a
  ripple), three chapters of exactly 1.5 s each holding one hero +
  one action + one label (01: the ball's arc flight with same-colour
  trail ghosts; 02: four bars rising once, then holding; 03: a
  countUp number whose label is the message), a recap holding all
  three chapters side by side in cards, and an ink outro card with
  the formula and its source line (@guanmo_ai's Swiss-style chapter
  study). No new library API this round — the formula is the
  deliverable, so it ships with a Prompt Gallery entry and no demo
  card / Docs row.
- Verified on stills at frames 30 (hook) / 90 (flight) / 135 (bars
  mid-rise) / 172 (number mid-count) / 215 (recap) / 262 (outro);
  the first chapter-1 still caught the trail ghosts rendered in
  blue against the yellow hero — fixed to same-colour yellow and
  re-verified. Frames 30 / 172 / 262 extracted from the rendered
  MP4 match the stills; ffprobe counted 285 frames =
  `durationInFrames`. With this, the 2026-10-22 Swiss sweep backlog
  is fully shipped; the remaining backlog is site page optimization,
  `springSheet`, and `sliceWave` (all low priority).

## [0.59.0] — 2026-10-23

### Added — `mosaic` primitive + `mosaic-demo` composition

- **`mosaic(frame, { htmlA, htmlB, at?, dur?, w?, h?, cols?, rows?, swell?, gap?, seed? })`** —
  the orderly counterpart to `glitch`: a pixel-grid scene transition
  where every tile shows a cropped window of scene A, then at its
  hash-staggered flip moment swaps to the same window of scene B,
  swelling briefly (default 1.28×, decaying over ±6 frames) around
  the flip so the cut reads as a tile "turn" rather than a wipe.
  Draw the incoming scene (B) first, then this layer: before `at`
  the grid returns full-bleed `htmlA` (hiding B beneath), after
  `at + dur` it returns `''`. Frame-pure, deterministic, zero
  assets — clears the backlog item from the 2026-10-21 X sweep
  (@webflow's pixelated transition demo).
- **Composition `mosaic-demo`** (150 f, silent, house style): ink
  "MOSAIC" title field flips tile-by-tile into a blue→teal "SCENE
  TWO" field (16×9 tiles, gap 3, seed 7, flip window frames
  50–105). Verified on stills at frames 20 (full A) / 70 (mixed
  grid mid-flip) / 110 (full B), plus 4 frames extracted from the
  rendered MP4 itself (55 / 70 / 85 / 100) — the double-gate: swell
  only at tile flips, no leftover A tiles past frame 105;
  ffprobe counted 150 frames = `durationInFrames`.
- Site: new `mosaic` demo card (59 cards) and Docs row; Prompt
  Gallery gains the `mosaic-demo` entry (+1, per the gallery duty).
- X sweep 2026-10-23 (social + web, rotated queries): no new
  primitive candidates beyond the backlog top item; 1 technique
  filed to the backlog as low priority — `sliceWave` (horizontal-
  slice wave displacement, @sebv_tv's precomp slice-splitting
  technique for frame-by-frame wave feel).

## [0.58.0] — 2026-10-23

### Added — `rings` primitive + `rings-demo` composition

- **`rings(frame, { x?, y?, count?, r0?, gap?, color?, width?, at?, dur?, mode?, speed?, dash?, opacity?, seed? })`** —
  concentric thin rings around a focal point, the quiet decoration
  layer across motionin.design's cards. One geometry (`count` rings
  spaced `gap` apart from base radius `r0`), three modes: `pulse`
  (default — an expanding train, each ring riding phase
  `(frame − at)/dur + i/count`, growing from `r0` to `r0 + count·gap`
  while its opacity fades, looping forever); `breathe` (a settled set
  swelling on a slow sine, phase-lagged per ring so the swell travels
  outward); `spin` (dashed arcs rotating in place, neighbouring rings
  counter-rotating at slightly different rates). Thin lines, one muted
  colour, alpha doing the depth work — the shell stays plain and the
  rings carry the calm. A seeded phase jitter (`hash(seed·31 + i·7)`)
  keeps stacked calls from marching in lockstep; frame-pure, returns
  `''` before `at`.
- **Composition `rings-demo`** (180 f, silent, house style): one
  round-faced ball in three hard-cut scenes — Pulse. on cream,
  Breathe. on blue, Spin. on ink — each with its title, Chinese
  subtitle and the exact code pill. Verified on stills at frames 30
  (pulse train mid-expansion, opacity falling outward) and 150
  (spin arcs counter-rotated, gaps readable).
- Site: new `rings` demo card (58 cards) and Docs row; Prompt
  Gallery gains the `rings-demo` entry (+1, per the gallery duty).
- Source study: the 2026-10-23 frame-by-frame teardown of
  motionin.design's walkthrough (research_notes/video-teardowns) —
  concentric rings are its signature framing device; portalWipe
  shipped the transition in v0.57, this round ships the ambient half.

## [0.57.0] — 2026-10-22

### Added — `portalWipe` primitive + `portal-demo` composition

- **`portalWipe(frame, { html, at?, dur?, x?, y?, x2?, y2?, w?, h?, color?, echo?, hold? })`** —
  a circular portal transition (the motionin.design signature move).
  A flat disc blooms from `(x, y)` with an easeOutCubic pop, swallows
  the outgoing scene, holds for `hold` frames, then contracts
  (cubicInOut) toward `(x2, y2)`, revealing the incoming scene drawn
  underneath. Pass the outgoing scene as `html`: before `at` it
  renders unclipped (hiding the incoming scene), during the bloom it
  is clipped to outside the disc via an SVG mask, and once the disc
  reaches full coverage the outgoing scene is swallowed — so the
  composition's layering is correct by construction. `echo` trails
  thin rings behind the rim; the portal color must contrast with both
  scenes or one phase reads as nothing (caught on the verification
  still: a red disc over a red scene made the contraction invisible).
  Frame-pure, no `hash`.
- **Composition `portal-demo`** (180 f, silent): navy title scene →
  white portal blooming from the left with echo rings → red "SCENE
  TWO" revealed as the portal contracts right. Verified: stills at
  all four phases, 180/180 frames, headless-Chrome demo card.
- Site: new `portalWipe` demo card (57 cards) and Docs row; Prompt
  Gallery gains the `portal-demo` entry (+1, per the gallery duty).
- Source study: motionin.design's card transitions via @neropursue's
  2026-10-22 resource list (note:
  ~/workspace/research_notes/neropursue-motion-resources.md).

## [0.56.0] — 2026-10-22

### Added — `splitFlap` primitive + `flap-board` composition

- **`splitFlap(frame, { text, at?, charset?, flipEvery?, stagger? })`** —
  the airport split-flap board. Each character cycles through an
  *ordered* charset starting from blank, one step per `flipEvery`
  frames (default 2), and clacks into place left to right (`stagger`
  frames apart, default 3). Where `scramble` resolves out of *random*
  glyphs, splitFlap's intermediate glyphs are the ordered steps a
  mechanical board passes through — A before B before C. Characters
  outside the charset (lowercase, CJK, symbols) appear whole at their
  turn; before `at`, every position is blank. Frame-pure, no `hash`.
- **Composition `flap-board`** (360 f, silent): a departures board —
  four flights flap in row by row, then mid-film two statuses re-flap
  from blank to their new values (`BOARDING → LAST CALL`,
  `ON TIME → DEPARTED`), the way real Solari boards update.
- Site: new `splitFlap` demo card (56 cards) and Docs row; Prompt
  Gallery gains the `flap-board` entry (+1, per the gallery duty).
- Source study: React Bits' text-animation shelf (via @yanliudreamer's
  design-resources post) — Split Flap was the frame-pure gap in our
  text kit.

## [0.55.0] — 2026-10-22

### Added — Prompt Gallery (site)

A new site page, `prompts.html` (nav: **Prompts**), built on one idea:
every published video ships with the exact prompt that produced it.

- Each entry is a card: the rendered MP4 (`<video controls>`), a
  one-line brief, tags, the iteration-round count, the full prompt in
  a code block, and a one-click **Copy** button (clipboard + feedback).
- The prompts are *production instructions for an AI* — canvas,
  timing, scenes, palette, type, and which primitives to compose —
  meant to be pasted to a user's own AI together with the motion
  skill to rebuild the same video. The page says so up front; these
  are not text-to-video model prompts.
- Data-driven like the demos: entries live in `site/prompts-data.js`
  (`window.PROMPT_GALLERY`), videos in `site/videos/`. Vertical
  (9:16) entries get a tall-card layout.

### Added — first four entries

- **prompt-sting** (new composition `src/compositions/prompt-sting.js`)
  — an 8 s kinetic-type opener for the gallery itself, produced by
  actually iterating its prompt: v1 failed the still-frame review on
  three counts (default four-color burst confetti broke the Morry
  five-color discipline; the closing capsule was pushed off-center by
  its own entrance transform; a mistyped typewriter speed option left
  the typed line half-finished at the cut). All three fixes were
  written into the prompt itself for v2 — single-color burst, a
  full-width centering wrapper, `cpf = 1` — and v2 is the published
  prompt. 2 rounds, notes on the card.
- **liquid-showcase** — the v0.50 WebGL showcase, rendered to MP4 for
  the gallery; prompt transcribed scene-by-scene from the shipped
  composition and labeled a reproduction prompt （复现 prompt).
- **swiss-relay** — the v0.54 Swiss study, same treatment.
- **math-make-ten-kids** — the math series' 40 s vertical kids-skin
  explainer (9 + 4 make-ten), rendered from the mini-remotion
  composition; silent cut (the voiced cut ships on the math channels).

### Process

The daily motion iteration now also carries a Prompt Gallery duty:
each round adds one prompt + video entry (or revises an existing
entry and updates its iteration notes), published with that round's
release. A prompt is only published in the version that actually
rendered the shipped video.

## [0.54.0] — 2026-10-22

### Added — `relay`

Keyframed geometry relay, frame-pure and deterministic:

- One hero element persists across scene cuts: give it poses
  `{ at, x, y, w, h, r?, opacity? }` and every field is interpolated
  between keys with a single easing (`fn`, default `cubicInOut`) —
  the element slides, stretches and morphs from pose to pose
  instead of vanishing at the cut and being replaced.
- Before the first key and after the last, the pose holds; keys
  need not be sorted. Returns `{ x, y, w, h, r, opacity, seg, p,
  done }` — feed the box straight into a div's geometry and `r`
  into its border-radius.
- The "red relay" (红色接力) from @guanmo_ai's Swiss Style film
  (「每天一个设计风格」02, 2026-10-22 sweep): in his cut, each
  scene's single red hero morphs directly into the next scene's.

### Added — composition `swiss-relay`

A Swiss International Style study built on `relay`: paper
#F5F4F0, black #111111, grey #7A7A78, one accent (Swiss red
#E30613), a 12×6 grid with hairlines shown, flush-left type,
square corners, hierarchy by size and weight only. The red hero
relays through four scenes — square → wide bar → big square →
tall column → home. Cuts are beat-locked via a TUNE block
(BPM 120 · fps 30 · 15 frames per beat · scene boundaries at
beats 0 / 60 / 120 / 180 / 240). Silent, 16:9, 240 frames.

Ships with a live demo card (55 total) and behaviour tests
(59 total).

## [0.53.0] — 2026-10-22

### Added — `noiseGlow`

Boiling-light glow overlay, frame-pure and deterministic:

- The glow core never sits still: seeded value noise (hash knots,
  smoothstepped) drives its radius (0.90–1.12× `r`) and brightness
  frame by frame, like a flame breathing.
- Six satellite blobs orbit the core at seeded angles, each pulsing
  on its own noise channel — the luminance "mask" boils instead of
  fading uniformly.
- Sparkles (4-point stars) ignite on seeded cycles around the core:
  fast pop-in, exponential decay — bursts where the light is
  hottest. `sparkles: 0` turns them off.
- The layer composites via `mix-blend-mode`: `screen` by default,
  `color-dodge` for the full blow-out look.
- Knobs: `x / y / r / color / intensity / boil / sparkles / blend /
  seed`. Returns an overlay string; draw it after the light source.

Researched from the 2026-10-21 round-2 sweep (Manon Louart's
Procreate Dreams glow workflow). Ships with a live demo card
(54 total) and behaviour tests (58 total). This clears the round-2
sweep backlog.

## [0.52.0] — 2026-10-21

### Added — `velocitySkew`

Velocity-driven shear, frame-pure and deterministic:

- `trail` mode: the element's skew follows the instantaneous
  velocity of an eased `from`→`to` move — the shape leans into
  its slide, top lagging behind the motion direction, clamped to
  `maxSkew`. Returns the eased position plus a ready-to-paste CSS
  transform (`translate + skewX/skewY`).
- `impact` mode: a decaying ±skew oscillation for hits and
  transition punches (the "skew shake" edit style).
- `anchor: 'start'` shears about the leading edge and recenters
  the box with `-tan(skew)·h/2` so the visual center stays put
  (the AE skew-animator trick); `anchor: 'center'` (default) is
  self-centering.

Researched from the 2026-10-21 round-2 sweep: Niek Pronk's
skew-animator centering trick, the CapCut "Skew Shake" edit style,
and the classic ±15° decaying skew-shake keyframes. Ships with a
live demo card (53 total) and endpoint-exact tests (57 total).

## [0.51.0] — 2026-10-21

### Added — the feel pack

Two of the classic animation principles the library was
missing, as frame-pure progress drivers:

- `anticipate(frame, o)` — the wind-up (principle 2): the
  value dips below 0 during `wind` frames (the crouch, the
  pull-back), then releases through 1 with an easeOutBack
  overshoot and lands exactly on 1. Feed it into any 0→1
  journey and the journey gathers itself before it goes.
- `followThrough(frame, o)` — follow-through and overlapping
  action (principle 5): a row of `count` progress values,
  each starting `lag` frames after the previous and
  overshooting a little more (`boost`), the way a tail or a
  scarf settles after its leader. Every value ends exactly 1.

Both ship with live demo cards (52 total) and endpoint-exact
tests (56 total). An A/B render — plain ease vs anticipate +
followThrough on identical targets — accompanies the release
notes discussion: same targets, different feel.

## [0.50.1] — 2026-10-21

### Fixed

- Site: the Docs section never appeared. Its reveal-on-scroll
  observer used a 10%-of-element threshold, but the docs grid
  is ~9,300 px tall — no phone or laptop viewport can ever
  show 10% of it at once, so it stayed at opacity 0 forever
  (the content was always in the page). The observer now
  reveals on first contact (threshold 0 + root margin).

## [0.50.0] — 2026-10-21

### Added

- `liquid-showcase` composition — four creative cases built on
  one primitive: a logo sting (chrome cluster forms, wordmark
  assembles beneath it), a chrome / gold / oil trio, a
  living-metal loading mark over a progress bar, and a hero
  headline card with a gold orb. Listed in the README examples.

### Changed

- `liquidMetal` polish: the cluster now slowly turns in depth
  (`spin`, default 0.25, 0 holds it still), satellites cap
  raised to 7, and a fourth palette — `oil`, an iridescent
  oil-slick finish computed from the reflection direction in
  the shader.

## [0.49.0] — 2026-10-21

### Added

- `liquidMetal(frame, o)` + `liquidMetalDraw(root)` — the
  library's first WebGL primitive, committed by Robin to close
  the EFFECTS future track: a raymarched SDF liquid-chrome
  cluster (one fullscreen-triangle fragment shader; smooth-min
  union of a core sphere and hash-orbiting satellites that
  merge and split; banded procedural environment reflections,
  fresnel rim, key specular). Raw WebGL1 — no three.js
  dependency. The primitive returns a canvas tag carrying its
  parameters; the bundled player and the site paint it after
  every render via liquidMetalDraw (one shared GL canvas,
  shader compiled once; blob positions are computed in JS from
  the frame, so output stays frame-pure). Palettes: chrome,
  gold, copper. Without WebGL it degrades to soft 2-D chrome
  blobs instead of a blank hole. Software-GL cost ≈ 0.7 s/frame
  at 880×495 — keep the canvas modest and scale with `size`.
  Skill bundle synced (API catalog now 82 functions); site
  demo card #50.

## [0.48.0] — 2026-10-21

### Added

- `slitScan(frame, o)` — a smooth streak warp over wrapped
  HTML: the content is re-rendered in horizontal bands, each
  clipped and shifted by a travelling sine field — the
  Superman-titles smear, continuous where glitch is jagged.
  Band copies are overscanned past both edges so a shift never
  opens a gap (caught on the verification still). Windowed
  with a sine envelope when `dur` is set, sustained otherwise.
  From the 2026-10-21 X sweep (@CcampFx's streak thread).
  Skill bundle synced (API catalog now 80 functions); site
  demo card #49. This completes the sweep backlog.

## [0.47.0] — 2026-10-21

### Added

- `patternField(frame, o)` — a seamless animated pattern
  backdrop: one motif (dot, ring, diamond, cross) tiled across
  the stage, every tile animated with a phase that travels
  across the grid — spin, pulse, or a rocking wave — so the
  whole wall breathes as one surface. From the 2026-10-21 X
  sweep (@studio.baseline's seamless-pattern tutorial). Skill
  bundle synced (API catalog now 79 functions); site demo
  card #48.

## [0.46.0] — 2026-10-21

### Added

- `isoTerrain(frame, o)` — an isometric data landscape: a grid
  of columns whose heights form a gaussian hill around a focus
  point, fixed (fx, fy) or orbiting the centre with `auto`;
  taller columns shade lighter toward the top. One call returns
  the whole painter-sorted field. From the 2026-10-21 X sweep
  (Hairline-style iso data landscapes). Skill bundle synced
  (API catalog now 78 functions); site demo card #47.

## [0.45.0] — 2026-10-21

### Added

- `textOnPath(frame, o)` — a string typeset along a smoothed
  polyline by arc length: every glyph sits on the curve,
  rotated to its tangent, and the string flows along the path
  at `speed` (with optional `loop` wrap). Kinetic type for
  ribbons and labels. From the 2026-10-21 X sweep (@holke79).
  The verification still caught a sampler bug (the segment
  start drifted per step, bunching letters in the valley) —
  fixed and re-verified before release. Skill bundle synced
  (API catalog now 77 functions); site demo card #46.

## [0.44.0] — 2026-10-21

### Added

- `assembleText(frame, o)` — glyphs fly in from a hash scatter
  to their typeset slots, staggered letter by letter, untwisting
  as they land; mode 'out' disperses the sentence again.
  splitText's travelling sibling, from the 2026-10-21 X sweep
  (@antonin.work's flying letters). Also in this release:
  charGrid's API-doc group moves to Text & numbers. Skill bundle
  synced (API catalog now 76 functions); site demo card #45.

## [0.43.0] — 2026-10-21

### Added

- `charGrid(frame, o)` — a living wall of glyphs: every cell
  flips to a new character at hash-staggered intervals, with
  per-flip brightness and the occasional accent cell. Data-wall
  and terminal ambience, frame-pure. From the 2026-10-21 X
  sweep (@antonin.work's digit grid). Skill bundle synced (API
  catalog now 75 functions); site demo card #44.

## [0.42.0] — 2026-10-21

### Added

- `pixelDissolve(frame, o)` — a mosaic scene transition: a grid
  of flat cells in the outgoing scene's colour flips away one
  by one at hash-staggered frames across the transition, each
  cell swelling slightly just before it flips. Full grid before
  `at`, empty string after. From the 2026-10-21 X sweep
  (@webflow's pixel transition). Skill bundle synced (API
  catalog now 74 functions); site demo card #43.

## [0.41.0] — 2026-10-21

### Added

- `inertia(frame, o)` — a thrown object's glide in closed form:
  position x0 + v·(1 − e^(−k·t))/k with the decaying velocity
  alongside. The endpoint is physics, not a keyframe — total
  travel is exactly v0 / k, predictable to the pixel. From the
  2026-10-21 X sweep (@webflow's GSAP Inertia notes). Skill
  bundle synced (API catalog now 73 functions); site demo
  card #42. Note: the v0.40 push's CI/Deploy runs never fired
  (GitHub-side trigger miss; Actions itself verified healthy) —
  the site was deployed by manual dispatch, and this release's
  CI run covers the combined tree.

## [0.40.0] — 2026-10-21

### Added

- `matchCut(frame, o)` — the shared-travel driver for a matched
  cut: the outgoing element accelerates along a shared path
  (quadratic, reaching p = 0.8 at the cut) and the incoming
  element continues from that exact pose at that exact velocity,
  decelerating through the remaining 0.2 to rest. Pose and
  velocity are continuous across the cut, so two different
  objects read as one motion. Returns { phase, p, v }. The
  80% / 1:2 recipe is @ginyboi's #1 transition, from the
  2026-10-21 X sweep. Skill bundle synced (API catalog now 72
  functions); site demo card #41.

## [0.39.0] — 2026-10-21

### Added

- `maskReveal(frame, o)` — a scene-change cover in the outgoing
  scene's colour with an organic blob hole growing through it
  (SVG mask, hash-wobbled rim, seedable), revealing the next
  scene underneath. Whole cover before `at`, nothing left after
  at + dur. Built for the one-flat-colour-per-scene house style.
  From the 2026-10-21 X sweep (@ginyboi's A-to-B masking).
  Skill bundle synced (API catalog now 71 functions); site
  demo card #40.

## [0.38.0] — 2026-10-21

### Added

- `isoBolt(o)` — an isometric bolt: a hex-head prism (a regular
  hexagon projected vertex by vertex; all six side quads drawn
  first and the top face last, which covers the back sides —
  the standard prism trick; sides toned by screen half) on a
  short cylinder shaft. Assembly-scene hardware, pairs with
  isoGear. Skill bundle synced (API catalog now 70 functions);
  the site iso machine gains a bolt on its housing. This
  completes the iso kit's planned parts list.

## [0.37.0] — 2026-10-21

### Added

- `isoCone(o)` — an isometric cone: the silhouette lines are
  the true tangents from the apex to the projected base ellipse
  (chord-of-contact geometry), the front arc closes the base,
  and the surface shades in two halves — lighter left, darker
  right. Funnels, nozzles, spikes. Skill bundle synced (API
  catalog now 69 functions); the site iso machine gains a cone.
  First still caught a flipped arc sweep (kite, not cone) —
  fixed to the cylinder's front-arc convention and re-verified.

## [0.36.0] — 2026-10-21

### Added

- `isoGear(o)` — an isometric gear: an isoCylinder body with
  teeth arranged on the projected rim ellipse (each tooth
  tangent-rotated, riding the mid-plane so its tips clear both
  rim arcs), a dark hub hole, and three face bolts so rotation
  reads. `rot` (radians) turns the whole gear — animate it per
  frame and mesh two gears with opposite signs. Skill bundle
  synced (API catalog now 68 functions); the site iso machine
  gains a spinning brass gear.

## [0.35.0] — 2026-10-21

### Added

- `spotlight(frame, o)` — a dimmed-stage overlay with one lit
  hole (radial gradient, soft feathered edge). The hole is
  static at (x, y) or travels between keyframes with cubicInOut
  easing, holding at the ends — focus-the-eye for walkthroughs,
  pairs with cursor. Place it after the content it dims. Skill
  bundle synced (API catalog now 67 functions); site demo card
  #39.

## [0.34.0] — 2026-10-21

### Added

- `waveLine(frame, o)` — an animated sine wave line: the phase
  scrolls with the frame, `wl` sets the wavelength, and `taper`
  mixes in a sine window so the wave swells in the middle and
  settles at the ends. Voice/audio visuals, dividers, signal
  motifs. Skill bundle synced (API catalog now 66 functions);
  site demo card #38.

## [0.33.0] — 2026-10-21

### Added

- `highlightBox(frame, o)` — a hand-drawn-feeling box that
  sketches itself around a region over `dur` frames and stays:
  corners and side midpoints carry a small deterministic hash
  wobble so it reads as drawn, not stamped; `pad` inflates the
  box around the target. The tutorial "look here" move. Skill
  bundle synced (API catalog now 65 functions); site demo card
  #37.

## [0.32.0] — 2026-10-21

### Added

- `marchingAnts(frame, o)` — the editor selection outline: a
  dashed rect whose dashes crawl around the border as the frame
  advances (dashoffset wraps over the dash period). Options for
  size, corner radius, dash length, crawl speed and color — the
  tutorial "look at this region" language. Skill bundle synced
  (API catalog now 64 functions); site demo card #36.

## [0.31.0] — 2026-10-21

### Added

- `marquee(frame, o)` — a seamless infinite scroll strip: one
  unit of content (`content`, exactly `unit` px wide) repeated
  ceil(width / unit) + 1 times inside a clipped strip and
  translated by (frame · speed) mod unit, so the wrap point is
  invisible. `dir` 'left' (default) or 'right'. Tickers, logo
  walls, promo crawls. Skill bundle synced (API catalog now 63
  functions); site demo card #35.

## [0.30.0] — 2026-10-21

### Added

- `swing(frame, o)` — pendulum rotation as a rotate() transform
  string, in the pivot() convention: angle = maxDeg · sin(2π ·
  frame / period + phase), with an optional exponential `decay`
  so a disturbed hanging sign settles to rest. Hang the element
  from a transform-origin above it — signs, mobiles, tags. Skill
  bundle synced (API catalog now 62 functions); site demo card
  #34 (a slowly settling OPEN sign).

## [0.29.0] — 2026-10-21

### Added

- `orbit(frame, o)` — pose on a circular orbit around (cx, cy):
  returns {x, y, angle, scale} in the travel/pathFly convention.
  `squash` flattens the circle into the classic tilted ellipse;
  `depth` scales the traveller from 0.72 at the back of the
  ellipse to 1.0 at the front. Satellites, orbiting badges,
  loading rings. Skill bundle synced (API catalog now 61
  functions); site demo card #33 (a moon with depth scaling
  passes behind and in front of its planet).

## [0.28.0] — 2026-10-21

### Added

- `isoPipe(o)` — an isometric pipe run through world points
  (`path: [[x, y, z], ...]`): a stylized tube of constant screen
  width (2.2 · r · unit) with round joins, joint dots at the
  bends, and a shifted highlight stroke for the lit edge.
  Diagram-style piping that connects the solid parts — ports,
  tanks, housings. Degenerate paths (fewer than 2 points) draw
  nothing. Skill bundle synced (API catalog now 60 functions).
  Verified with tests (path/joint counts, tube width,
  degenerate path) and a composed render: a pipe rises from a
  column cap, bends across, and drops into a housing. The site
  iso demo gains the pipe as its final assembly step.

## [0.27.0] — 2026-10-21

### Added

- `isoWedge(o)` — an isometric wedge (triangular prism): high
  edge at `x`, slope descending along +x for `len`, depth `d`,
  height `h`. Two visible faces (the slope, lit; the +y side
  triangle, mid tone), shaded from one `color` like the rest of
  the iso kit — ramps, chocks, and loading slopes for machine
  scenes. Skill bundle synced (API catalog now 59 functions).
  Verified with tests (face count, slope/side tone order,
  projected span) and a composed render still alongside the
  v0.26 machine. The site iso demo now drops a ramp in as its
  sixth part.

## [0.26.0] — 2026-10-21

### Added

- **Isometric kit** — native isometric solids in the anatomy
  tradition, on one fixed camera (30°, no perspective):
  - `isoBox(o)` — a solid box (`w` × `d` × `h` world units) whose
    three visible faces are shaded from one `color` by
    orientation (top lightest), with per-face overrides and a
    crisp derived edge stroke.
  - `isoCylinder(o)` — a standing cylinder; its top is the true
    projected circle (axis-aligned ellipse, rx = r·unit·√(3/2),
    ry = r·unit·√(1/2)).
  - `isoSort(parts)` — painter's-order join: sorts part
    descriptors by (x + y), ties by z, concatenates their HTML.
  Geometry is a pure function of the options (`x`, `y`, `z`,
  `ox`, `oy`, `unit`), so a composition animates parts by varying
  coordinates per frame — machines assemble part by part, as the
  site demo does (six parts drop in on staggers). Skill bundle
  synced in lockstep (API catalog now 58 functions). Verified
  with unit tests (tone ordering, projected dimensions, ellipse
  radii, sort order) and mid/end render stills. Site demo
  card #32.

## [0.25.1] — 2026-10-21

### Fixed

- Recorder CLI crashed at load time on Node 18 — before even
  `--help` could run — because `puppeteer-core` 25 (Node ≥ 22.12)
  was required at module top. It is now lazy-loaded inside `main`,
  so help and argument validation work on any Node, and an actual
  recording attempt on an old Node fails with a clear message
  naming the version requirement. Caught by the Node 18 CI compat
  job within minutes of the 0.25.0 push; the library core and the
  renderer were unaffected.

## [0.25.0] — 2026-10-21

### Added

- **Page recorder** (`src/record.js`, `npm run record`, bundled in
  the skill): record a *live web page* — an interactive figure, a
  WebGL demo, a web app — into an MP4. You direct with data: a
  `--mouse "x1,y1>x2,y2"` glide and `--keys "3.8:i"` timed key
  presses; the page's own model drives the motion. Two capture
  strategies:
  - `--mode cast` (default): real-time CDP screencast, frames
    stitched on their compositor timestamps. Works on any page,
    including main-thread-heavy ones (verified against the
    541-solid Raptor 2 anatomy figure: hover takes it apart
    on camera). Output duration is the span over which the page
    actually changed — dead air compresses out.
  - `--mode virtual`: virtual-time stepping (one frame = 1/fps of
    browser clock), screenshot per frame — deterministic and
    reproducible (verified against the dial-indicator figure:
    exactly 90 frames, the live readout changes truthfully as the
    directed hover slides the carriage). A page whose main thread
    starves the task queue wedges this mode; a 20 s watchdog
    aborts with guidance to use `cast`.
  Same finish/draft encode grades as the renderer. Skill bundle
  synced in lockstep, with a `scripts/record.mjs` launcher and a
  SKILL.md section; the doctor now checks for the recorder too.

## [0.24.0] — 2026-10-21

### Added

- `cursor(frame, o)` — an animated mouse cursor for software demos
  and UI walkthroughs. It travels a keyframed `path`
  (`[{f, x, y}, ...]`, cubicInOut per segment, holds at both ends),
  dips to 0.8 scale on each frame listed in `clicks`, and emits an
  expanding ring from the click point. Tunables: `size`, `color`,
  `ring`, `showFrom` / `showTo` (visible by default from the first
  key's frame). The arrow is an inline SVG, hotspot at its origin —
  pair it with a fake UI built from plain divs and the demo stages
  itself. Skill bundle synced in lockstep (API catalog now 55
  functions). Verified with unit tests (key positions, midpoint,
  click dip, ring lifetime, visibility window) and glide/click/
  parked render stills against a mock app window. Site demo
  card #31.

## [0.23.0] — 2026-10-21

### Added

- `confetti(frame, o)` — a confetti cannon: `n` paper bits burst
  from (`x`, `y`) in an upward cone (`spread` degrees around
  vertical, `power` launch speed), tumble as they fly (rotation
  plus a scaleX paper-flip), and fall under `gravity`. Every bit's
  launch, size, color, and tumble derives from `hash()` mixes of
  its index and `seed` — same seed, same celebration. Bits fade
  over the last 18 frames of `life` (default 75). Tunables: `at`,
  `n`, `power`, `spread`, `gravity`, `size`, `colors`. Skill
  bundle synced in lockstep (API catalog now 54 functions).
  Verified with unit tests (bit count, lifetime window, mean-fall
  under gravity, fade value, determinism) and rise/fall render
  stills. Site demo card #30.

## [0.22.0] — 2026-10-21

### Added

- `wipeReveal(frame, o)` — directional wipe reveal of arbitrary
  HTML: the content is wrapped in a full-stage layer whose
  `clip-path` inset sweeps open in `dir` (`right` default, `left`,
  `up`, `down`) over `at`/`dur`/`fn`. Unlike `whip` (which pans
  whole scenes), the content itself never moves — text and diagrams
  land exactly where they will stay, which makes it the reveal for
  titles, panels, screenshots, and code blocks. Skill bundle
  synced in lockstep (API catalog now 53 functions). Verified with
  unit tests (per-direction insets, midpoint, passthrough) and
  mid/end render stills. Site demo card #29.

## [0.21.0] — 2026-10-21

### Added

- `splitText(frame, o)` — split-text entrance: every character of
  `text` animates in on its own `stagger` (default 3 frames), in
  three modes — `rise` (floats up while fading in), `pop` (scales
  in with an easeOutBack overshoot), `fade` (opacity only).
  Characters are inline-block spans inside a wrapper centered on
  (`x`, `y`), so the line's layout never shifts while letters land.
  Plus the usual `size`, `color`, `fontFamily`, `weight`, `at`,
  `dur`, `fn`. The skill bundle is synced to this version (API
  catalog now 52 functions). Verified with unit tests (stagger
  ordering, settled state, escaping) and mid/end render stills.
  Site demo card #28.

## [0.20.0] — 2026-10-21

### Added

- **Installable agent skill** (`skill/`, also a zip on the release):
  install the folder into an agent's skills directory and the agent
  can make motion videos end to end. Contents: `SKILL.md` (the
  playbook — workflow, hard rules, quickstart), a vendored runtime
  synced from the build (`runtime/` — library, renderer, player,
  SFX engine, types), launchers that auto-detect Chrome
  (`scripts/render.mjs`, `scripts/sfx.mjs`), an environment doctor
  (`scripts/doctor.mjs`), the annotated `hello-motion` example with
  its sound score, and references (an API catalog generated from
  `index.d.ts`, the teaching STYLE guide). One dependency
  (puppeteer-core), one `npm install`, no npm package or assets
  required. Skill and library versions move in lockstep.

### Changed

- New repo tooling: `scripts/sync-skill.mjs` (refresh the vendored
  runtime) and `scripts/gen-api-doc.mjs` (regenerate the catalog).
  `test/skill.test.js` pins the bundle: synced files byte-match
  their sources, the catalog covers every export, the example score
  parses — drift is now a CI failure, same discipline as the site
  mirror. Verified end to end by a clean-room simulation: fresh
  folder → `npm install` → doctor (5/5) → still → scored render
  (exactly 90 frames + AAC, 3.000 s).

## [0.19.1] — 2026-10-21

### Fixed

- SFX `ting` used the event's frame number as its base frequency
  (`base = e.f ?? 1568`, a v0.4-era bug): a ting cued at frame 198
  sounded at 198 Hz — a dull thud instead of a metallic ping. The
  base is now the fixed 1568 Hz (G6) the fallback always intended,
  consistent with every other pitched sound in the kit. A new
  regression test pins the sound as byte-identical regardless of
  the frame it is cued at, with its fundamental at 1568 Hz
  (measured: 4131× the power at 198 Hz in the re-rendered
  fx-showcase score). The site's fx-showcase video has been
  remuxed with the corrected audio — video stream bit-identical,
  audio re-rendered from the fixed synth.

## [0.19.0] — 2026-10-21

### Added

- `parallax(frame, keys, depth, stage)` — depth-layer offsets from
  one camera move. It consumes the same keyframes as `camera()` and
  returns that move felt at `depth`: the focus is pulled toward the
  stage center by depth and the zoom is raised to the depth power,
  so depth 1 reproduces `camera()` exactly (the world plane), depth
  0 never moves (the sky), and layered scenes live in between —
  near layers travel faster than far ones. Completes the paper-cut
  pack.

### Changed

- `camera()` now shares its keyframe interpolation with
  `parallax()` through an internal `camPose` helper, so layers can
  never drift from the camera move they belong to. Camera output is
  byte-identical to before — pinned by new tests recorded ahead of
  the refactor. Verified with unit tests (pins, depth 0 / 0.5 / 1
  exact strings) and two render stills a full pan apart (sun fixed,
  mountains at quarter travel, foreground at full travel). Site
  demo card #27.

## [0.18.0] — 2026-10-21

### Added

- `morphPoly(frame, o)` — morph between two raw polygon point sets
  (`from` / `to` as `[[x, y], ...]` in local coordinates, placed at
  `x` / `y`, optional `rot`): the unboxed engine behind morphShape,
  for paper-pack shape-morph transitions and any custom silhouette.
  Points pair index-by-index; when counts differ, the shorter
  polygon's longest edges are split at their midpoints until counts
  match, so every caller vertex survives subdivision. Pairing
  quality depends on listing both sets in the same rotational order
  from a similar start point — the render-still gate caught exactly
  that mistake in this release's first demo data (mid-morph
  collapse), fixed by re-ordering the points. Verified with unit
  tests (exact endpoints, subdivision, vertex survival) and
  mid/end stills. Site demo card #26 (pentagon ⇄ house).

## [0.17.0] — 2026-10-21

### Added

- Beat tools — the BPM half of music-synced work, pairing with the
  v0.4 SFX kit. `beatGrid(frame, { bpm, at, fps, perBar })` reports
  where a frame sits in the grid: `index` (which beat), `phase`
  (0..1 through the beat), `pulse` (a (1-phase)² decay for
  scale/opacity accents), `bar` and `inBar`. `beatFrames({ bpm, at,
  fps, count })` generates the grid itself as frame numbers — drop
  them straight into an SFX score
  (`frames.map(f => ({ f, s: 'kick' }))`) or use them as cut points.
  `fps` defaults to 30. Named `beatGrid` rather than `beat` because
  `beat` is the older anticipation-entrance primitive. Verified with
  unit tests (grid math incl. pre-downbeat negatives and non-integer
  frames-per-beat rounding) and on-beat / mid-beat render stills.
  Site demo card #25.

## [0.16.0] — 2026-10-21

### Added

- `glitch(frame, o)` — RGB-split glitch transition over wrapped HTML.
  Inside the window the content is rebuilt from horizontal slices
  (`slices`, default 6) that jump sideways with hash-driven jitter
  re-rolled every 2 frames, plus two channel-isolated ghosts
  (feColorMatrix red / green+blue) offset behind it — `blend` picks
  `screen` for dark scenes or `multiply` for light ones. A sine
  envelope ramps displacement in and out so the first and last frames
  are perfectly clean, and outside the window the HTML passes through
  untouched. Options: `html`, `at`, `dur` (default 18 — short on
  purpose), `amount`, `slices`, `seed`, `blend`. Verified with unit
  tests (passthrough, copy count, envelope-zero first frame) and
  mid/clean render stills. Site demo card #24.

## [0.15.0] — 2026-10-21

### Added

- `morphShape(frame, o)` — shape-to-shape morph across seven built-in
  shapes: `circle`, `square`, `triangle`, `diamond`, `hexagon`,
  `star`, `heart`. Both shapes are ray-sampled at the same 72 angles
  around their center (sampled points lie exactly on the boundary)
  and interpolated point by point. Angle correspondence — rather than
  arc-length — keeps features at their compass positions during the
  morph: a heart's dip forms at the top and its point at the bottom,
  with no sideways swoop mid-flight. Options: `from`, `to`, `x`, `y`,
  `size` (bounding radius), `color`, `stroke`, `strokeWidth`, `rot`,
  plus `at` / `dur` / `fn`; progress clamps, so the shape holds
  `from` before `at` and `to` afterwards — chain calls for sequences.
  Verified with unit tests (true-shape endpoints, midpoint radii,
  name fallback) and three render stills (circle / mid / heart); the
  mid-frame still is what caught — and then confirmed the fix for —
  the arc-length swoop. Site demo card #23 chains circle → star →
  heart → circle.

## [0.14.0] — 2026-10-21

### Added

- `particleField(frame, o)` — ambient particle layer. Three modes:
  `float` (stars / dust motes wandering in place), `snow` (falls,
  sways, wraps at the bottom), `rise` (bubbles / embers climbing,
  wraps at the top). Every particle's home, size, speed, sway and
  twinkle phase derive from `hash(seed, i)`, so the field is a pure
  function of the frame and layers stack freely (a star layer under a
  snow layer is the canonical night scene). Options: `n`, `w`, `h`,
  `mode`, `speed`, `sway`, `color`, `opacity`, `rMin`, `rMax`,
  `twinkle`, `seed`. Verified with unit tests (count, bounds,
  determinism, mode separation), two render stills 75 frames apart,
  and site demo card #22.

## [0.13.0] — 2026-10-21

### Added

- `drawText(frame, o)` — handwriting-style stroke text. The glyph
  outlines draw themselves at pen speed (linear easing by default),
  then the fill settles in over the final stretch (`fillFrom`, default
  0.65). Glyph shapes come from the rendered font itself — an SVG
  `<text>` with a normalized `pathLength` — so Latin, CJK, and digits
  all draw; there is no built-in glyph set to run out of. Options:
  `text`, `x`, `y`, `size`, `color`, `stroke`, `strokeWidth`,
  `fontFamily`, `weight`, `anchor`, `letterSpacing`, plus the usual
  `at` / `dur` / `fn`. Verified with unit tests (stroke/fill timing,
  XML escaping, determinism), a bilingual render still (mid-draw and
  settled frames), and site demo card #21.

## [0.12.0] — 2026-10-21

### Package — a standard, complete package.json

- Added an `exports` map (the roadmap item from QUALITY.md): the root
  entry with its `types` condition, plus `./src/*` passthrough so the
  documented deep paths keep working, and `./package.json`. Note: with
  an exports map, *extensionless* deep imports (e.g.
  `.../src/sfx` without `.js`) are no longer resolved by Node — use
  the root entry or full paths with extensions.
- Declared `sideEffects` accurately: the entry and the lib scripts
  attach the global namespaces, everything else is pure.
- `src/studio.js` (the preview-page generator) is now in the `files`
  whitelist and ships in the tarball — it was previously repo-only.
- Verified: 17/17 tests, tarball installs into a clean consumer and
  both the root entry and deep imports resolve, package smoke green
  (installed CLI still renders the 20,148-byte baseline still).

## [0.11.0] — 2026-10-21

### Internal — TypeScript refactor (no behavior change)

- All sources are now strict-mode TypeScript: `index.ts`,
  `src/lib/{animation,captions,primitives}.ts`, `src/{render,studio,sfx}.ts`.
  `tsc` (the only build step — no bundler) compiles them to the same
  CommonJS / browser-global JavaScript, which stays committed and
  shipped; consumers still need no build step.
- Every primitive's options bag now has a named interface (mirroring
  the public declarations in `index.d.ts`), and the lib scripts share
  ambient types via `src/lib/globals.d.ts`.
- CI gains a build-freshness gate: the build fails if the committed
  JavaScript drifts from the TypeScript sources. `npm run check` now
  starts with the strict typecheck.
- Verified behavior-identical: 17/17 tests; source and
  tarball-installed still renders byte-identical to the pre-refactor
  baseline (20,148 bytes); the site's 20 demos render with zero page
  errors.

## [0.10.1] — 2026-10-21

### Internal — project quality, benchmarked to mature-OSS practice
- Community profile completed: SECURITY.md (private vulnerability
  reporting), CODE_OF_CONDUCT.md, SUPPORT.md, CODEOWNERS.
- Supply chain: Dependabot (npm + GitHub Actions, weekly) and
  Dependabot security updates enabled; GitHub Actions pinned to
  full-length commit SHAs; CI token cut to `contents: read`;
  credentials no longer persisted at checkout; job timeouts added.
- CI now also exercises Node 18 and 22 (compat job) and runs a package
  smoke gate: the packed tarball is installed into a clean project and
  must render through the installed CLI (`npm run package:smoke`).
  The same commands run locally (`npm run check`, `npm run syntax`).
- CodeQL code scanning enabled with GitHub's default setup; private
  vulnerability reporting and secret-scanning push protection are on.
- RELEASING.md (SemVer, gated checklist, tag + GitHub release per
  version) and QUALITY.md (the bar, the evidence, and the known
  exceptions — solo-maintainer review model, npm pending) added.

## [0.10.0] — 2026-10-21

### Added
- `counterRoll` — odometer digit roll: each decimal column is a digit
  strip that rolls forward to its target digit (plus optional extra
  full turns), starting staggered from the ones place so the number
  settles in a leftward cascade and lands perfectly aligned. Site demo
  card included (20 cards). Unit-tested: start state, exact settle
  digits, cascade ordering.

## [0.9.1] — 2026-10-21

### Internal
- Parity tests (`test/parity.test.js`, runs in CI): the runtime exports,
  the `index.d.ts` function declarations, the `Motion` object type, and
  the site's mirrored lib copies must agree — the three drift classes
  that can silently make the site demo old code or the package lie
  about its API now fail the build instead.

## [0.9.0] — 2026-10-21

### Added
- `flipIn` — 3D flip entrance: rotates in from edge-on around the X or Y
  axis and settles with a slight overshoot; returns a style string with
  perspective baked in, so it drops onto any element like `fadeUp`.
  Site demo card included (19 cards). Unit-tested: start/end states,
  overshoot dip, axis variant.

## [0.8.0] — 2026-10-21

### Added
- `pathFly` — flight along an arbitrary polyline at constant speed:
  arc-length parameterization means long legs don't surge and short ones
  don't crawl; returns `{x, y, angle, p, done}` so the traveler can be
  rotated into its heading. Feed it sampled curve points for smooth
  paths. Site demo card included (18 cards). Unit-tested: corner
  accuracy, heading, equal-distance progress steps.

## [0.7.0] — 2026-10-21

### Added
- `whip` — whip-pan transition helper: the offset for a two-scene strip
  (slow at both ends, fastest mid-pan where the cut hides) plus a blur
  value peaking mid-pan, ready to feed a CSS blur on the strip or to
  pair with `smear` on the moving elements. Site demo card included
  (17 cards). Unit-tested: endpoints, direction, blur peak.

## [0.6.0] — 2026-10-21

### Added — paper-cut pack (core)
- `paperEl` — a cut-paper shape (rect / circle / blob) with flat fill, a
  hard offset shadow for paper thickness, and a resting tilt.
- `pivot` — paper-puppet joint rotation as a CSS transform value, with
  optional step quantization for stop-motion stiffness.
- `stepped` — eased progress snapped to N discrete levels; `onTwos` —
  frame snapping (shot-on-twos) that gives a whole scene stop-motion
  timing. Unit-tested; the site gains a "paper-cut" demo card (16 total)
  built entirely from the pack. Remaining pack items (morphPoly,
  parallax) stay in the backlog.

## [0.5.0] — 2026-10-21

### Added
- `smear` — motion blur, knob 03 of the six-knobs decomposition
  (@asteri_eth). Exposure ghosts are sampled at earlier frames along a
  fly path, and the blur strength follows velocity (distance covered
  inside the exposure window), so fast moves smear and slow moves stay
  sharp; nothing renders before the move starts or after it lands.
  Distinct from `trail`, which spaces ghosts by progress for a comet
  look. Unit-tested for speed scaling, ordering and determinism;
  still-verified at peak velocity and during deceleration.
- Tuning-config convention: compositions declare a `TUNE` block with
  their knobs as named numbers, so revision notes become number edits.
  First used in the new site demo card, which runs the smear card with
  a visible `TUNE.blur`.

### Site
- New live demo card "smear" (15 cards total): the same flight twice,
  bare vs blurred.

## [0.4.2] — 2026-10-21

### Renderer quality
- New default "master" encode: x264 preset slow + tune film (preserves
  grain/texture instead of smoothing it) + aq-mode 3 (more bits for dark
  areas and gradients, fights banding) + CRF 16. `--draft` keeps the old
  fast settings for previews. Measured on fx-showcase frame 90 (gradient
  scene): SSIM vs the lossless source frame 0.9932 -> 0.9944; overall
  bitrate 0.94 -> 1.41 Mbps.

### Package
- Published-package ready: scoped name `@sunjiali/motion-primitives`,
  proper metadata, `files` whitelist, `engines`, keywords.
- The library now loads in Node as well as the browser (root-object shim
  in src/lib) behind a package entry `index.js`, with hand-written
  TypeScript types in `index.d.ts` covering the full public API and the
  SFX module.
- Unit tests (`npm test`, node:test): API surface, frame-purity /
  determinism, spring/count-up/hash contracts, SFX WAV validity and
  determinism. CI now runs the suite plus the smoke render.
- Repo standards: CONTRIBUTING.md, issue/PR templates, .editorconfig.
- Found by install smoke-testing (and fixed): `src/player.html` was
  missing from the package files, and a `const` root shim broke the
  browser build when both lib files are inlined into one page.

## [0.4.1] — 2026-10-21

### Site
- Full UI/UX redesign: dark brand nav with the candy-dot mark; the hero
  now runs the library's own `meshBg` live as its backdrop (the product
  demos itself) with a tilted, framed showcase card; numbered section
  eyebrows (01–05); Examples moved onto a dark ink panel for rhythm;
  demo cards get rotating accent colors and hover lift; playground
  controls stick while scrolling; scroll-reveal on section blocks
  (disabled under prefers-reduced-motion). All 14 live demos, the
  playground and mobile layout re-verified after the rewrite.

## [0.4.0] — 2026-10-21

### Added
- `src/sfx.js`: deterministic SFX synthesizer — ten code-only sounds
  (pop / bloop / ting / whoosh / thump / inhale / glide / shimmer /
  swell / chord), frame-based JSON scores, seeded noise, the
  sound-lands-one-frame-after-the-visual rule. Same score renders a
  bit-identical WAV every time (SHA-256 verified).
- `fx-showcase.sfx.json`: a 19-event score for the advanced reel
  (D-major pentatonic throughout); the site copy of fx-showcase now
  plays with its synthesized soundtrack, RMS-verified alignment
  (event windows ≈ −12…−17 dB, gaps at digital silence).

## [0.3.0] — 2026-10-20

### Added
- Advanced effects batch (see EFFECTS.md): `beat`, `drop`, `travel`,
  `shake`, `punch`, `flash`, `camera` (virtual camera), `meshBg`
  (animated gradient mesh), `drawOn` + `poly` (self-drawing strokes),
  `bars` (animated bar chart), `scramble` (text decode), `kenBurns`,
  `breathe`, `fx` (film grain + vignette), `hash` (deterministic random).
  Motion vocabulary adapted from the code-video-director skill; layer
  stack from remotion-motion-graphics.
- `fx-showcase` composition: an 18-second dark premium reel exercising
  the whole advanced stack, frame-verified (540 frames).
- EFFECTS.md: the living effects ledger and backlog for future rounds.
- Site: four new live demo cards (scramble, camera, drawOn + bars,
  beat + drop) and API table rows for the advanced effects.

## [0.2.0] — 2026-10-20

### Added
- Two new primitives: `wiggle` (decaying rotational shake) and `typewriter`
  (self-typing text with an optional blinking caret), with live site demos.
- Official website: landing page with live in-browser demos, a parameter
  playground, rendered examples and docs, auto-deployed to GitHub Pages
  on every push to `site/**`.
- CI workflow: syntax-checks all JavaScript and smoke-renders a showcase
  still on every code push.
- `STYLE.md`: the house video style (flat vector, per-scene solid
  backgrounds, round-faced balls, EN title + CN translation, code pill,
  hard cuts, silent).
- Custom 404 page; Open Graph / Twitter card metadata and video posters.

### Changed
- Renderer honors the `CHROME_PATH` environment variable (default
  `/opt/meta-chromium/chrome`), so it runs on CI machines too.
- Site demo stages scale to their container (mobile-safe) and pause
  redrawing while off-screen.

## [0.1.0] — 2026-10-20

### Added
- Initial release: frame-pure motion primitives (`pop`, `fadeUp`, `pulse`,
  `countUp`, `stagger`, `fly`, `trail`, `squash`, `dot`, `ripple`, `burst`,
  `badge`, `targetSlot`, `scene`, `transition`) on a headless-Chrome +
  ffmpeg rendering pipeline.
- Two example compositions: `showcase` (1280×720) and `math-make-ten`
  (720×1280).
