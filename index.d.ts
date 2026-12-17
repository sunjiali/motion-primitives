/**
 * motion-primitives — frame-pure motion building blocks for AI-generated
 * videos. Every function is a pure function of the frame number.
 */

export interface XY { x: number; y: number }

export interface AtOpts { at?: number; dur?: number }

export interface FlyResult extends XY { p: number; raw: number; done: boolean }
export interface SquashResult { sx: number; sy: number }
export interface SceneResult { index: number; lf: number; len: number }
export interface TransitionResult { opacity: number; scale: number }
export interface BeatResult { x: number; s: number }
export interface TravelResult extends XY { p: number; done: boolean }
export interface PolyResult { attr: string; len: number }
export interface CameraKey { at: number; x: number; y: number; zoom: number }

/** Springy scale-in with physical overshoot. Returns a scale factor. */
export function pop(frame: number, o?: AtOpts & { from?: number }): number;
/** Generic eased progress helper. Returns 0..1 (eased). */
export function ease(frame: number, o?: AtOpts & { ease?: string }): number;
/** Fade + rise entrance. Returns a CSS style string. */
export function fadeUp(frame: number, o?: AtOpts & { dy?: number }): string;
/** Breathing scale for "look here" targets. Returns a scale factor. */
export function pulse(frame: number, o?: { amp?: number; speed?: number }): number;
/** Integer count-up. Returns the current integer. */
export function countUp(frame: number, o?: AtOpts & { to?: number; from?: number }): number;
/** Start-frame helper for staggered groups. */
export function stagger(i: number, o?: { at?: number; gap?: number }): number;
/** Eased arc flight between two points. */
export function fly(frame: number, o: AtOpts & { from: XY; to: XY; arc?: number }): FlyResult;
/** Ghost positions trailing a flight. */
export function trail(frame: number, o: AtOpts & { from: XY; to: XY; arc?: number; n?: number }): XY[];
export interface SmearGhost extends XY { scale: number; opacity: number }
/** Motion blur: exposure ghosts sampled at earlier frames along a fly path.
 *  Blur length follows velocity — no blur at rest, stretch at speed. */
