# EFFECTS — the living effects ledger

Every effect the library can do, and the queue of what gets built next.
Fed by ongoing research rounds (X / GitHub skill ecosystem); each round
ships as a versioned release with a CHANGELOG entry and a verified demo.

## Implemented

### FX (v0.120)
- ~~`pendulumWave`~~ — shipped in v0.120.0 (see Implemented).
  Original note: the pendulum-wave apparatus — n pendulums of
  graded length released together in phase, each completing
  base+i swings per cycle, drifting into travelling waves and
  braids, then snapping back into unison (pendulum-wave
  explainers @mathbagel https://www.facebook.com/reel/1608135940743191/,
  @equationsinmotion https://www.instagram.com/reel/DWGxYMDjb3V/,
  @sciencevisualised https://www.instagram.com/reel/DcpCt12s0cY/).
  As shipped: `n` (default 15) pendulums hang from one bar
  centred on (`x`,`y`), released in phase at `release` (default
  frame 0); pendulum i completes `base + i` swings per `cycle`
  (defaults 24 / 360 frames), lengths follow the physics
  L_i = `length` (default 340) * (base/(base+i))^2. `amp`
  (default 26) release angle, `decay` shrinks the swing per
  cycle, `bob` (default 15), `cw` (default 760) bar span,
  `trail` faint swing arcs, bob colour grades across `colors`
  left to right. Reveal staggers left to right over
  [at, at + dur] (default dur 36) while the wave already runs,
  'out' shrinks bobs away, 'sustain' keeps swinging.
  Node-asserted: nothing before `at`, gone after 'out', n 0
  empty, default 15 bobs, caller n, mid-window partial reveal,
  one full cycle re-unifies bob positions exactly, mid-cycle
  drifted, sustain keeps swinging, amp 0 hangs still, decay
  shrinks, custom colour, frame-pure. Stills: frame 0 title +
  PHASE only; frame 40 row mid-braid; frame 80 hero waves +
  amber/blue sub-rig bottom-right; frame 110 strings crossing
  in braid; frame 149 byte-identical to frame 0. First stills
  graded lengths too steep (base 18: shortest string 0.32x the
  longest, left bob clipped) — composition runs base 36 /
  cycle 420 / amp 22. Distinct from `swing` (one element
  rocking) and `waveLine` (sine ribbon). Demo card +
  `pendulum-wave` composition (150 f) + Prompt Gallery entry.
  Remaining backlog: truchetTiles / fourierDraw / lSystemTree /
  cellularLife / sankeyFlow (2027-01-01 research supplement:
  6 new filed).

### FX (v0.119)
- ~~`boids`~~ — shipped in v0.119.0 (see Implemented).
  Original note: flocking agents, separation / alignment /
  cohesion (Reynolds 1987) integrated deterministically from
  frame 0 so the flock stays frame-pure; triangular agents,
  optional attractor path the flock follows; the murmuration
  read.
  As shipped: `n` (default 70) agents in a `cw` x `ch`
  (default 760x440) panel centred on (`x`,`y`), neighbours
  inside `perception` (default 56 px), weights `sep` 1.6 /
  `ali` 1.0 / `coh` 0.7; initial state from `seed` hashes,
  integrated step-by-step from frame 0 — frame-pure despite
  being a simulation. Attractor orbits the panel centre
  (`attract` default 0.9, `follow:false` mills), soft boundary
  steering keeps the flock in-panel, `speed` caps px/frame
  (default 3.2), agents point along velocity with speed-graded
  opacity. Hash-staggered reveal over [at, at + dur] (default
  dur 40), 'out' shrinks away, 'sustain' holds the
  murmuration. Node-asserted: nothing before `at`, gone after
  'out', n 0 empty, default 70 agents, caller n, mid-window
  partial reveal, sustain keeps flying, seed re-rolls, sep
  weight steers, follow:false differs, custom colour, flock
  stays in panel, frame-pure. Stills: frame 0 title + FLOCK
  only; frame 80 hero flock bunched after the attractor,
  amber/blue sub-flock milling bottom-right; frame 110
  headings aligned in a streaming murmuration; frame 149
  byte-identical to frame 0. Distinct from `flowField`
  (fixed-field advection) and `constellation` (static links).
  Demo card + `boids` composition (150 f) + Prompt Gallery
  entry.
  Remaining backlog: empty (2026-12-31 sweep: 0 new filed) —
  next round refills by research first.

### FX (v0.118)
- ~~`phyllotaxis`~~ — shipped in v0.118.0 (see Implemented).
  Original note: golden-angle dot spiral, seeds at 137.5-degree
  increments, radius growing with sqrt(index), blooming
  centre-outward with size/colour grading by radius, slow
  rotation; the sunflower / pinecone read.
  As shipped: seed i at divergence i * `angle` (default
  137.507764 degrees, 360/phi^2) and radius `r` (default 230) *
  sqrt((i+0.5)/n), `n` default 420 seeds centred on (`x`,`y`).
  Nudge `angle` to 137 or 144 and the head collapses into
  spokes — the composition's blue sub-head runs 137 flat to
  show the packing fail. Seed size grades up with radius (`dot`
  overrides the rim radius, default packs the head), colour
  grades centre-to-rim through `colors` (brown/amber/yellow/
  orange/pink default; single `color` rides an opacity grade),
  `jitter` hash-scatters seeds off the lattice, `seed` re-rolls
  jitter/phase. Seeds bloom centre-out over [at, at + dur]
  (default dur 54), each popping with a mild backOut as its
  turn comes (stagger t * 0.8 of the window), 'out' drains
  rim-first, 'sustain' holds the head turning at `spin`
  deg/frame (default 0.04, 0 freezes). Node-asserted: nothing
  before `at`, drained after 'out', n 0 empty, default 420
  seeds, caller n, mid-window partial bloom (241/420 at frame
  20), sustain turns, spin 0 frozen, angle 137 re-lays, jitter
  scatters, custom colour, frame-pure. Stills: frame 0 title +
  137.5 only; frame 35 hero head packed centre-to-rim; frame 80
  hero settled turning, 137-degree blue sub-head bottom-right
  collapsed into spiral arms; frame 149 byte-identical to
  frame 0. Distinct from `constellation` (hash nodes/links)
  and `dotFill` (grid fill). Demo card + `phyllotaxis`
  composition (150 f) + Prompt Gallery entry.
  Remaining backlog: boids (2026-12-30 sweep: 1 new filed).

### FX (v0.117)
- ~~`voronoi`~~ — shipped in v0.117.0 (see Implemented). Original note: seeded sites drifting slowly, cells recomputed
  per frame (half-plane clipping), fills grading by hash,
  sites as dots; the stained-glass / cell read.
  As shipped: `n` (default 28) hash-scattered sites (or caller
  `points` as panel fractions) in a `cw` x `ch` (default
  760x440) panel; `relax` (default 2) Lloyd iterations pull
  anchors to cell centroids so cells come out even. Sites orbit
  anchors (`drift` default 26 px, `speed` default 0.01
  rad/frame, 0 freezes exactly), each on its own hash rate,
  phase and direction — borders breathe, cells trade area.
  `gap` (default 0.05) shrinks cells toward centroids opening
  grout lines, `grout`/`groutWidth` stroke edges, fills
  hash-graded (single `color` wider opacity grade), `sites`
  dots each site in cream. Cells grow out of their sites
  centre-first (mild backOut) over [at, at + dur] (default dur
  48), 'out' drains outside-in, 'sustain' holds the living
  glass. Node-asserted: nothing before `at`, drained after
  'out', n 0 empty, default 28 cells + 28 site dots, sites:false
  0 dots, mid-window partial (14 f: 11 cells), caller points 3
  cells, drift moves, speed 0 frozen, seed re-lays, relax
  changes layout, custom colour, frame-pure. Stills: frame 0
  title + CELLS only; frame 35 hero glass full-grown, borders
  mid-breathe; frame 80 hero settled-drifting, 16-site
  amber/blue sub-panel bottom-right; frame 149 byte-identical
  to frame 0. Distinct from `constellation` (nodes/links) and
  `kaleidoscope` (mirrored motif). Demo card + `voronoi`
  composition (150 f) + Prompt Gallery entry.
  Remaining backlog: phyllotaxis (2026-12-29 sweep: 0 new
  filed).

### FX (v0.116)
- ~~`spirograph`~~ — shipped in v0.116.0 (see Implemented). Original note: hypotrochoid curve drawing itself: a pen
  riding a rolling circle inside a ring traces the rosette,
  optionally several pens / colour cycling; the harmonograph
  read.
  As shipped: `ring`/`wheel` gear teeth (default 84/36) set
  the figure — petals = ring/gcd (7), pen closes after
  wheel/gcd turns (3); `pen` (default 0.78 of the wheel
  radius) cusps near 1, rounds when small, loops above 1.
  `pens` (default 3) nests extra pens at shrinking radii,
  each turned half a petal-step, coloured pink/amber/teal by
  default. `gear` (default true) shows ring + tooth ticks +
  rolling wheel + pen arm while drawing, fading as the curve
  completes; `glow` under-strokes wide and faint. Draws over
  [at, at + dur] (default dur 72, cubicInOut), 'out' retracts
  along itself, 'sustain' holds with the pen still riding;
  `rotate`/`spin` turn the figure. Node-asserted: nothing
  before `at`, retracted after 'out', pens 0 empty, default
  6 paths (3 pens + glow), pens 1/no-glow 1 path, mid-window
  partial, curve closes on its start point, ring/wheel and
  pen re-lay, gear lines present/absent, sustain pen rides,
  custom colour, frame-pure. Stills: frame 0 title + ROSETTE
  only; frame 40 gear ring + rolling wheel + pen arm on the
  pink curve's head, three pens part-drawn; frame 95 hero
  7-petal rosette settled (gear faded), 10-petal amber/blue
  sub-rosette bottom-right; frame 149 byte-identical to
  frame 0. Distinct from `kaleidoscope` (mirrored motif) and
  `drawOn` (caller path). Demo card + `spirograph`
  composition (150 f) + Prompt Gallery entry.
  Remaining backlog: voronoi / phyllotaxis (2026-12-28 sweep:
  1 new filed, phyllotaxis behind voronoi).

### Chart (v0.115)
- ~~`candlestick`~~ — shipped in v0.115.0 (see Implemented). Original note: OHLC candles landing one by one on a price
  axis, wicks and bodies, up/down colours, optional moving
  average line drawing over them; the trading-chart read.
  As shipped: `n` (default 24) candles centred on (`x`,`y`) in a
  `cw` x `ch` (default 760x360) chart; caller `data` as
  [open, high, low, close] tuples (optional 5th = volume) or a
  seeded random walk (`seed` re-lays, `trend` -1..1 drift
  default 0.35, `vol` step/wick scale). Bodies grow open->close
  with mild backOut overshoot, wicks stretch to high/low, up
  green / down red (`up`/`down` override). `ma` (default true)
  draws the `maPeriod` (default 7) moving average over closes as
  candles land (points wait for lp > 0.3 so the line never runs
  ahead of landed candles — first stills showed it reaching the
  last candle while it was still tiny), `volume` bottom strip,
  `grid` (default 4) price intervals with right-side `labels`,
  `last` dashed final close into a price tag, `live` pulsing
  dot on it. Stagger in over [at, at + dur] (default dur 54),
  'out' drains in reverse, 'sustain' holds. Node-asserted:
  nothing before `at`, drained after `out`, n 0 empty, 25 rects
  default (24 bodies + tag), MA polyline present / ma:false
  drops it, volume 49 rects, mid-window partial, data up/down
  colours + last tag 105.0, seed re-lays, live pulses, custom
  up colour. Stills: frame 0 title + TREND only; frame 35
  candles landing left-to-right (right side still small), MA
  trailing, volume strip filling; frame 80 hero settled with
  109.1 tag + live dot, down-trend sub-chart bottom-right;
  frame 149 byte-identical to frame 0. Distinct from `bars`
  (value columns) and `waveform` (audio bars). Demo card +
  `candlestick` composition (150 f) + Prompt Gallery entry.
  Remaining backlog: spirograph / voronoi (2026-12-27 sweep:
  0 new filed).

### Chart (v0.114)
- ~~`radarChart`~~ — shipped in v0.114.0 (see Implemented). Original note: spider chart: axes radiating from a centre,
  polygon(s) growing out along each axis to their values over
  a web of rings, axis labels; the skills-comparison read.
  As shipped: `axes` (default 6) spokes over `rings` (default
  4) concentric web polygons (`grid:'circle'` round rings),
  centred on (`x`,`y`) out to `r` (default 220). `data` one
  series on 0..`max` (default 100), `series` several polygons
  coloured from `colors` (default blue/amber/pink/green) or
  single `color`; neither = seeded hash profile at 45-95% of
  max (`seed` re-lays). `labels` names axes (length sets
  `axes`; default PWR/SPD/RNG/CTL/END/ACC), anchored outward.
  Vertices land axis by axis on a stagger with mild backOut
  overshoot over [at, at + dur] (default dur 42), 'out' drains
  in reverse axis order, 'sustain' holds; `dots` vertex marks,
  `values` counts vertex numbers up, `fill` wash opacity,
  `names`+`legend` swatch row, `rotate`/`spin` turn the web
  labels-upright. Node-asserted: nothing before `at`, drained
  after `out`, axes < 3 empty, 5 polygons default (4 web + 1
  series), 6 vertex dots, mid-window partial, two series 6
  polygons, legend name, circle grid 10 circles, seed re-lays,
  spin turns, values settled, single color. Stills: frame 0
  title + SKILLS only; frame 32 both profiles mid-growth
  (ACC/END axes still short) with legend; frame 80 hero settled
  YOU vs RIVAL, amber five-axis sub-chart bottom-right; frame
  149 byte-identical to frame 0. Distinct from `donutChart`
  (shares) and `gauge` (one value). Demo card + `radar-chart`
  composition (150 f) + Prompt Gallery entry. Remaining
  backlog: candlestick / spirograph / voronoi (2026-12-26
  sweep: 0 new filed).

### Chart (v0.113)
- ~~`heatmap`~~ — shipped in v0.113.0 (see Implemented). Original note: calendar contribution grid: cols x rows cells
  popping in on a diagonal wave, intensity scale per cell
  (seeded or caller data), rounded cells with gaps; the
  GitHub-graph / activity-heatmap read. As shipped: `cols`
  (default 26) x `rows` (default 7) rounded cells (`cell`
  default 26, `gap` default 5) centred on (`x`,`y`); seeded
  intensity clusters with a weekday/weekend rhythm so streaks
  and quiet stretches read like real activity, or caller
  `data` flat column-major normalised by `max`/its peak.
  `colors` is the low-to-high level scale (default five
  greens), `color` single ink rides opacity. Cells pop on a
  diagonal wave (col+row, backOut) over [at, at + dur]
  (default dur 48), 'out' drains back along it, 'sustain'
  holds; a light band sweeps the columns (`sweep` default
  true, `speed` 0.35 cols/frame) lifting cells as it passes.
  `labels` Mon/Wed/Fri, `legend` Less->More, `peak` rings the
  hottest cell. Node-asserted: nothing before `at`, drained
  after `out`, cols 0 empty, 182 cells default, mid-window
  diagonal partial, sweep travels / sweep:false exact hold,
  seed re-lays, data peak brightest, legend +5 swatches,
  labels, peak ring, single color. Stills: frame 0 title +
  STREAK only; frame 35 diagonal wave mid-pop with labels and
  legend; frame 80 hero settled with peak ring, amber sub-grid
  running bottom-right; frame 149 byte-identical to frame 0.
  Distinct from `bars` (value columns) and `patternField`
  (motif, no data). Demo card + `heatmap` composition (150 f)
  + Prompt Gallery entry. Remaining backlog: radarChart /
  candlestick / spirograph / voronoi (2026-12-25 sweep: 0 new
  filed).

### FX (v0.112)
- ~~`kaleidoscope`~~ — shipped in v0.112.0 (see Implemented). Original note: mirrored mandala — a seeded motif
  mirrored across each wedge and rotated into segments,
  breathing and slowly turning; the looping kaleidoscope
  reels (@futuremaster7
  https://www.facebook.com/reel/1343385117707414/, corroborated
  by @burtveracruz https://www.instagram.com/reel/Dchk3Btj32j/).
  As shipped: `n` (default 38) motif elements (petals, dots,
  diamonds, arcs, rings by hash) at hash polar coordinates in
  one half-wedge (first six forced inner so the centre never
  holes — first stills left a big empty core), mirrored across
  the bisector (`mirror:false` drops it), rotated into
  `segments` (default 12) copies, clipped to the disc at `r`
  (default 250) with a rim stroke and centre jewel. Elements
  breathe radially on hash phases (`speed` default 0.03
  rad/frame, `amp` default 0.045 of r, speed 0 freezes) while
  the mandala turns at `spin` (default 0.2 deg/frame, sign
  reverses). `colors` hash-picked per element, `color` single
  ink. `mode:'in'` blooms centre-outward over [at, at + dur]
  (default dur 42), 'out' folds back in, 'sustain' holds.
  Node-asserted: nothing before `at`, folded after `out`,
  n 0 empty, 12 segment copies default / 6 at segments 6,
  mirror transform present, mirror:false shorter, sustain
  turns, spin 0 + speed 0 byte-static, seed re-lays, mid-window
  partial bloom, single color reaches motif. Stills: frame 0
  title + MANDALA only; frame 80 twelve-fold mandala settled,
  amber eight-fold counter-rotating bottom-right; frame 149
  byte-identical to frame 0. First stills read blobby (n 46,
  oversize elements) and MANDALA overflowed at 84px — n cut
  to 38, elements shrunk, word set at 66px. Distinct from
  `patternField` (flat tile, no wedge) and `tileScroll`
  (tiled html, no mirror). Demo card + `kaleidoscope`
  composition (150 f) + Prompt Gallery entry. Remaining
  backlog: heatmap / radarChart / candlestick / spirograph /
  voronoi (2026-12-24 research supplement).

### FX (v0.111)
- ~~`topoLines`~~ — shipped in v0.111.0 (see Implemented). Original note: concentric contour rings noise-displaced and
  slowly breathing, the topographic-map read. As shipped: each
  ring's radius is displaced by a seeded harmonic field (sum
  of sines over the angle, hash phases, `detail` default 4
  harmonics, `amp` default 0.16 of ring radius); the field
  twists per ring (`twist` default 0.35) and breathes over
  time (`speed` default 0.008 rad/frame, each harmonic at its
  own rate/direction, 0 freezes exactly) so the terrain
  morphs without rigid rotation. `n` (default 14) rings out
  to `r` (default 250); every `indexEvery`-th (default 5) is
  a thicker index contour with an elevation label on the ring
  (`base` + ring*`step`, defaults 0/20, hash angle), `fill`
  washes each disc at low opacity so bands stack into terrain
  shading (painted plain-first), `peak` dot at the summit.
  `colors` 2+ stops grades peak-to-plain, `color` single ink.
  `mode:'in'` grows peak-outward on a stagger over
  [at, at + dur] (default dur 42), 'out' drains plain-inward,
  'sustain' holds. Node-asserted: nothing before `at`,
  drained after `out`, n 0 empty, 28 paths default (14 rings
  fill+stroke), fill:false 14, index labels 200/100,
  labels:false none, sustain breathes, speed 0 byte-static,
  seed re-lays, amp 0 true circle (radius spread <0.2px),
  mid-window stagger partial, gradient interpolates. Stills:
  frame 0 title + TOPO only; frame 80 gradient terrain settled
  with 100/200/300 labels, amber sub-hill bottom-right;
  frame 149 byte-identical to frame 0. Distinct from `rings`
  (pulse circles, no terrain) and `flowField` (streamlines,
  no contours). Demo card + `topo-lines` composition (150 f)
  + Prompt Gallery entry. Backlog now empty (2026-12-23
  sweep: 0 new filed) — next round opens with a research
  supplement.

### Chart (v0.110)
- ~~`gauge`~~ — shipped in v0.110.0 (see Implemented). Original note: dial with tick ring and a needle sweeping to a
  value on an overshoot ease, arc fill riding the needle.
  As shipped: needle sweeps `from` (default `min`) to `value`
  (default 72, scale `min`/`max` default 0/100) on backOut, so
  it swings past the mark (composition peak readout 95 on a
  target of 86, into the redline) and settles; arc fill and
  centre readout ride the needle's actual position. `sweep`
  (default 240) opens at the bottom, `ticks` (default 50)
  minor intervals with every `majorEvery`-th (default 10)
  labelled inside the ring, `zones` paint coloured bands
  behind the fill, `colors` 2+ stops gradient along the arc
  (48 segments with a 0.002 overlap — first stills showed
  seams), `label` under the readout. `mode:'in'` sweeps in
  over [at, at + dur] (default dur 42), 'out' sweeps back
  while fading, 'sustain' holds. Node-asserted: nothing
  before `at`, drained after `out`, empty scale draws
  nothing, 51 tick lines, settled readout 72, sustain static,
  in settles byte-identical to sustain, frame-35 readout > 72
  (overshoot), zone ink reaches the dial, gradient
  interpolates, needle:false drops the polygon, ticks sets
  the ring. Stills: frame 0 title + GAUGE only; frame 35
  needle overshot, readout 95 in the redline; frame 80 hero
  settled 86, amber FPS sub-dial overshooting at 260; frame
  149 byte-identical to frame 0. Distinct from `donutChart`
  (shares, no needle/scale) and `countUp` (bare number).
  Demo card + `gauge` composition (150 f) + Prompt Gallery
  entry. Remaining backlog: topoLines (2026-12-22 sweep: 0
  new filed).

### FX (v0.109)
- ~~`constellation`~~ — shipped in v0.109.0 (see Implemented). Original note: network nodes drifting on hash orbits with
  proximity links fading by distance; the plexus background.
  As shipped: `n` (default 64) nodes ride hash-drawn
  elliptical orbits (radius scale `drift` default 30, rate
  `speed` default 0.016 rad/frame, per-node rate/direction,
  0 freezes exactly — packets included) around anchors inset
  4% from the region edges (first stills clipped a hub at the
  left edge); every pair under `linkDist` (default 170) gets
  a hairline at opacity (1-d/linkDist)^1.5 x `linkOpacity`
  (default 0.55), `linkWidth` default 1.2. `r` (default 3)
  base radius, ~1 in 7 nodes a hub at 1.9x with a 3.1x halo;
  `pulse` (default true) runs a bright packet along the
  ~16% of links the hash picks, fading in/out over the trip.
  `colors` hash-picked per node, `color` single ink.
  `mode:'in'` fades in over [at, at + dur] (default dur 36),
  'out' away, 'sustain' holds. Node-asserted: nothing before
  `at`, drained after `out`, n 0 empty, default frame 60 has
  305 lines / 111 circles, sustain drifts, speed 0 static,
  seed re-lays, linkDist 1 links nothing, huge linkDist links
  all 45 pairs at n 10, pulse adds packets, drift 0 pins,
  palette reaches nodes. Stills: frame 0 title + PLEXUS only;
  frame 45 three-colour web mid-drift, hubs haloed; frame 90
  hero settled, amber sub-web running bottom-right; frame
  149 byte-identical to frame 0. Distinct from
  `particleField` (dots, no links) and `flowField`
  (streamlines, no nodes). Demo card + `constellation`
  composition (150 f) + Prompt Gallery entry. Remaining
  backlog: gauge / topoLines (2026-12-21 sweep: 0 new filed).

### FX (v0.108)
- ~~`waveform`~~ — shipped in v0.108.0 (see Implemented). Original note: audio-style bar visualizer: seeded spectrum bars
  bouncing on hash phases, optional mirrored reflection; pairs
  with the sfx score for podcast/voice pieces. As shipped:
  `n` (default 48) rounded bars bounce on two sines per bar at
  hash-drawn frequencies/phases (neighbours never in lockstep);
  `profile` 'bell' (default, centre tall) / 'fall' (low end
  tall) / 'flat' shapes the resting spectrum, `data` (levels
  0..1) drives bars from real levels with the bounce shrunk to
  a breathing modulation. `speed` (default 0.16 rad/frame, 0
  freezes exactly), `mirror` (default 0.35) reflects each bar
  under the baseline at fading opacity, `caps` (default true)
  floats a peak cap at the trailing-24-frame maximum so caps
  hang and fall like a real analyser's peak hold (visible in
  stills as the dotted arc over the bars). `colors` 2+ stops =
  level gradient (quiet blue -> loud pink in the composition),
  `color` single ink. `mode:'in'` ramps the spectrum up over
  [at, at + dur] (default dur 30), 'out' down, 'sustain'
  bounces at full level. Node-asserted: nothing before `at`,
  drained after `out`, n 0 empty, 145 rects at default
  (baseline + 48x3), sustain keeps bouncing, speed 0 static,
  seed re-lays, mirror/caps off leaves 49, data sets count,
  fall/bell profiles tower as named, gradient interpolates.
  Stills: frame 0 title + VOICE only; frame 45 bell spectrum
  mid-bounce with caps arcing over it; frame 90 hero lower,
  teal fall-profile sub-analyser running bottom-right; frame
  149 byte-identical to frame 0. Distinct from `bars` (data
  columns that land and stay) and `waveLine` (one sine
  ribbon). Demo card + `waveform` composition (150 f) +
  Prompt Gallery entry. Remaining backlog: constellation /
  gauge / topoLines (2026-12-20 sweep: 0 new filed).

### Chart (v0.107)
- ~~`donutChart`~~ — shipped in v0.107.0 (see Implemented). Original note: animated donut/pie: segments sweep in on a
  stagger with centre label counting up; the chart gap next to
  `bars` (remotion-bits ships charts as a headline category,
  https://github.com/av/remotion-bits). As shipped: each datum
  ([{ v, k?, c? }], the `bars` shape) owns its share of the
  ring and sweeps clockwise from its slot start, `stagger`
  (default 6) apart, each over `dur` (default 36) on `fn`
  (cubicOut default); the centre number counts up by exactly
  the share that has landed, so it reads the total when the
  last slice settles (mid-window frame 35 of the composition
  reads 75% with two slices still short). `r` (default 180),
  `thick` (default r*0.42; thick = r is a pie), `gap`
  (default 2 degrees), `start` (default -90), `reverse`
  counter-clockwise; outside percent labels slide out as
  slices land, `centerLabel` under the counted total
  (`suffix`/`decimals`), `highlight` pulls one slice out by
  `pull` (default 14), faint `track` ring behind.
  `mode:'out'` drains in reverse stagger, 'sustain' holds.
  Node-asserted: nothing before `at`, drained after `out`,
  empty/non-positive data draws nothing, 4 arcs + percent
  labels + 100% centre at full sweep, partial centre
  mid-window, stagger starts one slice at a time, sustain
  holds, reverse mirrors the sweep, highlight pulls out,
  single datum at gap 0 is a full ring circle. Stills:
  frame 0 title + SHARE only; frame 35 hero at 75% over the
  track ring; frame 80 hero settled 100%, sub-donut at 97%;
  frame 100 both at 100%; frame 149 byte-identical to
  frame 0. Distinct from `bars` (columns, no shares) and
  `rings` (ambient pulses, no data). Demo card +
  `donut-chart` composition (150 f) + Prompt Gallery entry.
  Remaining backlog: waveform / constellation / gauge /
  topoLines (2026-12-19 sweep: 0 new filed).

### FX (v0.106)
- ~~`flowField`~~ — shipped in v0.106.0 (see Implemented). Original note: streamlines through a seeded noise
  angle field: every point holds a direction (value noise over
  hash knots, smoothstep-interpolated, mapped to `curl` full
  turns, default 2) and `n` (default 90) streamlines integrate
  through it `steps` (default 42) x `step` px (default 9) from
  hash-scattered starts — the generative silk-current read of
  @jaev.gallery's "a grid of directions" explainer
  (https://www.instagram.com/reel/De7Fiugjc1O/), corroborated by
  @devtools.en's flow-field-in-30-lines
  (https://www.instagram.com/reel/DY2fP1sjDYe/) and
  @switchlab.ch's curl-noise piece
  (https://www.instagram.com/reel/Dgo2KY-TdrU/). The field
  drifts `speed` noise-units/frame (default 0.0035; 0 freezes
  it exactly) so sustained currents slowly re-route; `scale`
  (default 0.0016) is the noise frequency per px, `angle`
  rotates the whole field, curl 0 makes every line straight
  along it. `mode:'in'` grows each line along its own length
  on a hash stagger, 'out' retracts, 'sustain' holds full.
  Node-asserted: 90 lines at full reveal, steps+1 points each,
  segment = step, mid-window stagger leaves some lines short,
  drift re-routes, speed 0 byte-identical across frames, curl 0
  horizontal / angle-rotated vertical, seed re-lays. Stills:
  frame 0 title + CURRENT only; frame 45 currents grown around
  the word; frame 100 full field + amber sub-band (curl cut
  3.2 -> 2.6 after first stills — the tight band read scribbly);
  frame 149 byte-identical to frame 0. Distinct from
  `particleField` (dots, no field) and `waveLine` (one sine
  ribbon). Demo card + `flow-field` composition (150 f) +
  Prompt Gallery entry. Backlog refilled by the 2026-12-18
  research supplement (below): donutChart / waveform /
  constellation / gauge / topoLines remain.

### FX (v0.105)
- ~~`emitterTrail`~~ — shipped in v0.105.0 (see Implemented). Original note: a particle emitter riding a path: sparks are
  born at a moving producer point (the `pathFly` walk), then age
  in place with drift, shrink and fade over their longevity, so
  the trail is a decaying wake behind the traveller —
  @vishy_visuals' airplane smoke trail (CC Particle Systems II
  producer expression-linked to the plane's position,
  https://www.instagram.com/reel/DcBoru_omgF/). Births are
  frame-pure and fractional (particle k born at at + k/rate,
  at the producer position on that moment — integer birth
  frames clustered sparks once per frame into beads along a
  fast path, caught on the first stills and spread); only
  births inside [at, at + dur] happen, so the wake decays to
  nothing by at + dur + life. `rate` (default 3) births per
  frame, `life` (default 45), `r` (default 6), `spread`
  (default 7) birth jitter, `vx`/`vy` drift, `shrink`
  (default 0.8; negative grows — smoke puffs), `wobble`
  (default 2), `head` (default true) the producer core,
  `colors` the wake palette. Node-asserted: empty before at
  and at at+dur+life, 106 sparks + 2 head circles at frame
  45 (rate 3), wake grows while the producer travels and
  decays after it stops, rate/life scale the count,
  fractional rate emits, oldest sparks smaller and fainter
  than newborns, newborn at the pathFly head, oldest near
  the path start, vy lifts, negative shrink puffs, seed
  re-lays. Stills: frame 0 title + WAKE only; frame 45 plane
  at the head of a continuous three-colour wake; frame 100
  hero wake decayed to the path's end, blue sub-line running;
  frame 149 byte-identical to frame 0. Distinct from `trail`
  (ghost copies of the traveller itself) and from `burst`
  (one explosion, no moving producer). Demo card +
  `emitter-trail` composition (150 f) + Prompt Gallery entry.
  Backlog now empty (2026-12-17 sweep: 0 new filed) — next
  round opens with a research supplement.

### FX (v0.104)
- ~~`particleTunnel`~~ — shipped in v0.104.0 (see Implemented). Original note: particles streaming through a tunnel: dots
  spawn near a vanishing point and rush outward past the camera
  on a perspective scale (small/faint at centre, large/bright at
  the edges), hash-seeded angles and depths looping seamlessly —
  @danzeyss's particle tunnel tutorial
  (https://www.instagram.com/reel/DH3WF85iIJC/). `n` (default
  160) the dot count, `speed` (default 0.009 depth-cycles/frame)
  the rush — each depth phase is frac(hash + frame*speed), so
  the field repeats every 1/speed frames and sign reverses it;
  perspective scale s = 0.1/(1-p+0.1), radius rides s^0.75 (the
  first cut at 0.06/(1-p+0.06) packed 102/160 dots within 80px
  of centre with only 2 past 500px — caught by node probe,
  spread before stills). `streak` (default 1) draws a radial
  motion streak behind each dot, lengthening as it nears;
  `spin` rotates the field; `colors` the palette; `mode`
  in/out/sustain rides the stream density (visible count =
  n * envelope). Node-asserted: 160 circles + 160 streaks at
  full density, identity after one cycle (128 f at speed
  1/128), negative speed reverses, inner (<300px) dots
  outnumber outer >2:1 with edge radii >2x centre radii,
  in/out density envelope, streak 0 dots only. Stills: frame
  0 title + TUNNEL only; frame 40 full rush around the word,
  streaks radial; frame 149 drained, byte-identical to frame
  0. Distinct from `speedLines` (streak lines, no depth scale)
  and from `particleField` (ambient drift, no vanishing
  point). Demo card + `particle-tunnel` composition (150 f) +
  Prompt Gallery entry. Remaining backlog: `emitterTrail`
  (2026-12-16 sweep: 0 new filed).

### Text (v0.103)
- ~~`vegasStroke`~~ — shipped in v0.103.0 (see Implemented). Original note: contour light segments racing around letter
  outlines: the word stands as a faint full outline (opacity
  `base`, default 0.2) and short bright segments travel along
  the glyph contours — SVG text stroke-dasharray whose
  dashoffset advances by frame, duplicated as two wider,
  fainter glow layers (`glow` scales their width, 0 disables)
  under a bright `core`, so the streaks bloom like neon — the
  AE Vegas beat of @mayankg.design's process breakdown
  (https://www.instagram.com/reel/DdlI57FROu-/). `segs`
  (default 3) is how many segment periods fit a size×2.4
  contour run (more = shorter, denser segments), `len`
  (default 0.32) the lit fraction of each period, `speed`
  (default size×0.045) the travel in px/frame, sign flips
  direction, pattern repeats every period/speed frames.
  `mode:'in'` (default) fades only the racing segments in
  over [at, at + dur] (default dur 45) while the base outline
  always stands; 'out' fades the segments away; 'sustain'
  holds them lit. Node-asserted: dash 51.20/108.80 at size
  200 / segs 3 / len 0.32, 4 layers (base + 2 glow + core),
  identity after one period (20 f at speed 8), negative speed
  wraps the other way, segs 6 halves the period, len clamps
  0.95, glow 0 leaves base + core, in/out leave the outline
  standing alone. Stills: frame 0 faint VEGAS outline + gold
  sub-line racing; frame 40 blue neon segments mid-chase;
  frame 149 hero segments gone, outline stands, sub-line
  still racing (sub-line glow cut to 0.55 after first stills —
  small glyphs bloomed blobby at full glow). Distinct from
  `shine` (band across content), `drawOn` (draws once),
  `borderBeam` (rect border) and `marchingAnts` (editor
  dashes). Demo card + `vegas-stroke` composition (150 f) +
  Prompt Gallery entry. Remaining backlog: `particleTunnel` /
  `emitterTrail` (2026-12-15 sweep: 0 new filed).

### FX (v0.102)
- ~~`tileScroll`~~ — shipped in v0.102.0 (see Implemented). Original note: seamless tiling of arbitrary html: the wrapped
  content, authored in tile coordinates (0..tileW, 0..tileH),
  repeats in a grid filling the region and the whole field
  scrolls on `vx`/`vy` px/frame (default vx 2, vy 0), wrapping
  on the tile period so the loop is seamless — the CC RepeTile /
  Motion Tile beat of @adobevideo's seamless ceiling loop
  (https://www.instagram.com/reel/DdcD6qqgVEL/), corroborated by
  @santhosh_graphics' Motion Tile
  (https://www.instagram.com/reel/DNtIyU2WNOp/). `tileW`/`tileH`
  (default 320x180, min 20) is the cell; `mirror` flips alternate
  cells (scaleX/scaleY -1) so edges always match even when the
  tile art does not wrap, and the wrap period doubles to two
  tiles so parity survives the wrap. `mode:'in'` (default) fades
  the field in over [at, at + dur] (default dur 45), eased on
  `fn` (cubicOut default); 'out' fades it out; 'sustain' holds
  it. `x`/`y`/`w`/`h` is the clipped region (cells are positioned
  region-relative — the first stills round double-offset them by
  the region origin and pushed the sub-strip offstage; caught
  and fixed). Node-asserted: 10x11 cells cover 1280x720 at
  200x100 tiles, identity after one tile period (100 f at vx 2 /
  vy 1), negative vx wraps, mirror flips odd columns/rows with a
  two-tile period, in/out envelopes, tileW clamp 20. Stills:
  frame 0 title + strip only; frame 40 mirrored TILE field
  drifting (mirrored glyphs read as the mirror proof) + strip;
  frame 149 hero faded out, strip still scrolling. Distinct from
  `patternField` (a drawn motif, not arbitrary html) and from
  `marquee` (one row, no 2-D tiling). Demo card + `tile-scroll`
  composition (150 f) + Prompt Gallery entry. Remaining
  backlog: `vegasStroke` / `particleTunnel` / `emitterTrail`
  (2026-12-14 sweep: 0 new filed).

### FX (v0.101)
- ~~`foldPlane`~~ — shipped in v0.101.0 (see Implemented). Original note: perspective fold of stacked content: the wrapped
  html is duplicated into `folds` strips (default 6,
  horizontal), alternate strips hinged and rotated in
  perspective (rotateX, translateZ carrying each hinge to the
  previous strip's far edge so the depth zigzags 0, +d, 0, +d
  and the strips actually join) so the picture folds like a
  paper fan / accordion, alternate strips shaded (dark
  `shade`, faint light on facing strips) so the fold reads —
  the CC Power Pin beat of @sebastian_jelic's Motion Tips
  Ep.8 (https://www.instagram.com/reel/DW1-62EESSf/).
  `mode:'in'` (default) folds flat -> folded over [at, at +
  dur] (default dur 45), eased on `fn` (cubicInOut default);
  'out' unfolds back to flat (html passes through untouched);
  'sustain' holds the fold, breathing 78%-100% when `speed` >
  0. `angle` (default 42, clamped 0-80) peak fold — the
  picture compresses to cos(angle), centred in the region;
  `perspective` (default 900), `axis:'y'` vertical strips
  (rotateY; pull perspective far / angle down or narrow
  strips disjoint from near-camera scaling — composition
  sub-panel runs folds 10 / angle 32 / perspective 1500).
  Region `x`/`y`/`w`/`h` confines the fold, html keeps stage
  coordinates; confine to the element with a solid ground or
  shade bands stripe the background. Node-asserted: flat
  pass-through, 6 strips rotateX alternating +-42, strip
  pitch 50*cos(42), hinge depth 0/33.5px, mid-window half
  angle, out mirrors in, sustain still/breathing, axis y
  rotateY x10, angle clamp 80. Stills: frame 0 hero flat +
  sub folded; frame 32 half-folded, FOLD legible; frame 80
  full paper-fan zigzag; frame 149 hero flat again. Distinct
  from `flipIn` (whole element flips, no strips) and from
  `venetianBlinds` (slats reveal, no hinge shading). Demo
  card + `fold-plane` composition (150 f) + Prompt Gallery
  entry. Remaining backlog: `tileScroll` / `vegasStroke` /
  `particleTunnel` / `emitterTrail` (2026-12-13 sweep: 0 new
  filed).

### FX (v0.100)
- ~~`flame`~~ — shipped in v0.100.0 (see Implemented). Original note: abstract fire from bobbing bars: many small rounded
  rectangles of hash-varied heights stand on a baseline, tallest
  and hottest at the centre, each bobbing vertically on its own
  seeded phase with a positional wiggle and a slight lean, a
  paler shorter core layer in front, ember sparks floating up
  on top, and a soft heat glow behind — the construction of
  @dash_nc's "Fire Breakdown"
  (https://www.instagram.com/reel/DXfQRrvD1WN/). `mode:'in'`
  (default) grows the flames up over [at, at + dur] (default
  dur 45), each bar on its own hash-staggered share of the
  envelope, eased on `fn` (cubicOut default); 'out' dies down
  to nothing; 'sustain' burns forever. `x`/`y` is the baseline
  centre, `width`/`height` the flame body (default 420x300),
  `cols` the bar count (default 28; the core adds ~55% more),
  `colors` the heat palette cold to hot (default deep red ->
  orange -> amber -> gold -> pale cream; colour keys to profile
  height + flicker, so the centre burns palest), `sparks` the
  ember count (default 26), `seed`/`speed`/`glow` as usual.
  Node-asserted: no bars before `at`; fully grown 47 rects
  (30 body + 17 core) with centre bar 355.8px vs edges
  88.3/125.6px at height 340, all five heat inks present, core
  palest, 26 embers at frame 80, bobbing changes the picture
  between frames, 'out' dies to zero rects, 'sustain' ignores
  `at`, caller palette (blue flame) rides through. Stills:
  frame 0 title + code line only; frame 55 hero flame burning
  with embers; frame 100 hero + both blue side flames; frame
  149 hero died, sides still burning. First stills read as an
  audio equalizer (bars too thin, height variance too spiky) —
  bars widened to 0.84 slot, hash variance narrowed, lean
  added. Distinct from `particleField` (ambient dots, no flame
  body) and from `noiseGlow` (a glow overlay, no bar
  construction). Demo card + `flame` composition (150 f) +
  Prompt Gallery entry. Remaining backlog: `foldPlane` /
  `tileScroll` / `vegasStroke` / `particleTunnel` /
  `emitterTrail` (2026-12-12 sweep).

### Text (v0.99)
- `dotFill` — a travelling light fills each letter as it
  passes: the word stands in outline from the first frame
  (-webkit-text-stroke over a transparent fill), a glowing dot
  walks a dotted arc above it by arc length (the `pathFly`
  pace), and each letter fills solid, eased over `fill` frames
  (default 9) with a slight scale settle, once the dot passes
  its slot centre — the pass frame is found by binary search
  over the window, so the fill keys to the dot's actual eased
  x, not a stagger guess. `mode:'in'` (default) fills left to
  right over [at, at + dur] (default dur 60, cubicInOut
  default); 'out' is the exact mirror (solid word stands, dot
  walks back right to left, letters drain to outline);
  'sustain' holds the filled word, dot parked at the arc end.
  `pts` is a caller arc; without it the arc bows over the word
  (endpoints above the outer letters, peak `arc` px, default
  size×1.1, above them) and its travelled portion is
  re-stroked bright in the dot's colour. Letters sit in
  uniform slots (advance size×0.66 + `gap`, default gap
  size×0.1), so timing keys to slot centres, not measured
  glyph widths — lowercase lines want a negative `gap`.
  Node-asserted: no solid copy before `at` with the dot parked
  left of the first centre (x 309.4 vs centre 367 at size 150);
  frame 40 (mid-window) exactly three letters touched
  [1, 0.952, 0.443] with the dot over the word centre x 640;
  after the window all six solid, dot past the last centre;
  'out' drains rightmost first and ends on the outline;
  caller `pts` ridden exactly (flat arc cy 200, midpoint
  x 640); a short arc leaves unreached letters outline. Stills:
  frame 0 outline MOTION + solid title + outline sub-line, dots
  parked; frame 40 MO solid, T mid-fill grey, ION outline, dot
  at the arc peak; frame 95 hero solid, sub-line filled to
  'letter' draining in; frame 149 title drained to outline,
  hero + sub-line solid. Source: @salar.aliyani7's reel
  (https://www.instagram.com/reel/DfAThJ5RNpS/). Distinct from
  `cursorReveal` (a mask uncovers hidden content — here the
  letters are visible as outlines from the start and only the
  fill arrives) and from `threadPull` (a thread draws through
  the letters, no per-letter fill). Demo card + `dot-fill`
  composition (150 f) + Prompt Gallery entry. Remaining
  backlog: `flame` / `foldPlane` / `tileScroll` /
  `vegasStroke` (2026-12-11 sweep).

### FX (v0.98)
- `meshWarp` — free-form lattice warp over wrapped HTML: a
  `cols` × `rows` grid of control points (default 5 × 4) each
  carries an offset and the picture bends elastically between
  them — the AE Mesh Warp beat. Offsets hash-seeded on `seed`
  in ±`amp` px (default 36), border pinned, or caller `pts`
  ([dx, dy] px pairs, row-major); smoothstep interpolation
  between points (bilinear creases along lattice lines,
  smoothstep reads elastic). Density spike on stills picked
  the default: 3×3 single mild bulge, 8×6 illegible at amp 36,
  5×4 the elastic read. `mode:'in'` warps in over [at, at+dur]
  on `fn` (cubicOut default), `'out'` unwarps flat,
  `'sustain'` holds; `wobble` breathes each point on its own
  hash phase at `speed` (jelly sustain, map regenerated per
  frame; without wobble the map is static and only the filter
  scale rides the envelope — the bend machinery). Edge falloff
  within `amp` px on both axes; confine the region to the
  element so the lattice spans the ink. Node-asserted: both
  axes displaced, border row mean deviation < half the middle
  row, static map without wobble / per-frame map with wobble,
  caller-pts centre point rides full (R > 250) with corners
  flat and G unmoved, mid-window scale 0.875× settled. Stills:
  frame 0 title warped standing, hero flat; frame 55 hero fully
  elastic; frame 100 sub-line wobbling; frame 149 title flat
  again. Source: @tcastro.motion's Mesh Warp + Bezier Warp
  tutorial (https://www.instagram.com/reel/Dd9Hr7VxjE1/).
  Distinct from `waveWarp` (sine field), `bend` (one parabola),
  `ribbedGlass` (periodic stripes). Demo card + `mesh-warp`
  composition (150 f) + Prompt Gallery entry. Remaining
  backlog: `dotFill` / `flame` / `foldPlane` / `tileScroll`
  (2026-12-10 sweep).

### Transition (v0.97)
- `swipeCover` — a solid band sweeps across the frame, covering
  scene A and revealing scene B behind it — the classic swipe
  transition: the swap happens under the band, so the frame is never
  half-empty. Scene A is clipped to the not-yet-swept side, scene B
  to the swept side, and the band rides `fn` (cubicInOut default)
  over [at, at + dur] (default dur 30). `dir` (default 'right') is
  the travel direction ('left' / 'down' / 'up'). `band` (default
  the stage width/height) is the band width — a full cover at the
  midpoint, the canonical object-swipe; a smaller band is a
  travelling stripe with both scenes visible at once. `color`
  (default '#101014') is the band — it must contrast with both
  scenes or the midpoint reads as nothing (the portalWipe lesson).
  Before `at` it returns `htmlA` untouched; after `at + dur` it
  returns `htmlB`; omit `htmlB` and the band sweeps over A and A
  returns; omit `htmlA` and B is revealed from black. Frame-pure —
  the band position is a pure function of the frame (node-asserted:
  midpoint fully covered with a default band — both scenes clipped
  to the full stage width; early/late frames at the exact
  cubicInOut offsets, 20px at 1/8 and 7/8 of the window; all four
  directions; the stripe form at band 640). Stills verification
  (composition frames, pixel-measured): frame 0 shows coral SWIPE
  on plum (letters x 428–866); frame 32 has the pearl band at
  x 0–1196 with an 83px plum sliver left (cubicInOut(22/45) ≈
  0.467, band edge 1196.3 — the exact full cover falls between
  frames 32 and 33); frame 80 has the gold stripe exactly at
  x 320–959 with teal COVER left and dark STRIPE right; frame 130
  is full pearl, top to bottom; frame 149 lands on the title scene
  (pearl 'swipeCover' + 'one band, two scenes' + code line). The
  code line is part of each scene, so it wipes with its scene —
  at frame 80 it reads cut at the band edge, which is the honest
  scene-swap behaviour, not a defect. Source: @ginyboi's
  "top 5 transitions for motion designers"
  (https://www.instagram.com/reel/DZP70jtxGOL/ — Swipe Transition
  #5: an object swipes across the camera to cover and reveal the
  next scene). Distinct from `wipeReveal` (a mask sweep over one
  content — no cover object, no scene swap), from `portalWipe` (a
  disc, not a band), from `venetianBlinds` (N slats, no solid cover)
  and from `mosaic` (tiles flip, no travelling band). Demo card
  (hero swipe + gold stripe sweep back) + `swipe-cover` composition
  (150 f, plum SWIPE covered rightward by a pearl band into teal
  COVER 10–55, a gold 640px stripe sweeping back leftward to STRIPE
  60–100, the stage closing downward onto the title 110–150) +
  Prompt Gallery entry. With this, the remaining backlog is
  `meshWarp` / `dotFill` (2026-12-09 sweep).

### FX (v0.96)
- `borderBeam` — a luminous gradient segment travelling around a
  rounded-rect border, with a fading trail and a soft outer glow —
  the "thinking" / premium-button look: the beam orbits the
  perimeter forever at a steady angular speed, so a button or input
  pill always looks alive without any state change. The beam is a
  conic-gradient masked to the border ring (the Magic UI BorderBeam
  mechanism): the div carries padding = `border` and its background
  is the gradient; two mask layers (content-box + border-box,
  composite exclude) leave only the padding ring visible, so the
  gradient shows as a border; `box-sizing:border-box` keeps the
  ring inside the region's edge, so the beam traces exactly the
  pill it wraps. The gradient's `from` angle advances by `speed`
  deg/frame (default 2 — one full orbit in 180 frames at 30 fps),
  the segment spanning [`ang`, `ang + trail`] with the palette
  spread from 0.2·trail to 0.8·trail (bright head near the leading
  edge) and a short falloff ahead of the head so the leading edge
  is soft. `mode:'orbit'` (default) orbits forever (`at`/`dur`
  ignored); `mode:'in'` fades the beam in over the window, eased on
  `fn` (cubicOut default); `mode:'out'` fades it out;
  `mode:'sustain'` parks the beam at a fixed angle (`from`,
  `at`/`dur` ignored). `trail` (default 90, clamped to 330 so the
  falloff stop never passes 360°) is the beam's arc length in
  degrees; `colors` is the gradient palette across the beam
  (`color` is the single-colour default); `border` (default 2) is
  the beam thickness in px; `r` (default 24) the corner radius;
  `glow` (default true) adds a blurred copy of the beam behind it
  (`glowBlur` default 12, `glowOpacity` default 0.55); `reverse`
  orbits counter-clockwise. Frame-pure — the angle is a pure
  function of the frame (node-asserted: exactly periodic over one
  orbit, 180 frames at speed 2), no assets, no state. Stills
  verification (composition frames): the beam rides the border at
  0° (top) / 60° (top-right) / 150° (bottom) / 260° (left) across
  frames 0 / 30 / 75 / 130; the 'out' title beam is nearly gone at
  frame 130 (opacity ≈ 0.125) and the 'in' Subscribe beam is fully
  in. Fixed during verification: the demo card first passed
  `w:560, h:260` (the stage) alongside the pill rect — duplicate
  keys, so the beam rendered 560×260 instead of tracing the pill;
  `w`/`h` are the region itself, the stage is never passed.
  Source: @aicoffeechat's Threads post
  (https://www.threads.com/@aicoffeechat/post/Dac2Rz9ilFx — a
  "Thinking..." input pill wearing a continuously shifting
  multicolor gradient border, plus a hover glow on a Subscribe
  button; the filed form is the travelling-beam version of that
  look). Distinct from `marchingAnts` (discrete dashes marching,
  no glow, no gradient) and from `hueCycle` (hue-rotates the
  content, not a border beam). Demo card (hero "Thinking..." pill
  orbiting + Subscribe pill fading in) + `border-beam` composition
  (150 f, dark ground #141118, multicolor hero beam, gold/coral
  Subscribe beam fading in 60–100, pearl/gold title beam fading
  out 110–150) + Prompt Gallery entry. With this, the backlog is
  empty again.

### Text (v0.95)
- `particleAssemble` — a particle swarm that condenses into a word:
  hundreds of hash-seeded particles flow in from a polar scatter
  around the text centre and land dot by dot into the target
  silhouette (a text mask), each riding an eased path on its own
  hash-staggered window inside [at, at + dur], so the logo condenses
  out of a swarm instead of fading in. Two layers crossfade at the
  landing: the flying layer is unclipped, so the swarm is visible
  mid-flight, and fades out over the last quarter of each particle's
  flight, while the settled layer — the same circles at their slots,
  clipped by the text mask (the dotText pattern) — fades in, so only
  slots inside the letterforms ever show and the word materialises
  dot by dot. `mode:'in'` (default) assembles over the window
  (default dur 45), eased on `fn` (cubicOut default); `mode:'out'`
  disperses a standing swarm back to scatter; `mode:'sustain'` holds
  the assembled word permanently (`at`/`dur` ignored). `n` (default
  300) caps the particle count; `seed` (default 1) lays out the
  scatter and the slot jitter; `shape` (default 'dot') picks the
  particle ('dot' | 'square' | 'diamond'); `spread` (default
  min(w,h)/2) is the scatter radius; `fly` (default dur×0.55) is
  each particle's flight length in frames; `colors` is a
  per-particle palette cycling by index (`color` is the
  single-colour default). The settled layer's mask id is folded
  from everything the mask depends on, so two assembles never share
  a mask. Fixed during verification: square/diamond particles at
  the dot radius tiled the plane (full side 2r) and the sub-line
  read as solid gold text — squares and diamonds now render at
  0.75r so the grid gaps stay visible; and the small title at n 90
  had only 2 rows of dots and read as a barcode — n raised to 220
  (4 rows) so it reads as a halftone word. Source: the Blender logo
  reveal (https://www.instagram.com/reel/DLzquOwKMBE/ — thousands
  of small objects in four material passes flowing and assembling
  to form a stylised dark logo shape). Distinct from `assembleText`
  (whole letters fly in, no particle swarm), from `particleField`
  (ambient dots that never converge) and from `burst` (particles
  fly outward, never assemble). Demo card (hero 'SWARM' assembling
  in + square-particle sub-line on a later window) +
  `particle-assemble` composition (150 f, dark ground #141118,
  four-colour particles: 'ASSEMBLE' assembles 10–70, sub-line
  70–110, title disperses 110–150) + Prompt Gallery entry. With
  this, the remaining backlog is `borderBeam` (2026-12-06 sweep).

### Text (v0.94)
- `threadPull` — a thread that pulls through cursive letterforms: a
  single thread draws the word stroke by stroke, its glowing head
  leading, the finished letters trailing behind it — playable
  forward and in reverse. The thread runs a smoothed stitch line
  (midpoint-quadratics, the `textOnPath` smoother) through the
  letters' centres, dipping below the baseline between letters like
  a cursive under-stroke, and each letter fades/scales in (0.8 → 1,
  rising 8px) as the head passes its left edge, tilted with the
  local wave slope (the head's x is monotone, so reveal keys off
  head.x). `mode:'in'` (default) pulls the thread in over the
  window, eased on `fn` (cubicOut default); `mode:'out'` retracts
  it, letters vanishing in reverse; `mode:'sustain'` holds the
  finished word permanently (`at`/`dur` ignored). `flow` (default
  size×0.1) is the baseline wave amplitude in px, `dip` (default
  size×0.28) how far the thread dips below the baseline between
  letters, `gap` (default 0) extra tracking in px. `thread`
  (default '#E8B84B', gold) is the thread colour, `threadWidth`
  (default 3) its stroke width; `w`/`h` is the stage the thread SVG
  covers (default 1280×720 — pass the demo card's 560×260 there).
  The thread passes through the letters' middles, not along their
  true glyph strokes — the read is a stitch, not a handwriting
  trace. No script font is vendored: `fontFamily` defaults to a
  cursive stack and falls back to the platform default where no
  script face is installed (this VM has none, so the stills render
  in a serif fallback — the mechanism, not the face, is what's
  verified). The thread is drawn under the letters, the head bead
  (halo + core) on top, so the stitch shows in the gaps and dips
  while the letters sit on it. The dash rides
  `pathLength="1000"`, so the reveal is an exact fraction of the
  true path length — a px-based dash left a 2px gold speck at the
  title's end point on the frame-149 still (the toFixed(1) rounding
  of the path), caught and fixed this round. Source:
  @sheikhsohel.in's "Thread Pulling Text Animation"
  (https://www.instagram.com/reel/DXrOj7XCbGX/ — a golden thread
  pulled to form 'elise' on a purple ground, forward and reverse).
  Distinct from `drawOn` (an arbitrary polyline with no letterform
  path and no leading head) and from `textOnPath` (letters
  statically placed on a path, no drawing). Demo card (hero 'elise'
  pulling in + sub-line on a later window) + `thread-pull`
  composition (150 f, purple ground #4A2B6B, gold thread, cream
  letters: 'elise' pulls in 10–55, sub-line 60–100, title retracts
  110–150) + Prompt Gallery entry. With this, the remaining backlog
  is `borderBeam` (2026-12-06 sweep).

### Text (v0.93)
- `letterSquash` — per-letter squash & stretch wave over a typeset
  string: each glyph scales x/y in opposition as a travelling wave
  passes (squash one way, stretch the other, volume-preserving
  like classic squash & stretch), so the word itself flexes instead
  of the whole element deforming at once. The wave rides the same
  field convention as waveText (phase = 2π·i/wl − frame·speed):
  `axis:'y'` (default) squashes vertically — sy = 1 + amp·sin(phase),
  sx = 1/sy — anchored at the bottom of the glyph's line box
  (transform-origin 50% 100%, below the baseline, so the baseline
  drifts a little as the glyph flexes: ≈ ±14px at amp 0.35 / size
  120, measured on the composition stills — A rests at ink top 291 /
  bottom 377, stretches to 247 / 363, squashes to 332 / 388; the
  read is a bounce, not a pin); `axis:'x'` squashes horizontally
  instead (sx = 1 + amp·sin, sy = 1/sx, origin 50% 50%). `amp`
  (default 0.3, clamped to 0.6) is the peak fractional squash;
  sx·sy = 1 at every letter, every frame (node-asserted, within
  0.002). `wl` (default 6) is the letters per wave, `speed`
  (default 0.12) the phase advance in rad/frame. `gap` (default 0)
  is extra tracking in px between letters — a squashed letter
  widens to 1/(1−amp) of its advance, so without breathing room it
  collides with its neighbours (caught on the first stills: at amp
  0.35 the hero's A overlapped both neighbours; gap ≈ size×0.12
  clears it). Sustained and looping, no window. Source: Max
  Phillips' "Super Duper Quick Tip" text-animation reel
  (https://www.instagram.com/reel/DVhGwItiG43/ — per-letter squash
  & stretch via Illustrator Envelope Distort warp on letter paths).
  Distinct from `squash` (one deformation for the whole element),
  from `textWarp` (a position/rotation field, no per-glyph scale)
  and from `waveText` (per-letter drift, no scale change). Demo card
  (hero word flexing + sub-line on a gentler wave) +
  `letter-squash` composition (150 f, coral hero at amp 0.35 / wl 4,
  cream sub-line at amp 0.2 / wl 6, cream title squashing on axis
  'x' at amp 0.2 / wl 5) + Prompt Gallery entry. With this, the
  remaining backlog is `threadPull` / `particleAssemble`
  (2026-12-05 sweep).

### FX (v0.92)
- `bend` — arc-bend displacement over wrapped HTML: the whole
  picture curves into an arc (a parabolic displacement field, the
  Alight Motion Bend tool), so a straight banner smiles or frowns —
  the static-arc cousin of `waveWarp`'s travelling sine and
  `fisheye`'s radial bulge, built on the same feDisplacementMap
  PNG-map machinery (a pure-TS encoder, no assets; the map is static
  per geometry, like fisheye, so only the filter's `scale` rides the
  envelope). `mode:'in'` (default) bends the picture in over the
  window, eased on `fn` (cubicOut default); `mode:'out'` unbends it
  back to flat; `mode:'sustain'` holds the full arc permanently
  (`at`/`dur` ignored). `axis:'x'` (default) bends along the
  horizontal axis — positive `amp` lifts the ends (a smile ∪),
  negative `amp` droops them (a frown ∩); `axis:'y'` bends along
  the vertical axis, displacing horizontally (positive `amp` pulls
  the top/bottom ends left). `amp` (default 24) is the peak bend in
  px at the arc ends. The displacement fades to zero within `amp` px
  of the region's edges along the displacement axis, so no
  transparent sliver is ever sampled from outside the region. The
  visual direction is the opposite of the field's sign —
  feDisplacementMap samples the source at +scale·(C−0.5), so the
  map's positive lobe pulls content toward −y — and the docs describe
  the verified visual. Research spike (node, decoded PNG map): the
  parabola reads 128 at the centre column and 255 at both ends, the
  quarter columns at ~0.25 of full, R flat for axis 'x' (and the
  mirror for axis 'y'); full scale is amp·s0 ≈ 47.4 at amp 24,
  mid-window 0.875× settled (cubicOut at p=0.5); +amp / −amp share
  one map with opposite scales. Stills verification (composition
  frames, ink centroids): amp +40 lifts the hero's end thirds ~16px
  while the middle moves ~2px; amp −32 drops the sub-line's end
  thirds ~12px. Composing note: confine the region to the element —
  the parabola is flat at its centre, so a centred element in a
  full-stage region barely bends (caught on the first stills: the
  hero looked unbent at amount 1); make the region tight on the bend
  axis and expand it by `amp` on the displacement axis so the edge
  falloff stays at 1 across the ink and the bent ends are never
  clipped; and lay the wrapped html out with positioned divs, not
  inset:0 flex (inset:0 lays out against the region box, so the text
  lands outside the region and clips away — the first stills round
  lost the title this way). Source: @yune75's Alight Motion
  techniques reel (https://www.facebook.com/reel/969024968876400/ —
  a red fish bent with the Bend tool). Distinct from `waveWarp` (a
  travelling wave, no standing arc), from `textWarp` (text-only arch)
  and from `fisheye` (a radial lens, not a one-axis arc). Demo card
  (hero word smiling in + sub-line frowning) + `bend` composition
  (150 f, coral hero bends in 10–55 at amp 40, cream sub-line bends
  60–100 at amp −32, title unbends out 110–150 on axis 'y') + Prompt
  Gallery entry. With this, the remaining backlog is `letterSquash`
  / `threadPull` (2026-12-04 sweep).

### Interface (v0.91)
- `pillSlide` — a tab pill that slides between slots and stretches
  while it travels, because its leading and trailing edges ride two
  different damped springs: the front edge on `omegaF` (default 19),
  the back edge on `omegaB` (default 11), so the pill elongates
  mid-transit and snaps back to its rest width as the slow edge
  catches up (the "Two springs, not one" mechanism). `x0` / `x1`
  are the pill centre positions at rest, `y` its centre line, `w`
  (default 72) the rest width, `h` (default 36) the height (the
  pill is fully rounded, radius h/2). Before `at` the pill rests at
  `x0`, after `at + dur` (default 30) it rests exactly at `x1`
  (both edges settled by then); `zeta` (default 0.7) is the shared
  damping ratio (a little overshoot, the snap-into-place read).
  Both edges use the library's analytic `spring()` (frame-pure,
  deterministic — the same closed form `pop` / `springSheet`
  ride), so the pill is a pure function of the frame. Research
  spike (node, closed-form damped-spring response): with the
  defaults the stretch peaks at 0.36× travel on frame 4 and both
  edges settle under 1% by frame 16 — a 160px hop stretches ~58px
  mid-flight. Direction-agnostic: the leading edge is whichever
  edge travels first, so a leftward slide stretches left. A drawn
  overlay (no wrapped html), like `cursor` and `rings`. Source:
  @ui_motion_prompts' "Tab Bar - Under the Hood"
  (https://www.instagram.com/reel/DfqnvAxSEZD/ — front ω₀ 19 vs
  back ω₀ 11, Rigid +0px / Stretchy +147px / Gummy +280px
  presets), corroborated by @sagarsolves' Tab Switcher Motion tip
  (https://www.instagram.com/reel/Df8mCv3yRSr/) and
  @instagramsandeep's "Liquid Pill Nav"
  (https://www.threads.com/@instagramsandeep/post/DfQ-_-fid4n).
  Distinct from `travel` (a rigid A→B glide, no deformation),
  from `springSheet` (a sheet that springs open, not a pill that
  stretches in transit) and from `gooey` (blobs that fuse, no
  directed travel). Demo card (pill hopping between three tab
  slots, stretching mid-hop) + `pillslide` composition (150 f,
  pill hopping Overview → Analytics → Reports and back, the 450px
  return hop stretching to ~333px wide at its peak) + Prompt
  Gallery entry. With this, the remaining backlog is `bend`.

### FX (v0.90)
- `pixelate` — retro pixelation resolve over wrapped HTML: the
  content is rendered as chunky square pixels that refine to sharp
  (or the reverse), via the classic SVG pixelate filter — a 2×2
  feFlood sample at the centre of each cell, tiled over the frame
  with feTile, composited with the source (operator="in" keeps only
  the sample points), then dilated with feMorphology to fill each
  cell with its sample's colour (the Taylor Hunt recipe).
  `mode:'in'` (default) resolves chunky → sharp over the window,
  eased on `fn` (cubicOut default); `mode:'out'` pixelates sharp →
  chunky; `mode:'sustain'` holds a fixed pixel size of `size`
  permanently (`at`/`dur` ignored). `size` (default 24) is the chunky
  pixel size in px at full amount. The size is quantised to whole px
  per frame, so the refinement steps down in visible stairs — the
  retro read, not a bug. The filter id carries the pixel size, so two
  pixelates at different sizes never share one definition (the
  fisheye lesson); at size 1 the filter is the identity, so the html
  passes through untouched. Before `at` an 'in' pixelate shows the
  fully pixelated content and after `at + dur` it passes the html
  through untouched, so the resolve always completes; 'out' is the
  exact mirror. Research spike (headless Chrome stills, sizes
  32/24/16/8/4): 32px is abstract bars, 16px the legible chunky read,
  4px nearly sharp — defaults from the spike. Caveats: the sample is
  a single 2×2 point per cell, so thin strokes can drop out at large
  sizes (caught on the composition still: the closing SHARP at size
  28 was two bars, dropped to 20 after the still caught it); like
  every SVG-filter primitive the first filtered frame flips text
  antialiasing from subpixel to grayscale; Safari does not support
  this filter recipe (Fancy Components). Source: @type01's "FAST CAR"
  pixelated kinetic type
  (https://www.instagram.com/p/DHIvkg-MsV8/ — text morphs from
  distorted blue stripes into pixelated block letters), corroborated
  by Fancy Components' Pixelate SVG Filter
  (https://www.fancycomponents.dev/docs/components/filter/pixelate-svg-filter)
  and the Hacker News "Pixelating Live with SVG" thread
  (https://news.ycombinator.com/item?id=38752693). Distinct from
  `mosaic` (tiles flip A→B, no pixelation), from `pixelDissolve`
  (cells flip away, no refinement) and from `dotText` (a dot field,
  not square pixels). Demo card (hero word resolving in + sub-line
  pixelating out) + `pixelate` composition (150 f, coral PIXEL
  resolving 10–55 from 32px blocks, blue sub-line resolving 60–100,
  teal SHARP pixelating out 110–145 to 20px blocks) + Prompt Gallery
  entry. With this, the backlog is empty again.

### Reveal (v0.89)
- `cursorReveal` — cursor-driven progressive reveal: the wrapped
  content is hidden, and a brush of radius `r` (default 48) travels
  the keyframed polyline `pts` over `dur` on the same arc-length walk
  as `pathFly` — a subject placed with `pathFly` on the same
  pts/at/dur rides exactly at the head of the revealed trail —
  uncovering the content only where it has passed, the revealed region
  persisting (an SVG mask: a white stroked path of the travelled
  portion, round caps/joins, over a black field, applied with
  `mask:url(#id)`, the `portalWipe` bloom-clip pattern). Before `at`
  it returns '' and after `at + dur` it passes the html through
  untouched, so the reveal always completes. `cursor` (default true)
  draws the same arrow SVG as `cursor` at the head of the trail. A
  single point is a disc growing in place. `w`/`h` is the stage the
  mask covers (default 1280×720 — pass the demo card's 560×260 there).
  The mask id carries the geometry, the brush, and the window, so two
  reveals that differ in anything affecting the mask at a given frame
  never share one definition (the fisheye lesson). Source: Editory's
  cursor-reveal text animation
  (https://www.instagram.com/reel/DaSmOkXDHUb/ — a stroke-only
  rectangle swapped for a solid fill and set as an alpha matte, so the
  text appears only where the cursor passes; framed as the retention
  hack top creators use), corroborated by the track-matte reveal
  tradition (Skillshare / Noble Desktop / Medium AE track-matte
  tutorials). Distinct from `spotlight` (a dimmed stage with a lit
  hole that travels — nothing is ever revealed and kept), from
  `maskReveal` (one growing blob hole from a fixed centre) and from
  `iris` (a growing circle, no path, no persistence along a trail).
  Demo card (hero word revealed by a cursor sweeping a five-point
  path) + `cursorreveal` composition (150 f, coral REVEAL revealed
  10–55 by a wide brush, blue sub-line revealed 60–100, teal AGAIN
  re-revealed 110–145 by a small zigzag brush) + Prompt Gallery entry.
  With this, the backlog is empty again.

### FX (v0.88)
- `hudTrack` — HUD tracking overlay: corner brackets + a live label
  riding a keyframed path, the "Tracking Effect" panel of Magnific's
  "Motion Trends with move"
  (https://www.instagram.com/p/DfVKp0uiK8P/ — HUD corner brackets +
  a label that follows a subject across the frame). `mode:'track'`
  (default) follows `pts` ([[x, y], ...]) over `dur` on the same
  arc-length walk as `pathFly` — a subject placed with `pathFly` on
  the same pts/at/dur stays exactly inside the brackets — drawing a
  dotted trace of the travelled path behind the box (the
  @shcreativedept "Trace Overlays" beat: red tracking boxes +
  dotted trace paths + coordinate readouts) and a live `x,y` readout
  in the label, then holds locked on the last point after the window.
  `mode:'lock'` snaps the brackets onto the first point at `at`
  with a pop (1.25 → 1 over 8 frames) and a blinking reticle (the
  velements HUD beat: "the reticle blinks locked") that settles
  solid after `dur` (default 24), the label gaining a '· LOCKED'
  tag. `w`/`h` is the tracked box (default 180×120), `label` the
  status text (default 'TRACK 01'), `color` the HUD colour (default
  '#3FB6FF'), `bracket` the corner-arm length in px (default 22),
  `weight` the line thickness in px (default 3), `blink` the lock
  blink period in frames (default 12), `jitter` the seeded tracking
  wobble in px (default 1 — the runcomfy HUD node's seeded
  jitter/flicker; 0 pins the box exactly on the path). The box
  carries a faint full-rect outline and a centre crosshair (the OVN
  Trace / Tracery 2 look: corner-bracket focus rectangles +
  crosshairs); the label sits above the box, or below it when the
  box rides too close to the top edge. No wrapped html: a drawn
  overlay, like `cursor` and `rings`. Before `at` it returns ''.
  Distinct from `cursor` (a mouse pointer on a path, no
  brackets/trace/telemetry) and from `rings` (ambient rings around
  a fixed point, no tracking). Corroborated 2026-11-26 by
  @mehulsen.in's glowing HUD circle tracked onto a moving watch
  (https://www.instagram.com/reel/DSKdaS_iIbl/), @oblivixn.studios'
  OVN Trace auto colour-tracking HUD
  (https://www.instagram.com/reel/DaaKN6piKkT/), @shcreativedept's
  "Trace Overlays" (https://www.instagram.com/reel/DUleg-NkW1K/),
  @lottie.files' Heatmap HUD plugin
  (https://www.instagram.com/p/DeJ2T8Xj9oz/), @brokemypencils'
  motion-analysis tracker
  (https://www.instagram.com/reel/DboVYecugbU/) and aescripts'
  Tracery 2 (https://www.facebook.com/reel/1029709906624353/).
  Demo card (dot travelling a 3-point path, cyan brackets + trace +
  live readout riding it) + `hudtrack` composition (150 f, coral
  dot tracked 10–55 with a dotted trace, teal square tracked 60–100
  in amber, title locked on 110–134 with the blinking reticle) +
  Prompt Gallery entry. With this, the backlog is empty again.

### FX (v0.87)
- `hueCycle` — CSS hue-rotate colour cycle over wrapped HTML: the
  "Value Change" panel of LottieFiles' "12 Principles of UI in
  Motion" (a multicolour ring cycling through hues). A single
  `filter: hue-rotate()` on the wrapper div — no copies, no SVG
  filter, the cheapest FX primitive in the library. `mode:'in'`
  (default) rotates the hue from `from` (default 0) to `to`
  (default 360 — a full turn through the spectrum, landing back on
  the original colours) over the window, eased on `fn` (cubicOut
  default); `mode:'out'` unwinds a standing rotation back to
  `from`; `mode:'sustain'` holds a fixed hue offset of `to`
  permanently (`at`/`dur` ignored); `mode:'cycle'` rotates the hue
  forever at `speed` deg/frame (default 2 — one full turn in 180
  frames at 30 fps) from `from` (`at`/`dur` ignored). The angle is
  normalised to [0, 360), so a 0° / 360° result passes the html
  through untouched — a full turn is the identity, which is why an
  'in' sweep with the default `to` ends exactly where it started.
  Hue is circular, so the effect reads on any coloured content and
  does nothing visible on pure greys — that is the honest limit,
  not a bug: cycle a coloured word or a rainbow ring, not a
  monochrome title (caught on the composition stills: the
  sub-line was cream #FBF6EC and its 180° shift was invisible, so
  it is now blue #3FB6FF). Source: LottieFiles' "12 Principles of
  UI in Motion" (https://www.instagram.com/p/DQRfo65j3nm/).
  Distinct from `chroma` (splits the RGB channels apart, no hue
  rotation) and from `frost` (a blur, no colour change). Demo card
  (rainbow ring cycling + hero word sweeping + sub-line shifting
  to 180°) + `huecycle` composition (150 f, coral hero sweeps the
  full spectrum 10–55 and lands back on coral, rainbow ring cycles
  all film at speed 2, blue sub-line shifts to orange 60–100) +
  Prompt Gallery entry. With this, the remaining backlog is
  `hudTrack`.

### FX (v0.86)
- `radialBlur` — CC Radial Blur (zoom) over wrapped HTML: the
  content is repeated as `copies` (default 16) copies scaled about
  the focal point (`cx`/`cy`, default the region centre), each
  fainter than the last — copy i sits at `decay`^i opacity
  (`decay` default 0.75) — with the sharp original drawn last on
  top, so the streaks radiate outward from the point while the
  centre stays sharp: the zoom-blur burst of @sonduckfilm's Cine
  Techniques reel (CC Radial Blur, amount animated by
  expression). The fake is the echo trick with scaling instead of
  translation, and the Photoshop recipe is the same stack
  (duplicate layers, Radial Blur Zoom, mask the centre sharp,
  falling opacity). `mode:'in'` (default) bursts the blur in over
  the window, eased on `fn` (cubicOut default); `mode:'out'`
  collapses a standing blur back to sharp; `mode:'sustain'` holds
  the full blur permanently (`at`/`dur` ignored). `maxScale`
  (default 1.45) is the outermost copy's scale at full amount.
  Copy i sits at scale 1 + (i/copies)·(maxScale−1)·amt about the
  focal point — the displacement of a pixel grows with its
  distance from the centre, which is what makes the streaks radial
  instead of uniform (near the centre the copies nearly coincide,
  so the focal point stays readable). The copies may paint outside
  the region (no clipping — the streaks radiate outward).
  Research spike (the backlog entry's open question — the copy
  count / opacity falloff that reads as blur rather than discrete
  ghosts), two stills: round 1 at decay 0.6, maxScale 1.45 — 6
  copies shows discrete ghost outlines on the word's edge, 12
  reads as streaks with faint stepping, 24 is a smooth continuous
  blur; round 2 — 16 copies at decay 0.75 is smooth with longer,
  brighter streaks, indistinguishable from 24 at the same decay,
  while 24 at decay 0.6 is shorter and softer; defaults are the
  round-2 winner (copies 16, decay 0.75, maxScale 1.45). Source:
  @sonduckfilm's Cine Techniques
  (https://www.instagram.com/reel/DcOm2jGTkHP/), corroborated
  2026-11-28 by @the.motionmagic's CC RADIAL FAST BLUR zoom-burst
  transition (https://www.instagram.com/reel/Df4uZhQqCqo/),
  @jamovfx's "easy impact zoom"
  (https://www.instagram.com/reel/DZNO9NluV50/), @themotionpulse's
  F1 radial shutter blur
  (https://www.instagram.com/reel/DVoWS7cE5VB/) and the Photoshop
  zoom-blur recipe (@gfx.flexart
  https://www.instagram.com/reel/DdsqvuBs46M/, @hasan.nerabi
  https://www.facebook.com/reel/1488956469642681/). Distinct from
  `echo` (copies translate, no scaling), from `smear` (ghosts
  along a motion path) and from `frost` (a uniform blur, no radial
  direction). Demo card (hero word bursting in + sub-line with a
  gentler burst) + `radialblur` composition (150 f, coral hero
  bursts in 10–55 from one focal point, cream sub-line bursts
  60–100, the title sharpens out of its standing blur 110–150) +
  Prompt Gallery entry. With this, the remaining backlog is
  `hueCycle` / `hudTrack`.

### FX (v0.85)
- `gooey` — liquid blobs that melt into one mass: N circles inside a
  region, passed through one SVG filter — feGaussianBlur softens
  every edge into an alpha ramp, then feColorMatrix snaps the alpha
  back through a steep threshold (alpha row `0 0 0 k -b`, the cut at
  b/k) — so where two halos overlap their alpha adds up past the cut
  and the gap fills with a curved neck instead of two outlines.
  `mode:'merge'` (default) pulls the blobs from a spread ring into
  one fused mass over the window, eased on `fn` (cubicOut default),
  and the fused mass keeps breathing on a slow sin wobble so it stays
  alive after the window; `mode:'split'` is the exact mirror;
  `mode:'orbit'` circles the blobs forever at hash-varied speeds and
  directions, merging and splitting as they pass (`at`/`dur`
  ignored). `blobs` (default 5) is the blob count, `r` (default 46)
  the base radius in px, `spread` (default 150) the ring radius the
  blobs start on, `blur` (default 12) the Gaussian stdDeviation in
  px, `k` (default 20) the threshold steepness and `b` (default 9)
  its offset — the alpha cut sits at b/k, so b ≈ k/2 keeps blobs at
  their drawn size. `speed` (default 0.02) is the orbit angular
  speed in rad/frame, `seed` (default 1) the deterministic layout
  seed. `color` (default '#FF6B81') is the blob colour, `colors` a
  per-blob palette. `cx`/`cy` is the cluster centre (default the
  region centre); `x`/`y`/`w`/`h` confines the cluster to a region
  (default the whole stage). The filter id is derived from blur/k/b
  only — the filter never changes with the frame, so same knobs
  share one filter; `blur` 0 skips the filter and returns plain
  circles. Source: @sonduckfilm's liquid morphing
  (https://www.instagram.com/reel/DeNAowePvi7/), corroborated
  2026-11-27 by Animation Patterns' gooey-blob construction
  (https://animationpatterns.art/animations/gooey-blob-construction/),
  Miguel de Mora's Liquid Spheres
  (https://www.mdemora.com/writing/liquid-spheres-svgs), sunsided's
  Gooey (https://sunsided.github.io/web-visual-fx/gooey) and Hamza
  Syrage's Gooey Cursor
  (https://hamza-syrage-portfolio.vercel.app/labs/gooey-cursor).
  Distinct from `liquidMetal` (WebGL raymarched chrome) and from
  `particleField` (dots that never fuse). Demo card (hero cluster
  merging in + small orbiting cluster) + `gooey` composition (150 f,
  coral hero merges 10–55, teal/cream orbit cluster lower-left all
  film, small coral cluster splits top-right 110–150) + Prompt
  Gallery entry. With this, the remaining backlog is `radialBlur` /
  `hueCycle` / `hudTrack`.

### FX (v0.84)
- `ribbedGlass` — ribbed / fluted-glass displacement over wrapped
  HTML: the picture refracts as if seen through reeded glass, a
  periodic stripe field — the square-ish-profile cousin of
  waveWarp's sine. The displacement is a triangle wave over the
  position inside each rib (rises linearly across the rib, falls
  back, sharp crease at each rib boundary — the flute's edge);
  `soft` blends the triangle toward a sine (1 = fully soft).
  `mode:'in'` (default) ribs the picture in over the window, eased
  on `fn` (cubicOut default); `mode:'out'` unribs it back to flat;
  `mode:'sustain'` holds the full ribbed look permanently
  (`at`/`dur` ignored). `axis:'x'` (default) is vertical ribs
  displacing horizontally — the classic reeded look; `axis:'y'`
  horizontal ribs displacing vertically. `spacing` (default 24)
  is the rib pitch in px; `amp` (default 24) the peak displacement
  in px; `scroll` (default 0) slides the ribs along their axis in
  px per frame — the animated-stripe look of the
  @dsouzanirmala.in tutorial — and the scroll offset is wrapped to
  [0, spacing), so the map is exactly periodic in the frame. The
  displacement fades to zero within `amp` px of the region's edges
  along the displacement axis, so no transparent sliver is ever
  sampled from outside the region. `x`/`y`/`w`/`h` confines the
  warp to a region (default the whole stage) while the wrapped
  html keeps its stage coordinates. The warp is a true continuous
  displacement (output pixels sample the source along a
  triangle-wave field), driven by an SVG feDisplacementMap whose
  map is a procedurally generated PNG (the fisheye encoder — RGB8,
  filter 0 per row, DEFLATE stored blocks, no assets, no
  dependencies); the map carries the scroll offset, so it
  regenerates per frame (cached per geometry + offset) while the
  amplitude rides the filter's `scale` attribute. The filter id
  carries geometry, rib profile, scroll offset AND scale, so two
  ribbedGlass calls with the same geometry but different amounts
  or offsets never share one filter (the fisheye lesson,
  extended). Built standalone, not as a `shape:'ribbed'` variant
  of waveWarp: the map profile, the knobs (spacing / soft /
  scroll) and the rib-axis semantics differ, and the shared piece
  — the PNG encoder and the filter-id discipline — is reused
  as-is. Source: @sonduckfilm's Cine Techniques Glass Map
  (https://www.instagram.com/reel/DcOm2jGTkHP/ — a white solid
  with repeated thin vertical lines as a Displacement Map),
  corroborated 2026-11-26 by @dsouzanirmala.in's animated stripe
  displacement map (https://www.instagram.com/reel/DbLgHytN-zX/),
  @creationeffects' ribbed (fluted) glass
  (https://www.instagram.com/reel/DTBlmyLjvHo/),
  @thenotorious.rgb's SVG ribbed glass
  (https://www.instagram.com/reel/DfrUEOYhmYA/), @teamui_in's
  "REEEDED" (https://www.instagram.com/reel/DG7WKREzD0q/) and
  @jaidrenj's refracted glass
  (https://www.instagram.com/reel/DNGWB1lvReA/). Distinct from
  `waveWarp` (a smooth sine field), from `slitScan` (discrete
  bands) and from `frost` (a blur, no refraction). Demo card
  (hero word ribbing in + sub-line horizontal ribs) +
  `ribbedglass` composition (150 f, coral hero ribs in 10–55 with
  travelling ribs, cream sub-line ribs horizontally 60–100, the
  title unribs 110–150) + Prompt Gallery entry. With this, the
  remaining backlog is `gooey` / `radialBlur` / `hueCycle` /
  `hudTrack`.

### FX (v0.83)
- `waveWarp` — smooth sinusoidal displacement over wrapped HTML:
  the picture ripples as if seen through travelling water, the
  displacement running perpendicular to the wave's travel
  direction, the phase scrolling with the frame — a true continuous
  displacement (output pixels sample the source along a sine
  field), driven by an SVG feDisplacementMap whose map is a
  procedurally generated PNG (the fisheye encoder — RGB8, filter 0
  per row, DEFLATE stored blocks, no assets, no dependencies);
  unlike fisheye the map carries the phase, so it regenerates per
  frame (cached per geometry + phase) while the amplitude rides
  the filter's `scale` attribute, and the phase is wrapped to
  [0, 2π) so the map is exactly periodic in the frame.
  `mode:'in'` (default) warps the picture in over the window,
  eased on `fn` (cubicOut default); `mode:'out'` unwraps it back
  to flat; `mode:'sustain'` holds the full travelling wave
  permanently (`at`/`dur` ignored) — the phase keeps scrolling in
  every mode, only the amplitude rides the envelope, so an 'in'
  warp keeps travelling after its window. `angle` (default 0) is
  the propagation direction in degrees (0 travels +x, displacing
  vertically — the flag-wave look; 90 travels +y, displacing
  horizontally); `wl` (default 160) the wavelength in px; `amp`
  (default 24) the peak displacement in px; `speed` (default
  0.12) the phase advance in radians per frame; `phase` the
  starting phase. The displacement fades to zero within `amp` px
  of the region's edges along the displacement axis, so no
  transparent sliver is ever sampled from outside the region.
  `x`/`y`/`w`/`h` confines the warp to a region (default the whole
  stage) while the wrapped html keeps its stage coordinates. The
  filter id carries phase AND scale, so two waveWarps with the same
  geometry but different phases never share one filter (the
  fisheye lesson, extended). Source: @yune75's Alight Motion Wave
  Warp tutorial
  (https://www.facebook.com/reel/969024968876400/ — Wave Warp
  Phase/Angle/Spacing/Magnitude on a red-haired shape). Distinct
  from `slitScan` (discrete bands), from `sliceWave` (discrete
  slices) and from `textWarp` (text-only arch/ripple). Demo card
  (hero word warping in + sub-line horizontal wave) + `wavewarp`
  composition (150 f, coral hero warps in 10–55, cream sub-line
  waves horizontally 60–100, the title unwraps 110–150) + Prompt
  Gallery entry. With this, the backlog holds five filed items for
  the next rounds (`ribbedGlass`, `gooey`, `radialBlur`,
  `hueCycle`, `hudTrack`).

### FX (v0.82)
- `fisheye` — radial lens distortion over wrapped HTML: the picture
  bends as if shot through a fisheye lens, the centre bulging toward
  the viewer while the edges hold — a true radial displacement
  (output pixel at radius r samples the source at
  r·(1 − strength·(1−(r/R)²)²), the squared falloff keeping the bend
  smooth at the lens rim and exactly zero outside it), driven by an
  SVG feDisplacementMap whose map is a procedurally generated PNG
  (a pure-TS encoder — RGB8, filter 0 per row, DEFLATE stored
  blocks, no assets, no dependencies — cached per lens geometry);
  the animation rides the filter's `scale` attribute, so the map
  itself never changes with the frame. `mode:'in'` (default) bends
  the picture in over the window, eased on `fn` (cubicOut default);
  `mode:'out'` unbends it back to flat; `mode:'sustain'` holds the
  full bend permanently (`at`/`dur` ignored). `strength` (default
  0.6, clamped to ±0.9) is the lens power — positive bulges
  (barrel), negative shrinks (pincushion). `radius` is the lens
  radius in px (default the distance from (`cx`, `cy`) to the
  farthest region corner); `cx`/`cy` is the lens centre (default
  the region centre); `x`/`y`/`w`/`h` confines the lens to a
  region (default the whole stage) while the wrapped html keeps its
  stage coordinates. The 2-D HTML-string form that the backlog
  entry flagged as "a research spike before building" is closed by
  the spike in this round: a low-res map (w/8 × h/8, 160×90 at
  720p) stretched by feImage is smooth, `color-interpolation-filters
  ="sRGB"` keeps the map values exact, and `primitiveUnits=
  "userSpaceOnUse"` aligns the map to the region (verified with a
  sub-region still: the warp stays inside the rect and the grid
  continues seamlessly across its edge). Caveat, documented in the
  code: like every SVG-filter primitive, the first filtered frame
  flips text antialiasing from subpixel to grayscale — geometry is
  pixel-identical at scale 0 (spike: grid delta 0, all >8 diffs
  confined to one text row). Fixed during verification: the filter
  id now carries the animated scale, after the stills caught two
  same-geometry fisheyes sharing one id and rendering at the first
  definition's scale. Source: the Remotion effects reel
  (https://www.instagram.com/reel/DZ47wmCinCV/), corroborated
  2026-11-24 by @motion.easyy's AE Fish Eye text
  (https://www.instagram.com/reel/Dcdsbn4tmqs/), @janek_crtv's
  fisheye text animation
  (https://www.instagram.com/reel/DGTZcCTKhw4/), @deyfilmit's
  Premiere Lens Distortion tutorial
  (https://www.instagram.com/p/De8_QP8GRq0/) and
  @kirill.blokhin_'s UIKit fisheye lens experiment
  (https://www.threads.com/@kirill.blokhin_/post/DfX0pk7DdBo).
  Distinct from `iris` (a circular clip, no warp), from `chroma`
  (RGB channel ghosts) and from `edgeBoil` (noise wobble, no radial
  field). Demo card (hero word bending in + sub-line pincushion) +
  `fisheye` composition (150 f, coral hero bends in 10–55, cream
  sub-line pincushions 60–100, the title unbends 110–150) + Prompt
  Gallery entry. With this, the backlog is empty again.

### FX (v0.81)
- `echo` — AE Echo-style ghost stack over wrapped HTML: the content
  is repeated as `echoes` (default 8) copies at fixed offsets along
  `angle` (default 0, +x; 90 = +y), each fainter than the last — echo
  i sits at `decay`^i opacity (`decay` default 0.8) and i·`step` px
  away (`step` default 12) — so the content trails ghosts behind it
  like the Echo effect's time-offset copies. `mode:'in'` (default)
  stretches the train out from the content over the window, eased on
  `fn` (cubicOut default); `mode:'out'` collapses a standing train
  back into the content; `mode:'sustain'` holds the full train
  permanently (`at`/`dur` ignored). The original is drawn last, on
  top, at full opacity; the ghosts are copies of the same html, so
  the stack is frame-pure with no extra assets. Before `at` an 'in'
  echo passes the html through untouched; after `at + dur` an 'out'
  echo does the same. Source: @asyaleksee's Echo + Displacement Map
  retro-text breakdown
  (https://www.instagram.com/reel/DVEEAofjG5v/ — Echo, 20 echoes at
  -0.003s, over retro typography; the Displacement Map half is
  pixel-based, out of scope). Distinct from `trail` (ghosts at
  earlier frames along a motion path — echo needs no motion at all),
  from `smear` (velocity ghosts) and from `chroma` (RGB channel
  ghosts). Demo card (hero word echoing right + sub-line trailing
  down) + `echo` composition (150 f, coral hero stretches its train
  out 10–55, cream sub-line trails downward 60–100, the title's own
  echoes collapse back in 110–150) + Prompt Gallery entry. With
  this, the remaining backlog is `fisheye` only.

### FX (v0.80)
- `flicker` — neon-sign flicker-on: the content stutters on/off
  on a hash pattern with a decaying off-probability, then settles
  on with a glow. `mode:'on'` (default) is the startup — the sign
  flashes on in brief blips that lengthen as the off-probability
  decays quadratically over `dur`, then burns solid; on-frames
  inside the stutter still wobble a little (the wiggle(2, 50)
  SMOOTH register) instead of sitting at flat 1.
  `mode:'sustain'` is the broken neon that keeps misfiring
  (starts at `at`, never settles); `mode:'pulse'` breathes the
  glow on a |sin| envelope with period `rate` (default 60 frames,
  the ALARM register); `mode:'blink'` toggles on a square wave
  with period `rate` (default 12 frames, 6 on / 6 off). The halo
  is two stacked drop-shadows — a tight hot core and a wide soft
  halo, the @aniakubow layering — scaled by `amount` and by the
  current brightness, so a dim sign casts no light. `glow` is the
  neon colour (default #FF2E88); `dim` leaves the faint tube
  visible when the sign is off (default 0, fully dark); `step` is
  the flicker slot length in frames (default 2 — the 60/90/60 ms
  startup beats of @thestudiodsign's OPEN sign). The stutter
  quantizes time into `step`-frame slots hashed on `seed`, so
  each on/off run lasts at least one slot. Before `at` an
  'on'/'sustain' flicker shows only the dim ghost. Source:
  @shyamx.mov's flicker-glow text
  (https://www.instagram.com/reel/DbafRWxsiN9/), corroborated by
  the neon signboard reveal
  (https://www.instagram.com/reel/DanE-OTzZXg/) and @rize.style_'s
  neon line-trace logo reveal
  (https://www.instagram.com/reel/DZ45Hd7Sa32/), re-corroborated
  2026-11-22 by @rexadewa's six AE opacity expressions
  (https://www.instagram.com/reel/DZei5e-sReB/) — SMOOTH / BROKEN
  NEON / GLITCHY / CANDLELIGHT / ALARM / BLINKING — plus
  @aniakubow's white-hot-core neon
  (https://www.instagram.com/reel/DePTsnVKv3I/) and
  @thestudiodsign's Figma OPEN sign startup
  (https://www.instagram.com/reel/DemfPXOhkH/). Distinct from
  `flash` (one full-frame impact flash) and from `glitch`
  (slices + RGB split). Demo card (hero word flickering on +
  sub-line on a broken neon) + `flicker` composition (150 f,
  coral hero flickers on 10–55 in pink, cream sub-line misfires
  from 60 on in amber, corner dot blinking on a square wave
  throughout) + Prompt Gallery entry. With this, the backlog is
  empty again.

### Transition (v0.79)
- `shatter` — the wrapped content breaks into tiles that fling
  outward from a force centre with rotation under gravity and
  fade, so a title or a whole scene bursts apart and is gone by
  `at + dur` (draw black or the next scene behind it). Each tile
  is a cropped window of the html (the mosaic crop trick: an inner
  div offset back to stage origin inside an overflow-hidden tile),
  launched at a hash-staggered moment inside the first 35% of the
  window so the break reads as one impact, not a wave. The flight
  eases on `fn` (cubicOut default) and gravity adds a t² fall, so
  tiles arc; each tile spins on its own hash angle and fades over
  the last 30% of its flight. `pattern` picks the tile shape:
  `'square'` (default, a plain grid), `'bricks'` (alternate rows
  offset by half a cell — odd rows carry one extra tile),
  `'triangle'` (every cell split diagonally into two flying
  triangles). `strength` (default 260) is the fling distance in px
  at full flight — negative implodes instead, tiles flying toward
  the force centre. `gravity` (default 240) is the extra downward
  fall in px by the end of the window. `fx`/`fy` is the force
  centre (default the region centre), separate from the pattern
  origin (`x`/`y`/`w`/`h`). Before `at` the html passes through
  untouched. Source: Remotion v4.0.539 `shatter`
  (https://www.thereelstack.com/lab/remotion-shatter-curves-hyperframes-gif-export-windows):
  bricks / glass / hexagon / square / triangle patterns, pattern
  origin and force centre separate — hexagon and glass stay a
  future variant. Distinct from `mosaic` (tiles flip in place to
  scene B, no flight) and from `pixelDissolve` (cells flip away,
  no flight, no gravity). Demo card (hero word on square tiles +
  sub-line on bricks) + `shatter` composition (150 f, coral hero
  bursts 10–50 on square tiles, cream sub-line on bricks 60–100,
  whole-stage triangle close 110–150 ending on scattered fading
  tiles one frame before black) + Prompt Gallery entry. With this,
  the remaining backlog is `flicker` only.

### Reveal (v0.78)
- `venetianBlinds` — classic blinds transition: the frame is cut
  into `slats` (default 8) equal horizontal bands and every slat
  wipes at the same moment to reveal the content beneath, so the
  scene arrives in N simultaneous strips instead of behind one
  edge. Each slat is a cropped window of the html (the mosaic crop
  trick: an inner div offset back to stage origin inside an
  overflow-hidden band), and the wipe inside the slat is a
  clip-path inset — `dir:'center'` (default) opens from the slat's
  middle line outward, the true blinds-opening look, `'down'`
  grows from the top edge, `'up'` from the bottom edge.
  `mode:'out'` closes the slats over the content instead;
  `feather` softens each slat's wipe edge with a mask gradient
  (the iris feather pattern, stops clamped so a feather wider
  than the visible band degrades to a soft peak). The wipe eases
  on `fn` (cubicOut opening, cubicIn closing unless overridden).
  Before `at` an 'in' blinds shows nothing; after `at + dur` it
  passes the html through. Source: Remotion @remotion/effects
  `venetianBlinds`, Lumit docs — "The frame is cut into slats of
  equal width and every slat begins wiping at the same moment"
  (https://docs.lumitlab.com/effects/transition/venetian-blinds/).
  Distinct from `sliceWave` (a travelling wave displaces strips)
  and from `wipeReveal` (one edge, not N slats). Demo card (hero
  word in + out, sub-line top-down) + `venetian-blinds`
  composition (150 f, coral hero in 10–40 on 8 slats, cream
  sub-line in 55–85 on 12 slats top-down, whole-stage close
  110–150 ending on thin slivers one frame before black) + Prompt
  Gallery entry. With this, the remaining backlog is `shatter` /
  `flicker`.

### Reveal (v0.77)
- `tvOff` — CRT power-off/on: the picture squashes vertically
  into a glowing horizontal line at (`x`, `y`), the line pinches
  horizontally into a phosphor dot, and the frame dies to black;
  `mode:'on'` runs the whole thing backwards (dot → line → full
  picture, the CRT turn-on). Two phases split at `split`
  (default 0.6) of `dur`: phase 1 is the vertical move (collapse
  off / growth on), phase 2 the horizontal one (pinch off / widen
  on), so the collapse order is tall → line → dot and the turn-on
  is its exact mirror. A glow line div rides the collapse — its
  opacity ramps in as the picture reaches the line, then it
  pinches with the picture and winks out in the last quarter of
  the pinch, so the death is a dot that fades, not a snap.
  `line` is the collapsed line's height in px (default 2),
  `glow` its phosphor colour (default white). The collapse eases
  on `fn` (cubicIn off, cubicOut on unless overridden). Before
  `at` an 'off' tvOff shows the content untouched and an 'on'
  one shows nothing; after `at + dur` the 'off' returns '' (draw
  black behind it) and the 'on' passes the html through.
  Source: Remocn's "TV Power Off"
  (https://remocn.dev/docs/effects). Distinct from `iris` (a
  growing circle, no line/dot phases, no glow) and from
  `wipeReveal` (a mask sweep, no squash). Demo card (hero word
  off + sub-line on) + `tv-off` composition (150 f, coral hero
  off + cream sub-line on + whole-stage off ending on the
  phosphor dot one frame before black) + Prompt Gallery entry.
  With this, the remaining backlog is `shatter` / `flicker`.

### Text (v0.76)
- `varFont` — variable-font kinetic type: no keyframes, no
  transforms — each glyph's `font-variation-settings` rides a
  travelling sine (phase = 2π·i/wl − frame·speed, the waveText
  field convention), so the word itself breathes weight and width
  as the wave passes. `wght` is the weight range the wave sweeps
  (default [100, 900]); `wdth` is the width range (default
  [75, 125]) and rides the wave inverted — heavy pairs with
  narrow, thin with wide. Sustained and looping, no window. The
  caller must load a variable font for `fontFamily` (default
  'Roboto Flex'); the repo vendors Roboto Flex (OFL, latin
  subset, wght 100–1000 / wdth 25–151) at
  site/fonts/RobotoFlex-var.woff2, @font-face'd by the site and
  the composition — the EFFECTS caveat is closed this way, since
  the stock system fonts carry no variable font at all. Source:
  @joshschaub.ch's "kinetic type without keyframes"
  (https://www.instagram.com/reel/DVN0yNWjTnW/), corroborated
  2026-11-18 by Monotype's Weight/Width slider demo
  (https://www.instagram.com/reel/DZXova8FHdd/). Distinct from
  `waveText` (transform drift, no font-axis change) and from
  `splitText` (entrance, not a sustained wave). Demo card (full
  range FLEX) + `var-font` composition (150 f, coral hero on the
  full-range wave + cream sub-line on a gentler wave) + Prompt
  Gallery entry. With this, the backlog is empty again.

### FX (v0.75)
- `edgeBoil` — hand-drawn "boiling line" wobble: an SVG
  feTurbulence + feDisplacementMap filter displaces wrapped HTML
  by `amp` px (default 4) on a noise field of `freq` (default
  0.02, 2 octaves), and the turbulence seed re-rolls every `step`
  frames (default 4 — about 8 swaps a second at 30 fps, the
  old-cartoon rate) on a hash step, so the outline shivers like
  redrawn cartoon lines instead of sliding smoothly. Sustained
  when no `dur` is given (a standing hand-drawn grade); with a
  window the boil ramps in and out over 4 frames so it never pops
  on or off; outside the window the html passes through untouched.
  The filter id is derived from the seed block, amp, freq and
  octaves, so different knobs never share a filter. Source: Chris
  Moran's edge-boil tutorial
  (https://www.instagram.com/reel/DZdCD2YNk4d/), corroborated
  2026-11-17 by @jejestudios' line-boil breakdown — every outline
  redrawn three ways, swapped eight times per second
  (https://www.instagram.com/reel/DemHJJmNEb5/) — plus
  @sewellkillingstad's hand-traced type boil
  (https://www.instagram.com/reel/DVwRHnAjh0g/) and the Vox
  hand-drawn jitter/boil tutorial
  (https://www.instagram.com/reel/Dez2EqWorHx/). Distinct from
  `wiggle` (shakes the whole element, no outline deformation) and
  from `smear` (motion blur, not a wobble). Demo card (sustained
  boil) + `edge-boil` composition (150 f, still title vs boiling
  hero + windowed sub-line) + Prompt Gallery entry. With this, the
  remaining backlog is `varFont` only (2026-11-16 sweep).

### Text (v0.74)
- `textWarp` — field-warped kinetic type: a whole string typeset
  along a 2-D deformation field (concentric arches, mirrored
  ripples), each letter placed on the field and tangent-rotated, so
  the sentence flows like water. `field:'arch'` (default) bends the
  baseline into a parabola peaking `amp` px above the centre — a
  negative `amp` hangs it into a valley — and the arch breathes
  slowly on `speed`; `field:'ripple'` sends mirrored sine ripples
  outward from the string centre (phase = 2π·|x − cx|/wl −
  frame·speed). Sustained and looping, no window. Source:
  @kiel.d.m's STG V.EXPOGRID — "'LAST WAVE FRONT' creating
  concentric arches, 'GOING GONE' producing undulating letter
  flows" (https://www.instagram.com/p/DHly2ppxbdT/). Distinct from
  `waveText` (1-D horizontal sine drift, no rotation, no arch) and
  from `textOnPath` (letters on one fixed path, not a live field).
  Demo card (arch mode) + `text-warp` composition (150 f, coral
  WARP on a breathing arch + cream sub-line on travelling mirrored
  ripples) + Prompt Gallery entry. With this, the remaining backlog
  is `edgeBoil` / `varFont` (2026-11-16 sweep).

### Reveal (v0.73)
- `clockWipe` — radial clock-hand sector reveal: the wrapped
  content is revealed as a pie sector sweeping 0 → 360° around
  (`x`, `y`), like a clock hand — the angular counterpart to `iris`
  (radial) and `wipeReveal` (linear). The sector is a conic-gradient
  mask (CSS conic angles start at 12 o'clock and grow clockwise,
  exactly the clock-hand reading), so the edge is one straight
  radial line from the origin and no path math is needed.
  `mode:'close'` winds it back 360 → 0; `dir:'ccw'` sweeps
  counter-clockwise; `start` moves the hand's home angle in
  degrees (0 = 12 o'clock). The sweep eases on `fn` (cubicOut
  opening, cubicIn closing unless overridden). Source: Remotion
  @remotion/transitions `clockWipe()` — "Reveal the new scene in a
  circular movement" (https://www.remotion.dev/docs/transitions/).
  Distinct from `iris` (a growing circle, no direction of travel)
  and from `wipeReveal` (a straight edge, no pivot). Demo card
  (open mode) + `clock-wipe` composition (150 f, clockwise hero
  sweep 10–60 + counter-clockwise sub-line sweep from the
  bottom-left corner 75–120 + whole-stage close 110–150) +
  Prompt Gallery entry. With this, the remaining backlog is
  `textWarp` only.

### Reveal (v0.72)
- `dotText` — halftone dot-filled text: the letterforms are a field
  of dots — an SVG dot grid over the stage clipped by a text mask —
  so the word reads as a printed halftone poster. `mode:'in'`
  (default) grows the dots in on a hash stagger (the print
  developing), eased on `fn`; `mode:'pulse'` breathes every dot on
  its own hash phase (a living poster, sustained — `at`/`dur`
  ignored); `mode:'out'` shrinks them away. `gap` sets the dot
  spacing (default 16 px), `dot` the dot radius as a fraction of it
  (default 0.42); `pulse` is the breathe amplitude (default 0.25),
  `speed` the pulse period in frames (default 30). Dots carry a
  small deterministic size variation (±8%) so the field reads as
  print. The mask id is derived from the text and geometry, so two
  dotText calls with the same word at different spots never share —
  and overwrite — each other's mask. Adhemas Batista's "Do All Good"
  (https://www.instagram.com/reel/DMjuKnSuaym/), corroborated by
  Figma Motion's pixel-dot letters
  (https://www.instagram.com/p/DbML8Nrks-9/) and by the ecosystem
  (Remotion @remotion/effects `dither()`, React Bits `Dither`).
  Distinct from `charGrid` (a grid of characters, not a dot field),
  `patternField` (a pattern fill, not a text mask) and `waveText`
  (per-letter drift, no dot texture). Demo card (in mode) +
  `dot-text` composition (150 f, coral DOT 10–55 + cream TEXT 60–105
  printed in, teal sub-line breathing in pulse mode all film) +
  Prompt Gallery entry. With this, the remaining backlog is
  `clockWipe` / `textWarp` only.

### Reveal (v0.71)
- `iris` — circular-aperture reveal: the wrapped content is
  clipped to a circle centred at (`x`, `y`) whose radius animates
  0 → the farthest stage corner, so the scene arrives through an
  opening camera iris; `mode:'close'` runs it backwards (the
  content sinks into a dot and vanishes), `mode:'blink'` closes,
  holds as a dot for `hold` frames, then reopens (the Remocn
  iris-wipe cartoon beat); `feather` softens the rim (a mask
  radial-gradient with a `feather`-px falloff band instead of a
  hard clip-path). The radius eases on `fn` (cubicOut opening,
  cubicIn closing, cubicInOut for the blink halves unless
  overridden). Remotion @remotion/transitions `iris()`
  (https://www.remotion.dev/docs/transitions/presentations/iris),
  corroborated by Motion.dev curtains `iris()`
  (https://motion.dev/docs/curtains), Remocn's `iris-wipe`
  (https://remocn.dev/docs/transitions), and Motion Fab's
  chain-reaction showreel
  (https://www.motionfab.app/en/prompts/motion-design-chain-reaction-showreel).
  Distinct from `portalWipe` (a two-scene opaque-disc transition,
  not a single-content clip) and from `wipeReveal` / `maskReveal`
  (linear / flat covers, no aperture). Demo card (blink mode) +
  `iris` composition (150 f, centre open + corner open + full-stage
  iris-out close) + Prompt Gallery entry. With this, the backlog is
  empty again.

### Reveal (v0.70)
- `dominoReveal` — domino topple-chain reveal: a row of standing
  tiles covers the content and falls one after another, each tile
  rotating ~90° around its base edge on a gravity ease (quadIn
  default) and fading out once flat, so the wave uncovers the
  content as it passes; the chain is contact-propagated (tile i
  starts `step` frames after tile i-1, step derived so the last
  tile lands and fades exactly at `at + dur`). `dir:'left'`
  reverses the wave; `x/y/w/h` confines the tiles to a band while
  the wrapped html keeps its stage coordinates. The "Domino
  Reveal" panel of @matt_penny_applied_ai's "9 Claude Animation
  styles" reel (https://www.instagram.com/reel/DfX8t_hGfxY/),
  dominos falling to spell 'PHYSICS'. Distinct from `pivot` (a
  single joint rotation) and from `drop` (a gravity fall): the
  chained propagation timing is the point. Demo card + `domino`
  composition (150 f, cream wave on the hero word + reversed
  coral wave on the sub-line) + Prompt Gallery entry. With this,
  the backlog is empty again.

### FX (v0.69)
- `frost` — animated CSS blur over wrapped HTML: the blur radius
  animates from `from` (default 12 px) to `to` (default 0) on `fn`
  (cubicOut default), so content clears out of frosted glass — or
  sinks behind it when reversed (from 0 to 12). A single
  `filter:blur()` on a wrapper div; outside the window the html
  passes through untouched, empty html returns ''. Distinct from
  `whip`'s blur value (a mid-pan streak blur) and from `smear`'s
  motion blur (ghost copies along a path): frost blurs the content
  itself, in place. Composing note: a window that starts with
  `from` > 0 after a sharp stretch pops (sharp → frosted in one
  frame), and a sink window's end snaps back to sharp — chain
  windows so the radii meet (the `frost` composition's sink and
  re-clear meet at 16 px on frame 110; its opening window starts
  at frame 0 so the film opens frosted, not sharp-then-frosted).
  Demo card + `frost` composition (150 f, clear / sink /
  re-clear + a deeper-frost sub-line) + Prompt Gallery entry.
  Remaining backlog at the time: `dominoReveal` only (shipped
  in v0.70.0).

### FX (v0.68)
- `shine` — one band of light travelling across wrapped HTML: a
  linear-gradient band (transparent edges, bright core) on an
  overlay div with mix-blend-mode 'screen', so it reads as light
  falling across the surface — the classic logo/card shine sweep.
  `angle` steers the travel direction (0 = left→right, 90 =
  top→bottom), `width` is the band as a fraction of the travel
  span, `amount` its peak opacity, `color` its colour (hex-parsed
  so the gradient edges fade to true transparent, not grey), `fn`
  eases the sweep; the band starts and ends fully off-stage, so
  the first and last frames are clean. Distinct from `flash` (a
  full-frame impact flash) and from `fx` (grain + vignette, no
  travelling highlight). The named effect in Remotion's effects
  system (`shine()`, keyframed — 2026-11-10 sweep). Demo card +
  `shine` composition (150 f, two sweeps on the hero word plus a
  top-to-bottom sweep on the sub-line) + Prompt Gallery entry.
  Remaining backlog: `frost` / `blur` only.

### FX (v0.67)
- `chroma` — chromatic-aberration RGB fringe over wrapped HTML: the
  clean content stays centred while red and cyan channel ghosts
  (SVG feColorMatrix isolation, same machinery family as `glitch`)
  drift apart along `angle`, so the scene reads as shot through a
  cheap lens. `mode:'pulse'` (default) rides a sine envelope over
  the window — a beat-locked fringe spike; `mode:'sustain'` holds a
  constant offset with a slow breathing wobble for a permanent
  grade. Distinct from `glitch` (jagged slices + re-rolled jitter,
  a transition window): chroma is smooth, continuous, slice-free,
  and usable as a standing look. The Vox look's signature trick
  (Chris Moran's "What makes Vox animations look so clean?"
  breakdown, 2026-11-09 sweep), corroborated by the Remotion
  Motion Design skill's VFX pipeline. Demo card + `chroma`
  composition (150 f, pulse + sustain scenes) + Prompt Gallery
  entry. With this, the backlog is empty again.

### Text (v0.66)
- `waveText` — travelling sine wave over a typeset string: each
  glyph drifts on one sine field with a per-letter phase stagger
  (phase = 2π·i/wl − frame·speed), so the sentence itself ripples
  instead of entering; `axis:'x'` drifts sideways, `axis:'y'`
  bobs vertically. Sustained and looping, no entrance window.
  The Cavalry kinetic-type move from the 2026-10-29 sweep
  (https://www.instagram.com/reel/DX6Huhosym8/). Distinct from
  `splitText` / `assembleText` (entrances), from `letterTrack`
  (spacing animation), and from `waveLine` (a drawn wavy stroke,
  not text). Demo card + `wave-text` composition (150 f, both
  axes) + Prompt Gallery entry. Released 2026-11-08 after the
  render gate was unblocked with a stock chrome-headless-shell
  installed via the repo's own CI tooling (see CHANGELOG 0.66.0).
  With this, the backlog is empty again.

### Motion (v0.65)
- `speedLines` — anime-style speed lines: thin streaks radiating
  from (x, y) during a fast window — lines pop in hash-staggered,
  stretch outward, fade over the last quarter of `dur`; `angle` +
  `spread` aim the fan (spread 360 = full impact burst, a narrow
  cone re-centred on a moving element each frame = trailing
  lines). The "SPEED LINES" panel of @ersharium's fast-motion
  tutorial (2026-10-28 sweep). Distinct from `smear` (exposure
  ghosts), `trail` (ghost positions) and `burst` (particles):
  straight streaks, not copies of anything. Demo card +
  `speed-lines` composition + Prompt Gallery entry. With this,
  the backlog is empty again.

### Text (v0.64)
- `letterTrack` — animated letter-spacing (tracking) reveal: a
  whole word's letter-spacing eases from `from` to `to` on an
  easeOutCubic curve, opacity riding the same ease, so the word
  arrives as one unit rather than letter by letter (wide `from`
  settles in, tight negative `from` squeezes out). The
  kinetic-type move behind Jitter's letter-spacing animation
  (2026-10-27 sweep). Distinct from `splitText` (per-character
  stagger) and from `drawText`'s static `letterSpacing` option.
  Demo card + `letter-track` composition + Prompt Gallery entry.
  With this, the backlog is empty again.

### Displacement (v0.63)
- `sliceWave` — travelling wave packet over horizontal slices of
  arbitrary HTML: a wavefront crosses the scene over `dur` frames
  and each strip shifts horizontally by a sine field inside a
  gaussian packet around the front, so the wave passes through and
  leaves the scene undisturbed (input HTML returned untouched
  outside the window). Closes the last backlog item in this file.
  Demo card + `slice-wave` composition + Prompt Gallery entry.

### Interface (v0.62)
- `springSheet` — spring-damped bottom sheet: a dock bar springs
  upward to its open height (stiffness 300 / damping 18, one
  visible overshoot before settling), icons pop in staggered as
  it opens, collapses back to the dock at `closeAt` (collapse
  clamped at dockH, never below). Anchored by its bottom edge,
  so the dock never moves. Demo card + `spring-sheet`
  composition + Prompt Gallery entry. Closes the 2026-10-22
  eve backlog; remaining backlog is `sliceWave` only.

### Site (v0.61)
- Site demo-gallery pass (no lib API): editorial header line
  over the demo wall ("Fifty-nine motions, one idea…") with
  a true-count meta line, a tighter grid (3 columns / 14 px
  gap on wide screens, was 2 / 18 px), and hover-feel —
  hovering a card replays its animation from frame 0, the
  lift deepens to −4 px, the title accent dot scales 1.7×.
  Verified in headless Chrome (59 cards, 3 × 368 px columns,
  0 console errors, hover-replay dot trajectory). Closes the
  2026-10-22 eve backlog's site item; remaining backlog is
  `springSheet` and `sliceWave`.

### Formula (v0.60)
- `chapter-formula` (composition, not a primitive) — the house
  chapter formula codified as a film that labels itself while it
  runs: hook 0–2s (one claim, one hero), three chapters of 1.5s
  each holding exactly one hero + one action + one label (arc
  flight / bars rising once / a countUp number), a one-glance
  recap (three cards side by side), and an ink outro card with a
  source line. Clears the last item from the 2026-10-22
  Swiss-style sweep backlog. Prompt Gallery entry ships with it
  (formula items get a gallery entry, no demo card / docs row —
  there is no new API surface).

### Transitions (v0.59)
- `mosaic` — pixel-grid scene transition (the orderly counterpart to
  glitch): every tile shows a cropped window of scene A, then flips to
  the same window of scene B at its hash-staggered moment, swelling
  1.28× around the flip so the cut reads as a tile "turn". Before `at`
  the layer returns full-bleed A, after `at + dur` `''` — draw the
  incoming scene beneath. Clears the last unshipped item from the
  2026-10-21 X sweep backlog. Demo card + `mosaic-demo` composition +
  Prompt Gallery entry.

### Ambience (v0.58)
- `rings` — concentric thin rings around a focal point: one
  geometry (count rings spaced `gap` apart from `r0`), three
  modes — `pulse` (expanding train, phase (frame−at)/dur + i/count,
  opacity fading as rings grow, loops forever), `breathe` (settled
  set swelling on a slow phase-lagged sine), `spin` (dashed arcs,
  neighbours counter-rotating). Thin lines, one muted colour,
  alpha does the depth work; seeded phase jitter keeps stacked
  calls out of lockstep. The ambient half of motionin.design's
  signature framing (portalWipe shipped the transition half in
  v0.57). Demo card + `rings-demo` composition (Pulse./Breathe./
  Spin. three-scene study) + Prompt Gallery entry.

### Transitions (v0.57)
- `portalWipe` — circular portal transition (motionin.design's
  signature move): a flat disc blooms from (x, y) with an
  easeOutCubic pop, swallows the outgoing scene, holds, then
  contracts (cubicInOut) toward (x2, y2), revealing the incoming
  scene drawn underneath. The outgoing scene rides inside the
  primitive as `html` — unclipped before `at`, SVG-mask-clipped to
  outside the disc during the bloom, swallowed at full coverage —
  so the composition's layering is correct by construction; echo
  rings trail the rim. The portal must contrast with both scenes
  (a red disc over a red scene made the contraction phase
  invisible — caught on the verification still, shipped white).
  Demo card + `portal-demo` composition + Prompt Gallery entry.

### Shear (v0.52)
- `velocitySkew` — velocity-proportional shear. `trail` mode skews
  by the instantaneous velocity of an eased move (top lags the
  motion); `impact` mode is a decaying ±skew oscillation for hits.
  `anchor:'start'` recenters the sheared box (`-tan(skew)·h/2`).
  (Round-2 sweep: Niek Pronk skew trick, CapCut "Skew Shake".)

### Feel (v0.51)
- `anticipate` — the wind-up: progress dips below 0, then
  releases through 1 with an overshoot. Disney principle 2;
  the cheapest "alive" upgrade for any 0→1 journey.
- `followThrough` — trailing progress rows: each part starts
  `lag` frames later and overshoots more. Disney principle 5.
  (Quality directive, 2026-10-21: polish against the X
  references Robin feeds — feel first, count second.)

### Interface (v0.24)
- `cursor` — animated mouse cursor for UI demos: keyframed path
  travel (cubicInOut per segment, holds at both ends), a press dip
  on each click frame, and an expanding ring from the click point.

### Celebration (v0.23)
- `confetti` — confetti cannon: seeded paper bits burst from a
  point in an upward cone, tumble (rotation + scaleX paper-flip),
  and fall under gravity; fades over the last 18 frames of `life`.

### Reveal (v0.22)
- `wipeReveal` — directional wipe reveal of arbitrary HTML via an
  animated clip-path inset (right / left / up / down). The content
  never moves, only the mask sweeps — the complement to whip's
  whole-scene pan.

### Text (v0.21)
- `splitText` — split-text entrance: every character animates in on
  its own stagger, three modes (rise / pop with easeOutBack
  overshoot / fade). Spans are inline-block, so line layout never
  shifts while letters land.

### Isometric kit (v0.26–0.46)
- `isoBolt` (v0.38) — hex-head prism (all-sides-then-top trick)
  on a short cylinder shaft.
- `isoTerrain` (v0.46) — column-grid data landscape, gaussian
  hill around a fixed or orbiting focus.
- `isoGear` (v0.36) — gear: cylinder body, teeth on the rim
  ellipse, hub hole and face bolts; `rot` animates the turn.
- `isoCone` (v0.37) — cone: true tangent silhouettes from the
  apex to the base ellipse, two-tone side shading.
- `isoWedge` (v0.27) — triangular prism: high edge at x, slope
  descending along +x, two visible faces (slope + side triangle).
- `isoPipe` (v0.28) — pipe runs through world points: constant
  screen-width tube, joint dots at bends, shifted highlight for
  the lit edge. Diagram-style, mixes with the solids.
- `isoBox` / `isoCylinder` / `isoSort` — native isometric solids
  on one fixed camera (30°, no perspective): filled faces shaded
  by orientation from a single base color (top lightest), crisp
  edges, painter's order by (x + y) then z via isoSort. Geometry
  is frame-pure, so compositions animate x / y / z to assemble
  machines part by part — the anatomy direction, native.

### Platform (v0.25)
- Page recorder (`src/record.js`): turns live web pages —
  interactive anatomy figures, WebGL demos — into MP4s. Two
  strategies: `cast` (CDP screencast, real time, works on any
  page; output spans the page's actual motion) and `virtual`
  (virtual-time stepping, deterministic; watchdog aborts pages
  whose main thread starves the queue and points at cast).
  Directing is data: a `--mouse "x1,y1>x2,y2"` glide plus
  `--keys "3.8:i"` timed presses. Bundled into the skill.

### Platform (v0.20)
- Installable skill bundle (`skill/`): self-contained agent skill —
  SKILL.md playbook, vendored runtime synced from the build (drift
  is a CI failure), Chrome-detecting launchers, an environment
  doctor, an annotated example with its SFX score, and an API
  catalog generated from index.d.ts. Verified by a clean-room
  install simulation (fresh folder -> npm install -> doctor ->
  still -> scored 90-frame MP4). Ships as a release zip; the npm
  package remains the library channel.

### Platform (v0.11)
TypeScript refactor — all sources are strict-mode `.ts`, compiled by
`tsc` to the same committed JavaScript (no behavior change; CI
build-freshness gate). No new effects this round.

### Paper-cut pack, depth (v0.19)
- `parallax` — depth-layer offsets from one camera move: consumes
  the same keyframes as `camera()` (shared `camPose` interpolation,
  camera output pinned by tests through the refactor) and returns
  the move felt at `depth` — focus pulled toward stage center,
  zoom raised to depth power. Depth 1 = camera() exactly, depth 0
  = the unmoving sky. Paper pack complete.

### Paper-cut pack, morphs (v0.18)
- `morphPoly` — interpolate between two raw polygon point sets
  (index-paired; uneven counts subdivided at longest-edge midpoints
  so caller vertices survive). The unboxed engine behind
  morphShape, for paper-pack shape-morph transitions.

### Music (v0.17)
- `beatGrid` / `beatFrames` — BPM grid tools: `beatGrid` reports a
  frame's beat index, phase, decay pulse and bar position;
  `beatFrames` generates the grid as frame numbers for SFX scores
  and cut points. (Named beatGrid because `beat` is the older
  anticipation-entrance primitive.)

### Transitions (v0.16)
- `glitch` — RGB-split glitch transition: content rebuilt from
  horizontal slices with hash jitter (re-rolled every 2 frames) plus
  two channel-isolated ghosts (SVG feColorMatrix, screen/multiply
  blend), all under a sine envelope so the window edges are clean.

### Shapes (v0.15)
- `morphShape` — shape-to-shape morph across seven built-ins
  (circle, square, triangle, diamond, hexagon, star, heart). Both
  shapes are ray-sampled at the same 72 angles around the center and
  lerped point by point; angle (not arc-length) correspondence keeps
  features at their compass positions — no mid-morph swoop, verified
  against render stills after the first cut failed that check.

### Ambience (v0.14)
- `particleField` — ambient particle layer with three modes:
  `float` (stars / dust motes wandering in place), `snow` (falls,
  sways, wraps), `rise` (bubbles / embers climbing, wraps). Particle
  homes, sizes, speeds and twinkle phases all derive from
  `hash(seed, i)` — frame-pure, stackable (stars + snow verified in
  one scene).

### Text (v0.13)
- `drawText` — handwriting-style stroke text: glyph outlines draw
  themselves at pen speed (linear by default), fill settles in over
  the last stretch. Glyph shapes come from the rendered font (SVG
  `<text>` + normalized `pathLength`) rather than a built-in glyph
  set, so Latin, CJK and digits all draw — verified with a bilingual
  still.

### Core (v0.1)
`pop` spring entrance · `fadeUp` · `pulse` (scale value) · `countUp` ·
`stagger` · `fly` arc flight · `trail` ghosts · `squash` · `dot` ·
`ripple` · `burst` · `badge` · `targetSlot` · `scene` · `transition`

### Round 1 (v0.2)
`wiggle` decaying shake · `typewriter` self-typing text

### Advanced (v0.3) — motion vocabulary from the code-video-director
skill, layer stack from remotion-motion-graphics
`beat` anticipation entrance · `drop` gravity fall · `travel` fast-start
glide · `shake` screen shake · `punch` camera punch-in · `flash` impact
flash · `camera` virtual camera (keyframed focus + zoom) · `meshBg`
animated gradient mesh · `drawOn` + `poly` self-drawing strokes ·
`bars` animated bar chart · `scramble` text decode reveal · `kenBurns`
slow zoom/pan · `breathe` idle micro-motion · `fx` film grain + vignette ·
`hash` deterministic pseudo-random

Showcase: `src/compositions/fx-showcase.js` (dark premium reel using the
whole v0.3 stack).

### Numbers (v0.10)
- `counterRoll(frame, {from, to, size, stagger, spin})` — odometer digit
  roll: per-column strips roll forward to their target digits with a
  ones-first stagger, settling in a leftward cascade, perfectly aligned
  at rest. Supersedes nothing — `countUp` stays the plain readout.

### Entrances (v0.9)
- `flipIn(frame, {at, dur, axis, from, perspective})` — 3D flip entrance:
  rotates in from edge-on with a backOut overshoot settle; style string
  like fadeUp, perspective baked into the transform.

### Path flight (v0.8)
- `pathFly(frame, {pts, at, dur, fn})` — constant-speed flight along a
  polyline (arc-length parameterized), returns position + heading angle
  + done. Corners don't surge; easing shapes the distance profile.

### Transitions (v0.7)
- `whip(frame, {at, dur, dir, width, maxBlur})` — whip-pan: strip offset
  on a cubicInOut curve (fastest mid-pan, where the cut hides) plus a
  blur value peaking mid-pan. Pairs with `smear` for element-level streaks.

### Paper-cut pack, core (v0.6)
- `paperEl({x, y, w, h, color, shape, thick, rot})` — cut-paper shape
  (rect / circle / blob) with a hard offset thickness shadow.
- `pivot(frame, {from, to, steps})` — puppet-joint rotation (transform
  value), optionally step-quantized for stiffness.
- `stepped(frame, {steps})` — eased progress snapped to N levels;
  `onTwos(frame, {every})` — frame snap (shot-on-twos) for whole scenes.
  Pack remainder: none — morphPoly shipped in v0.18, parallax in
  v0.19. Paper-cut pack complete.

### Motion blur (v0.5)
- `smear(frame, {from, to, arc, samples, span, opacity, fullAt})` — exposure
  ghosts sampled at earlier frames along a fly path; blur length follows
  velocity (∝ distance covered inside the span window), so fast moves smear
  and slow moves stay sharp. Knob 03 of @asteri_eth's six knobs. Verified:
  unit tests (speed scaling, ordering, determinism) + stills at peak
  velocity (long ghost chain) vs deceleration (ghosts collapse).
- Tuning-config convention adopted: compositions declare a `TUNE` block
  with their knobs as named numbers (first used in the site smear card).

### Sound (v0.4) — `src/sfx.js`
Deterministic SFX synthesizer: pure math in, 16-bit WAV out, zero audio
assets, seeded noise only (same score → identical file, hash-verified).
Ten synthesized sounds: `pop` `bloop` `ting` `whoosh` `thump` `inhale`
`glide` `shimmer` `swell` `chord`. (v0.19.1 fixed a v0.4-era bug:
`ting` read the event's frame number as its base frequency; the base
is a fixed 1568 Hz like every other pitched sound in the kit, with a
regression test pinning placement-independence and pitch.) Scores are JSON event lists written
against video frames (`src/compositions/<name>.sfx.json`); by house rule
each sound lands **one frame after** its visual. Recipes follow the
«Opus 5.5 Motion Lab» write-up (pentatonic event sounds, thumps on
landings, sparkle on reveals). First score: fx-showcase (19 events,
RMS-verified alignment, silent gaps are truly silent).

## Style pack backlog: paper-cut collage

Reference: a paper-cut collage brand film («Paper Cuts», ~60s) seen in an
earlier research read in the same round; its attribution to the @flxrnc
link Robin shared turned out to be wrong (that link is the Motion Lab
article below) — the style pack stays, provenance corrected.
The look is fully procedural and fits this pipeline:

- Every element reads as cut colored paper: flat fills, a consistent
  offset shadow (paper thickness), slightly irregular edges, small
  resting rotations; warm palette (orange/brown/cream + dark teal).
- Layered parallax: near paper layers travel faster than far ones.
- Paper-puppet motion: limbs/heads rotate around pivot points, small
  amplitude, deliberately a touch stiff — quantize to 2-frame steps.
- Shape morphs carry the transitions (sun → mountain → blob…).
- Oversized serif type lives inside the paper world (negative space).
- Photocopy grain over everything; cuts land on the music's beat;
  paper rustle/cut SFX under the track.

Primitives to build for it:
- `paperEl` / `pivot` / `stepped` (+ `onTwos`) — shipped in v0.6
- ~~`parallax` — depth-layer offsets from one camera move~~ shipped in v0.19; the style-pack backlog is clear.

## Backlog (next rounds, roughly in order)

Researched 2026-10-21 round 2 (sweep report:
research/x-motion-sweep-2026-10-21-round2.md; the whole 2026-10-21
round-1 backlog is shipped) — take from the top, one per round:

- ~~`velocitySkew`~~ — shipped in v0.52.0: velocity-proportional
  shear with `trail` (skew follows the instantaneous velocity of an
  eased move) and `impact` (decaying ±skew oscillation) modes, plus
  the anchor recenter trick (`anchor:'start'`).
- ~~`noiseGlow`~~ — shipped in v0.53.0: boiling-light glow overlay —
  seeded value noise breathes the core's radius/brightness, six
  satellite blobs pulse on their own noise channels, sparkles burst
  on seeded cycles; `blend` picks the composite ('screen' default,
  'color-dodge' for the Procreate-Dreams blow-out). (Manon Louart
  Procreate Dreams glow tutorial.) The round-2 sweep backlog is now
  fully shipped.

Researched 2026-10-21 (gap analysis against the shipped 55, after
splitText / wipeReveal / confetti / cursor landed) — take from the
top, one per round:

- ~~`orbit`~~ — shipped in v0.29 (as a pose object {x, y, angle,
  scale}, matching travel/pathFly conventions).
- ~~`swing`~~ — shipped in v0.30.
- ~~`marquee`~~ — shipped in v0.31.
- ~~`marchingAnts`~~ — shipped in v0.32 (rect form).
- ~~`highlightBox`~~ — shipped in v0.33 (standalone primitive,
  not a drawOn preset — the wobble + pad ergonomics earned it).
- ~~`waveLine`~~ — shipped in v0.34.
- ~~`spotlight`~~ — shipped in v0.35. The researched-2026-10-21
  general backlog (orbit → spotlight) is now fully shipped.
- ~~`isoGear`~~ — shipped in v0.36 (teeth on the projected rim
  ellipse riding the mid-plane so tips clear both rim arcs,
  tangent-rotated; hub hole + face bolts; `rot` turns it).
- ~~`isoCone`~~ — shipped in v0.37.
- ~~`isoBolt`~~ — shipped in v0.38. The iso kit is complete for
  now: box, cylinder, wedge, pipe, gear, cone, bolt, sort.

From the X/social motion sweep of 2026-10-21 (full specs and
sources in research/x-motion-sweep-2026-10-21.md; engagement is
what the posts showed at sweep time):

- ~~`maskReveal`~~ — shipped in v0.39 (flat-colour cover + SVG
  mask blob hole; the original note's path-shaped aperture is
  a possible later variant).
- ~~`matchCut`~~ — shipped in v0.40 (shared-path driver:
  quadratic out-leg to p = 0.8, derivative-matched in-leg).
- ~~`inertia`~~ — shipped in v0.41.
- ~~`pixelDissolve`~~ — shipped in v0.42 (cells in the outgoing
  colour flip at hash delays, swelling just before they flip).
- ~~(original note) mosaic transition~~ — shipped in v0.59.0 as
  `mosaic`: each tile crops a window of scene A (`htmlA`), flips to
  the same window of scene B (`htmlB`) at its hash-staggered moment,
  swelling 1.28× around the flip; before `at` the grid returns
  full-bleed A, after `at + dur` `''`. Demo card + `mosaic-demo`
  composition + Prompt Gallery entry.
- ~~`charGrid`~~ — shipped in v0.43.
- ~~`assembleText`~~ — shipped in v0.44.
- ~~`textOnPath`~~ — shipped in v0.45 (smoothed-polyline input,
  arc-length placement; a segment-start bug in the sampler was
  caught on the verification still — letters bunched in the
  valley — and fixed).
- (original note) a whole string typeset along an SVG path by arc
  length, tangent-rotated, with a flowing offset: kinetic-type
  titles and circular badges. (@holke79 carousel.)
- ~~`isoTerrain`~~ — shipped in v0.46 (gaussian hill, fixed or
  orbiting focus).
- ~~`patternField`~~ — shipped in v0.47.
- ~~`slitScan`~~ — shipped in v0.48 (band copies overscanned by
  amp on both sides so shifts never open an edge gap). With
  this, the 2026-10-21 sweep backlog is fully shipped.
- (original note) smooth per-band time displacement: band b shifted
  by A·sin(phase + b·k), the Superman-titles streak warp; smooth
  where glitch is jagged. (@CcampFx's X thread on streaks and
  slit-scans — the sweep's one genuine X find.)
- ~~(Future track) WebGL liquid-metal logo sting~~ — committed
  by Robin 2026-10-21 ("实现液态金属这部分") and shipped in
  v0.49 as `liquidMetal`: raw WebGL1 raymarched SDF (no three.js
  dependency — one fullscreen-triangle shader, smooth-min union
  of JS-computed blob positions), players auto-paint the canvas
  after each render; 2-D chrome fallback when WebGL is missing.

## Backlog — 2026-10-22 sweep (@guanmo_ai "每天一个设计风格" 02 Swiss Style)

Source: https://x.com/guanmo_ai/status/2113059005555700049 — fully
open-sourced at github.com/guanmo-ai/design-style (styles/002-swiss-style:
storyboard, palette, type params, Remotion source, Python-synthesized
120 BPM score). Studied 2026-10-22 at Robin's request.

- ~~`relayMorph`~~ — shipped in v0.54 as `relay` (name shortened to
  match the library's one-word primitives): keyframed geometry —
  { at, x, y, w, h, r?, opacity? } poses interpolated with one easing,
  so one hero element persists across scene cuts, sliding and
  morphing pose to pose instead of vanishing at the cut.
- ~~Beat-locked cuts convention~~ — shipped in v0.54 inside the
  `swiss-relay` composition: a TUNE block (BPM 120 · fps 30 ·
  framesPerBeat 15 · beats [0, 60, 120, 180, 240]) puts every scene
  boundary and every relay key exactly on a beat.
- ~~Swiss skin / composition study~~ — shipped in v0.54 as the
  `swiss-relay` composition: grid-first layout (12×6, hairlines
  shown), one accent color only (Swiss red #E30613 on paper #F5F4F0 /
  black #111111), a single sans family with hierarchy by size/weight
  only, flush-left ragged-right, all square corners. A "style skin"
  counterpoint to the default STYLE.md look (round hero, capsule
  code bar, rotating scene colors) — candidate for a design-style
  series of our own.
- ~~Chapter formula~~ — shipped in v0.60.0 as the `chapter-formula`
  composition: hook 0–2s, chapters of 1.5s each = one hero + one
  action + one label, recap, outro card with source line — the film
  labels each segment's formula role as it runs. With this, the
  2026-10-22 Swiss sweep backlog is fully shipped.

## Rules for new effects

Frame-pure (a function of `frame` only), deterministic (randomness only
via `hash`), no DOM state, no assets. Every effect ships with: a site
demo card, a docs row, a CHANGELOG entry, and a still-frame check.

## Shipped 2026-10-22 (manual round, Robin: "别等 现在就开始")

- `splitFlap` — shipped in v0.56.0. Source study: React Bits' text
  shelf (via @yanliudreamer's design-resources Article, T-14). Their
  Split Flap was the frame-pure gap in our text kit: `scramble`
  resolves random glyphs; splitFlap cycles an *ordered* charset
  (blank → A → B → … → target), flipEvery/stagger knobs, foreign
  chars appear whole at their turn. Demo card + `flap-board`
  composition (statuses re-flap mid-film) + Prompt Gallery entry.
  React Bits remainder not taken: pointer/scroll-driven items
  (Warp/Pressure/Proximity/Cursor) violate frame-purity; Echo/Fold
  overlap trail/flipIn. Chapter formula still the only backlog item.

## Backlog — 2026-10-22 eve (via @neropursue resource list, Robin: "学习这些持续升级")
Source: Nero's "10 resources" post (9 links actually listed) + its embedded
motionin.design walkthrough video. Full note:
~/workspace/research_notes/neropursue-motion-resources.md
- ~~`portalWipe`~~ — shipped in v0.57: flat disc blooms from
  (x, y), swallows the outgoing scene (passed as `html`, SVG-mask
  clipped during the bloom, swallowed at full cover), holds, then
  contracts toward (x2, y2) revealing the incoming scene beneath;
  echo rings trail the rim.
- ~~`rings`~~ — shipped in v0.58: concentric thin rings around a
  focal point in three modes (pulse train / breathe / spin arcs),
  demo card + `rings-demo` composition + Prompt Gallery entry.
- ~~Site page optimization~~ — shipped in v0.61.0: editorial
  header line, tighter 3-column grid, hover-replay + lift +
  accent-dot scale; verified with before/after headless-Chrome
  screenshots (59 cards, 0 console errors).
- ~~`springSheet`~~ — shipped in v0.62.0: bottom-anchored sheet
  springs from its dock bar to its open height on a damped spring
  (stiffness 300 / damping 18, overshooting briefly before it
  settles), icons pop in staggered as it opens, collapses back to
  the dock at `closeAt` (collapse clamped at dockH). Source:
  @jo_exist "Bouncy Sheet + Dock" reel
  (https://www.instagram.com/reel/Dc9kdvUzeOH/). Demo card +
  `spring-sheet` composition + Prompt Gallery entry. With this,
  the 2026-10-22 eve backlog is fully shipped; remaining backlog
  is `sliceWave` only.
- Not taken: 21st.dev / kokonutui / v0 / base44 / uxpilot are React/web
  component ecosystems — reference only for the site, never the lib
  (frame-pure, no DOM state). skill-issue.in noted for the skill
  package's design-skill shelf, separate track.

## Backlog — 2026-10-23 sweep (motion-graphics techniques, rotated queries)
- ~~`sliceWave`~~ — shipped in v0.63.0: horizontal-slice wave
  displacement of arbitrary HTML — content split into N horizontal
  strips, each strip shifted horizontally by a sine field inside a
  gaussian packet travelling with the wavefront (the packet form
  is what distinguishes it from slitScan's continuous field).
  Technique behind @sebv_tv's hand-drawn frame-by-frame wave feel
  (Sébastien Vincent, OneHealth Summit film breakdown — splitting
  precomps into slices and animating each slice's rotation for 3D
  wave motion, comments answered the technique patiently). Source:
  https://www.instagram.com/p/DaQL-XvAvrD/. Distinct from `waveLine`
  (a drawn wavy stroke) — this displaces content, not geometry.
  Demo card + `slice-wave` composition + Prompt Gallery entry.
  With this, every backlog in this file is shipped — the backlog
  is empty; the next round starts with a fresh research sweep
  (X + GitHub) before picking a build item, per the
  backlog-exhausted rule.
- Not taken this round: ~25 social results were all CapCut/AE
  text-reveal tutorials (text-in-footage masks, glow wipes, track
  mattes) — everything dedupes against the existing text kit
  (typewriter, drawText, maskReveal, wipeReveal, splitText,
  textOnPath, scramble, splitFlap). LAIKA's smear-frame promo
  dedupes against `smear`; @my_english_is_perfect_'s trippy loop
  pattern-combining dedupes against `patternField`. Web sweep
  returned workflow articles (HyperFrames vs Remotion, Opus 5.5
  director prompts) — no new transferable techniques.

## Backlog — 2026-10-27 sweep (stagger/choreography + GitHub skills)

Backlog was empty after sliceWave (v0.63.0); this round's fresh sweep
(social.search rotated queries + X-targeted web + GitHub skills) filed
one buildable primitive. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`letterTrack`~~ — shipped in v0.64.0: animated letter-spacing
  (tracking) reveal — a whole word's letter-spacing animates from a
  wide (or tight) value to its resting value as one unit, with
  opacity riding the same ease — the kinetic-type move behind
  Jitter's letter-spacing animation
  (https://www.instagram.com/reel/Db-6RmFlPJv/). Distinct from
  `splitText` (per-character staggered entrances) and from
  `drawText`'s static `letterSpacing` option (a set value, not an
  animation). With this, the backlog is empty again.
- Not taken this round: stagger-timing tutorials (LottieFiles,
  @webin20sec, @zozaqa_studio, @ginyboi) restate the shipped
  `stagger` primitive and the house stagger rule; pixel-morph
  carousel dedupes against `morphShape`/`pixelDissolve`.
- Skill leads, not implemented: LottieFiles/motion-design-skill
  (choreography patterns — future composition recipes),
  ANVEAI/motion-pack, PHANTOMTONYT/motion-design-skills,
  tecnomanu/motion-video-styles, bypshkn/emaki.

## Backlog — 2026-10-28 sweep (motion graphics techniques / GSAP tips / Remotion / isometric)

Backlog was empty after letterTrack (v0.64.0); this round's fresh
sweep (social.search rotated queries + X-targeted web sweep)
filed one buildable primitive. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`speedLines`~~ — shipped in v0.65.0: anime speed lines —
  thin streaks radiating from a point during a fast window, full
  burst at spread 360 or a narrow trailing cone via angle +
  spread (the "SPEED LINES" panel of @ersharium's fast-motion
  tutorial, https://www.instagram.com/reel/DdtyTzjIiTe/; distinct
  from smear/trail/burst, which are ghosts or particles, not
  streaks). With this, the backlog is empty again.
- Not taken this round: Remotion/AI-workflow reels (Claude-prompted
  motion graphics, terminal inserts, cinematic camera) are
  workflow, not transferable techniques; CC Ball Action dots dedupe
  against pixelDissolve/mosaic; PS1 pixelation dedupes against
  pixelDissolve; orbiting animations dedupe against orbit;
  text-on-curve dedupes against textOnPath; 2.5D camera wipes
  dedupe against parallax + wipeReveal; whip-pans dedupe against
  whip; liquid-blob merge (blur + choker) overlaps liquidMetal's
  liquid territory and stays a recipe, not a primitive.

## Backlog — 2026-10-29 sweep (animation breakdown / Lottie / kinetic typography / UI micro-interaction)

Backlog was empty after speedLines (v0.65.0); this round's fresh
sweep (social.search rotated queries + X-targeted web sweep)
filed one buildable primitive. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`waveText`~~ — shipped in v0.66.0 (released 2026-11-08):
  per-letter travelling sine wave over a typeset string — each
  glyph drifts on a sine field with a per-letter phase stagger,
  so the sentence itself ripples (the Cavalry kinetic-type piece
  where letters drift horizontally and coalesce into a sentence,
  https://www.instagram.com/reel/DX6Huhosym8/; distinct from
  splitText/assembleText which are entrances, from letterTrack's
  spacing animation, and from waveLine's drawn stroke). Demo card
  + `wave-text` composition + Prompt Gallery entry. With this,
  the backlog is empty again.
- Not taken this round: breakdown-pose / anticipation explainers
  restate the shipped `anticipate` primitive; multiplane
  compositing and train parallax dedupe against `parallax`;
  wind-matched camera shake dedupes against `shake`; smear-frame
  multiples and hatched blur lines dedupe against `smear` /
  `speedLines`; Lottie Do's & Don'ts restate the house stagger
  rule; loading-dot / nav-bar micro-interactions dedupe against
  `pulse` / `pop`; Lottie Creator blur/shadow/tint slides are
  tool effects, not a frame-pure primitive.

## Backlog — 2026-11-09 sweep (animation breakdown / Lottie / isometric / spring UI + web + GitHub skills)

Backlog was empty after waveText (v0.66.0); this round's fresh sweep
(social.search rotated queries + X-targeted web sweep + GitHub skills
sweep) filed one buildable primitive. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`chroma`~~ — shipped in v0.67.0: chromatic-aberration RGB fringe
  over wrapped HTML — the clean content stays centred while red and
  cyan channel ghosts drift apart along `angle`; `mode:'pulse'`
  rides a sine envelope over the window (a beat-locked fringe spike),
  `mode:'sustain'` holds a constant offset with a slow breathing
  wobble (a permanent grade). The Vox look's signature trick (Chris
  Moran's "What makes Vox animations look so clean?" breakdown,
  https://www.instagram.com/reel/DLQ4Wp9pqv3/), corroborated by the
  Remotion Motion Design skill's VFX pipeline (ChromaticAberration
  as a subtle grade) and the Claude-motion CapCut finishing pass
  ("chromatic edges with a mask"). Distinct from `glitch` (jagged
  slices + re-rolled jitter, a transition window): chroma is smooth,
  continuous and slice-free. Demo card + `chroma` composition +
  Prompt Gallery entry. With this, the backlog is empty again.
- Not taken this round: Kenson's "Animation Smears" taxonomy dedupes
  against squash/smear/trail/speedLines/glitch (its pixel-sorting
  panel needs pixel-buffer access, outside the HTML-string primitive
  model); LottieFiles' principles/rules carousels restate the
  shipped stagger/morphShape/parallax/kenBurns/pop/anticipate/
  followThrough set; LottieFiles State Machines is an interactive
  tool feature, not frame-pure; the fake-3D "joystick" is a parallax
  recipe; spring onboarding cards and the isometric loader are
  component recipes; 3D/live-action/traditional pieces are out of
  scope. Skill leads, not implemented: nexuslinkproductions
  Remotion Motion Design skill (AE-grade 3D engine incl.
  ChromaticAberration — the chroma corroboration), nessalazne/
  aisocialhub-motion-graphics-skills (4 direction skills:
  purposeful motion / shot cohesion / real demos / focus highlight).

## Backlog — 2026-11-10 sweep (GSAP tips / text animation / easing / Remotion / isometric / spring UI / Lottie + web + GitHub skills)

Backlog was empty after chroma (v0.67.0); this round's fresh sweep
(social.search rotated queries, 75 results + X-targeted web sweep +
GitHub skills sweep) filed two buildable primitives. Sources and dedup
notes in research/x-motion-sweep-log.md.

- ~~`shine`~~ — shipped in v0.68.0: one band of light travelling
  across wrapped HTML (linear-gradient band, transparent edges,
  bright core, screen-blended; `angle` steers the travel
  direction, `width` the band as a fraction of the span, `amount`
  its peak opacity). The classic logo/card shine sweep — Remotion's
  effects system lists `shine()` as a keyframed effect
  (https://www.instagram.com/reel/DZ47wmCinCV/). Distinct from
  `flash` (full-frame impact flash) and from `fx` (grain +
  vignette, no travelling highlight). Demo card + `shine`
  composition + Prompt Gallery entry. With this, the remaining
  backlog is `frost` / `blur` only.
- ~~`frost` / `blur`~~ — shipped in v0.69.0 as `frost`: animated
  CSS blur over wrapped HTML — content starts behind frosted glass
  and clears (or blurs out) over the window. Source: Remotion
  `blur()` in the same reel, corroborated by Magnific Move's "Focus
  Reveal" frosted-glass reveal
  (https://www.instagram.com/p/DfVKp0uiK8P/); the reel re-appeared
  in the 2026-11-11 sweep as further corroboration. Distinct from
  `whip`'s blur value and `smear`'s motion blur. Demo card +
  `frost` composition + Prompt Gallery entry. With this, the
  remaining backlog is `dominoReveal` only.
- Not taken this round: Claude/AI-workflow reels are workflow, not
  techniques; Codrops' GSAP tips dedupe (SplitText masking against
  splitText/maskReveal; stagger direction is a future `stagger`
  option, not a primitive; the rest is GSAP tooling); LottieFiles'
  5 principles and gradient rules dedupe against the shipped
  stagger/morphShape/parallax/kenBurns/pop set and meshBg;
  CameraMotionBlur needs pixel buffers (out of scope); Magnific's
  Tracking/HUD and Reality Split are footage work (out of scope),
  Paper Echo dedupes against trail. Skill leads, not implemented:
  emilkowalski/skills review-animations, iart-ai/web-animation-skills
  (53 skills, 16 packs, MIT), GSAP Skills (official — already noted
  2026-10-21), haidrrrry/claude-remotion-skill (already upstream in
  ~/workspace/tools/).

## Backlog — 2026-11-11 sweep (motion graphics techniques / animation breakdown / spring physics UI animation / isometric animation)

Backlog was empty after frost (v0.69.0) apart from this round's fresh
sweep (social.search rotated queries, 50 results). Sources and dedup
notes in research/x-motion-sweep-log.md.

- ~~`dominoReveal`~~ — shipped in v0.70.0: domino topple-chain
  reveal (see Implemented above). With this, the backlog is empty
  again.
- Not taken this round: Quentin Belluc's anchor-bottom rise / offset
  timing / Bend-Bulge breakdown against pop/fadeUp/stagger; Chris
  Moran's Vox layered textured backgrounds as composition craft
  (meshBg/patternField territory); @studio.baseline's
  one-movement-to-patterns carousel against patternField/stagger/
  marquee; trippy-loop pattern combining against patternField;
  @sonduckfilm's top-5 techniques — CC Ball Action dots against
  pixelDissolve/mosaic, trim-path strokes against drawOn, camera
  focus-distance DOF blur as a tool feature overlapping the frost
  build, orbiting rings against orbit; @motion_ui_interface's
  slow-mo UI micro-interactions (morph-don't-swap, float-don't-
  vanish, draw-fill-wake, drop-then-bounce, fly-into-bin,
  follow-then-return) as component recipes against morphShape/pop/
  springSheet/drop/squash; Aaron Blaise's gibbon-swing arcs and
  @ema_colombo's anticipation/squash/secondary-action breakdown
  against followThrough/anticipate/squash; @redxvfx_'s 3D-camera
  lyric parallax against camera/parallax; the 2.5D wipe against
  parallax + wipeReveal; Kenson's "Animation Smears" taxonomy
  against the shipped smear set; LottieFiles' 5 principles against
  the shipped set; Magnific Move's "Motion Trends" — Focus Reveal
  is the frost corroboration, the rest footage/3D/recipes; the
  isometric message-box loader and Figma Motion demos as recipes/
  tooling; GSAP/Anime/Motion.dev/React-Spring roundups as tooling.

## Backlog — 2026-11-13 sweep (motion graphics / kinetic typography / logo reveal / isometric + UI micro-interaction / spring UI / AE breakdown / parallax + web + GitHub skills)

Backlog was empty after dominoReveal (v0.70.0); this round's fresh
sweep (social.search rotated queries — output files unreadable this
run, see the sweep log — + X-targeted web sweep + GitHub/Remotion
skills sweep) filed one buildable primitive. Sources and dedup notes
in research/x-motion-sweep-log.md.

- ~~`iris`~~ — shipped in v0.71.0: circular-aperture reveal (see
  Implemented above). With this, the backlog is empty again.
- Not taken this round: the kinetic-typography skill's Slam/Reveal
  timing rules (director guidance; Slam overlaps pop +
  velocitySkew); Codrops' GSAP scroll kinetic typography (SlowMo
  hold + zoom + letter trails — scroll-driven, trail overlaps
  `trail`); Chorono's Claude-Code title card (fade-up + underline +
  arc circle — all shipped); Motion Fab's strip-word (alternating
  side strips with motion blur — overlaps `sliceWave`, stays a
  recipe), shape-morph outline interpolation (`morphShape`),
  chrome-ball-to-ink melt (3D/material, out of scope); CapCut's
  masked reveals / blur transitions / parallax / fake-3D camera
  (dedupe against maskReveal / frost / parallax / camera);
  Remotion's HTML-in-canvas shader presentations (zoomBlur /
  dreamyZoom / filmBurn / ripple / crosswarp — per-pixel blending
  behind a Chrome flag, outside the HTML-string primitive model);
  the rest of Remocn's 59 transitions (scene-pair or shader work,
  not single-content primitives).

## Backlog — 2026-11-14 sweep (animation breakdown / GSAP tips / easing curves / Remotion / Lottie / text animation + web + GitHub skills)

Backlog was empty after iris (v0.71.0); this round's fresh sweep
(social.search rotated queries, 100 results across 2 calls — the
output files were readable this round, unlike 2026-11-13 — +
X-targeted web sweep, which returned nothing for site:x.com, +
GitHub/Remotion skills sweep) filed three buildable primitives.
Sources and dedup notes in research/x-motion-sweep-log.md.

- ~~`dotText`~~ — shipped in v0.72.0: halftone dot-filled text (see
  Implemented above). With this, the remaining backlog is
  `clockWipe` / `textWarp` only.
- ~~`clockWipe`~~ — shipped in v0.73.0: radial clock-hand sector
  reveal (see Implemented above). With this, the remaining backlog
  is `textWarp` only.
- ~~`textWarp`~~ — shipped in v0.74.0: field-warped kinetic type
  (see Implemented above). With this, the 2026-11-14 sweep backlog
  is fully shipped.
- Not taken this round: ~10 easing-curve explainers restate the
  shipped `fn` system (Adobevideo's "Niche Easing Curves" are named
  personas of shipped easings; "Buffering" stutter against
  `stepped`); Claude/ChatGPT + Remotion workflow reels are workflow,
  not techniques; LottieFiles' 5 principles re-appear, deduped;
  Mat Voyce's kinetic-type retrospective dedupes piece by piece
  (Inflate → squash/pop, MUTATE flashes / ZERO ENERGY cycling →
  chroma/glitch, HOPE→NOPE morph → morphShape+orbit, DAMN stretch
  → squash, NOW! scale+shadow → pop; MIRROR 3-D distortion out of
  scope); Figma Motion carousel — glitch letters → glitch/chroma,
  inflatable blobs / glossy 3-D Stretch are 3-D tooling, star→flower
  morph → morphShape, liquid-metal WOW → liquidMetal, circle-packing
  is a layout, F-logo assembly → assembleText; @synthymental's
  text-into-flower silhouette is a maskReveal recipe and its
  text-filled "BOO" is a text-fill variant of the dotText family,
  not filed separately; @kiel.d.m V.BOOST/V.SPIN 3-D extrusions are
  generator tooling, out of scope; "NEVER STOP CREATING" —
  word-multiply → marquee, STOP tunnel stays a kenBurns+marquee
  recipe, glitch STOP → glitch/chroma; "Cheesy 80s Zooms" —
  slide/stretch/inflate/flip/zoom/outline all shipped; browser→
  phone→icons morph → morphShape; 3-D planes + virtual camera →
  camera/parallax; parallax scroll → parallax; OLA / CRUX /
  vasilskakun logo reveals → spotlight/assembleText; AE Text
  Animator kinetic type, the Blender kinetic-typography addon and
  GSAP Timed Cards are tooling / component recipes; pop-up text →
  pop/splitText; pendulum reveal → swing; rotating phrases →
  marquee; sepia photo separation is footage work; Remotion's
  HTML-in-canvas shader presentations re-affirmed out of scope;
  Remocn's remaining transitions are scene-pair or shader work;
  @remotion/effects `venetianBlinds` not filed (slat rotation
  overlaps sliceWave's strip machinery — a possible future variant);
  React Bits react-animation — ShinyText → shine, GlitchText →
  glitch, BlurText → frost, DecryptedText → scramble, TextType →
  typewriter, GradientText is a fill style not motion, LetterGlitch
  → glitch, LightRays is background craft (meshBg territory).
  Skill leads, not implemented: remotion-dev/skills (official,
  already noted), nexuslinkproductions Remotion Motion Design
  (already noted 2026-11-10).

## Backlog — 2026-11-16 sweep (motion graphics techniques / kinetic typography / isometric / spring UI + animation breakdown / text warp / Remotion / easing)

Backlog was empty after textWarp shipped (v0.74.0); this round's fresh
sweep (social.search rotated queries, 100 results across 2 calls) filed
two buildable primitives. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`edgeBoil`~~ — shipped in v0.75.0: organic "boiling" outline
  wobble (see Implemented above). The 2026-11-17 sweep corroborated
  it (see below) and fixed the default step at 4 frames from
  @jejestudios' 8-swaps-a-second rate. With this, the remaining
  backlog is `varFont` only.
- ~~`varFont`~~ — shipped in v0.76.0: variable-font kinetic type
  (see Implemented above). The renderer caveat is closed by
  vendoring Roboto Flex at site/fonts/RobotoFlex-var.woff2 — the
  stock system fonts carry no variable font (verified 2026-11-18
  with fc-list + fontTools: wght 100–1000 / wdth 25–151). With
  this, the backlog is empty again.
- Not taken this round: @ginyboi's top-5 transitions and @sonduckfilm's
  top five re-appear, all shipped; @antonin.work's Frutiger digit-grid
  kinetic type dedupes against charGrid; @motiongraphictv's 'BALANCE'
  warping is a further textWarp corroboration; @holke79's blobby
  letterforms against morphShape; @kiel.d.m's STG V.SPIN / V.BOOST are
  3-D extrusion generator tooling, out of scope; Figma Motion carousel,
  Kenson's "Animation Smears", LottieFiles' principles carousels and the
  easing explainers all re-appear, deduped; the 'Animation Breakdown'
  reels (traditional pipeline craft) and the dance/VFX footage reels are
  out of scope; @sophuia's 10 UX animations are component recipes;
  @matt_penny_applied_ai's skill-level reel re-appears (domino panel
  already shipped, the rest are recipes / 3-D).

## Backlog — 2026-11-17 sweep (boiling line / hand-drawn wobble / variable font / SVG turbulence / grain + seamless loops / kinetic typography / logo reveal / isometric)

Backlog was `edgeBoil` / `varFont` after textWarp shipped (v0.74.0);
this round's fresh sweep (social.search rotated queries, ~100
results across 2 calls) filed 0 new buildable primitives — it
corroborated the already-filed `edgeBoil` instead of finding a new
one. Sources and dedup notes in research/x-motion-sweep-log.md.

- `edgeBoil` corroboration (shipped this round, v0.75.0):
  @jejestudios' "line boil" — every outline redrawn three ways and
  swapped eight times per second, mimicking old cartoons
  (https://www.instagram.com/reel/DemHJJmNEb5/) — the 8-swaps/sec
  rate sets the default `step` at 4 frames (30 fps);
  @sewellkillingstad's hand-traced line-boil type animation
  (https://www.instagram.com/reel/DVwRHnAjh0g/); the AE Turbulent
  Displace ×2 hand-drawn look
  (https://www.instagram.com/reel/DFYLGJsNmm_/); the Vox
  hand-drawn jitter/boil tutorial
  (https://www.instagram.com/reel/Dez2EqWorHx/); @osweltos'
  "SQUIGGLY LINE EFFECT" three-methods graphic
  (https://www.instagram.com/reel/Ddf1JqKhYXq/); Blender Grease
  Pencil Noise modifier as the same idea in 3-D
  (https://www.facebook.com/reel/1781056572604889/); the "on twos"
  12-fps fake-hand-drawn look
  (https://www.instagram.com/reel/DfrzCfrjq0u/) restates the
  shipped `onTwos`.
- Not taken this round: "How to make TRIPPY LOOPS vol.2"
  (https://www.instagram.com/reel/DbvAHTdNSwa/) pattern-combining
  dedupes against `patternField`; the letter-spacing three-step
  tutorial (MINNESOTA spreading apart,
  https://www.instagram.com/reel/DcOiUieJf8S/) dedupes against the
  shipped `letterTrack`; the 4-drawing seamless loop
  (https://www.instagram.com/reel/DYr4W5tuNPw/) and the ceiling-panel
  loop tutorial (https://www.instagram.com/reel/DdcD6qqgVEL/) are
  loop craft, not a primitive; LottieFiles' 5 rules
  (https://www.instagram.com/p/DQwZNBQD9y5/) re-appear, deduped;
  @yune75's Wave Warp showcase
  (https://www.facebook.com/reel/969024968876400/) overlaps
  `sliceWave` / `waveText`; the 'liquid appear' logo reveal
  (https://www.facebook.com/reel/1785101602799720/) dedupes against
  `liquidMetal` / `maskReveal`; @motiongraphictv's 'BALANCE'
  warping (https://www.instagram.com/reel/DDXbHHDIzyx/) is a further
  textWarp corroboration; logo-reveal breakdowns (Beyond Pictures,
  https://www.instagram.com/reel/DctDAgYzZVH/; vasilskakun,
  https://www.instagram.com/reel/Dd_dsCfB2k-/; the ST monogram,
  https://www.instagram.com/reel/DMXdObHSuOV/) dedupe against
  `spotlight` / `assembleText`; the isometric eStrude build
  (https://www.instagram.com/p/DQMa7E4kQiE/) and the isometric
  message-box loader (https://www.instagram.com/reel/DbBMsAgt7uT/)
  dedupe against the shipped iso kit; @holke79's kinetic-type
  carousel (https://www.instagram.com/p/DFIxZzhtW3e/) is textWarp /
  waveText territory; the A4 Kinetic Grid System
  (https://www.instagram.com/reel/DbdhuwlJ1Wg/) is layout craft;
  3-D loops, claymation, puppet and Blender breakdowns are footage /
  3-D tooling, out of scope.

## Backlog — 2026-11-18 sweep (variable font animation / kinetic type + spring physics UI animation / GSAP tips / text animation breakdown / logo reveal)

Backlog was `varFont` only after edgeBoil shipped (v0.75.0); this
round's fresh sweep (social.search rotated queries, ~100 results
across 2 calls) filed 0 new buildable primitives — it re-surfaced
the already-filed `varFont` source itself plus fresh corroboration.
Sources and dedup notes in research/x-motion-sweep-log.md.

- `varFont` corroboration (shipped this round, v0.76.0):
  @joshschaub.ch's "KineticType" — Variable Font Axes (Weight,
  Width, Italic) driven by Math.sin(time + textIndex) * 50 + 50,
  font 'lazer x compressed'
  (https://www.instagram.com/reel/DVN0yNWjTnW/); Monotype's
  Weight/Width slider demo cycling TIMELESS / VARIABLE / MODERN
  (https://www.instagram.com/reel/DZXova8FHdd/); Google Design's
  variable-fonts promo (ROBOT → ROBOTO); an Inter Variable
  weight-slider screen recording; @antonin.work's Font Merge
  variable-font tool (https://www.instagram.com/p/DerZbMtDHce/,
  tooling, out of scope); Studio Feixen's MOV Variable specimen
  (Cavalry-made typeface promo).
- Not taken this round: Figma Motion physics springs + Lottie
  export previews (https://www.instagram.com/reel/DfkZHadvRNw/,
  tooling); @walaber_ent's Godot spring blend-shapes (game
  engine, out of scope); LottieFiles Spring Curve / Physics
  Simulator (tooling); react-spring promo (a library, not a
  primitive); OriginOS 6 spring suite (OS UI, out of scope);
  @jermy.builds' 'Motion, Explained' spring explainer (director
  guidance, restates shipped pop / anticipate / springSheet);
  @sophuia's 10 UX animations (component recipes); LottieFiles'
  5 principles of ANIMATION TIMING (re-appears, deduped);
  'Cheesy 80s Zooms' (re-appears, all shipped); Adhemas
  'Do All Good' (the dotText source, re-appears). With this, the
  backlog is empty again.

## Backlog — 2026-11-19 sweep (motion graphics techniques / kinetic typography / text reveal / logo reveal + Remotion / spring UI / isometric / easing + web + GitHub skills)

Backlog was empty after varFont (v0.76.0); this round's fresh sweep
(social.search rotated queries, ~95 results across 2 calls, + a
Remotion @remotion/effects web sweep) filed four buildable
primitives. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`tvOff`~~ — shipped in v0.77.0: CRT power-off/on (see
  Implemented above). With this, the remaining backlog is
  `shatter` / `flicker`.
- ~~`venetianBlinds`~~ — shipped in v0.78.0: classic blinds
  transition (see Implemented above). With this, the remaining
  backlog is `shatter` / `flicker`.
- ~~`shatter`~~ — shipped in v0.79.0: the wrapped content breaks
  into tiles that fling outward with rotation under gravity and
  fade (negative strength implodes instead); square / bricks /
  triangle patterns, pattern origin and force centre separate (see
  Implemented above). With this, the remaining backlog is
  `flicker` only.
- ~~`flicker`~~ — shipped in v0.80.0: neon-sign flicker-on (see
  Implemented above). With this, the backlog is empty again.
- Not taken this round: @ginyboi's top-5 transitions re-appear
  (Hyperspace → speedLines, Gradient wipe → wipeReveal, the rest
  shipped); @sonduckfilm's documentary 3-D camera + DOF →
  camera/parallax; @yune75's Wave Warp / Bend →
  sliceWave/waveText; @em0n33y puppet compositing is footage
  craft; @sophuia's 10 UX animations re-appear (card flip →
  flipIn, number ticker → counterRoll, the rest component
  recipes); mirror-mask text reveals → maskReveal/wipeReveal; CC
  Light Sweep text → shine; Remocn's Paper Wobble → edgeBoil,
  Scribble Circle / Ink Arrow → drawOn/highlightBox, Glass Lens
  needs pixel magnification (out of scope), Keystroke / Cursor
  Gravity are component recipes; Remocn graphic looks — Riso
  Print (chroma-adjacent), Long Shadow, Frosted Clear → frost,
  LED Ticker → marquee, X-Ray Scan → wipeReveal+shine, Duotone
  Beat → dotText; Circuitry's scanlines/crt/dither/led/heatHaze
  are per-pixel grades, outside the HTML-string model; Remotion
  `curves()` is a colour grade, not motion; easing-curve
  explainers restate the shipped `fn` system; LottieFiles /
  Figma Motion / Claude+Remotion workflow reels are workflow or
  tooling.

## Backlog — 2026-11-22 sweep (neon flicker / kinetic typography / GSAP tips / Lottie + spring UI / isometric / motion graphics / Remotion)

Backlog was `flicker` only after shatter shipped (v0.79.0); this
round's fresh sweep (social.search rotated queries, ~91 results
across 2 calls) filed 0 new buildable primitives — it
re-corroborated the already-filed `flicker` instead of finding a
new one. Sources and dedup notes in
research/x-motion-sweep-log.md.

- `flicker` corroboration (shipped this round, v0.80.0):
  @rexadewa's six AE opacity expressions for neon flicker
  (https://www.instagram.com/reel/DZei5e-sReB/) — SMOOTH
  wiggle(2,50), BROKEN NEON wiggle(10,50,4,0.8), GLITCHY
  wiggle(5,20,2,1.2), CANDLELIGHT wiggle(5,15,3,0.2), ALARM
  |sin(time*3)|, BLINKING cos(time*8)>0.5 — the six-register
  taxonomy behind flicker's modes; @aniakubow's white-hot-core
  neon (https://www.instagram.com/reel/DePTsnVKv3I/ — white text
  + 4/12/28/60px layered text-shadows in #ff2e88) sets the glow
  rendering; @thestudiodsign's Figma OPEN sign
  (https://www.instagram.com/reel/DemfPXOhkH/ — Off→On→Off→On
  at 60/90/60ms, one tired letter looping) sets the startup slot
  length; @manueldoesmotion's posterizeTime(8)+seedRandom
  flicker (https://www.instagram.com/reel/DO_BGVyjOhJ/),
  @Noyse's wiggle(15,100) outer-glow flicker
  (https://www.facebook.com/reel/1323083419357180/), @ketutedit's
  FLICKER NEON expression
  (https://www.instagram.com/reel/Dc_PAiUTZMf/), @graffinity3d's
  Blender Noise F-Curve neon
  (https://www.instagram.com/reel/DD2H0tYJQMs/), @RaiyanShuv0's
  "Flicker Loop" AE preset
  (https://www.facebook.com/reel/1397401482513874/).
- Not taken this round: Canva neon tutorials (tooling); 3ds
  Max / Unreal / Blender neon (3-D tooling); spring/UI
  roundups — Figma Motion spring updates, @jermy.builds'
  'Motion, Explained' spring cheat sheet (Snappy 400/30, Smooth
  170/26, Playful 180/9), @kabarza elastic toggles, OriginOS 6
  spring suite, @codewithayansh spring pagination — all tooling /
  component recipes or director guidance restating shipped
  pop / springSheet / anticipate; @josephhaddad's 'Hidden Math'
  fluids explainer (animate physics not time, squircle,
  rubber-banding) is director guidance; @settigation's
  liquid-metal login split dedupes against liquidMetal; library
  roundups (GSAP / Anime / Motion / React-Spring) are tooling.
  With this, the backlog is empty again.

## Backlog — 2026-11-23 sweep (motion graphics techniques / logo reveal / kinetic typography / text reveal + Remotion / spring UI / isometric / easing + web + GitHub skills)

Backlog was empty after flicker (v0.80.0); this round's fresh sweep
(social.search rotated queries, ~100 results across 2 calls, + a web
sweep of the Hyperautomation Labs 20-repo Claude motion roundup +
GitHub skills sweep) filed two buildable primitives. Sources and
dedup notes in research/x-motion-sweep-log.md.

- ~~`echo`~~ — shipped in v0.81.0: AE Echo-style ghost stack over
  wrapped HTML (see Implemented above). With this, the remaining
  backlog is `fisheye` only.
- ~~`fisheye`~~ — shipped in v0.82.0: radial lens distortion over
  wrapped HTML (see Implemented above). The research spike the
  entry called for is done in the same round — feDisplacementMap
  with a procedurally generated radial PNG map, verified in
  headless Chrome before building. With this, the backlog is empty
  again.
- Not taken this round: @sonduckfilm's top-5 techniques re-appear
  (CC Ball Action dots → pixelDissolve/mosaic, trim-path strokes →
  drawOn, DOF focus distance → frost, orbiting ring → orbit,
  auto-orient → pathFly heading); Quentin Belluc's town breakdown
  re-appears (anchor-bottom rise / offset timing / Bend-Bulge, the
  jelly deformation is pixel warp, out of scope); @motionbydk's grid
  text-reveal (converging grid squares as a track matte →
  maskReveal/wipeReveal/pixelDissolve); @cheersjack's squeezy-type
  carousel (variable-metric type play → varFont, the cycling central
  word is a splitText/marquee recipe); Chris Moran's Vox layered
  textured backgrounds (composition craft, meshBg/patternField
  territory); @tsgoodlaz's Moho breakdown (rigging/hold-frame craft,
  out of scope); @matt_penny_applied_ai's '9 Claude Animation styles'
  re-appears (style prompts, not primitives; domino already shipped);
  easing explainers (@farees.shaikh, @kujma.9, @studio.baseline,
  Adobe 'Niche Easing Curves', DaVinci spline) restate the shipped
  `fn` system; Omni Flash / Google Flow logo reveals are AI video-gen
  workflows; LottieFiles' 5 principles re-appear, deduped;
  Claude/Remotion workflow reels are workflow, not techniques.
  Skill leads, not implemented: Hyperautomation Labs' 20-repo Claude
  motion roundup (tested 2026-11-14 — anatomy-reveal, three.quarks,
  react-postprocessing, librosa, WhisperX; no new frame-pure
  primitive), getkeyframes' 6 video skills, vanja.io's motion-graphics
  craft article (Remotion/HyperFrames/claude-motion already noted).

## Backlog — 2026-11-24 sweep (fisheye lens distortion / radial distortion / SVG displacement map + text animation breakdown / isometric animation / spring physics UI animation)

Backlog was `fisheye` only after echo shipped (v0.81.0); this
round's fresh sweep (social.search rotated queries, ~96 results
across 2 calls) filed 0 new buildable primitives — it
corroborated the already-filed `fisheye` instead of finding a new
one. Sources and dedup notes in research/x-motion-sweep-log.md.

- `fisheye` corroboration (shipped this round, v0.82.0):
  @motion.easyy's AE "Fish Eye" text effect — text warped onto a
  rotating sphere via Warp set to FishEye (Horizontal Distortion
  100) plus Optics Compensation at FOV 100
  (https://www.instagram.com/reel/Dcdsbn4tmqs/); @janek_crtv's
  fisheye text animation ("JUST DO IT" morphing into a phrase,
  https://www.instagram.com/reel/DGTZcCTKhw4/); @deyfilmit's
  Premiere Pro Lens Distortion fisheye tutorial
  (https://www.instagram.com/p/De8_QP8GRq0/); @samivart1's
  Paparazzi Animation Trend (IbisPaintX Transform > Fisheye Lens,
  https://www.facebook.com/reel/1524732072177171/);
  @kirill.blokhin_'s UIKit fisheye lens experiment — a translucent
  distorting lens over an icon pattern
  (https://www.threads.com/@kirill.blokhin_/post/DfX0pk7DdBo);
  @paper.design's Lens Distortion shader showcase
  (https://www.instagram.com/reel/Dcg80aYzYJt/).
- Not taken this round: kinetic-typography re-appears — Mat Voyce's
  16-loop retrospective and 2020 practice retrospective dedupe
  piece by piece against the shipped text kit; @kiel.d.m's STG
  V.EXPOGRID / V.BOOST against textWarp; @antonin.work's date-block
  kinetic type against charGrid; @motiongraphictv's 'BALANCE'
  warping against textWarp; Peter Quinn's 'Cheesy 80s Zooms'
  re-appears, all shipped; @cheersjack's 'Find a why' scattered
  words against splitText/marquee recipes; LottieFiles' typography
  rules are design guidance, not motion; @isometricked's ISOMETRICK
  line-work loop against the iso kit; CapCut kinetic-type tutorials
  against splitText/pop; Figma Motion's pixel-dot letters
  re-appear (the dotText source); the 'LENS DISTORTED VAPOR
  EFFECT' heat-haze word against sliceWave/chroma; Sony/Canon
  fisheye-lens promos are hardware marketing, not techniques;
  Blender/Maya fisheye camera tutorials are 3-D tooling;
  Premiere/InVideo fisheye how-tos are tooling for the filed
  fisheye itself. With this, the backlog is empty again.

## Backlog — 2026-11-25 sweep (rotated social.search: motion graphics
techniques / animation breakdown / GSAP tips / Remotion + Lottie /
easing curves / text animation / spring physics UI; ~110 results
across 2 calls; + GitHub skills sweep)

- ~~`waveWarp`~~ — shipped in v0.83.0: smooth sinusoidal displacement
  over wrapped HTML (AE Wave Warp / Alight Motion Wave Warp) —
  feDisplacementMap + procedurally generated PNG sine field, phase
  scrolling per frame, amplitude on the filter's `scale`, edge
  falloff within `amp` px of the region's borders. Source: @yune75
  (https://www.facebook.com/reel/969024968876400/).
- ~~`ribbedGlass`~~ — shipped in v0.84.0: ribbed / fluted-glass
  displacement over wrapped HTML — a periodic stripe field with a
  triangle-wave profile, the square-ish cousin of waveWarp's sine
  (see Implemented). Built standalone after considering the
  `shape:'ribbed'` variant: the map profile, the knobs (spacing /
  soft / scroll) and the rib-axis semantics differ, the PNG
  encoder and filter-id discipline are reused as-is. Corroborated
  2026-11-26 by @dsouzanirmala.in's animated stripe displacement
  map (https://www.instagram.com/reel/DbLgHytN-zX/),
  @creationeffects' ribbed glass
  (https://www.instagram.com/reel/DTBlmyLjvHo/),
  @thenotorious.rgb's SVG ribbed glass
  (https://www.instagram.com/reel/DfrUEOYhmYA/), @teamui_in's
  "REEEDED" (https://www.instagram.com/reel/DG7WKREzD0q/) and
  @jaidrenj's refracted glass
  (https://www.instagram.com/reel/DNGWB1lvReA/).
- ~~`gooey`~~ — shipped in v0.85.0: liquid blobs that melt into one
  mass — an SVG blur + alpha-contrast (feColorMatrix) filter over
  animated blobs, the classic gooey merge (see Implemented above).
  Corroborated 2026-11-27 by Animation Patterns, Miguel de Mora's
  Liquid Spheres, sunsided's Gooey and Hamza Syrage's Gooey Cursor
  (links in the Implemented entry). With this, the remaining backlog
  is `radialBlur` / `hueCycle` / `hudTrack`.
- ~~`radialBlur`~~ — shipped in v0.86.0: CC Radial Blur (zoom)
  over wrapped HTML — a stack of scaled copies of the content at
  falling opacity about a focal point, the sharp original on top
  (see Implemented). The research spike closed the open question
  in-round: two stills, defaults copies 16 / decay 0.75 /
  maxScale 1.45 (6 shows discrete ghosts, 12 faint stepping, 16
  at decay 0.75 smooth and indistinguishable from 24). Source:
  @sonduckfilm's Cine Techniques
  (https://www.instagram.com/reel/DcOm2jGTkHP/), corroborated
  2026-11-28 by @the.motionmagic, @jamovfx, @themotionpulse and
  the Photoshop zoom-blur recipe (links in the Implemented
  entry).
- ~~`hueCycle`~~ — shipped in v0.87.0: CSS hue-rotate colour cycle
  over wrapped HTML — `mode:'in'` sweeps `from` → `to` (default
  0 → 360, a full turn landing back on the original colours),
  `mode:'out'` unwinds, `mode:'sustain'` holds a fixed offset,
  `mode:'cycle'` spins forever at `speed` deg/frame (see
  Implemented above). Source: LottieFiles' "12 Principles of UI
  in Motion" (https://www.instagram.com/p/DQRfo65j3nm/ — the
  "Value Change" panel). The rest of that carousel dedupes (Offset
  & Delay → stagger, Dolly & Zoom → kenBurns, Parallax → parallax,
  Transformation → morphShape/morphPoly, Obscuration → noiseGlow,
  Masking → maskReveal, Easing → fn system, Parenting → relay,
  Dimensionality → flipIn/orbit, Overlay → wipeReveal, Cloning →
  echo). With this, the remaining backlog is `hudTrack`.
- ~~`hudTrack`~~ — shipped in v0.88.0: HUD tracking overlay —
  corner brackets + a live label riding a keyframed path on the
  pathFly arc-length walk, with a dotted trace of the travelled path
  and a live `x,y` readout in the label; `mode:'lock'` snaps the
  reticle onto one point with a pop and a blinking reticle (see
  Implemented above). The rest of that listicle dedupes (Paper Echo
  → echo, Focus Reveal → frost/iris, 3D Text → flipIn, Kinetic
  Typography → the text kit, Reality Split / Pop Silhouette /
  Window Cascade are compositing, out of scope). Corroborated
  2026-11-26: @mehulsen.in's glowing HUD circle tracked onto a
  moving watch (https://www.instagram.com/reel/DSKdaS_iIbl/ — Track
  Motion → null → HUD overlay parented, Screen blend, Deep Glow),
  @oblivixn.studios' OVN Trace auto colour-tracking HUD
  (https://www.instagram.com/reel/DaaKN6piKkT/ — corner-bracket
  focus rectangles + dashed lines follow the subject, no
  keyframes), @shcreativedept's "Trace Overlays"
  (https://www.instagram.com/reel/DUleg-NkW1K/ — red tracking
  boxes + dotted trace paths + coordinate readouts),
  @lottie.files' Heatmap HUD plugin
  (https://www.instagram.com/p/DeJ2T8Xj9oz/ — bounding boxes,
  tracking lines, coordinates, heatmaps), @brokemypencils'
  motion-analysis tracker
  (https://www.instagram.com/reel/DboVYecugbU/ — 'TD 01' bounding
  boxes + telemetry + connecting lines) and aescripts' Tracery 2
  (https://www.facebook.com/reel/1029709906624353/ — colour/motion
  tracking FUI overlays).

Not taken this round: Chris Moran's edge-boil tutorial re-appears
(https://www.instagram.com/reel/DZdCD2YNk4d/ — edgeBoil shipped
v0.75); @sonduckfilm's top-5 techniques re-appear
(https://www.instagram.com/reel/DdY60NUBmGL/ — CC Ball Action
dots → dotText, trim-path strokes → drawOn, DOF focus distance →
frost, orbiting ring → orbit, auto-orient → pathFly heading);
match-cut breakdowns re-appear (matchCut shipped v0.40); 3D text
Y-axis stacks (https://www.facebook.com/reel/1751338989610094/)
dedupe against flipIn; LottieFiles State Machines / Theming /
easing-101 / spring-curve posts are tooling or director guidance,
not primitives; Figma Motion physics springs + animation-style
presets (Burst/Ignite/Sweep/Slam/Descend/Magnify) are tooling;
GSAP stagger tutorials restate the shipped stagger primitive and
the house stagger rule; Claude/Remotion/AI-workflow reels
(@sferro.ai, Aasil Khan, @d370, @5d9f, @a117, @42e6) are workflow,
not techniques; kinetic-typography re-appears (PowerPoint kinetic
type, @d46f Kernference type, @tsgoodlaz breakdowns) all dedupe
against the shipped text kit; @isometricked / Blender 3-D
spheres-on-tracks are the iso kit / 3-D tooling; stop-motion and
puppet-compositing breakdowns are craft, out of scope.

GitHub skill leads (not implemented, noted for later):
social-media-skills/remotion-shorts-skill (kinetic-text shorts for
TikTok/Reels/Shorts, updated 2026-11-23 — a recipe source for
future text-kit compositions, not a primitive);
LottieFiles/motion-design-skill and PHANTOMTONYT/motion-design-skills
already noted in earlier rounds; buainoai/remotion-skills and
jincheng2026/jc-remotion-skills are Remotion workflow skills, no
new frame-pure primitive.

## Backlog — 2026-11-27 sweep (gooey effect animation / HUD tracking overlay)

Backlog was `gooey` / `radialBlur` / `hueCycle` / `hudTrack` after
ribbedGlass shipped (v0.84.0); this round's fresh sweep (rotated
queries: gooey effect animation + HUD tracking overlay — social.search
was upstream-unavailable tonight, both calls timed out after internal
retries and were not retried; fallback browser.search over the public
web, 2 queries) filed 0 new buildable primitives — it corroborated
the already-filed `gooey` (top of backlog) with 4 fresh web sources
instead of finding a new one. Sources and dedup notes in
research/x-motion-sweep-log.md.

- `gooey` corroboration (shipped this round, v0.85.0): Animation
  Patterns' "SVG Gooey Blob Effect with feGaussianBlur and
  feColorMatrix"
  (https://animationpatterns.art/animations/gooey-blob-construction/
  — blur + threshold 18/-7 and 21/-7, three circles converging
  through a shared filter region until their alpha fields fuse, then
  breathing back apart); Miguel de Mora's "Liquid Spheres SVGs"
  (https://www.mdemora.com/writing/liquid-spheres-svgs — the full
  alpha maths: A_out = 28A − 10, solid above 0.393 / gone below
  0.357, plus the orbiting-mass loop with satellites at different
  speeds); sunsided's "Gooey" Visual FX
  (https://sunsided.github.io/web-visual-fx/gooey — k=20, b=9,
  b ≈ k/2 keeps shapes at their original size, filter region
  -20%/140% so the blur never clips); Hamza Syrage's Gooey Cursor
  (https://hamza-syrage-portfolio.vercel.app/labs/gooey-cursor — a
  trail of blobs melting into each other, spring follow at different
  stiffnesses, blur 10px).
- `hudTrack` corroboration (all tooling/templates, hudTrack already
  filed): velements' HUD Animations store
  (https://velements.store/transitions/hud — brackets snap onto a
  target, the reticle blinks locked, a status label types itself
  out); BeamTracer's HUD plates
  (https://beamtracer.com/docs/viz/fx-rack/specimen — tracked
  points, graph panels, zoomed insets, titles); runcomfy's HUD
  Overlay node
  (https://www.runcomfy.com/comfyui-nodes/msch-comfyui-nodes/hud-overlay
  — corner brackets, crosshairs, scanlines, seeded jitter/flicker).
- Not taken this round: Effect.Labs' liquid-morph roundup
  (https://effect-labs.com/en/pages/liquid.html — Metaballs / Blob
  Morph / Lava Lamp are the gooey recipe or CSS keyframes, dedupe
  against the filed `gooey`); the OlafMotion Editing Widget template
  is an AE template, not a primitive. Coverage caveat: social.search
  was upstream-unavailable tonight, so the sweep ran over the public
  web instead of the social corpus — no genuine X post was retrieved
  tonight. With this, the remaining backlog is `radialBlur` /
  `hueCycle` / `hudTrack`.

## Backlog — 2026-12-01 sweep (motion graphics techniques / animation breakdown / spring physics UI animation / text animation / Remotion)

Backlog was empty after hudTrack shipped (v0.88.0); this round's fresh
sweep (rotated social.search, 50 results) filed 1 new buildable
primitive. Sources and dedup notes in research/x-motion-sweep-log.md.

- ~~`cursorReveal`~~ — shipped in v0.89.0: cursor-driven progressive
  reveal — a brush of radius `r` (default 48) travels a keyframed
  polyline `pts` over `dur` on the same arc-length walk as `pathFly`,
  uncovering the content only where it has passed, the revealed region
  persisting (an SVG mask: a white stroked path of the travelled
  portion, round caps/joins, over a black field, applied with
  `mask:url(#id)` like `portalWipe`'s bloom clip). Before `at` it
  returns '' and after `at + dur` it passes the html through untouched,
  so the reveal always completes. `cursor` (default true) draws the
  same arrow SVG as `cursor` at the head. `w`/`h` is the stage the mask
  covers (default 1280×720 — pass the demo card's 560×260 there).
  Source: Editory's cursor-reveal text animation
  (https://www.instagram.com/reel/DaSmOkXDHUb/ — a stroke-only
  rectangle swapped for a solid fill and set as an alpha matte, so the
  text appears only where the cursor passes; framed as the retention
  hack top creators use), corroborated by the track-matte reveal
  tradition (Skillshare / Noble Desktop / Medium AE track-matte
  tutorials). Distinct from `spotlight` (a dimmed stage with a lit
  hole that travels — nothing is ever revealed and kept), from
  `maskReveal` (one growing blob hole from a fixed centre) and from
  `iris` (a growing circle, no path, no persistence along a trail).
  With this, the backlog is empty again.

## Backlog — 2026-12-02 sweep (GSAP tips / isometric / easing / Lottie + kinetic typography / logo reveal / UI micro-interaction / AE transitions)

Backlog was empty after cursorReveal shipped (v0.89.0); this round's
fresh sweep (rotated social.search, 96 results in 2 calls, plus 2 web
searches for GitHub Remotion skills and the pixelate SVG-filter
recipe) filed 1 new buildable primitive. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`pixelate`~~ — shipped in v0.90.0: retro pixelation resolve over
  wrapped HTML (chunky → sharp, or the reverse) via the classic SVG
  pixelate filter (feFlood 2×2 sample + feComposite cell + feTile +
  feComposite in + feMorphology dilate — the Taylor Hunt recipe);
  `mode:'in'` (default) resolves over the window, eased on `fn`
  (cubicOut default), `mode:'out'` pixelates sharp → chunky,
  `mode:'sustain'` holds a fixed pixel size permanently
  (`at`/`dur` ignored); `size` (default 24) is the chunky pixel size
  in px at full amount. Research spike (headless Chrome stills, sizes
  32/24/16/8/4): 32px is abstract bars, 16px the legible chunky read,
  4px nearly sharp — defaults from the spike. Source: @type01's "FAST
  CAR" pixelated kinetic type
  (https://www.instagram.com/p/DHIvkg-MsV8/ — text morphs from distorted
  blue stripes into pixelated block letters), corroborated by Fancy
  Components' Pixelate SVG Filter
  (https://www.fancycomponents.dev/docs/components/filter/pixelate-svg-filter)
  and the Hacker News "Pixelating Live with SVG" thread
  (https://news.ycombinator.com/item?id=38752693). Distinct from
  `mosaic` (tiles flip A→B, no pixelation), from `pixelDissolve` (cells
  flip away, no refinement) and from `dotText` (a dot field, not square
  pixels). Demo card (hero word resolving in + sub-line pixelating
  out) + `pixelate` composition (150 f, coral PIXEL resolving 10–55
  from 32px blocks, blue sub-line resolving 60–100, teal SHARP
  pixelating out 110–145 to 20px blocks) + Prompt Gallery entry.
  With this, the backlog is empty again.

GitHub skill leads (not implemented, noted for later):
phamthanhnghia/remotion-agent-skills (remotion-animation —
rules/blueprints/transitions/techniques);
Vibha-Ramprakash/remotion-cinematic-skill (cinematic product-video
skill, 10 primitives incl. FluidGradientBg / SlidingSentence /
GlassCard); av/remotion-bits (Remotion Bits catalog);
iart-ai/motion-design-skills (Remotion video skill).

## Backlog — 2026-12-03 sweep (motion graphics techniques / animation breakdown / Remotion transitions / kinetic typography + spring physics UI animation / isometric animation / text reveal / logo reveal)

Backlog was empty after pixelate shipped (v0.90.0); this round's
fresh sweep (rotated social.search, 96 results in 2 calls, plus 1
web search for the KINETICS library) filed 2 new buildable
primitives. Sources and dedup notes in
research/x-motion-sweep-log.md.

- ~~`pillSlide`~~ — shipped in v0.91.0: a tab pill that slides
  between slots and stretches while it travels, because its leading
  and trailing edges ride two different damped springs: the front
  edge on ω₀ 19, the back edge on ω₀ 11, so the pill elongates
  mid-transit and snaps back to its rest width as the slow edge
  catches up (the "Two springs, not one" mechanism). `x0` / `x1`
  are the pill centre positions at rest, `y` its centre line, `w`
  (default 72) the rest width, `h` (default 36) the height (the
  pill is fully rounded, radius h/2), `at` / `dur` (default 30)
  the slide window — before `at` the pill rests at `x0`, after
  `at + dur` it rests exactly at `x1` (both edges settled by
  then); `omegaF` (default 19) / `omegaB` (default 11) are the
  two edge frequencies, `zeta` (default 0.7) the shared damping
  ratio (a little overshoot, the snap-into-place read), `color`
  (default '#3FB6FF') the pill colour. Both edges use the
  library's analytic `spring()` (frame-pure, deterministic — the
  same closed form `pop` / `springSheet` ride), so the pill is a
  pure function of the frame. Research spike (node, closed-form
  response): with the defaults the stretch peaks at 0.36× travel
  on frame 4 and both edges settle under 1% by frame 16 — a 160px
  hop stretches ~58px mid-flight. Direction-agnostic: the leading
  edge is whichever edge travels first, so a leftward slide
  stretches left. Source: @ui_motion_prompts' "Tab Bar - Under
  the Hood" (https://www.instagram.com/reel/DfqnvAxSEZD/ —
  front ω₀ 19 vs back ω₀ 11, Rigid +0px / Stretchy +147px /
  Gummy +280px presets), corroborated by @sagarsolves' Tab
  Switcher Motion tip
  (https://www.instagram.com/reel/Df8mCv3yRSr/ — "linear robotic
  snap vs fluid elastic spring stretch", 280 Hz spring with
  kinetic stretch) and @instagramsandeep's "Liquid Pill Nav"
  (https://www.threads.com/@instagramsandeep/post/DfQ-_-fid4n —
  a lime pill that stretches, overshoots and snaps into the next
  slot). Distinct from `travel` (a rigid A→B glide, no
  deformation), from `springSheet` (a sheet that springs open,
  not a pill that stretches in transit) and from `gooey` (blobs
  that fuse, no directed travel). Demo card (pill sliding between
  three tab slots, stretching mid-hop) + `pillslide` composition
  (150 f, pill hopping Overview → Analytics → Reports and back)
  + Prompt Gallery entry. With this, the remaining backlog is
  `bend`.
- ~~`bend`~~ — shipped in v0.92.0: arc-bend displacement over
  wrapped HTML — the whole picture curves into a parabolic arc (the
  Alight Motion Bend tool), so a straight banner smiles or frowns;
  `amp` is the peak bend in px at the arc ends (positive lifts them,
  negative droops them — the visual direction is the opposite of the
  field's sign, verified on stills), `axis` picks the bend direction;
  `mode:'in'` / `'out'` / `'sustain'` follow the family convention.
  Source: @yune75's Alight Motion techniques reel
  (https://www.facebook.com/reel/969024968876400/ — a red fish
  bent with the Bend tool). Distinct from `waveWarp` (a travelling
  wave, no standing arc), from `textWarp` (text-only arch) and from
  `fisheye` (a radial lens, not a one-axis arc). Demo card +
  `bend` composition + Prompt Gallery entry. With this, the remaining
  backlog is `letterSquash` / `threadPull` (2026-12-04 sweep).

GitHub skill lead (not implemented, noted for later): KINETICS, a
spring-physics interface-animation library — "MOTION THAT HAS
WEIGHT" (https://www.threads.com/@tab.was.here/post/Datfp9nEeST);
its GitHub URL is unverified (the web search surfaced only
unrelated Kinesis/Kinetics products), so no repo link is filed.

## Backlog — 2026-12-04 sweep (GSAP tips / easing / Lottie / isometric + text animation / logo reveal / spring UI / Remotion)

Filed from tonight's rotated social.search (96 results in 2 calls);
sources and dedup notes in research/x-motion-sweep-log.md. Take
from the top, one per round, after `bend` ships.

- ~~`letterSquash`~~ — shipped in v0.93.0: per-letter squash &
  stretch wave over a typeset string: each glyph scales x/y in
  opposition as a travelling wave passes (squash one way, stretch the
  other, volume-preserving like classic squash & stretch), so the word
  itself flexes instead of the whole element deforming at once. Source: Max Phillips'
  "Super Duper Quick Tip" text-animation reel
  (https://www.instagram.com/reel/DVhGwItiG43/ — per-letter
  squash & stretch via Illustrator Envelope Distort warp on letter
  paths). Distinct from `squash` (one deformation for the whole
  element), from `textWarp` (a position/rotation field, no per-glyph
  scale) and from `waveText` (per-letter drift, no scale change).
  Demo card + `letter-squash` composition + Prompt Gallery entry.
- `threadPull` — a thread that pulls through cursive letterforms:
  a single thread draws the word stroke by stroke, the thread head
  leading, the finished letters trailing behind it — playable
  forward and in reverse. Source: @sheikhsohel.in's "Thread
  Pulling Text Animation"
  (https://www.instagram.com/reel/DXrOj7XCbGX/ — a golden thread
  pulled to form 'elise' on a purple ground, forward and reverse,
  "No Plugins, 100% custom work"). Distinct from `drawOn` (an
  arbitrary polyline with no letterform path and no leading head)
  and from `textOnPath` (letters statically placed on a path, no
  drawing). Demo card + `thread-pull` composition + Prompt Gallery
  entry.

## Backlog — 2026-12-05 sweep (motion graphics techniques / animation breakdown / text animation / isometric animation + spring physics UI animation / Remotion transitions / logo reveal)

Filed from tonight's rotated social.search (100 results in 2 calls);
sources and dedup notes in research/x-motion-sweep-log.md. Take
from the top, one per round, after `letterSquash` ships.

- `threadPull` — carried over from the 2026-12-04 sweep (entry
  above): a thread that pulls through cursive letterforms, a single
  thread drawing the word stroke by stroke, the thread head leading,
  the finished letters trailing behind it — playable forward and in
  reverse. Source: @sheikhsohel.in's "Thread Pulling Text
  Animation" (https://www.instagram.com/reel/DXrOj7XCbGX/ — a
  golden thread pulled to form 'elise' on a purple ground, forward
  and reverse, "No Plugins, 100% custom work"). Distinct from
  `drawOn` (an arbitrary polyline with no letterform path and no
  leading head) and from `textOnPath` (letters statically placed on
  a path, no drawing). Demo card + `thread-pull` composition +
  Prompt Gallery entry.
- `particleAssemble` — a particle swarm that condenses into a
  shape: thousands of small objects (cubes, beads, spheres, pearls)
  flow in from scattered hash-seeded start positions and assemble
  into a target silhouette (a text mask or logo outline), each
  particle riding an eased path with a hash stagger, so the logo
  condenses out of a swarm instead of fading in. Source: the
  Blender logo reveal
  (https://www.instagram.com/reel/DLzquOwKMBE/ — thousands of
  small objects in four material passes flowing and assembling to
  form a stylised dark logo shape). Distinct from `assembleText`
  (whole letters fly in, no particle swarm), from `particleField`
  (ambient dots that never converge) and from `burst` (particles
  fly outward, never assemble). Demo card + `particle-assemble`
  composition + Prompt Gallery entry.

## Backlog — 2026-12-06 sweep (GSAP tips / easing curves / Lottie / kinetic typography + UI micro-interaction / AE transitions / logo reveal / text reveal)

Filed from tonight's rotated social.search (2 calls, 11 full entries
read); sources and dedup notes in research/x-motion-sweep-log.md. Take
from the top, one per round, after `particleAssemble` ships.

- ~~`borderBeam`~~ — shipped in v0.96.0: a luminous gradient segment travelling around a
  rounded-rect border, with a fading trail and a soft outer glow —
  the "thinking" / premium-button look: the beam orbits the
  perimeter forever at a steady angular speed, so a button or input
  pill always looks alive without any state change. Source:
  @aicoffeechat's Threads post
  (https://www.threads.com/@aicoffeechat/post/Dac2Rz9ilFx — a
  "Thinking..." input pill wearing a continuously shifting
  multicolor gradient border, plus a hover glow on a Subscribe
  button; the filed form is the travelling-beam version of that
  look, the Magic UI BorderBeam mechanism). Distinct from
  `marchingAnts` (discrete dashes marching, no glow, no gradient)
  and from `hueCycle` (hue-rotates the content, not a border beam).
  Demo card + `border-beam` composition + Prompt Gallery entry.

## Backlog — 2026-12-09 sweep (motion graphics techniques / spring physics UI animation / isometric animation / 3D text animation + GSAP tips / Lottie / kinetic typography / CSS animation + GitHub leg)

Filed from tonight's rotated social.search (2 calls, 96 results
read) plus a GitHub leg (browser.search); sources and dedup notes
in research/x-motion-sweep-log.md. Backlog was empty after
`borderBeam` (v0.96.0); take from the top, one per round.

- ~~`swipeCover`~~ — shipped in v0.97.0: a solid band sweeps across
  the frame, covering scene A and revealing scene B behind it — the
  Swipe Transition (#5) of @ginyboi's "top 5 transitions for motion
  designers" (https://www.instagram.com/reel/DZP70jtxGOL/ — an
  object swipes across the camera to cover and reveal the next
  scene, demoed by scaling up an object with position keyframes +
  a mask). `dir` (default 'right') is the travel direction ('left' /
  'down' / 'up'); the band is full-height (or full-width) and `band`
  (default the stage width/height — a full cover at the midpoint,
  the canonical object-swipe; smaller = a travelling stripe with
  both scenes visible at once) rides `fn` (cubicInOut default)
  over [at, at + dur]; scene A is clipped to the not-yet-swept
  side, scene B to the swept side, so the swap happens under the
  band. `color` (default '#101014') is the band — it must contrast
  with both scenes or the midpoint reads as nothing (the
  portalWipe lesson). Before `at` it returns `htmlA` untouched;
  after `at + dur` it returns `htmlB`; omit `htmlB` and the band
  sweeps over A and A returns; omit `htmlA` and B is revealed from
  black. `w`/`h` is the stage (default 1280×720). Distinct from
  `wipeReveal` (a mask sweep over one content — no cover object,
  no scene swap), from `portalWipe` (a disc, not a band), from
  `venetianBlinds` (N slats, no solid cover) and from `mosaic`
  (tiles flip, no travelling band). Demo card + `swipe-cover`
  composition + Prompt Gallery entry.
- ~~`meshWarp`~~ — shipped in v0.98.0 (see Implemented). Original note: free-form lattice warp: a grid of control points
  (rows × cols) displaced over time, the picture bending
  elastically — the Mesh Warp + Bezier Warp beat of @tcastro.motion's
  AE tutorial (https://www.instagram.com/reel/Dd9Hr7VxjE1/ — Mesh
  Warp rows/columns manipulated over time into a wavy, elastic
  text, then Bezier Warp corner handles for a fluid morph). Same
  PNG-map feDisplacementMap machinery as waveWarp/fisheye, but the
  map is a bilinear interpolation of a control lattice: each
  interior point carries a hash-seeded offset (or a
  caller-supplied `pts` grid), amplitude riding `fn` over
  [at, at + dur]; `mode:'in'` / `'out'` / `'sustain'`;
  `rows`/`cols` the lattice density; `amp` the peak displacement.
  Open question — research spike before building: the map
  resolution / control-point count that reads as elastic rather
  than lumpy (spike 3×3 vs 5×5 vs 8×6 lattices on a still).
  Distinct from `waveWarp` (a sine field, no free-form control),
  from `bend` (one parabola) and from `ribbedGlass` (a periodic
  triangle field). Demo card + `mesh-warp` composition + Prompt
  Gallery entry.
- ~~`dotFill`~~ — shipped in v0.99.0 (see Implemented). Original note: a travelling light fills each letter as it passes:
  @salar.aliyani7's reel (https://www.instagram.com/reel/DfAThJ5RNpS/
  — the word 'MOTION' in white outline, a glowing dot travels
  left→right along a dotted arc above the text, each letter filling
  solid white as the dot passes it). The text renders twice — an
  outline copy underneath, a solid copy on top — each letter's fill
  keyed to the dot's arc-length position (the `pathFly` walk): a
  letter fills (outline→solid, eased over `fill` frames) once the
  dot passes its centre; the dot itself drawn with a halo. `pts`
  the arc, `at`/`dur` the walk, `outline`/`color` the two inks,
  `dot`/`glow` the light. Distinct from `cursorReveal` (a mask
  uncovers hidden content along a path — here the letters are
  visible as outlines from the start and only the fill arrives)
  and from `threadPull` (a thread draws through the letters, no
  per-letter fill). Demo card + `dot-fill` composition + Prompt
  Gallery entry.
- `flame` — abstract fire from bobbing bars: many small rounded
  rectangles of hash-varied heights in yellow/orange/red stand on a
  baseline, each bobbing vertically on its own seeded phase with
  positional wiggle, spark particles floating up on top — the
  construction of @dash_nc's "Fire Breakdown"
  (https://www.instagram.com/reel/DXfQRrvD1WN/ — base shape, small
  orange/yellow rectangles moving up and down at the bottom, more
  rectangles in varying heights and colours, slider-driven extra
  vertical movement, wiggle, textured fills, floating sparks).
  `mode:'in'` grows the flames up over [at, at + dur], `'out'`
  dies down, `'sustain'` burns forever; `cols` the bar count,
  `height`/`width` the flame body, `colors` the heat palette
  (tallest = hottest core), `sparks` the ember count. Distinct
  from `particleField` (ambient dots, no flame body) and from
  `noiseGlow` (a glow overlay, no bar construction). Demo card +
  `flame` composition + Prompt Gallery entry.
- `foldPlane` — perspective fold of stacked content: the wrapped
  html is duplicated into `folds` horizontal strips, alternate
  strips hinged top/bottom and rotated in perspective
  (rotateX with a shared vanishing point) so the picture folds
  like a paper fan / accordion, the fold angle riding `fn` over
  [at, at + dur] — the CC Power Pin beat of @sebastian_jelic's
  Motion Tips Ep.8 (https://www.instagram.com/reel/DW1-62EESSf/ —
  'UNDERGROUND MUSIC' text comp duplicated, stacked, Power Pin
  perspective manipulated into a dynamic folding 3-D loop).
  `mode:'in'` folds flat→folded, `'out'` unfolds, `'sustain'`
  holds (optionally breathing on `speed`); `angle` the peak fold,
  `perspective` the camera distance, shade alternate strips so
  the fold reads. Distinct from `flipIn` (whole element flips,
  no strips) and from `venetianBlinds` (slats reveal, no hinge
  shading). Demo card + `fold-plane` composition + Prompt
  Gallery entry.
- `tileScroll` — seamless tiling of arbitrary html: the wrapped
  content repeats in a cols × rows grid (CC RepeTile / Motion
  Tile), the whole field scrolling on `vx`/`vy` px/frame and
  wrapping seamlessly, optionally mirror-tiled so edges always
  match — @adobevideo's seamless ceiling loop
  (https://www.instagram.com/reel/DdcD6qqgVEL/ — panels isolated,
  CC RepeTile duplicates them, position keyframed to loop,
  track mattes constrain) corroborated by @santhosh_graphics'
  Motion Tile (https://www.instagram.com/reel/DNtIyU2WNOp/).
  `tileW`/`tileH` the cell, `mirror` flips alternate cells,
  `mode:'in'`/`'out'` fade the field. Distinct from
  `patternField` (a drawn motif, not arbitrary html) and from
  `marquee` (one row, no 2-D tiling). Demo card + `tile-scroll`
  composition + Prompt Gallery entry.

## Backlog — 2026-12-11 sweep (animation breakdown / easing / text animation / logo reveal + Remotion transitions / UI micro-interaction / parallax / seamless loop)

Filed from tonight's rotated social.search (2 calls, 100 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `dotFill` / `flame` / `foldPlane` / `tileScroll`
after `meshWarp` (v0.98.0); `dotFill` shipped this round, take
from the top, one per round.

- `vegasStroke` — contour light segments racing around letter
  outlines: the text renders as an outline (stroke only) and
  short bright segments travel along the glyph contours with a
  glow, duplicated layers with directional blur stretching the
  streaks — @mayankg.design's AE 'Vegas' process breakdown
  (https://www.instagram.com/reel/DdlI57FROu-/ — Vegas effect
  Length/Rotation animated for light streaks on 'PROCESS
  BREAKDOWN', duplicated with Direction Blur + DeepGlow into a
  blue neon contour). Buildable form: SVG text with
  stroke-dasharray segments whose dashoffset advances by frame,
  2–3 glow layers (wider stroke, lower opacity) under a bright
  core; `segs` the segment count, `len` the segment length as a
  fraction of the dash period, `speed` the travel, `mode`
  in/out/sustain on the segment opacity. Distinct from `shine`
  (a band across the content, not along contours), from
  `drawOn` (a path draws once and stays, no racing segments),
  from `borderBeam` (a rect border, not glyph contours) and
  from `marchingAnts` (discrete editor dashes on a rect).
  Demo card + `vegas-stroke` composition + Prompt Gallery
  entry.

## Backlog — 2026-12-12 sweep (GSAP tips / spring UI / isometric / Lottie + motion graphics / kinetic typography / fire / particles)

Filed from tonight's rotated social.search (2 calls, ~82 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `flame` / `foldPlane` / `tileScroll` /
`vegasStroke` after `dotFill` (v0.99.0); `flame` shipped this
round, take from the top, one per round.

- `particleTunnel` — particles streaming through a tunnel: dots
  spawn near a vanishing point and rush outward past the camera
  on a perspective scale (small/faint at centre, large/bright at
  the edges), hash-seeded angles and depths looping seamlessly —
  @danzeyss's particle tunnel tutorial
  (https://www.instagram.com/reel/DH3WF85iIJC/). `n` the dot
  count, `speed` the rush, `colors` the palette, `mode`
  in/out/sustain on the stream density. Distinct from
  `speedLines` (streak lines, no depth scale) and from
  `particleField` (ambient drift, no vanishing point). Demo
  card + `particle-tunnel` composition + Prompt Gallery entry.
- `emitterTrail` — a particle emitter riding a path: sparks are
  born at a moving producer point (the `pathFly` walk), then age
  in place with drift, shrink and fade over their longevity, so
  the trail is a decaying wake behind the traveller —
  @vishy_visuals' airplane smoke trail (CC Particle Systems II
  producer expression-linked to the plane's position,
  https://www.instagram.com/reel/DcBoru_omgF/). `pts` the path,
  `rate` births per frame, `life` the longevity, `colors` the
  wake palette. Distinct from `trail` (ghost copies of the
  traveller itself) and from `burst` (one explosion, no moving
  producer). Demo card + `emitter-trail` composition + Prompt
  Gallery entry.

## Backlog — 2026-12-13 sweep (paper fold / seamless loop / variable font / SVG stroke + Remotion / parallax / logo reveal / UI micro-interaction)

Filed from tonight's rotated social.search (2 calls, ~98 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `foldPlane` / `tileScroll` / `vegasStroke` /
`particleTunnel` / `emitterTrail` after `flame` (v0.100.0);
`foldPlane` shipped this round, take from the top, one per
round. No new buildable primitive filed tonight: the paper-fold
queries returned physical paper craft, the rest deduped against
the existing API (smear, pillSlide, parallax, drawOn, gooey,
tileScroll's @adobevideo seamless ceiling re-appearing) or was
tooling/guidance.

## Backlog — 2026-12-14 sweep (AE expressions / kinetic typography / isometric / transitions + GSAP scroll / SVG path / parallax / logo reveal)

Filed from tonight's rotated social.search (2 calls, ~100 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `tileScroll` / `vegasStroke` / `particleTunnel` /
`emitterTrail` after `foldPlane` (v0.101.0); `tileScroll` shipped
this round, take from the top, one per round. No new buildable
primitive filed tonight: AE expression tutorials (linear /
valueAtTime / wiggle / loopOut / index) dedupe against
interpolate/spring/wiggle/stagger, GSAP scroll work against
parallax/kenBurns, the rest was tooling/guidance.

## Backlog — 2026-12-15 sweep (spring physics / easing / Lottie / neon stroke + morphing / liquid blob / card stack / countdown)

Filed from tonight's rotated social.search (2 calls, 82 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `vegasStroke` / `particleTunnel` / `emitterTrail`
after `tileScroll` (v0.102.0); `vegasStroke` shipped this round,
take from the top, one per round. No new buildable primitive
filed tonight: spring-vs-curve explainers dedupe against
spring/Easing, morph/liquid-blob tutorials against
morphShape/morphPoly/gooey, the rest was tooling/guidance.

## Backlog — 2026-12-17 sweep (displacement distortion / particle emitter / gradient animation / mask transition + GSAP scroll / kinetic typography / loop technique / UI micro-interaction)

Filed from tonight's rotated social.search (2 calls, 50 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `emitterTrail` after `particleTunnel` (v0.104.0);
`emitterTrail` shipped this round and the backlog is now empty —
the next round opens with a research supplement (X + GitHub)
before taking an item. No new buildable primitive filed tonight:
displacement/turbulent-displace tutorials dedupe against
edgeBoil/waveWarp/meshWarp/bend/ribbedGlass, gradient-warp
against meshBg, GSAP scroll/parallax against parallax/kenBurns,
the rest was tooling/guidance.

## Backlog — 2026-12-18 research supplement (backlog was empty)

Sweep: 2 social.search calls (trim paths / halftone / chart /
waveform + flow field / constellation / kaleidoscope / contour;
86 results) + GitHub check (av/remotion-bits, charts among its
ready-made components). Trim-paths tutorials are `drawOn`;
halftone text is `dotText`. Filed, in order:

- ~~`flowField`~~ — shipped in v0.106.0 (see Implemented).
- ~~`donutChart`~~ — shipped in v0.107.0 (see Implemented).
- ~~`waveform`~~ — shipped in v0.108.0 (see Implemented). Original note: audio-style bar visualizer: seeded spectrum bars
  bouncing on hash phases, optional mirrored reflection; pairs
  with the sfx score for podcast/voice pieces.
- ~~`constellation`~~ — shipped in v0.109.0 (see Implemented). Original note: network nodes drifting on hash orbits with
  proximity links fading by distance; the plexus background.
- ~~`gauge`~~ — shipped in v0.110.0 (see Implemented). Original note: dial with tick ring and a needle sweeping to a
  value on an overshoot ease, arc fill riding the needle.
- ~~`topoLines`~~ — shipped in v0.111.0 (see Implemented). Original note: concentric contour rings noise-displaced and
  slowly breathing, the topographic-map read.

## Backlog — 2026-12-19 sweep (isometric / spring physics / Lottie / easing)

Filed from tonight's rotated social.search (1 call, 4 queries,
50 results read); sources and dedup notes in
research/x-motion-sweep-log.md. Backlog was `donutChart` /
`waveform` / `constellation` / `gauge` / `topoLines` after
`flowField` (v0.106.0); `donutChart` shipped this round, take
from the top, one per round. No new buildable primitive filed
tonight: isometric posts were illustration/Figma tutorials
against the shipped iso kit, easing/spring explainers against
`Easing`/`spring`, the rest was tooling/guidance.

## Backlog — 2026-12-20 sweep (motion graphics / GSAP / Remotion / text animation)

Filed from tonight's rotated social.search (1 call, 4 queries,
60 results read); sources and dedup notes in
research/x-motion-sweep-log.md. Backlog was `waveform` /
`constellation` / `gauge` / `topoLines` after `donutChart`
(v0.107.0); `waveform` shipped this round, take from the top,
one per round. No new buildable primitive filed tonight:
text-animation tutorials (CapCut/AE/Alight Motion) dedupe
against splitText/waveText/letterTrack, liquid-text against
gooey/morphShape, pop-up text against pop/splitText, the rest
was tooling/guidance.

## Backlog — 2026-12-22 sweep (gauge dial / dashboard chart / SVG stroke / speedometer + isometric / Lottie / easing / spring UI)

Filed from tonight's rotated social.search (2 calls, 50 results
read); sources and dedup notes in research/x-motion-sweep-log.md.
Backlog was `gauge` / `topoLines` after `constellation`
(v0.109.0); `gauge` shipped this round, take from the top, one
per round. No new buildable primitive filed tonight: gauge /
speedometer posts corroborate tonight's build
(@juanpablo.editss 45 -> 240 FPS breakdown), isometric
tutorials dedupe against the shipped iso kit, easing/spring
explainers against `Easing`/`spring`, the rest was 3-D gauge
modelling and tooling.

## Backlog — 2026-12-23 sweep (topographic contour / generative art / SVG path / audio-reactive)

Filed from tonight's rotated social.search (1 call, 4 queries,
50 results read); sources and dedup notes in
research/x-motion-sweep-log.md. Backlog was `topoLines` after
`gauge` (v0.110.0); `topoLines` shipped this round and the
backlog is now empty — next round opens with a research
supplement. No new buildable primitive filed tonight: contour
posts corroborate tonight's build (Cybliz Dcode's coded
"TOPOGRAPHIC FLOW" contour effect), the rest was cartography
explainers and 3-D terrain modelling.

## Backlog — 2026-12-24 research supplement (backlog was empty)

Sweep: 2 social.search calls (kaleidoscope/mandala, radar/sonar
sweep, spirograph/harmonograph, voronoi + animated charts,
candlestick, heatmap calendar, sankey/funnel; 100 results).
Kaleidoscope/mandala loops are everywhere (@futuremaster7,
@burtveracruz) with no wedge-symmetry primitive in the library;
chart posts show heatmaps (midudev's Mono Charts activity
heatmaps https://www.threads.com/@midu.dev/post/DcJUeY0CmFr,
@avi_vashishta29's GitHub contribution graph
https://www.instagram.com/reel/De9A5RAyQRF/) and a morphing
radial chart (Brik.space https://www.instagram.com/p/Dd8imWwDg2i/)
— both gaps next to bars/donutChart/gauge. Filed, in order:

- ~~`kaleidoscope`~~ — shipped in v0.112.0 (see Implemented).
- ~~`heatmap`~~ — shipped in v0.113.0 (see Implemented). Original note: calendar contribution grid: cols x rows cells
  popping in on a diagonal wave, intensity scale per cell
  (seeded or caller data), rounded cells with gaps; the
  GitHub-graph / activity-heatmap read.
- ~~`radarChart`~~ — shipped in v0.114.0 (see Implemented). Original note: spider chart: axes radiating from a centre,
  polygon(s) growing out along each axis to their values over
  a web of rings, axis labels; the skills-comparison read.
- ~~`candlestick`~~ — shipped in v0.115.0 (see Implemented). Original note: OHLC candles landing one by one on a price
  axis, wicks and bodies, up/down colours, optional moving
  average line drawing over them; the trading-chart read.
- ~~`spirograph`~~ — shipped in v0.116.0 (see Implemented). Original note: hypotrochoid curve drawing itself: a pen
  riding a rolling circle inside a ring traces the rosette,
  optionally several pens / colour cycling; the harmonograph
  read.
- ~~`voronoi`~~ — shipped in v0.117.0 (see Implemented).
- ~~`phyllotaxis`~~ — shipped in v0.118.0 (see Implemented).
- ~~`boids`~~ — shipped in v0.119.0 (see Implemented). Flocking agents: separation / alignment / cohesion
  (Reynolds 1987) integrated deterministically from frame 0 so
  the flock stays frame-pure; triangular agents banking into
  turns, optional attractor path the flock follows; the
  murmuration read. (Filed 2026-12-30 sweep: @arpita_techai
  4,000-particle boids https://www.instagram.com/reel/Dg-RMrtx6qZ/,
  @dariendrito TouchDesigner flocking study
  https://www.instagram.com/reel/DfrzhHdBfzM/.)

## Backlog — 2027-01-01 research supplement (backlog was empty)

Sweep: 2 social.search calls (pendulum wave / Fourier epicycles /
Game of Life / L-system + truchet tiles / sankey / sorting
visualization / string art; 99 results). Pendulum-wave
explainers are everywhere (@mathbagel, @equationsinmotion,
@sciencevisualised — 15 graded pendulums released together,
patterns emerging from period ratios) with no apparatus
primitive in the library; truchet-tile motion experiments
(@kiel.d.m https://www.instagram.com/p/DGy5n2WRp4c/,
@jaev.gallery https://www.instagram.com/reel/DfPr5Xzj4H3/) and
Fourier-epicycle drawing (Philosophy Of Physics
https://www.facebook.com/reel/1453121436662189/) likewise.
Filed, in order:

- ~~`pendulumWave`~~ — shipped in v0.120.0 (see Implemented).
- `truchetTiles` — quarter-arc Truchet tiles on a grid, each
  tile hash-rotated so arcs join into continuous winding paths;
  tiles flip rotation on a staggered wave so paths re-route;
  the maze/pipe read. Distinct from `patternField` (motif, no
  path continuity) and `tileScroll` (arbitrary html).
- `fourierDraw` — epicycle chain: nested rotating circles
  (DFT of a caller path or a built-in shape) whose tip traces
  the outline, trail drawing behind it; the "circles drawing
  anything" read. Distinct from `spirograph` (two gears).
- `lSystemTree` — L-system branching tree growing generation by
  generation, branches tapering, leaves popping at tips; seed
  jitter per branch. Distinct from `isoTerrain` (heightfield).
- `cellularLife` — Game-of-Life cellular automaton integrated
  deterministically from a seeded soup (frame-pure like boids),
  cells age-coloured; glider/still-life patterns. Distinct
  from `heatmap` (static data grid).
- `sankeyFlow` — sankey flow diagram: source nodes splitting
  into weighted ribbons flowing to targets, ribbons drawing in
  with particles riding them; the budget/energy-flow chart
  read. Distinct from `bars`/`donutChart`.