export function smear(frame: number, o: AtOpts & { from: XY; to: XY; arc?: number; samples?: number; span?: number; opacity?: number; fullAt?: number }): SmearGhost[];
/** Squash-and-settle after a landing. Pass the frames since landing. */
export function squash(frameOffset: number, o?: Record<string, unknown>): SquashResult;
/** A circle, optional glossy candy look. Returns an HTML string. */
export function dot(o: { x: number; y: number; r: number; color: string; candy?: boolean; scale?: number; opacity?: number }): string;
/** Expanding ring after an event. Returns an HTML string. */
export function ripple(frame: number, o: AtOpts & XY & { color?: string; maxR?: number }): string;
/** Confetti / particle burst. Returns an HTML string. */
export function burst(frame: number, o: AtOpts & XY & { n?: number; colors?: string[] }): string;
/** Pill badge that pops in. Returns an HTML string. */
export function badge(frame: number, o: AtOpts & XY & { text: string; bg?: string; color?: string }): string;
/** Breathing dashed target ring. Returns an HTML string. */
export function targetSlot(frame: number, o: XY & { r: number; color?: string }): string;
/** Scene bookkeeping: which scene a frame belongs to, and its local frame. */
export function scene(frame: number, ranges: Array<[number, number]>): SceneResult;
/** Edge fade/scale for scene transitions. */
export function transition(lf: number, len: number, frames?: number): TransitionResult;
/** Decaying rotational shake. Returns a CSS transform value. */
export function wiggle(frame: number, o?: AtOpts & { amp?: number; freq?: number }): string;
/** Self-typing text with optional blinking caret. */
export function typewriter(frame: number, o: AtOpts & { text: string; cps?: number; caret?: boolean }): string;
/** Deterministic 0..1 hash of an integer (seeded randomness that never changes). */
export function hash(n: number): number;
/** Directed entrance: anticipation slide with settle. */
export function beat(frame: number, o?: AtOpts & { dist?: number; dir?: number }): BeatResult;
/** Gravity fall with a squash landing. Returns a translateY in px. */
export function drop(frame: number, o?: AtOpts & { from?: number }): number;
/** Fast-start, slow-stop glide to a resting point. */
export function travel(frame: number, o: AtOpts & { from: XY; to: XY }): TravelResult;
/** Screen shake offsets. */
export function shake(frame: number, o?: AtOpts & { amp?: number }): XY;
/** Camera punch-in scale around a focus point. */
export function punch(frame: number, o?: AtOpts & { scale?: number }): number;
/** White flash overlay opacity (0..1). */
export function flash(frame: number, o?: AtOpts): number;
/** Virtual camera: keyframed focus + zoom transform for a stage. Returns a CSS transform. */
export function camera(frame: number, keys: CameraKey[], stage?: { w: number; h: number }): string;
/** The camera move felt at a depth: 1 = camera() exactly, 0 = never moves, between = parallax layer. Returns a CSS transform. */
export function parallax(frame: number, keys: CameraKey[], depth: number, stage?: { w: number; h: number }): string;
/** Animated gradient-mesh background. Returns a CSS background value. */
export function meshBg(frame: number, o?: { c1?: string; c2?: string; c3?: string; base?: string }): string;
/** Self-drawing stroke (SVG path with dash animation). Returns an HTML string. */
export function drawOn(frame: number, o: AtOpts & { d?: string; points?: string; len?: number; color?: string; width?: number }): string;
/** Points + total length for hand-built polylines. */
export function poly(points: Array<[number, number]>): PolyResult;
/** Animated bar chart. Returns an HTML string. */
export function bars(frame: number, o: AtOpts & { data: number[]; labels?: string[]; color?: string; max?: number }): string;
/** Text that decodes out of a glyph pool. */
export function scramble(frame: number, o: AtOpts & { text: string; pool?: string }): string;
/** Airport split-flap board: characters cycle through an ordered charset and clack into place. */
export function splitFlap(frame: number, o: AtOpts & { text: string; charset?: string; flipEvery?: number; stagger?: number }): string;
/** Slow zoom for still images. Returns a CSS transform. */
export function kenBurns(frame: number, o?: { dur?: number; from?: number; to?: number }): string;
/** Idle micro-motion breathing scale. Returns a scale factor. */
export function breathe(frame: number, o?: { amp?: number; speed?: number }): number;
/** Film grain + vignette finishing overlay. Returns an HTML string. */
export function fx(frame: number, o?: { grain?: number; vignette?: number }): string;
/** A cut-paper shape: flat fill, hard offset thickness shadow, resting tilt. */
export function paperEl(o: { x: number; y: number; w?: number; h?: number; color: string; shape?: 'rect' | 'circle' | 'blob'; thick?: number; rot?: number; radius?: number; scale?: number; opacity?: number; shadow?: string }): string;
/** Paper-puppet joint rotation. Returns a CSS transform value. */
export function pivot(frame: number, o?: AtOpts & { from?: number; to?: number; steps?: number }): string;
/** Eased progress snapped to N discrete levels (stop-motion timing). */
export function stepped(frame: number, o?: AtOpts & { steps?: number }): number;
/** Snap a frame down to a multiple of `every` (shot-on-twos timing). */
export function onTwos(frame: number, o?: { every?: number }): number;
export interface WhipResult { x: number; blur: number; raw: number; active: boolean }
/** Whip-pan transition: strip offset + mid-pan blur peak for two side-by-side scenes. */
export function whip(frame: number, o?: AtOpts & { dir?: 1 | -1; width?: number; maxBlur?: number }): WhipResult;
export interface PathFlyResult extends XY { angle: number; p: number; done: boolean }
/** Constant-speed flight along a polyline, with heading angle. */
export function pathFly(frame: number, o: AtOpts & { pts: Array<[number, number]> }): PathFlyResult;
/** Pose on a circular orbit: elliptical squash and optional depth scaling. Returns {x, y, angle, scale}. */
export function orbit(frame: number, o: { cx?: number; cy?: number; r?: number; speed?: number; phase?: number; squash?: number; depth?: boolean }): { x: number; y: number; angle: number; scale: number };
/** Pendulum swing as a rotate() transform string; optional exponential decay settles it to rest. */
export function swing(frame: number, o: { at?: number; maxDeg?: number; period?: number; phase?: number; decay?: number }): string;
/** Seamless infinite scroll strip: one content unit of `unit` px repeated and translated modulo unit. Returns a clipped strip div. */
export function marquee(frame: number, o: { content: string; unit: number; width: number; x?: number; y?: number; speed?: number; dir?: string }): string;
/** Animated dashed selection outline (marching ants) around a rect. Returns an SVG string. */
export function marchingAnts(frame: number, o: { x?: number; y?: number; w: number; h: number; color?: string; width?: number; dash?: number; speed?: number; r?: number }): string;
/** Hand-drawn-feeling highlight box that sketches itself around a region over dur frames. Returns an SVG string. */
export function highlightBox(frame: number, o: { x?: number; y?: number; w: number; h: number; at?: number; dur?: number; color?: string; width?: number; pad?: number; wobble?: number; seed?: number }): string;
/** Animated sine wave line with scrolling phase and an optional centre-swell taper. Returns an SVG string. */
export function waveLine(frame: number, o: { x?: number; y?: number; w?: number; amp?: number; wl?: number; speed?: number; color?: string; width?: number; taper?: number }): string;
/** Dimmed-stage spotlight overlay with one lit hole; the hole is static (x, y) or travels between keyframes. Returns an overlay div. */
export function spotlight(frame: number, o: { x?: number; y?: number; keys?: { f: number; x: number; y: number }[]; r?: number; feather?: number; alpha?: number }): string;
export interface RelayKey { at: number; x: number; y: number; w: number; h: number; r?: number; opacity?: number }
export interface RelayResult { x: number; y: number; w: number; h: number; r: number; opacity: number; seg: number; p: number; done: boolean }
/** Keyframed geometry relay: one hero element's pose (x, y, w, h, corner radius, opacity) interpolated across keyframes with a single easing, so the element persists across scene cuts — sliding, stretching and morphing from pose to pose instead of vanishing. Before the first key and after the last, the pose holds. Returns the interpolated state. */
export function relay(frame: number, o: { keys: RelayKey[]; fn?: string }): RelayResult;
/** Scene-change cover in the outgoing scene's colour with an organic blob hole growing through it. Returns an overlay div ('' once fully revealed). */
export function maskReveal(frame: number, o: { at?: number; dur?: number; x?: number; y?: number; w?: number; h?: number; color?: string; seed?: number }): string;
/** Matched-cut travel driver: outgoing element reaches p = 0.8 at the cut; the incoming continues at matched pose and velocity to p = 1. */
export function matchCut(frame: number, o: { at?: number; out?: number }): { phase: string; p: number; v: number };
/** Mosaic scene transition: a grid of flat cells in the outgoing colour flips away at hash-staggered frames. Returns an overlay div ('' once dissolved). */
export function pixelDissolve(frame: number, o: { at?: number; dur?: number; w?: number; h?: number; cols?: number; rows?: number; color?: string; seed?: number }): string;
/** A living wall of glyphs: every cell flips character at hash-staggered intervals. Returns a positioned div. */
export function charGrid(frame: number, o: { cols?: number; rows?: number; size?: number; x?: number; y?: number; chars?: string; color?: string; accent?: string; seed?: number; interval?: number }): string;
/** Glyphs fly in from a hash scatter to their typeset slots (mode 'out' disperses). Returns a positioned div. */
export function assembleText(frame: number, o: { text: string; at?: number; dur?: number; x?: number; y?: number; size?: number; color?: string; seed?: number; mode?: string; weight?: number }): string;
/** A string typeset along a smoothed polyline by arc length, tangent-rotated, flowing at `speed`. Returns a positioned div. */
export function textOnPath(frame: number, o: { text: string; pts: number[][]; size?: number; color?: string; speed?: number; offset?: number; loop?: boolean; weight?: number; x?: number; y?: number }): string;
/** Seamless animated pattern backdrop: one motif tiled with a travelling per-tile phase (spin / pulse / wave). Returns a positioned div. */
export function patternField(frame: number, o: { w?: number; h?: number; tile?: number; motif?: string; motion?: string; color?: string; bg?: string; speed?: number; x?: number; y?: number }): string;
/** Smooth slit-scan streak warp over wrapped HTML: band-clipped copies shifted by a travelling sine field. Returns an HTML string. */
export function slitScan(frame: number, o: { html: string; h?: number; bands?: number; amp?: number; waves?: number; speed?: number; at?: number; dur?: number }): string;
/** Travelling wave packet over horizontal slices of wrapped HTML: a wavefront crosses the scene over `dur` frames and each strip shifts horizontally by a sine field inside a gaussian packet around the front, so the wave passes through and leaves the content undisturbed. Returns the input HTML untouched before `at` and after the window. Distinct from slitScan's continuous warp. */
export function sliceWave(frame: number, o: { html?: string; at?: number; dur?: number; slices?: number; amp?: number; waves?: number; width?: number; dir?: string }): string;
export function letterTrack(frame: number, o: { text?: string; at?: number; dur?: number; from?: number; to?: number; size?: number; color?: string; fontFamily?: string; weight?: number }): string;
/** Anime-style speed lines: thin streaks radiating from (x, y) during a fast window — a full impact burst at spread 360, or a narrow trailing cone (angle + spread) centred on a moving element each frame. Returns an overlay div ('' outside the window). */
export function speedLines(frame: number, o: { x?: number; y?: number; at?: number; dur?: number; n?: number; color?: string; width?: number; minLen?: number; maxLen?: number; gap?: number; angle?: number; spread?: number; seed?: number }): string;
/** Travelling sine wave over a typeset string: each glyph drifts on a sine field with a per-letter phase stagger (phase = 2π·i/wl − frame·speed), so the sentence itself ripples — sustained and looping, not an entrance. axis 'x' (default) drifts sideways, 'y' bobs vertically. Returns a centred div ('' for empty text). */
export function waveText(frame: number, o: { text?: string; x?: number; y?: number; amp?: number; wl?: number; speed?: number; axis?: string; size?: number; color?: string; fontFamily?: string; weight?: number }): string;
/** Field-warped kinetic type: a whole string typeset along a 2-D deformation field — each glyph is placed on the field and rotated to its local tangent, so the sentence flows like water. `field:'arch'` (default) bends the baseline into a parabola peaking `amp` px above the centre (negative `amp` hangs a valley) and breathes slowly on `speed`; `field:'ripple'` sends mirrored sine ripples outward from the string centre (phase = 2π·|x − cx|/wl − frame·speed). Sustained and looping, not an entrance. Returns a positioned div ('' for empty text). */
export function textWarp(frame: number, o: { text?: string; x?: number; y?: number; size?: number; color?: string; fontFamily?: string; weight?: number; field?: 'arch' | 'ripple'; amp?: number; wl?: number; speed?: number }): string;
/** Variable-font kinetic type: no keyframes, no transforms — each glyph's font-variation-settings ride a travelling sine (phase = 2π·i/wl − frame·speed), so the word itself breathes weight and width as the wave passes. `wght` is the weight range the wave sweeps (default [100, 900]); `wdth` is the width range (default [75, 125]) and rides the wave inverted, heavy pairing with narrow. Sustained and looping, not an entrance. The caller must load a variable font for `fontFamily` (default 'Roboto Flex'; the repo vendors Roboto Flex at site/fonts/RobotoFlex-var.woff2) — with a static font the variation settings are silently ignored. Returns a centred div ('' for empty text). */
export function varFont(frame: number, o: { text?: string; x?: number; y?: number; size?: number; color?: string; fontFamily?: string; wght?: [number, number]; wdth?: [number, number]; wl?: number; speed?: number }): string;
/** Per-letter squash & stretch wave over a typeset string: each glyph scales x/y in opposition as a travelling wave passes (phase = 2π·i/wl − frame·speed), volume-preserving (sx·sy = 1 at every letter, every frame), so the word itself flexes. `amp` (default 0.3, clamped to 0.6) is the peak fractional squash; `wl` (default 6) letters per wave; `speed` (default 0.12) rad/frame. `axis:'y'` (default) squashes vertically, anchored at the bottom of the glyph's line box (the baseline drifts slightly as the glyph flexes — about ±14px at amp 0.35 / size 120); `axis:'x'` squashes horizontally instead. `gap` (default 0) is extra tracking in px between letters — a squashed letter widens to 1/(1−amp) of its advance, so without breathing room it collides with its neighbours (gap ≈ size×0.12 clears it at the default amp). Sustained and looping, not an entrance. Distinct from `squash` (one deformation for the whole element), from `textWarp` (a position/rotation field, no per-glyph scale) and from `waveText` (per-letter drift, no scale change). Returns a centred div ('' for empty text). */
export function letterSquash(frame: number, o: { text?: string; x?: number; y?: number; size?: number; color?: string; fontFamily?: string; weight?: number; amp?: number; wl?: number; speed?: number; axis?: 'x' | 'y'; gap?: number }): string;
/** A thread that pulls through cursive letterforms: one thread draws the word stroke by stroke, its glowing head leading, the finished letters trailing behind it — playable forward and in reverse. The thread runs a smoothed stitch line through the letters' centres, dipping below the baseline between letters like a cursive under-stroke; each letter fades/scales in as the head passes it. `mode:'in'` (default) pulls the thread in over [at, at + dur] (default dur 45), eased on `fn` (cubicOut default); `mode:'out'` retracts it (letters vanish in reverse); `mode:'sustain'` holds the finished word permanently (`at`/`dur` ignored). `flow` (default size×0.1) is the baseline wave amplitude in px; `dip` (default size×0.28) how far the thread dips below the baseline between letters; `gap` (default 0) extra tracking in px; `thread` (default '#E8B84B') the thread colour, `threadWidth` (default 3) its stroke width; `w`/`h` is the stage the thread SVG covers (default 1280×720 — pass the demo card's 560×260 there). The thread passes through the letters' middles, not along their true glyph strokes — the read is a stitch, not a handwriting trace. No script font is vendored: `fontFamily` defaults to a cursive stack and falls back to the platform default where no script face is installed. Before `at` an 'in' threadPull is ''; after `at + dur` it settles to the full word with the thread drawn and the head parked at the end. Returns a thread SVG + letter spans + head overlay ('' for empty text). */
export function threadPull(frame: number, o: { text?: string; x?: number; y?: number; size?: number; color?: string; fontFamily?: string; weight?: number; thread?: string; threadWidth?: number; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; flow?: number; dip?: number; gap?: number; w?: number; h?: number }): string;
/** A particle swarm that condenses into a word: hash-seeded particles flow in from a polar scatter around the text centre and assemble into the target silhouette (a text mask), each riding an eased path on its own hash-staggered window inside [at, at + dur]. `mode:'in'` (default) assembles over the window (default dur 45), eased on `fn` (cubicOut default); `mode:'out'` disperses a standing swarm back to scatter; `mode:'sustain'` holds the assembled word permanently (`at`/`dur` ignored). `n` (default 300) caps the particle count; `seed` (default 1) lays out the scatter and the slot jitter; `shape` (default 'dot') picks the particle ('dot' | 'square' | 'diamond'); `spread` (default min(w,h)/2) is the scatter radius; `fly` (default dur×0.55) is each particle's flight length in frames; `colors` is a per-particle palette cycling by index (`color` is the single-colour default). The settled layer is a dot field clipped by the text mask (the dotText pattern), so only slots inside the letterforms ever show; the flying layer is unclipped and crossfades out as each particle lands. Distinct from `assembleText` (whole letters fly in, no particle swarm), from `particleField` (ambient dots that never converge) and from `burst` (particles fly outward, never assemble). Before `at` an 'in' particleAssemble is ''; after `at + dur` it settles to the full assembled word. Returns an SVG string ('' for empty text). */
export function particleAssemble(frame: number, o: { text?: string; x?: number; y?: number; size?: number; color?: string; colors?: string[]; fontFamily?: string; weight?: number; letterSpacing?: number; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; n?: number; seed?: number; shape?: 'dot' | 'square' | 'diamond'; dot?: number; spread?: number; fly?: number; w?: number; h?: number }): string;
/** A luminous gradient segment travelling around a rounded-rect border, with a fading trail and a soft outer glow — the "thinking" / premium-button look: the beam orbits the perimeter forever at a steady angular speed, so a button or input pill always looks alive without any state change. `mode:'orbit'` (default) orbits forever at `speed` deg/frame (default 2 — one full orbit in 180 frames at 30 fps) from `from` (`at`/`dur` ignored); `mode:'in'` fades the beam in over [at, at + dur] (default dur 30), eased on `fn` (cubicOut default); `mode:'out'` fades it out; `mode:'sustain'` parks the beam at a fixed angle (`from`, `at`/`dur` ignored). `trail` (default 90) is the beam's arc length in degrees; `colors` is the gradient palette across the beam (`color` is the single-colour default); `border` (default 2) is the beam thickness in px; `r` (default 24) the corner radius; `glow` (default true) adds a blurred copy of the beam behind it (`glowBlur` default 12, `glowOpacity` default 0.55); `reverse` orbits counter-clockwise. The beam is a conic-gradient masked to the border ring (the Magic UI BorderBeam mechanism: mask-composite exclude leaves only the padding ring visible). Distinct from `marchingAnts` (discrete dashes marching, no glow, no gradient) and from `hueCycle` (hue-rotates the content, not a border beam). Before `at` an 'in' borderBeam is ''; after `at + dur` an 'out' one is ''. Returns an HTML string (two divs: glow + beam, or one div with `glow:false`). */
export function borderBeam(frame: number, o: { x?: number; y?: number; w?: number; h?: number; r?: number; border?: number; color?: string; colors?: string[]; mode?: 'orbit' | 'in' | 'out' | 'sustain'; trail?: number; speed?: number; from?: number; reverse?: boolean; glow?: boolean; glowBlur?: number; glowOpacity?: number; at?: number; dur?: number; fn?: string }): string;
/** A solid band sweeps across the frame, covering scene A and revealing scene B behind it — the Swipe Transition of @ginyboi's "top 5 transitions for motion designers": an object swipes across the camera to cover and reveal the next scene. `dir` (default 'right') is the travel direction ('left' / 'down' / 'up'); `band` (default the stage width/height — a full cover at the midpoint, the canonical object-swipe; smaller = a travelling stripe with both scenes visible at once) rides `fn` (cubicInOut default) over [at, at + dur]; scene A is clipped to the not-yet-swept side, scene B to the swept side, so the swap happens under the band. `color` (default '#101014') is the band — it must contrast with both scenes or the midpoint reads as nothing (the portalWipe lesson). Before `at` it returns `htmlA` untouched; after `at + dur` it returns `htmlB`; omit `htmlB` and the band sweeps over A and A returns; omit `htmlA` and B is revealed from black. `w`/`h` is the stage (default 1280×720). Distinct from `wipeReveal` (a mask sweep over one content — no cover object, no scene swap), from `portalWipe` (a disc, not a band), from `venetianBlinds` (N slats, no solid cover) and from `mosaic` (tiles flip, no travelling band). Returns an HTML string (two clipped scene layers + the band div). */
export function swipeCover(frame: number, o: { htmlA?: string; htmlB?: string; dir?: 'right' | 'left' | 'down' | 'up'; color?: string; band?: number; w?: number; h?: number; at?: number; dur?: number; fn?: string }): string;
/** Halftone dot-filled text: the letterforms are rendered as a field of dots — an SVG dot grid clipped by a text mask — so the word reads as a printed halftone poster. `mode:'in'` (default) grows the dots in on a hash stagger, eased on `fn`; `mode:'pulse'` breathes every dot on its own hash phase (sustained, `at`/`dur` ignored); `mode:'out'` shrinks them away. `gap` is the dot spacing, `dot` the dot radius as a fraction of it (default 0.42). Before `at` an 'in' dotText is '', after `at + dur` it settles to the full dot field. Returns an SVG string ('' for empty text). */
export function dotText(frame: number, o: { text?: string; x?: number; y?: number; w?: number; h?: number; size?: number; weight?: number; fontFamily?: string; letterSpacing?: number; color?: string; gap?: number; dot?: number; at?: number; dur?: number; mode?: 'in' | 'pulse' | 'out'; fn?: string; pulse?: number; speed?: number; seed?: number }): string;
/** A travelling light fills each letter as it passes: the word stands in outline from the first frame, a glowing dot walks a dotted arc above it by arc length, and each letter fills solid, eased over `fill` frames (default 9), once the dot passes its slot centre. `mode:'in'` (default) fills left to right over [at, at + dur] (default dur 60), eased on `fn` (cubicInOut default); `mode:'out'` is the exact mirror — the solid word stands, the dot walks back right to left and each letter drains to outline as it passes; `mode:'sustain'` holds the filled word with the dot parked at the arc end (`at`/`dur` ignored). `pts` is a caller arc (polyline [x, y] pairs); without it the arc bows over the word, endpoints above the outer letters, peak `arc` px (default size×1.1) above them. `color` is the solid fill (default #FBF6EC), `outline` the standing outline ink (default `color`), `outlineWidth` its stroke (default size×0.02, min 1.5), `dot` the light's colour (default #FFC53D), `dotR` its radius (default size×0.09), `glow` (default true) the halo. Letters sit in uniform slots (advance size×0.66 + `gap`, default gap size×0.1), so fill timing keys to slot centres, not measured glyph widths; `x`/`y` is the word centre (default the stage centre), `w`/`h` the stage (default 1280×720). Before `at` an 'in' dotFill shows the outline word with the dot parked at the arc start; after `at + dur` the word stands solid. Distinct from `cursorReveal` (a mask uncovers hidden content — here the letters are visible as outlines from the start and only the fill arrives) and from `threadPull` (a thread draws through the letters, no per-letter fill). Returns '' for empty text. */
export function dotFill(frame: number, o: { text?: string; x?: number; y?: number; size?: number; weight?: number; fontFamily?: string; gap?: number; color?: string; outline?: string; outlineWidth?: number; dot?: string; dotR?: number; glow?: boolean; arc?: number; pts?: Array<[number, number]>; fill?: number; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; w?: number; h?: number }): string;
/** Abstract fire from bobbing bars: many small rounded rectangles of hash-varied heights stand on a baseline, tallest and hottest at the centre, each bobbing vertically on its own seeded phase with a positional wiggle and a slight lean, a paler shorter core layer in front, ember sparks floating up on top, and a soft heat glow behind. `mode:'in'` (default) grows the flames up over [at, at + dur] (default dur 45), each bar on its own hash-staggered share of the envelope, eased on `fn` (cubicOut default); `mode:'out'` dies down to nothing; `mode:'sustain'` burns forever (`at`/`dur` ignored). `x`/`y` is the baseline centre (default stage centre x, 78% of the stage height), `width`/`height` the flame body (default 420x300), `cols` the bar count (default 28; the core layer adds ~55% more), `colors` the heat palette cold to hot (default deep red -> orange -> amber -> gold -> pale cream; a bar's colour keys to its profile height and flicker, so the centre burns palest), `sparks` the ember count (default 26), `seed` (default 7) lays out heights, phases and embers, `speed` (default 1) the bob rate, `glow` (default true) the heat halo, `w`/`h` the stage (default 1280x720). Distinct from `particleField` (ambient dots, no flame body) and from `noiseGlow` (a glow overlay, no bar construction). Returns '' for cols <= 0. */
export function flame(frame: number, o: { x?: number; y?: number; width?: number; height?: number; cols?: number; colors?: string[]; sparks?: number; seed?: number; speed?: number; glow?: boolean; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; w?: number; h?: number }): string;
/** Perspective fold of stacked content: the wrapped html is duplicated into `folds` strips (default 6, horizontal), alternate strips hinged and rotated in perspective (rotateX, translateZ carrying each hinge to the previous strip's far edge so the zigzag joins) so the picture folds like a paper fan / accordion, alternate strips shaded so the fold reads. `mode:'in'` (default) folds flat -> folded over [at, at + dur] (default dur 45), eased on `fn` (cubicInOut default); 'out' unfolds back to flat; 'sustain' holds the fold (`at`/`dur` ignored), breathing between 78% and full fold when `speed` > 0 (rad/frame, default 0). `angle` (default 42, clamped 0-80) is the peak fold in degrees — the folded picture compresses to cos(angle) of its height, centred in the region; `perspective` (default 900) the camera distance, `shade` (default 0.32) the alternate-strip darkening, `axis:'y'` folds vertical strips around the Y axis. `x`/`y`/`w`/`h` confines the fold to a region (default the whole stage) while the html keeps its stage coordinates — confine the region to the element and give it a solid ground, or the shade bands stripe the background. Flat passes the html through untouched. Distinct from `flipIn` (whole element flips, no strips) and from `venetianBlinds` (slats reveal, no hinge shading). Returns '' for empty html. */
export function foldPlane(frame: number, o: { html: string; folds?: number; angle?: number; perspective?: number; shade?: number; speed?: number; axis?: 'x' | 'y'; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; x?: number; y?: number; w?: number; h?: number }): string;
/** Seamless tiling of arbitrary html (CC RepeTile / Motion Tile): the wrapped content, authored in tile coordinates (0..tileW, 0..tileH), repeats in a grid filling the region and the whole field scrolls on `vx`/`vy` px/frame (default vx 2, vy 0), wrapping on the tile period so the loop is seamless. `tileW`/`tileH` (default 320x180, min 20) is the cell; `mirror` flips alternate cells (scaleX/scaleY -1) so edges always match even when the tile art does not wrap, and the wrap period doubles to two tiles so parity survives the wrap. `mode:'in'` (default) fades the field in over [at, at + dur] (default dur 45), eased on `fn` (cubicOut default); 'out' fades it out; 'sustain' holds it (`at`/`dur` ignored). `x`/`y`/`w`/`h` is the clipped region (default the whole stage). Distinct from `patternField` (a drawn motif, not arbitrary html) and from `marquee` (one row, no 2-D tiling). Returns '' for empty html and before an 'in' window / after an 'out' one. */
export function tileScroll(frame: number, o: { html: string; tileW?: number; tileH?: number; vx?: number; vy?: number; mirror?: boolean; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; x?: number; y?: number; w?: number; h?: number }): string;
/** Contour light segments racing around letter outlines (the AE Vegas beat): the word stands as a faint full outline (opacity `base`, default 0.2) and short bright segments travel along the glyph contours — SVG text stroke-dasharray whose dashoffset advances by frame, duplicated as two wider, fainter glow layers (`glow` scales their width, default 1, 0 disables) under a bright `core` (default #EAF6FF) over the `color` ink (default #4EA8FF). `segs` (default 3) is how many segment periods fit a size×2.4 contour run — more means shorter, denser segments; `len` (default 0.32) is the lit fraction of each period; `speed` (default size×0.045) is the travel in px/frame, sign flips direction, and the pattern repeats every period/speed frames. `mode:'in'` (default) fades only the racing segments in over [at, at + dur] (default dur 45, cubicOut default) while the base outline always stands; 'out' fades the segments away; 'sustain' holds them lit (`at`/`dur` ignored). `x`/`y` is the word centre (default the stage centre), `size` the font size (default 160), `strokeWidth` default size×0.045, `fill` default 'none', `w`/`h` the stage (default 1280×720). Distinct from `shine` (a band across the content, not along contours), `drawOn` (a path draws once and stays), `borderBeam` (a rect border, not glyph contours) and `marchingAnts` (discrete editor dashes on a rect). Returns '' for empty text. */
export function vegasStroke(frame: number, o: { text?: string; x?: number; y?: number; size?: number; weight?: number; fontFamily?: string; letterSpacing?: number; color?: string; core?: string; fill?: string; base?: number; segs?: number; len?: number; speed?: number; strokeWidth?: number; glow?: number; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; w?: number; h?: number }): string;
/** Particles streaming through a tunnel: dots spawn near the vanishing point (`x`/`y`, default the stage centre) and rush outward past the camera on a perspective scale — small/faint at the centre, large/bright at the edges — hash-seeded angles, lanes and depths looping seamlessly (each depth phase is frac(hash + frame*speed), so the field repeats every 1/`speed` frames; `speed` default 0.009 depth-cycles/frame, sign reverses the rush). `n` (default 160) is the dot count, `streak` (default 1, 0 disables) the radial motion streak behind each dot, `spin` rotates the field in rad/frame, `rMax` (default 7) the near-camera radius, `colors` the palette (`color` single-ink default #BFE3FF), `seed` the layout, `w`/`h` the stage (default 1280x720). `mode:'in'` (default) ramps the stream density in over [at, at + dur] (default dur 45, cubicOut default), 'out' drains it, 'sustain' holds it (`at`/`dur` ignored). Distinct from `speedLines` (streak lines at a fixed gap, no depth scale) and `particleField` (ambient drift, no vanishing point). Returns '' when the density envelope is empty. */
export function particleTunnel(frame: number, o: { n?: number; speed?: number; spin?: number; streak?: number; rMax?: number; color?: string; colors?: string[]; seed?: number; mode?: 'in' | 'out' | 'sustain'; at?: number; dur?: number; fn?: string; x?: number; y?: number; w?: number; h?: number }): string;
/** A particle emitter riding a path: sparks are born at a moving producer point (the `pathFly` arc-length walk over `pts`, so a traveller placed with `pathFly` on the same pts/at/dur/fn sits exactly at the head of its wake), then age in place — hash-jittered at birth, drifting on `vx`/`vy` px/frame, shrinking and fading over their longevity — so the trail is a decaying wake behind the traveller. Births are a pure function of the frame (particle k is born at at + k / `rate`, fractional so births spread along the path, at the producer position on that frame, and lives `life` frames); only births inside [at, at + dur] happen, so after the producer stops the wake decays to nothing by at + dur + life. `rate` (default 3) births per frame, fractional rates spread evenly; `life` (default 45) the longevity; `r` (default 6) the birth radius; `spread` (default 7) the birth jitter radius; `shrink` (default 0.8) the fraction of radius lost over a life — negative grows, the smoke-puff read; `wobble` (default 2) a per-particle sway in px; `head` (default true) draws a bright core at the producer while it travels; `colors` the wake palette (`color` single-ink default #FFC53D), `seed` the layout, `w`/`h` the stage (default 1280x720). Distinct from `trail` (ghost copies of the traveller itself), `burst` (one explosion, no moving producer) and `particleField` (ambient drift, no producer). Returns '' before `at`, after at + dur + life, and for empty `pts`. */
export function emitterTrail(frame: number, o: { pts: [number, number][]; rate?: number; life?: number; r?: number; spread?: number; vx?: number; vy?: number; shrink?: number; wobble?: number; head?: boolean; color?: string; colors?: string[]; seed?: number; at?: number; dur?: number; fn?: string; w?: number; h?: number }): string;
/** Circular portal transition: a flat disc blooms from (x, y), swallows the outgoing scene, holds, then contracts toward (x2, y2) revealing the incoming scene beneath. Pass the outgoing scene as `html` (draw the incoming scene first). Returns an overlay div ('' after the window). */
export function portalWipe(frame: number, o: { at?: number; dur?: number; html?: string; x?: number; y?: number; x2?: number; y2?: number; w?: number; h?: number; color?: string; echo?: number; hold?: number; fn?: string }): string;
/** Concentric thin rings around a focal point: an expanding pulse train (default), a slow breathing set, or counter-rotating dashed arcs ('spin'). Returns a positioned overlay div ('' before `at`). */
export function rings(frame: number, o: { x?: number; y?: number; count?: number; r0?: number; gap?: number; color?: string; width?: number; at?: number; dur?: number; mode?: string; speed?: number; dash?: number; opacity?: number; seed?: number }): string;
/** Pixel-grid scene transition: every tile shows a cropped window of scene A, then flips to the same window of scene B at its hash-staggered moment, swelling briefly around the flip. Draw the incoming scene (B) first, pass the outgoing scene as `htmlA`. Returns full-bleed `htmlA` before `at`, '' after the window. */
export function mosaic(frame: number, o: { at?: number; dur?: number; w?: number; h?: number; cols?: number; rows?: number; htmlA?: string; htmlB?: string; swell?: number; gap?: number; seed?: number }): string;
/** Spring-damped bottom sheet: a dock bar that springs upward to its open height (stiffness 300 / damping 18 by default, overshooting briefly), icons popping in staggered as it opens, collapsing back to the dock at `closeAt`. The sheet is anchored by its bottom edge (`bottom`); before `at` and after the collapse it is just the dock bar. Returns one positioned div. */
export function springSheet(frame: number, o: { x?: number; bottom?: number; w?: number; h?: number; dockH?: number; at?: number; closeAt?: number; stiffness?: number; damping?: number; icons?: { glyph: string; color?: string }[]; stagger?: number; iconSize?: number; color?: string; dockColor?: string; radius?: number }): string;
/** Raymarched SDF liquid-chrome blob cluster (WebGL). Returns a canvas tag; the players paint it via liquidMetalDraw after each render. */
export function liquidMetal(frame: number, o: { w?: number; h?: number; x?: number; y?: number; size?: number; palette?: string; speed?: number; seed?: number; fps?: number; blobs?: number; spin?: number }): string;
/** Paints every liquidMetal canvas under a root element. Called automatically by the players; no-op without a DOM. */
export function liquidMetalDraw(root: unknown): void;
/** 3D flip entrance with overshoot settle. Returns a CSS style string. */
export function flipIn(frame: number, o?: AtOpts & { axis?: 'X' | 'Y'; from?: number; perspective?: number }): string;
/** Odometer digit roll from one integer to another. Returns an HTML string. */
export function counterRoll(frame: number, o?: AtOpts & { from?: number; to?: number; size?: number; stagger?: number; spin?: number; color?: string }): string;
/** Handwriting-style stroke text: glyph outlines draw themselves, then the fill settles in. Returns an SVG string. */
export function drawText(frame: number, o: AtOpts & { fn?: string; text: string; x?: number; y?: number; size?: number; color?: string; stroke?: string; strokeWidth?: number; fillFrom?: number; fontFamily?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; letterSpacing?: number }): string;
/** Ambient particle layer (stars / dust / snow). Returns an HTML string. */
export function particleField(frame: number, o?: { n?: number; w?: number; h?: number; mode?: 'float' | 'snow' | 'rise'; speed?: number; sway?: number; color?: string; opacity?: number; rMin?: number; rMax?: number; twinkle?: number; seed?: number }): string;
/** Boiling-light glow overlay: seeded value noise drives the core's radius and brightness, six satellite blobs pulse on their own noise channels, and sparkles burst on seeded cycles. Composites via mix-blend-mode ('screen' default, 'color-dodge' for blow-out). Returns an overlay div — draw it after the light source. */
export function noiseGlow(frame: number, o?: { x?: number; y?: number; r?: number; color?: string; intensity?: number; boil?: number; sparkles?: number; blend?: string; seed?: number }): string;
/** Shape-to-shape morph (circle / square / triangle / diamond / hexagon / star / heart). Returns an SVG string. */
export function morphShape(frame: number, o?: AtOpts & { fn?: string; from?: 'circle' | 'square' | 'triangle' | 'diamond' | 'hexagon' | 'star' | 'heart'; to?: 'circle' | 'square' | 'triangle' | 'diamond' | 'hexagon' | 'star' | 'heart'; x?: number; y?: number; size?: number; color?: string; stroke?: string; strokeWidth?: number; rot?: number }): string;
/** RGB-split glitch transition over wrapped HTML. Returns an HTML string. */
export function glitch(frame: number, o: { at?: number; dur?: number; html: string; amount?: number; slices?: number; seed?: number; blend?: 'multiply' | 'screen' }): string;
/** Chromatic-aberration RGB fringe over wrapped HTML: the clean content stays centred while red and cyan channel ghosts drift apart along `angle` — a smooth, continuous fringe, not a glitch. mode 'pulse' (default) rides a sine envelope over the window; 'sustain' holds a constant offset with a slow breathing wobble. Returns the input HTML untouched outside the window. */
export function chroma(frame: number, o: { html: string; at?: number; dur?: number; amount?: number; mode?: string; angle?: number; blend?: 'multiply' | 'screen'; seed?: number }): string;
/** Shine sweep over wrapped HTML: one band of light travels across the content on `angle` (0 = left→right, 90 = top→bottom) — a localized travelling highlight, the classic logo/card shine. `width` is the band as a fraction of the travel span; `amount` its peak opacity; blend defaults to 'screen'. The band starts and ends fully off-stage, so the first and last frames are clean. Returns the input HTML untouched outside the window. */
export function shine(frame: number, o: { html: string; at?: number; dur?: number; angle?: number; width?: number; amount?: number; color?: string; blend?: string; fn?: string }): string;
/** Frosted-glass blur over wrapped HTML: the blur radius animates from `from` (default 12 px) to `to` (default 0) on `fn` (cubicOut default) — content clears out of frosted glass, or sinks behind it when reversed. Returns the input HTML untouched outside the window. */
export function frost(frame: number, o: { html: string; at?: number; dur?: number; from?: number; to?: number; fn?: string }): string;
/** Hand-drawn "boiling line" wobble over wrapped HTML: an SVG feTurbulence + feDisplacementMap filter displaces the content by `amp` px (default 4) on a noise field of `freq` (default 0.02), and the turbulence seed re-rolls every `step` frames (default 4 — about 8 swaps a second at 30 fps) on a hash step, so the outline shivers like redrawn cartoon lines instead of sliding smoothly. Sustained when no `dur` is given (a standing hand-drawn grade); with a window the boil ramps in and out over 4 frames. Returns the input HTML untouched outside the window. */
export function edgeBoil(frame: number, o: { html: string; at?: number; dur?: number; amp?: number; freq?: number; octaves?: number; step?: number; seed?: number }): string;
/** Domino topple-chain reveal: a row of standing tiles covers the content and falls one after another — each tile rotates ~90° around its base edge on a gravity ease, then fades out once flat — so the wave uncovers the content as it passes. `count` tiles (default 8), `fall` frames per tile (default 10), `fade` frames to clear a fallen tile (default 8); `dir` picks the wave direction; `x/y/w/h` confines the tiles to a band, otherwise they cover the whole stage. Before `at` the tiles stand (content hidden); after `at + dur` the input HTML passes through untouched. */
export function dominoReveal(frame: number, o: { html: string; at?: number; dur?: number; count?: number; fall?: number; fade?: number; angle?: number; dir?: 'left' | 'right'; color?: string; gap?: number; fn?: string; x?: number; y?: number; w?: number; h?: number }): string;
/** Circular-aperture (iris) reveal: the wrapped content is clipped to a circle centred at (`x`, `y`) whose radius animates 0 → the farthest stage corner, so the scene arrives through an opening camera iris. `mode:'close'` runs it backwards (the content sinks into a dot and vanishes); `mode:'blink'` closes, holds as a dot for `hold` frames, then reopens. `feather` softens the rim (a mask gradient instead of a hard clip-path). Before `at` an opening iris shows nothing; after `at + dur` it passes the input HTML through untouched. */
export function iris(frame: number, o: { html: string; at?: number; dur?: number; x?: number; y?: number; w?: number; h?: number; mode?: 'open' | 'close' | 'blink'; hold?: number; dot?: number; feather?: number; fn?: string }): string;
/** Radial clock-hand sector reveal: the wrapped content is revealed as a pie sector sweeping 0 → 360° around (`x`, `y`), like a clock hand — the angular counterpart to `iris` (radial) and `wipeReveal` (linear). `mode:'close'` winds it back 360 → 0; `dir:'ccw'` sweeps counter-clockwise; `start` moves the hand's home angle in degrees (0 = 12 o'clock, clockwise positive). Before `at` an opening wipe shows nothing; after `at + dur` it passes the input HTML through untouched. */
export function clockWipe(frame: number, o: { html: string; at?: number; dur?: number; x?: number; y?: number; w?: number; h?: number; mode?: 'open' | 'close'; dir?: 'cw' | 'ccw'; start?: number; fn?: string }): string;
/** CRT power-off/on: the picture squashes vertically into a glowing horizontal line at (`x`, `y`), the line pinches horizontally into a phosphor dot, and the frame dies to black; `mode:'on'` runs it backwards (dot → line → full picture). `line` is the collapsed line's height in px, `glow` its phosphor colour, `split` the fraction of `dur` spent on the vertical collapse. Before `at` an 'off' tvOff shows the content untouched and an 'on' one shows nothing; after `at + dur` the 'off' returns '' and the 'on' passes the input HTML through untouched. */
export function tvOff(frame: number, o: { html: string; at?: number; dur?: number; x?: number; y?: number; w?: number; h?: number; mode?: 'off' | 'on'; line?: number; glow?: string; split?: number; fn?: string }): string;
/** Classic blinds transition: the frame is cut into `slats` (default 8) equal horizontal bands and every slat wipes at the same moment to reveal the content beneath — the scene arrives in N simultaneous strips instead of behind one edge. `dir` picks the wipe origin inside each slat: 'center' (default) opens from the slat's middle line outward, 'down' grows from the top edge, 'up' from the bottom edge. `mode:'out'` closes the slats over the content instead. `feather` softens each slat's wipe edge with a mask gradient. Before `at` an 'in' blinds shows nothing; after `at + dur` it passes the input HTML through untouched. */
export function venetianBlinds(frame: number, o: { html: string; at?: number; dur?: number; x?: number; y?: number; w?: number; h?: number; mode?: 'in' | 'out'; slats?: number; dir?: 'down' | 'up' | 'center'; feather?: number; fn?: string }): string;
/** Shatter: the wrapped content breaks into tiles that fling outward from a force centre (`fx`/`fy`, default the region centre) with rotation under gravity and fade, so a title or a whole scene bursts apart and is gone by `at + dur` — draw black or the next scene behind it. `pattern` picks the tile shape: 'square' (default) is a plain grid, 'bricks' offsets alternate rows by half a cell, 'triangle' splits every cell diagonally into two flying triangles. `strength` (default 260) is the fling distance in px at full flight — negative implodes instead, tiles flying toward the force centre. `gravity` (default 240) is the extra downward fall in px by the end of the window. Each tile launches at a hash-staggered moment inside the first 35% of the window and fades over the last 30% of its flight. Before `at` the input HTML passes through untouched; after `at + dur` it returns ''. */
export function shatter(frame: number, o: { html: string; at?: number; dur?: number; x?: number; y?: number; w?: number; h?: number; cols?: number; rows?: number; pattern?: 'square' | 'bricks' | 'triangle'; strength?: number; gravity?: number; fx?: number; fy?: number; seed?: number; fn?: string }): string;
/** Neon-sign flicker: the wrapped content stutters on/off on a hash pattern with a decaying off-probability, then settles on with a glow. `mode:'on'` (default) is the flicker-on startup over `dur`; `mode:'sustain'` is the broken neon that keeps misfiring (starts at `at`, never settles); `mode:'pulse'` breathes the glow on a |sin| envelope with period `rate` (default 60 frames); `mode:'blink'` toggles on a square wave with period `rate` (default 12 frames). `glow` (default #FF2E88) is the neon colour, `amount` scales the halo, `dim` the faint off-state tube (default 0, fully dark), `step` the flicker slot length in frames (default 2). Before `at` an 'on'/'sustain' flicker shows only the dim ghost; after `at + dur` 'on' is solid with full glow. */
export function flicker(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'on' | 'sustain' | 'pulse' | 'blink'; glow?: string; amount?: number; dim?: number; seed?: number; step?: number; rate?: number }): string;
/** AE Echo-style ghost stack: the wrapped content is repeated as `echoes` (default 8) copies at fixed offsets along `angle` (default 0, +x; 90 = +y), each fainter than the last — echo i sits at `decay`^i opacity (`decay` default 0.8) and i * `step` px (default 12) away. `mode:'in'` (default) stretches the train out from the content over `dur`, eased on `fn`; `mode:'out'` collapses a standing train back into the content; `mode:'sustain'` holds the full train permanently (`at`/`dur` ignored). The original is drawn last, on top, at full opacity. Before `at` an 'in' echo passes the input HTML through untouched; after `at + dur` an 'out' echo does the same. */
export function echo(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; echoes?: number; step?: number; angle?: number; decay?: number; fn?: string }): string;
/** Radial lens distortion: the picture bends as if shot through a fisheye lens, the centre bulging toward the viewer while the edges hold. `mode:'in'` (default) bends the picture in over `dur`, eased on `fn`; `mode:'out'` unbends it back to flat; `mode:'sustain'` holds the full bend permanently (`at`/`dur` ignored). `strength` (default 0.6, clamped to ±0.9) is the lens power — positive bulges (barrel), negative shrinks (pincushion). `radius` is the lens radius in px (default the distance from (`cx`, `cy`) to the farthest region corner); `cx`/`cy` is the lens centre (default the region centre). `x`/`y`/`w`/`h` confines the lens to a region (default the whole stage); the wrapped html keeps its stage coordinates. Before `at` an 'in' fisheye passes the input HTML through untouched; after `at + dur` the full bend stands. */
export function fisheye(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; strength?: number; radius?: number; cx?: number; cy?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** Smooth sinusoidal displacement over wrapped HTML — the AE Wave Warp / Alight Motion Wave Warp effect: the picture ripples as if seen through travelling water, the displacement running perpendicular to the wave's travel direction, the phase scrolling with the frame. `mode:'in'` (default) warps the picture in over `dur`, eased on `fn`; `mode:'out'` unwraps it back to flat; `mode:'sustain'` holds the full travelling wave permanently (`at`/`dur` ignored) — the phase keeps scrolling in every mode, only the amplitude rides the envelope, so an 'in' warp keeps travelling after its window. `angle` (default 0) is the propagation direction in degrees (0 = waves travel +x, displacing vertically — the flag-wave look; 90 = travel +y, displacing horizontally); `wl` (default 160) is the wavelength in px; `amp` (default 24) the peak displacement in px; `speed` (default 0.12) the phase advance in radians per frame; `phase` the starting phase in radians (default 0). The displacement fades to zero within `amp` px of the region's edges along the displacement axis, so no transparent sliver is ever sampled from outside the region. `x`/`y`/`w`/`h` confines the warp to a region (default the whole stage); the wrapped html keeps its stage coordinates. Before `at` an 'in' waveWarp passes the input HTML through untouched; after `at + dur` the full wave stands travelling. */
export function waveWarp(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; angle?: number; wl?: number; amp?: number; speed?: number; phase?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** Ribbed / fluted-glass displacement over wrapped HTML — the picture refracts as if seen through reeded glass, a periodic stripe field (the square-ish-profile cousin of waveWarp's sine). `mode:'in'` (default) ribs the picture in over `dur`, eased on `fn`; `mode:'out'` unribs it back to flat; `mode:'sustain'` holds the full ribbed look permanently (`at`/`dur` ignored). `axis:'x'` (default) is vertical ribs displacing horizontally — the classic reeded look; `axis:'y'` horizontal ribs displacing vertically. `spacing` (default 24) is the rib pitch in px; `amp` (default 24) the peak displacement in px; `soft` (default 0) blends the triangle rib profile toward a sine (1 = fully soft); `scroll` (default 0) slides the ribs along their axis in px per frame. The displacement fades to zero within `amp` px of the region's edges along the displacement axis, so no transparent sliver is ever sampled from outside the region. `x`/`y`/`w`/`h` confines the warp to a region (default the whole stage); the wrapped html keeps its stage coordinates. Before `at` an 'in' ribbedGlass passes the input HTML through untouched; after `at + dur` the full ribbed look stands. */
export function ribbedGlass(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; axis?: 'x' | 'y'; spacing?: number; amp?: number; soft?: number; scroll?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** Arc-bend displacement over wrapped HTML — the whole picture curves into an arc (a parabolic displacement field, the Alight Motion Bend tool), so a straight banner smiles or frowns. `mode:'in'` (default) bends the picture in over `dur`, eased on `fn`; `mode:'out'` unbends it back to flat; `mode:'sustain'` holds the full arc permanently (`at`/`dur` ignored). `axis:'x'` (default) bends along the horizontal axis — positive `amp` lifts the ends (a smile), negative `amp` droops them (a frown); `axis:'y'` bends along the vertical axis, displacing horizontally (positive `amp` pulls the top/bottom ends left). `amp` (default 24) is the peak bend in px at the arc ends. The displacement fades to zero within `amp` px of the region's edges along the displacement axis, so no transparent sliver is ever sampled from outside the region. `x`/`y`/`w`/`h` confines the bend to a region (default the whole stage); the wrapped html keeps its stage coordinates. Confine the region to the element when the arc must read: the parabola is flat at its centre, so a centred element in a full-stage region barely bends — make the region tight on the bend axis and expand it by `amp` on the displacement axis. Before `at` an 'in' bend passes the input HTML through untouched; after `at + dur` the full arc stands. */
export function bend(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; axis?: 'x' | 'y'; amp?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** Free-form lattice warp over wrapped HTML — the AE Mesh Warp beat: a `cols` × `rows` grid of control points (default 5 × 4) each carries an offset and the picture bends elastically between them (smoothstep-interpolated, so no creases along the lattice lines). Offsets are hash-seeded on `seed` (default 1) in ±`amp` px (default 36) with the border pinned, or caller-supplied via `pts` (flat row-major [dx, dy] pairs in px at full amount). `mode:'in'` (default) warps in over `dur`, eased on `fn`; 'out' unwarps back to flat; 'sustain' holds the full warp permanently (`at`/`dur` ignored). `wobble` (default 0) breathes each point on its own hash phase at `speed` rad/frame (default 0.08) — the jelly sustain. The displacement fades to zero within `amp` px of the region's edges, so no transparent sliver is ever sampled from outside the region. `x`/`y`/`w`/`h` confines the warp to a region (default the whole stage); the wrapped html keeps its stage coordinates — confine the region to the element so the lattice spans the ink, expanding by `amp` so the edge falloff stays at 1 across it. Before `at` an 'in' meshWarp passes the input HTML through untouched; after `at + dur` the full warp stands. */
export function meshWarp(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; cols?: number; rows?: number; amp?: number; seed?: number; pts?: Array<[number, number]>; wobble?: number; speed?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** Liquid blobs that melt into one mass — the classic gooey / metaball look: circles passed through an SVG blur + alpha-threshold filter (feGaussianBlur, then feColorMatrix with the alpha row `0 0 0 k -b`), so overlapping halos fuse into one continuous membrane with a curved neck. `mode:'merge'` (default) pulls the blobs from a spread ring into one fused mass over `dur`, eased on `fn`; `mode:'split'` is the mirror (one mass breaks apart); `mode:'orbit'` keeps the blobs circling the centre forever, merging and splitting as they pass (`at`/`dur` ignored). `blobs` (default 5) is the blob count, `r` (default 46) the base radius in px, `spread` (default 150) the ring radius the blobs start on, `blur` (default 12) the Gaussian stdDeviation in px, `k` (default 20) the threshold steepness and `b` (default 9) its offset — the alpha cut sits at b/k, so b ≈ k/2 keeps blobs at their drawn size. `speed` (default 0.02) is the orbit angular speed in rad/frame, `seed` (default 1) the deterministic layout seed. `color` (default '#FF6B81') is the blob colour, `colors` a per-blob palette. `cx`/`cy` is the cluster centre (default the region centre); `x`/`y`/`w`/`h` confines the cluster to a region (default the whole stage). The fused mass keeps breathing after the window. `blur` 0 skips the filter and returns plain circles. */
export function gooey(frame: number, o: { at?: number; dur?: number; mode?: 'merge' | 'split' | 'orbit'; blobs?: number; r?: number; spread?: number; blur?: number; k?: number; b?: number; speed?: number; seed?: number; color?: string; colors?: string[]; cx?: number; cy?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** CC Radial Blur (zoom) over wrapped HTML — the zoom-blur burst: the content is repeated as `copies` (default 16) copies scaled about the focal point (`cx`/`cy`, default the region centre), each fainter than the last (copy i sits at `decay`^i opacity, `decay` default 0.75), the sharp original drawn last on top — so the streaks radiate outward from the point while the centre stays sharp. `mode:'in'` (default) bursts the blur in over `dur`, eased on `fn`; `mode:'out'` collapses a standing blur back to sharp; `mode:'sustain'` holds the full blur permanently (`at`/`dur` ignored). `maxScale` (default 1.45) is the outermost copy's scale at full amount. `x`/`y`/`w`/`h` confines the blur to a region (default the whole stage); the wrapped html keeps its stage coordinates, and the copies may paint outside the region (the streaks radiate outward). Before `at` an 'in' radialBlur passes the input HTML through untouched; after `at + dur` an 'out' radialBlur does the same. */
export function radialBlur(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; cx?: number; cy?: number; copies?: number; maxScale?: number; decay?: number; x?: number; y?: number; w?: number; h?: number; fn?: string }): string;
/** Hue-rotate colour cycle over wrapped HTML — the CSS `filter: hue-rotate()` sweep, the "Value Change" panel of LottieFiles' "12 Principles of UI in Motion" (a multicolour ring cycling through hues). `mode:'in'` (default) rotates the hue from `from` (default 0) to `to` (default 360 — a full turn through the spectrum, landing back on the original colours) over `dur`, eased on `fn`; `mode:'out'` unwinds a standing rotation back to `from`; `mode:'sustain'` holds a fixed hue offset of `to` permanently (`at`/`dur` ignored); `mode:'cycle'` rotates the hue forever at `speed` deg/frame (default 2 — one full turn in 180 frames at 30 fps) from `from` (`at`/`dur` ignored). The angle is normalised to [0, 360), so a 0° / 360° result passes the input HTML through untouched — a full turn is the identity. Hue is circular, so the effect reads on coloured content and does nothing visible on pure greys. Before `at` an 'in' hueCycle passes the input HTML through untouched; after `at + dur` an 'out' hueCycle does the same. */
export function hueCycle(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain' | 'cycle'; from?: number; to?: number; speed?: number; fn?: string }): string;
/** Cursor-driven progressive reveal — the wrapped content is hidden, and a brush of radius `r` (default 48) travels the keyframed polyline `pts` over `dur` on the same arc-length walk as `pathFly` (a subject placed with `pathFly` on the same pts/at/dur rides exactly at the head of the revealed trail), uncovering the content only where it has passed, the revealed region persisting — an SVG mask (a white stroked path of the travelled portion, round caps/joins, over a black field) applied with `mask:url(#id)`, the `portalWipe` bloom-clip pattern. `cursor` (default true) draws the same arrow SVG as `cursor` at the head of the trail. A single point is a disc growing in place. `w`/`h` is the stage the mask covers (default 1280×720). Before `at` it returns '' and after `at + dur` it passes the input HTML through untouched, so the reveal always completes. Source: Editory's cursor-reveal text animation (https://www.instagram.com/reel/DaSmOkXDHUb/ — text appears only where the cursor passes, an alpha matte swept along a keyframed path). Distinct from `spotlight` (a dimmed stage with a lit hole that travels — nothing is ever revealed and kept), from `maskReveal` (one growing blob hole from a fixed centre) and from `iris` (a growing circle, no path, no persistence along a trail). */
export function cursorReveal(frame: number, o: { html: string; pts: [number, number][]; at?: number; dur?: number; r?: number; cursor?: boolean; color?: string; w?: number; h?: number; fn?: string }): string;
/** Retro pixelation resolve over wrapped HTML — the content is rendered as chunky square pixels that refine to sharp (or the reverse), via the classic SVG pixelate filter (a 2×2 feFlood sample tiled over the frame, composited with the source, then dilated to fill each cell — the Taylor Hunt recipe). `mode:'in'` (default) resolves chunky → sharp over `dur`, eased on `fn` (cubicOut default); `mode:'out'` pixelates sharp → chunky; `mode:'sustain'` holds a fixed pixel size permanently (`at`/`dur` ignored). `size` (default 24) is the chunky pixel size in px at full amount. The pixel size is quantised to whole px per frame, so the refinement steps down in visible stairs. Before `at` an 'in' pixelate shows the fully pixelated content and after `at + dur` it passes the input HTML through untouched, so the resolve always completes; 'out' is the exact mirror. At size 1 the filter is the identity, so the html passes through untouched. Thin strokes can drop out at large sizes (at size 32 a word is abstract bars, at 16 the legible chunky read); Safari does not support this filter recipe. Distinct from `mosaic` (tiles flip A→B, no pixelation), from `pixelDissolve` (cells flip away, no refinement) and from `dotText` (a dot field, not square pixels). */
export function pixelate(frame: number, o: { html: string; at?: number; dur?: number; mode?: 'in' | 'out' | 'sustain'; size?: number; fn?: string }): string;
/** Two-spring stretching tab pill — the pill slides between slots and stretches while it travels, because its leading and trailing edges ride two different damped springs: the front edge on `omegaF` (default 19), the back edge on `omegaB` (default 11), so the pill elongates mid-transit and snaps back to its rest width as the slow edge catches up (the "Two springs, not one" mechanism). `x0` / `x1` are the pill centre positions at rest, `y` its centre line, `w` (default 72) the rest width, `h` (default 36) the height (fully rounded, radius h/2). Before `at` the pill rests at `x0`, after `at + dur` (default 30) it rests exactly at `x1` — both edges settled by then. `zeta` (default 0.7) is the shared damping ratio. Both edges use the library's analytic `spring()` (frame-pure, deterministic). Research spike: with the defaults the stretch peaks at 0.36× travel on frame 4 and both edges settle under 1% by frame 16. Direction-agnostic: a leftward slide stretches left. A drawn overlay (no wrapped html), like `cursor` and `rings`. Distinct from `travel` (a rigid A→B glide, no deformation), from `springSheet` (a sheet that springs open) and from `gooey` (blobs that fuse, no directed travel). */
export function pillSlide(frame: number, o: { x0: number; x1: number; y?: number; w?: number; h?: number; at?: number; dur?: number; omegaF?: number; omegaB?: number; zeta?: number; color?: string }): string;
/** HUD tracking overlay — corner brackets + a label riding a keyframed path, the "Tracking Effect" panel of Magnific's "Motion Trends with move". `mode:'track'` (default) follows `pts` ([[x, y], ...]) over `dur` on the same arc-length walk as pathFly — a subject placed with pathFly on the same pts/at/dur stays exactly inside the brackets — drawing a dotted trace of the travelled path behind the box and a live `x,y` readout in the label, then holds locked on the last point; `mode:'lock'` snaps the brackets onto the first point at `at` with a pop and a blinking reticle that settles solid after `dur` (default 24), the label gaining a '· LOCKED' tag. `w`/`h` is the tracked box (default 180×120), `label` the status text (default 'TRACK 01'), `color` the HUD colour (default '#3FB6FF'), `bracket` the corner-arm length in px (default 22), `weight` the line thickness in px (default 3), `blink` the lock blink period in frames (default 12), `jitter` the seeded tracking wobble in px (default 1; 0 pins the box exactly on the path). No wrapped html: this is a drawn overlay, like `cursor` and `rings`. Before `at` it returns ''. */
export function hudTrack(frame: number, o: { pts: [number, number][]; at?: number; dur?: number; mode?: 'track' | 'lock'; w?: number; h?: number; label?: string; color?: string; trace?: boolean; readout?: boolean; bracket?: number; weight?: number; blink?: number; jitter?: number; seed?: number; fn?: string }): string;
/** Where a frame sits in a BPM grid: beat index, phase, decay pulse, bar position. */
export function beatGrid(frame: number, o: { bpm: number; at?: number; fps?: number; perBar?: number }): { beat: number; index: number; phase: number; pulse: number; bar: number; inBar: number };
/** The BPM grid as frame numbers — SFX score events and cut points. */
export function beatFrames(o: { bpm: number; at?: number; fps?: number; perBar?: number; count: number }): number[];
/** Closed-form inertial glide: position/velocity of a thrown object; total travel is exactly v0 / k. */
export function inertia(frame: number, o: { x0?: number; y0?: number; vx?: number; vy?: number; k?: number; at?: number }): { x: number; y: number; vx: number; vy: number; t: number };
/** Wind-up progress: dips below 0 (the crouch / pull-back), then releases through 1 with an overshoot and lands exactly on 1. */
export function anticipate(frame: number, o: { at?: number; wind?: number; dur?: number; depth?: number }): number;
/** A row of progress values for trailing parts: each starts `lag` frames later and overshoots a little more; every value ends exactly at 1. */
export function followThrough(frame: number, o: { at?: number; dur?: number; count?: number; lag?: number; boost?: number }): number[];
/** Velocity-driven shear. `trail`: skew follows the instantaneous velocity of an eased move (the top lags behind the motion);
 * `impact`: a decaying ±skew oscillation for hits. `anchor:'start'` recenters the sheared box. Returns the eased position plus a ready CSS transform. */
export function velocitySkew(frame: number, o?: { at?: number; dur?: number; fn?: string; mode?: 'trail' | 'impact'; axis?: 'x' | 'y'; from?: number; to?: number; maxSkew?: number; gain?: number; freq?: number; h?: number; anchor?: 'center' | 'start' }): { pos: number; skew: number; recenter: number; css: string };
/** Morph between two raw polygon point sets (uneven counts are subdivided to match). Returns an SVG string. */
export function morphPoly(frame: number, o: AtOpts & { fn?: string; from: [number, number][]; to: [number, number][]; x?: number; y?: number; color?: string; stroke?: string; strokeWidth?: number; rot?: number }): string;
/** Split-text entrance: every character animates in on its own stagger (rise / pop / fade). Returns an HTML string. */
export function splitText(frame: number, o: AtOpts & { fn?: string; text: string; x?: number; y?: number; size?: number; stagger?: number; mode?: 'rise' | 'pop' | 'fade'; color?: string; fontFamily?: string; weight?: number }): string;
/** Directional wipe reveal of arbitrary HTML via an animated clip-path inset. Returns an HTML string. */
export function wipeReveal(frame: number, o: AtOpts & { fn?: string; html: string; dir?: 'right' | 'left' | 'up' | 'down' }): string;
/** Confetti cannon: seeded paper bits burst upward, tumble, and fall under gravity. Returns an HTML string. */
export function confetti(frame: number, o: { at?: number; n?: number; x?: number; y?: number; power?: number; spread?: number; gravity?: number; life?: number; seed?: number; size?: number; colors?: string[] }): string;
/** Animated mouse cursor: keyframed travel, click dip, expanding click rings. Returns an HTML string. */
export function cursor(frame: number, o: { path: { f: number; x: number; y: number }[]; clicks?: number[]; size?: number; color?: string; ring?: string; showFrom?: number; showTo?: number }): string;
/** Isometric solid box on the fixed iso camera; faces shaded by orientation. Returns an SVG string. */
export function isoBox(o: { x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number; w?: number; d?: number; h?: number; color?: string; top?: string; left?: string; right?: string; stroke?: string }): string;
/** Isometric solid cylinder (projected-circle top ellipse). Returns an SVG string. */
export function isoCylinder(o: { x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number; r?: number; h?: number; color?: string; top?: string; stroke?: string }): string;
/** Isometric wedge (triangular prism): high edge at x, slope descending along +x. Returns an SVG string. */
export function isoWedge(o: { x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number; len?: number; d?: number; h?: number; color?: string; top?: string; side?: string; stroke?: string }): string;
/** Isometric pipe run through world points [[x, y, z], ...] — a stylized tube with joint dots and a lit edge. Returns an SVG string. */
export function isoPipe(o: { ox?: number; oy?: number; unit?: number; path: number[][]; r?: number; color?: string }): string;
/** Isometric gear: cylinder body, teeth on the projected rim ellipse, hub hole and face bolts; `rot` turns it. Returns SVG strings. */
export function isoGear(o: { x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number; r?: number; h?: number; teeth?: number; rot?: number; color?: string; top?: string; stroke?: string }): string;
/** Isometric cone: true tangent silhouettes to the base ellipse, two-tone side shading. Returns an SVG string. */
export function isoCone(o: { x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number; r?: number; h?: number; color?: string; stroke?: string }): string;
/** Isometric bolt: hex-head prism on a short cylinder shaft. Returns SVG strings. */
export function isoBolt(o: { x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number; r?: number; headH?: number; shaftH?: number; color?: string; top?: string; stroke?: string }): string;
/** Isometric data terrain: a column grid with a gaussian hill around a fixed or orbiting focus. Returns painter-sorted SVG strings. */
export function isoTerrain(frame: number, o: { ox?: number; oy?: number; unit?: number; cols?: number; rows?: number; amp?: number; sigma?: number; fx?: number; fy?: number; auto?: boolean; speed?: number; color?: string }): string;
/** Painter's-order join for iso parts: sorts by (x + y), then z, and concatenates their html. */
export function isoSort(parts: { x: number; y: number; z?: number; html: string }[]): string;

export interface SfxEvent { f: number; s: string; g?: number; pan?: number; seed?: number }
export interface SfxScore { fps?: number; durationFrames: number; tailSec?: number; events: SfxEvent[] }
export interface SfxModule {
  /** Render a score to a 16-bit stereo WAV, returned as a Buffer.
   *  Each sound lands one frame after its visual event. */
  renderScore(score: SfxScore): Buffer;
  SOUNDS: Record<string, unknown>;
  SR: number;
}

export interface RemotionModule {
  interpolate(input: number, inputRange: number[], outputRange: number[], options?: Record<string, unknown>): number;
  spring(o: Record<string, unknown>): number;
  Easing: Record<string, (t: number) => number>;
}

declare const Motion: {
  pop: typeof pop; ease: typeof ease; fadeUp: typeof fadeUp; pulse: typeof pulse;
  breathe: typeof breathe; countUp: typeof countUp; stagger: typeof stagger;
  fly: typeof fly; trail: typeof trail; smear: typeof smear; squash: typeof squash; dot: typeof dot;
  ripple: typeof ripple; burst: typeof burst; badge: typeof badge;
  targetSlot: typeof targetSlot; scene: typeof scene; transition: typeof transition;
  wiggle: typeof wiggle; typewriter: typeof typewriter; hash: typeof hash;
  beat: typeof beat; drop: typeof drop; travel: typeof travel; shake: typeof shake;
  punch: typeof punch; flash: typeof flash; camera: typeof camera; parallax: typeof parallax;
  meshBg: typeof meshBg; drawOn: typeof drawOn; poly: typeof poly; bars: typeof bars;
  scramble: typeof scramble; splitFlap: typeof splitFlap; kenBurns: typeof kenBurns; fx: typeof fx;
  paperEl: typeof paperEl; pivot: typeof pivot; stepped: typeof stepped; onTwos: typeof onTwos;
  whip: typeof whip; pathFly: typeof pathFly; orbit: typeof orbit; swing: typeof swing; marquee: typeof marquee; marchingAnts: typeof marchingAnts; highlightBox: typeof highlightBox; waveLine: typeof waveLine; spotlight: typeof spotlight; relay: typeof relay; maskReveal: typeof maskReveal; matchCut: typeof matchCut; pixelDissolve: typeof pixelDissolve; charGrid: typeof charGrid; flipIn: typeof flipIn; counterRoll: typeof counterRoll;
  drawText: typeof drawText;
  particleField: typeof particleField;
  noiseGlow: typeof noiseGlow;
  morphShape: typeof morphShape;
  glitch: typeof glitch;
  chroma: typeof chroma;
  shine: typeof shine;
  frost: typeof frost;
  edgeBoil: typeof edgeBoil;
  dominoReveal: typeof dominoReveal;
  iris: typeof iris;
  clockWipe: typeof clockWipe;
  tvOff: typeof tvOff;
  venetianBlinds: typeof venetianBlinds;
  shatter: typeof shatter;
  flicker: typeof flicker;
  echo: typeof echo;
  fisheye: typeof fisheye;
  waveWarp: typeof waveWarp;
  ribbedGlass: typeof ribbedGlass;
  bend: typeof bend;
  meshWarp: typeof meshWarp;
  gooey: typeof gooey;
  radialBlur: typeof radialBlur;
  hueCycle: typeof hueCycle;
  hudTrack: typeof hudTrack;
  cursorReveal: typeof cursorReveal;
  pixelate: typeof pixelate;
  pillSlide: typeof pillSlide;
  beatGrid: typeof beatGrid; beatFrames: typeof beatFrames; inertia: typeof inertia; anticipate: typeof anticipate; followThrough: typeof followThrough; velocitySkew: typeof velocitySkew;
  morphPoly: typeof morphPoly;
  splitText: typeof splitText;
  assembleText: typeof assembleText;
  textOnPath: typeof textOnPath;
  patternField: typeof patternField;
  slitScan: typeof slitScan;
  sliceWave: typeof sliceWave;
  letterTrack: typeof letterTrack;
  speedLines: typeof speedLines;
  waveText: typeof waveText;
  textWarp: typeof textWarp;
  varFont: typeof varFont;
  letterSquash: typeof letterSquash;
  threadPull: typeof threadPull;
  particleAssemble: typeof particleAssemble;
  borderBeam: typeof borderBeam;
  swipeCover: typeof swipeCover;
  dotFill: typeof dotFill;
  flame: typeof flame;
  foldPlane: typeof foldPlane;
  tileScroll: typeof tileScroll;
  vegasStroke: typeof vegasStroke;
  particleTunnel: typeof particleTunnel;
  emitterTrail: typeof emitterTrail;
  dotText: typeof dotText;
  portalWipe: typeof portalWipe;
  rings: typeof rings;
  mosaic: typeof mosaic;
  springSheet: typeof springSheet;
  liquidMetal: typeof liquidMetal;
  liquidMetalDraw: typeof liquidMetalDraw;
  wipeReveal: typeof wipeReveal;
  confetti: typeof confetti;
  cursor: typeof cursor;
  isoBox: typeof isoBox;
  isoCylinder: typeof isoCylinder;
  isoWedge: typeof isoWedge;
  isoPipe: typeof isoPipe;
  isoGear: typeof isoGear;
  isoCone: typeof isoCone;
  isoBolt: typeof isoBolt;
  isoTerrain: typeof isoTerrain;
  isoSort: typeof isoSort;
  Motion: typeof Motion;
  Remotion: RemotionModule;
  sfx: SfxModule;
};

export default Motion;
