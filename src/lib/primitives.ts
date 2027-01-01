// motion-primitives — tiny, frame-pure motion building blocks for AI-generated video.
//
// Why: an LLM is bad at hand-writing animation math (easing curves, spring
// constants, arc interpolation) but good at *composing* named primitives.
// So every common teaching/explainer motion is wrapped here as one call:
//
//   const s = M.pop(frame, { at: 20 });                    // springy scale-in
//   const p = M.fly(frame, { at: 60, dur: 90, from, to }); // arc flight
//   stage.innerHTML = M.dot({ x: p.x, y: p.y, r: 40, color: '#3FB6FF' })
//                   + M.trail(frame, { at: 60, dur: 90, from, to, color: '#3FB6FF' });
//
// Every primitive is a pure function of `frame` — same frame, same picture —
// which is what makes parallel screenshot rendering correct.
//
// Namespace: Motion on window (browser) or globalThis (Node); alias M.

// Each lib script keeps its own handle on the global object: in the
// browser the scripts are concatenated (one shared var), in Node each
// file is its own module scope — either way this line is the seam.
var __root: RootHolder = (typeof window !== 'undefined' ? window : globalThis) as unknown as RootHolder;

// Option bags for every primitive. All fields are optional at runtime —
// each primitive substitutes its documented defaults — so these mirror
// the public declarations in index.d.ts.
interface EaseOpts { at?: number; dur?: number; fn?: EasingName }
interface PopOpts { at?: number; from?: number; to?: number; stiffness?: number; damping?: number }
interface FadeUpOpts extends EaseOpts { dist?: number }
interface PulseOpts { base?: number; amp?: number; speed?: number; phase?: number }
interface CountUpOpts extends EaseOpts { from?: number; to?: number }
interface StaggerOpts { base?: number; each?: number }
interface Pt { x: number; y: number }
interface FlyOpts { at?: number; dur?: number; fn?: EasingName; arc?: number; from: Pt; to: Pt }
interface FlyResult { x: number; y: number; p: number; raw: number; done: boolean }
interface TrailOpts extends FlyOpts { ghosts?: number; gap?: number }
interface Ghost { x: number; y: number; scale: number; opacity: number }
interface SmearOpts extends FlyOpts { samples?: number; span?: number; opacity?: number; fullAt?: number }
interface DotOpts {
  x: number; y: number; r: number; color: string; scale?: number;
  candy?: boolean; glow?: boolean; glowSize?: number; glowAlpha?: string;
  opacity?: number; extra?: string;
}
interface RelayKey { at: number; x: number; y: number; w: number; h: number; r?: number; opacity?: number }
interface RelayOpts { keys: RelayKey[]; fn?: EasingName }
interface RelayResult { x: number; y: number; w: number; h: number; r: number; opacity: number; seg: number; p: number; done: boolean }
interface RippleOpts { at?: number; dur?: number; r0?: number; speed?: number; width?: number; x: number; y: number; color: string }
interface BurstOpts { at?: number; dur?: number; x: number; y: number; colors?: string[]; n?: number; dist?: number }
interface BadgeOpts { at?: number; color: string; text: string; fg?: string; size?: number; top: number; left?: number; right?: number }
interface TargetSlotOpts { x: number; y: number; r: number; color: string; speed?: number }
interface WiggleOpts { at?: number; dur?: number; freq?: number; amp?: number }
interface TypewriterOpts { at?: number; cpf?: number; text: string; caret?: boolean }
interface BeatOpts { at?: number; dist?: number }
interface DropOpts { at?: number; from?: number; dur?: number }
interface TravelOpts { at?: number; dur?: number; from: Pt; to: Pt }
interface TravelResult { x: number; y: number; p: number; done: boolean }
interface SwingOpts {
  at?: number; maxDeg?: number; period?: number; phase?: number; decay?: number;
}
interface MarqueeOpts {
  content: string; unit: number; width: number;
  x?: number; y?: number; speed?: number; dir?: string;
}
interface MarchingAntsOpts {
  x?: number; y?: number; w: number; h: number;
  color?: string; width?: number; dash?: number; speed?: number; r?: number;
}
interface HighlightBoxOpts {
  x?: number; y?: number; w: number; h: number;
  at?: number; dur?: number; color?: string; width?: number;
  pad?: number; wobble?: number; seed?: number;
}
interface WaveLineOpts {
  x?: number; y?: number; w?: number; amp?: number; wl?: number;
  speed?: number; color?: string; width?: number; taper?: number;
}
interface SpotlightKey { f: number; x: number; y: number }
interface SpotlightOpts {
  x?: number; y?: number; keys?: SpotlightKey[];
  r?: number; feather?: number; alpha?: number;
}
interface NoiseGlowOpts {
  x?: number; y?: number; r?: number; color?: string;
  intensity?: number; boil?: number; sparkles?: number;
  blend?: string; seed?: number;
}
interface MaskRevealOpts {
  at?: number; dur?: number; x?: number; y?: number;
  w?: number; h?: number; color?: string; seed?: number;
}
interface MatchCutResult { phase: string; p: number; v: number }
interface MatchCutOpts { at?: number; out?: number }
interface InertiaResult { x: number; y: number; vx: number; vy: number; t: number }
interface InertiaOpts { x0?: number; y0?: number; vx?: number; vy?: number; k?: number; at?: number }
interface AnticipateOpts { at?: number; wind?: number; dur?: number; depth?: number }
interface FollowThroughOpts { at?: number; dur?: number; count?: number; lag?: number; boost?: number }
interface PixelDissolveOpts {
  at?: number; dur?: number; w?: number; h?: number;
  cols?: number; rows?: number; color?: string; seed?: number;
}
interface MosaicOpts {
  at?: number; dur?: number; w?: number; h?: number;
  cols?: number; rows?: number;
  htmlA?: string; htmlB?: string;
  swell?: number; gap?: number; seed?: number;
}
interface CharGridOpts {
  cols?: number; rows?: number; size?: number; x?: number; y?: number;
  chars?: string; color?: string; accent?: string; seed?: number; interval?: number;
}
interface PatternFieldOpts {
  w?: number; h?: number; tile?: number; motif?: string; motion?: string;
  color?: string; bg?: string; speed?: number; x?: number; y?: number;
}
interface SlitScanOpts {
  html: string; h?: number; bands?: number; amp?: number;
  waves?: number; speed?: number; at?: number; dur?: number;
}
interface SliceWaveOpts {
  html?: string; at?: number; dur?: number; slices?: number;
  amp?: number; waves?: number; width?: number; dir?: string;
}
interface LetterTrackOpts {
  text?: string; at?: number; dur?: number; from?: number; to?: number;
  size?: number; color?: string; fontFamily?: string; weight?: number;
}
interface SpeedLinesOpts {
  x?: number; y?: number; at?: number; dur?: number; n?: number;
  color?: string; width?: number; minLen?: number; maxLen?: number;
  gap?: number; angle?: number; spread?: number; seed?: number;
}
interface WaveTextOpts {
  text?: string; x?: number; y?: number; amp?: number; wl?: number;
  speed?: number; axis?: string; size?: number; color?: string;
  fontFamily?: string; weight?: number;
}
interface TextWarpOpts {
  text?: string; x?: number; y?: number; size?: number; color?: string;
  fontFamily?: string; weight?: number;
  field?: 'arch' | 'ripple'; amp?: number; wl?: number; speed?: number;
}
interface VarFontOpts {
  text?: string; x?: number; y?: number; size?: number; color?: string;
  fontFamily?: string;
  wght?: [number, number]; wdth?: [number, number];
  wl?: number; speed?: number;
}
// LetterSquashOpts: per-letter squash & stretch wave over a typeset
// string — each glyph scales x/y in opposition as a travelling wave
// passes (squash one way, stretch the other, volume-preserving like
// classic squash & stretch), so the word itself flexes instead of the
// whole element deforming at once. `amp` (default 0.3, clamped to
// 0.6) is the peak fractional squash; the wave rides the same field
// convention as waveText (phase = 2π·i/wl − frame·speed), `wl`
// (default 6) letters per wave, `speed` (default 0.12) rad/frame.
// `axis:'y'` (default) squashes vertically (sy = 1 + amp·sin, sx =
// 1/sy, anchored at the bottom of the glyph's line box via
// transform-origin 50% 100% — that sits below the baseline, so the
// baseline drifts a little as the glyph flexes (≈ ±14px at amp 0.35
// / size 120, measured on the composition stills: A rests at
// top 291 / bot 377, stretches to 247 / 363, squashes to 332 / 388)
// — the read is a bounce, not a pin;
// `axis:'x'` squashes horizontally instead. `gap` (default 0) is
// extra tracking in px between letters — a squashed letter widens
// to 1/(1−amp) of its advance, so without breathing room it collides
// with its neighbours (caught on the first stills: at amp 0.35 the
// hero's A overlapped both neighbours; gap ≈ size×0.12 clears it).
// Sustained and looping,
// no window. Source: Max Phillips' "Super Duper Quick Tip"
// text-animation reel (per-letter squash & stretch via Illustrator
// Envelope Distort warp on letter paths,
// https://www.instagram.com/reel/DVhGwItiG43/, 2026-12-04 sweep).
// Distinct from `squash` (one deformation for the whole element, a
// landing settle), from `textWarp` (a position/rotation field, no
// per-glyph scale) and from `waveText` (per-letter drift, no scale
// change). Frame-pure, no hash; empty text returns ''.
interface LetterSquashOpts {
  text?: string; x?: number; y?: number; size?: number; color?: string;
  fontFamily?: string; weight?: number;
  amp?: number; wl?: number; speed?: number; axis?: 'x' | 'y';
  gap?: number;
}
// ThreadPullOpts: a thread that pulls through cursive letterforms —
// one thread draws the word stroke by stroke, its glowing head
// leading, the finished letters trailing behind it. The thread runs
// a smoothed stitch line through the letters' centres, dipping below
// the baseline between letters like a cursive under-stroke, and each
// letter fades/scales in as the head passes it. `mode:'in'`
// (default) pulls the thread in over [at, at + dur], eased on `fn`
// (cubicOut default); `mode:'out'` retracts it (letters vanish in
// reverse); `mode:'sustain'` holds the finished word permanently
// (`at`/`dur` ignored). `flow` (default size×0.1) is the baseline
// wave amplitude in px — the handwriting drift; `dip` (default
// size×0.28) is how far the thread dips below the baseline between
// letters; `gap` (default 0) is extra tracking in px between letters.
// `thread` (default '#E8B84B', gold) is the thread colour,
// `threadWidth` (default 3) its stroke width. `w`/`h` is the stage
// the thread SVG covers (default 1280×720 — pass the demo card's
// 560×260 there). The thread passes
// through the letters' middles, not along their true glyph strokes —
// the read is a stitch, not a handwriting trace. No script font is
// vendored: `fontFamily` defaults to a cursive stack and falls back
// to the platform default where no script face is installed.
// Source: @sheikhsohel.in's "Thread Pulling Text Animation"
// (a golden thread pulled to form 'elise' on a purple ground,
// forward and reverse, https://www.instagram.com/reel/DXrOj7XCbGX/,
// 2026-12-05 sweep). Distinct from `drawOn` (an arbitrary polyline
// with no letterform path and no leading head) and from `textOnPath`
// (letters statically placed on a path, no drawing). Frame-pure, no
// hash; empty text returns ''.
interface ThreadPullOpts extends EaseOpts {
  text?: string; x?: number; y?: number; size?: number; color?: string;
  fontFamily?: string; weight?: number;
  thread?: string; threadWidth?: number;
  mode?: 'in' | 'out' | 'sustain';
  flow?: number; dip?: number; gap?: number; w?: number; h?: number;
}
// ParticleAssembleOpts: a particle swarm that condenses into a
// shape — thousands of small objects (cubes, beads, spheres, pearls)
// flow in from scattered hash-seeded start positions and assemble
// into a target silhouette (a text mask), each particle riding an
// eased path with a hash stagger, so the logo condenses out of a
// swarm instead of fading in. `mode:'in'` (default) assembles over
// [at, at + dur], eased on `fn` (cubicOut default); `mode:'out'`
// disperses a standing swarm back to scatter; `mode:'sustain'`
// holds the assembled word permanently (`at`/`dur` ignored).
// `n` (default 300) caps the particle count; `seed` (default 1)
// lays out the scatter and the slot jitter; `shape` (default
// 'dot') picks the particle ('dot' | 'square' | 'diamond');
// `spread` (default min(w,h)/2) is the scatter radius around the
// text centre; `fly` (default dur×0.55) is each particle's flight
// length in frames, its start staggered by hash across the window;
// `colors` is a per-particle palette cycling by index (`color` is
// the single-colour default). The settled layer is a dot field
// clipped by the text mask (the dotText pattern), so only slots
// inside the letterforms ever show; the flying layer is unclipped
// and crossfades out as each particle lands. Source: the Blender
// logo reveal (thousands of small objects in four material passes
// flowing and assembling to form a stylised dark logo shape,
// https://www.instagram.com/reel/DLzquOwKMBE/, 2026-12-05 sweep).
// Distinct from `assembleText` (whole letters fly in, no particle
// swarm), from `particleField` (ambient dots that never converge)
// and from `burst` (particles fly outward, never assemble).
// Frame-pure, hash only; empty text returns ''.
interface ParticleAssembleOpts extends EaseOpts {
  text?: string; x?: number; y?: number; size?: number; color?: string;
  colors?: string[]; fontFamily?: string; weight?: number;
  letterSpacing?: number;
  mode?: 'in' | 'out' | 'sustain';
  n?: number; seed?: number; shape?: 'dot' | 'square' | 'diamond';
  dot?: number; spread?: number; fly?: number; w?: number; h?: number;
}
// BorderBeamOpts: a luminous gradient segment travelling around a
// rounded-rect border, with a fading trail and a soft outer glow —
// the "thinking" / premium-button look: the beam orbits the
// perimeter forever at a steady angular speed, so a button or input
// pill always looks alive without any state change. `mode:'orbit'`
// (default) orbits forever at `speed` deg/frame from `from`
// (`at`/`dur` ignored); `mode:'in'` fades the beam in over
// [at, at + dur], eased on `fn` (cubicOut default); `mode:'out'`
// fades it out; `mode:'sustain'` parks the beam at a fixed angle
// (`from`, `at`/`dur` ignored). `trail` (default 90) is the beam's
// arc length in degrees; `colors` is the gradient palette across
// the beam (`color` is the single-colour default); `border`
// (default 2) is the beam thickness in px; `r` (default 24) the
// corner radius; `glow` (default true) adds a blurred copy of the
// beam behind it (`glowBlur` default 12, `glowOpacity` default
// 0.55); `reverse` orbits counter-clockwise. The beam is a
// conic-gradient masked to the border ring (the Magic UI BorderBeam
// mechanism: mask-composite exclude leaves only the padding ring
// visible), so it is a pure function of the frame — no assets, no
// state. Source: @aicoffeechat's Threads post (a "Thinking..."
// input pill wearing a continuously shifting multicolor gradient
// border, plus a hover glow on a Subscribe button,
// https://www.threads.com/@aicoffeechat/post/Dac2Rz9ilFx,
// 2026-12-06 sweep). Distinct from `marchingAnts` (discrete dashes
// marching, no glow, no gradient) and from `hueCycle` (hue-rotates
// the content, not a border beam).
interface BorderBeamOpts extends EaseOpts {
  x?: number; y?: number; w?: number; h?: number; r?: number;
  border?: number; color?: string; colors?: string[];
  mode?: 'orbit' | 'in' | 'out' | 'sustain';
  trail?: number; speed?: number; from?: number; reverse?: boolean;
  glow?: boolean; glowBlur?: number; glowOpacity?: number;
}
// SwipeCoverOpts: a solid band sweeps across the frame, covering
// scene A and revealing scene B behind it — the Swipe Transition
// (#5) of @ginyboi's "top 5 transitions for motion designers" (an
// object swipes across the camera to cover and reveal the next
// scene, https://www.instagram.com/reel/DZP70jtxGOL/, 2026-12-09
// sweep). `dir` (default 'right') is the travel direction ('left' /
// 'down' / 'up'); `band` (default the stage width/height — a full
// cover at the midpoint, the canonical object-swipe; smaller = a
// travelling stripe with both scenes visible at once) rides `fn`
// (cubicInOut default) over [at, at + dur]; scene A is clipped to
// the not-yet-swept side, scene B to the swept side, so the swap
// happens under the band. `color` (default '#101014') is the band —
// it must contrast with both scenes or the midpoint reads as
// nothing (the portalWipe lesson). Before `at` it returns `htmlA`
// untouched; after `at + dur` it returns `htmlB`; omit `htmlB` and
// the band sweeps over A and A returns; omit `htmlA` and B is
// revealed from black. `w`/`h` is the stage (default 1280×720).
// Distinct from `wipeReveal` (a mask sweep over one content — no
// cover object, no scene swap), from `portalWipe` (a disc, not a
// band), from `venetianBlinds` (N slats, no solid cover) and from
// `mosaic` (tiles flip, no travelling band).
interface SwipeCoverOpts extends EaseOpts {
  htmlA?: string; htmlB?: string; dir?: 'right' | 'left' | 'down' | 'up';
  color?: string; band?: number; w?: number; h?: number;
}
interface PortalWipeOpts extends EaseOpts {
  html?: string; x?: number; y?: number; x2?: number; y2?: number;
  w?: number; h?: number; color?: string; echo?: number; hold?: number;
}
interface RingsOpts {
  x?: number; y?: number; count?: number; r0?: number; gap?: number;
  color?: string; width?: number; at?: number; dur?: number;
  mode?: string; speed?: number; dash?: number; opacity?: number; seed?: number;
}
interface SpringSheetIcon { glyph: string; color?: string }
interface SpringSheetOpts {
  x?: number; bottom?: number; w?: number; h?: number; dockH?: number;
  at?: number; closeAt?: number; stiffness?: number; damping?: number;
  icons?: SpringSheetIcon[]; stagger?: number; iconSize?: number;
  color?: string; dockColor?: string; radius?: number;
}
interface LiquidMetalOpts {
  w?: number; h?: number; x?: number; y?: number; size?: number;
  palette?: string; speed?: number; seed?: number; fps?: number; blobs?: number; spin?: number;
}
interface AssembleTextOpts {
  text: string; at?: number; dur?: number; x?: number; y?: number;
  size?: number; color?: string; seed?: number; mode?: string; weight?: number;
}
interface TextOnPathOpts {
  text: string; pts: number[][]; size?: number; color?: string;
  speed?: number; offset?: number; loop?: boolean; weight?: number; x?: number; y?: number;
}
interface OrbitOpts {
  cx?: number; cy?: number; r?: number; speed?: number; phase?: number;
  squash?: number; depth?: boolean;
}
interface OrbitResult { x: number; y: number; angle: number; scale: number }
interface ShakeOpts { at?: number; dur?: number; amp?: number; seed?: number }
// VelocitySkewOpts: velocity-proportional shear. `trail` mode skews by the
// instantaneous velocity of an eased from->to move (the top of the element
// lags behind the motion direction); `impact` mode is a decaying ±skew
// oscillation for hits (the "skew shake" edit style). `anchor:'start'`
// shears about the leading edge and recenters the box so the visual center
// stays put (the AE/Niek-Pronk skew trick); `anchor:'center'` (default)
// shears about the element's own center, which is self-centering.
interface VelocitySkewOpts extends EaseOpts {
  mode?: 'trail' | 'impact'; axis?: 'x' | 'y';
  from?: number; to?: number; maxSkew?: number; gain?: number;
  freq?: number; h?: number; anchor?: 'center' | 'start';
}
interface VelocitySkewResult { pos: number; skew: number; recenter: number; css: string }
interface PunchOpts { at?: number; amp?: number }
interface FlashOpts { at?: number; dur?: number; opacity?: number; color?: string }
interface CamKey { f: number; x: number; y: number; z: number }
interface StageSize { w: number; h: number }
interface MeshBlob { c: string; x: number; y: number; r: number; dx: number; dy: number; sp: number }
interface MeshBgOpts { blobs?: MeshBlob[]; base?: string; base2?: string }
interface DrawOnOpts { at?: number; dur?: number; len: number }
interface BarDatum { v: number; k: string; c?: string }
interface BarsOpts {
  data: BarDatum[]; at?: number; stagger?: number; dur?: number;
  h: number; x: number; y: number; bw: number; gap: number; color?: string; label?: string;
}
interface ScrambleOpts { at?: number; cpf?: number; text: string; chars?: string }
interface SplitFlapOpts { at?: number; charset?: string; flipEvery?: number; stagger?: number; text: string }
interface KenBurnsOpts { at?: number; dur?: number; from?: number; to?: number; panX?: number; panY?: number }
interface BreatheOpts { amp?: number; speed?: number; phase?: number }
interface FxOpts { grain?: number; vignette?: number }
interface PaperElOpts {
  x: number; y: number; w?: number; h?: number; thick?: number;
  shape?: 'rect' | 'circle' | 'blob'; radius?: number; color: string;
  shadow?: string; rot?: number; scale?: number; opacity?: number; extra?: string;
}
interface PivotOpts { at?: number; dur?: number; fn?: EasingName; steps?: number; from?: number; to?: number }
interface SteppedOpts { at?: number; dur?: number; fn?: EasingName; steps?: number }
interface OnTwosOpts { every?: number }
interface WhipOpts { at?: number; dur?: number; dir?: number; width?: number; maxBlur?: number }
interface WhipResult { x: number; blur: number; raw: number; active: boolean }
type Point2 = [number, number];
interface PathFlyOpts { at?: number; dur?: number; fn?: EasingName; pts: Point2[] }
interface PathFlyResult { x: number; y: number; angle: number; p: number; done: boolean }
interface FlipInOpts { at?: number; dur?: number; from?: number; perspective?: number; axis?: string }
interface CounterRollOpts {
  at?: number; dur?: number; fn?: EasingName; from?: number; to?: number;
  size?: number; stagger?: number; spin?: number; fontFamily?: string; color?: string;
}
interface DrawTextOpts extends EaseOpts {
  text: string; x?: number; y?: number; size?: number;
  color?: string; stroke?: string; strokeWidth?: number; fillFrom?: number;
  fontFamily?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; letterSpacing?: number;
}
interface ParticleFieldOpts {
  n?: number; w?: number; h?: number; mode?: 'float' | 'snow' | 'rise';
  speed?: number; sway?: number; color?: string; opacity?: number;
  rMin?: number; rMax?: number; twinkle?: number; seed?: number;
}
type ShapeName = 'circle' | 'square' | 'triangle' | 'diamond' | 'hexagon' | 'star' | 'heart';
interface MorphShapeOpts extends EaseOpts {
  from?: ShapeName; to?: ShapeName; x?: number; y?: number; size?: number;
  color?: string; stroke?: string; strokeWidth?: number; rot?: number;
}
interface GlitchOpts {
  at?: number; dur?: number; html: string; amount?: number; slices?: number;
  seed?: number; blend?: 'multiply' | 'screen';
}
interface ChromaOpts {
  html: string; at?: number; dur?: number; amount?: number;
  mode?: string; angle?: number; blend?: 'multiply' | 'screen'; seed?: number;
}
interface ShineOpts {
  html: string; at?: number; dur?: number; angle?: number; width?: number;
  amount?: number; color?: string; blend?: string; fn?: EasingName;
}
interface FrostOpts {
  html: string; at?: number; dur?: number; from?: number; to?: number;
  fn?: EasingName;
}
interface EdgeBoilOpts {
  html: string; at?: number; dur?: number; amp?: number; freq?: number;
  octaves?: number; step?: number; seed?: number;
}
interface DominoRevealOpts {
  html: string; at?: number; dur?: number; count?: number; fall?: number;
  fade?: number; angle?: number; dir?: 'left' | 'right'; color?: string;
  gap?: number; fn?: EasingName; x?: number; y?: number; w?: number; h?: number;
}
interface IrisOpts {
  html: string; at?: number; dur?: number; x?: number; y?: number;
  w?: number; h?: number; mode?: 'open' | 'close' | 'blink';
  hold?: number; dot?: number; feather?: number; fn?: EasingName;
}
interface ClockWipeOpts {
  html: string; at?: number; dur?: number; x?: number; y?: number;
  w?: number; h?: number; mode?: 'open' | 'close';
  dir?: 'cw' | 'ccw'; start?: number; fn?: EasingName;
}
// TvOffOpts: CRT power-off/on. `mode:'off'` (default) squashes the
// picture vertically into a glowing horizontal line at `y`, then
// pinches the line horizontally into a phosphor dot at `x` and dies
// to black; `mode:'on'` runs it backwards (dot → line → full
// picture). `line` is the collapsed line's height in px, `glow` the
// phosphor colour, `split` the fraction of `dur` spent on the
// vertical collapse (the rest is the horizontal pinch).
interface TvOffOpts {
  html: string; at?: number; dur?: number; x?: number; y?: number;
  w?: number; h?: number; mode?: 'off' | 'on';
  line?: number; glow?: string; split?: number; fn?: EasingName;
}
// VenetianBlindsOpts: classic blinds transition. `slats` (default 8)
// equal horizontal bands cut across the region (`x`/`y`/`w`/`h`,
// default the whole stage); every slat wipes at the same moment —
// the wipe is per-slat, simultaneous, not staggered. `dir` picks the
// wipe origin inside each slat: 'center' (default) opens from the
// slat's centre line outward, the true blinds-opening look; 'down'
// grows from the slat's top edge, 'up' from its bottom edge.
// `mode:'in'` (default) reveals the content, `mode:'out'` closes the
// slats over it. `feather` softens each slat's wipe edge (a mask
// gradient instead of a hard clip-path). The html is positioned in
// stage coordinates, as in tvOff/iris.
interface VenetianBlindsOpts {
  html: string; at?: number; dur?: number; x?: number; y?: number;
  w?: number; h?: number; mode?: 'in' | 'out';
  slats?: number; dir?: 'down' | 'up' | 'center';
  feather?: number; fn?: EasingName;
}
// ShatterOpts: the wrapped content breaks into tiles that fling
// outward from a force centre with rotation under gravity and fade.
// `pattern` picks the tile shape: 'square' (default) is a plain grid,
// 'bricks' offsets alternate rows by half a cell (brickwork — odd
// rows carry one extra tile and overhang half a cell each side, so
// the picture is exact at rest only while the html stays inside the
// region), 'triangle' splits every cell diagonally into two flying
// triangles. `strength` is the fling distance in px at full flight —
// negative implodes instead, tiles flying toward the force centre.
// `gravity` is the extra downward fall in px by the end of the
// window. `fx`/`fy` is the force centre (default the region centre),
// separate from the pattern origin (`x`/`y`/`w`/`h`). Each tile
// launches at a hash-staggered moment inside the first 35% of the
// window and flies until `at + dur`, so the break reads as one
// impact, not a wave. The flight eases on `fn` (cubicOut default);
// opacity fades over the last 30% of each tile's flight. Hexagon /
// glass patterns stay a future variant (hex tiling needs staggered
// rows the 2-D crop trick cannot express cleanly).
interface ShatterOpts {
  html: string; at?: number; dur?: number; x?: number; y?: number;
  w?: number; h?: number; cols?: number; rows?: number;
  pattern?: 'square' | 'bricks' | 'triangle';
  strength?: number; gravity?: number; fx?: number; fy?: number;
  seed?: number; fn?: EasingName;
}
// FlickerOpts: neon-sign flicker. `mode` picks the behaviour: 'on'
// (default) is the flicker-on startup — the content stutters on/off
// on a hash pattern whose off-probability decays over `dur`, then
// settles fully on with a glow; 'sustain' is the broken neon that
// keeps misfiring (starts at `at`, never settles, `dur` ignored);
// 'pulse' is the alarm-style |sin| glow breathing and 'blink' the
// square-wave on/off — both sustained, `at`/`dur` ignored (the
// dotText pulse convention). `glow` is the neon colour (default
// #FF2E88, the @aniakubow pink); `amount` scales the halo; `dim` is
// the off-state opacity — the faint tube still visible when the
// sign is dead (default 0, fully dark). `step` is the flicker slot
// length in frames (default 2 — the 60/90/60 ms startup beats of
// @thestudiodsign's OPEN sign, posterizeTime(8) territory); `rate`
// is the period in frames for pulse (default 60, the |sin(time*3)|
// alarm register) and blink (default 12). The stutter quantizes
// time into `step`-frame slots hashed on `seed`, so each on/off run
// lasts at least one slot and the pattern is frame-pure.
interface FlickerOpts {
  html: string; at?: number; dur?: number;
  mode?: 'on' | 'sustain' | 'pulse' | 'blink';
  glow?: string; amount?: number; dim?: number;
  seed?: number; step?: number; rate?: number;
}
// EchoOpts: AE Echo-style ghost stack. `mode` picks the behaviour:
// 'in' (default) stretches the echo train out from the content over
// `dur` — the ghosts slide away from the original, eased on `fn` —
// then holds the full train; 'out' starts with the full train and
// collapses it back into the content over the window; 'sustain' holds
// the full train permanently (`at`/`dur` ignored, the dotText pulse
// convention). `echoes` is the ghost count (default 8 — the AE Echo
// default is 20, but 8 reads clean at title sizes); `step` is the
// offset in px per echo along `angle` (default 12; 0 = +x, 90 = +y,
// so a positive angle trails down-right); `decay` is the opacity
// multiplier per echo (default 0.8 — echo i sits at decay^i, so the
// train fades as it recedes). The original is always drawn last, on
// top, at full opacity; the ghosts are copies of the same html, so
// the stack is frame-pure with no extra assets.
interface EchoOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  echoes?: number; step?: number; angle?: number; decay?: number;
  fn?: EasingName;
}
// FisheyeOpts: radial lens distortion over wrapped HTML. `mode`
// picks the behaviour: 'in' (default) bends the picture into the
// lens over `dur`, eased on `fn`; 'out' unbends it back to flat;
// 'sustain' holds the full bend permanently (`at`/`dur` ignored).
// `strength` (default 0.6, clamped to ±0.9) is the lens power —
// positive bulges the centre toward the viewer (barrel / fisheye),
// negative shrinks it away (pincushion). `radius` is the lens
// radius in px (default the distance from (`cx`, `cy`) to the
// farthest region corner, so the bend fades to zero at the corners);
// `cx`/`cy` is the lens centre (default the region centre).
// `x`/`y`/`w`/`h` confines the lens to a region (default the whole
// stage); the wrapped html keeps its stage coordinates. The warp is
// a true radial displacement — output pixel at radius r samples the
// source at r·(1 − strength·(1−(r/R)²)²) — driven by an SVG
// feDisplacementMap whose map is a procedurally generated PNG (a
// pure-TS encoder, no assets, cached per geometry); the animation
// rides the filter's `scale` attribute, so the map never changes
// with the frame.
interface FisheyeOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  strength?: number; radius?: number; cx?: number; cy?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// WaveWarpOpts: smooth sinusoidal displacement over wrapped HTML —
// the AE Wave Warp / Alight Motion Wave Warp effect: the picture
// ripples as if seen through travelling water, the displacement
// running perpendicular to the wave's travel direction, the phase
// scrolling with the frame. `angle` (default 0) is the propagation
// direction in degrees (0 = waves travel +x, displacing vertically
// — the flag-wave look; 90 = travel +y, displacing horizontally);
// `wl` (default 160) is the wavelength in px; `amp` (default 24)
// the peak displacement in px; `speed` (default 0.12) the phase
// advance in radians per frame; `phase` the starting phase in
// radians (default 0). `mode:'in'` (default) warps in over `dur`,
// eased on `fn` (cubicOut default); 'out' unwraps back to flat;
// 'sustain' holds the full travelling wave permanently (`at`/`dur`
// ignored) — the phase keeps scrolling in every mode, only the
// amplitude rides the envelope, so an 'in' warp keeps travelling
// after its window. The displacement fades to zero within `amp` px
// of the region's edges along the displacement axis, so no
// transparent sliver is ever sampled from outside the region.
// `x`/`y`/`w`/`h` confines the warp to a region (default the whole
// stage); the wrapped html keeps its stage coordinates. The warp is
// a true continuous displacement — output pixels sample the source
// along a sine field — driven by an SVG feDisplacementMap whose map
// is a procedurally generated PNG (the fisheye encoder, no assets);
// unlike fisheye the map carries the phase, so it is regenerated
// per frame and cached per (geometry, phase). Distinct from
// `slitScan` (discrete bands), `sliceWave` (discrete slices) and
// `textWarp` (text-only arch/ripple). From the 2026-11-25 sweep:
// @yune75's Alight Motion Wave Warp tutorial
// (https://www.facebook.com/reel/969024968876400/ — Wave Warp
// Phase/Angle/Spacing/Magnitude on a red-haired shape; the reel's
// Bend tool dedupes against textWarp's arch field).
interface WaveWarpOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  angle?: number; wl?: number; amp?: number; speed?: number; phase?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// RibbedGlassOpts: ribbed / fluted-glass displacement over wrapped
// HTML — the picture refracts as if seen through reeded glass, a
// periodic stripe field (the square-ish-profile cousin of waveWarp's
// sine). `axis:'x'` (default) is vertical ribs displacing
// horizontally — the classic reeded look; `axis:'y'` horizontal ribs
// displacing vertically. `spacing` (default 24) is the rib pitch in
// px; `amp` (default 24) the peak displacement in px; `soft`
// (default 0) blends the triangle rib profile toward a sine (1 =
// fully soft); `scroll` (default 0) slides the ribs along their axis
// in px per frame. `mode:'in'` (default) ribs the picture in over
// `dur`, eased on `fn` (cubicOut default); 'out' unribs it back to
// flat; 'sustain' holds the full ribbed look permanently
// (`at`/`dur` ignored). The displacement fades to zero within `amp`
// px of the region's edges along the displacement axis, so no
// transparent sliver is ever sampled from outside the region.
// `x`/`y`/`w`/`h` confines the warp to a region (default the whole
// stage); the wrapped html keeps its stage coordinates. The warp is
// a true continuous displacement — output pixels sample the source
// along a triangle-wave field — driven by an SVG feDisplacementMap
// whose map is a procedurally generated PNG (the fisheye encoder, no
// assets); the map carries the scroll offset, so it is regenerated
// per frame and cached per (geometry, offset). Distinct from
// `waveWarp` (a smooth sine field), from `slitScan` (discrete bands)
// and from `frost` (a blur, no refraction). From the 2026-11-25
// sweep: @sonduckfilm's Cine Techniques Glass Map
// (https://www.instagram.com/reel/DcOm2jGTkHP/), corroborated
// 2026-11-26 by @dsouzanirmala.in, @creationeffects,
// @thenotorious.rgb, @teamui_in and @jaidrenj (links in the
// implementation comment below).
interface RibbedGlassOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  axis?: 'x' | 'y'; spacing?: number; amp?: number; soft?: number; scroll?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// BendOpts: arc-bend displacement over wrapped HTML — the whole
// picture curves into an arc (a parabolic displacement field, the
// Alight Motion Bend tool), so a straight banner smiles or frowns.
// `axis:'x'` (default) bends along the horizontal axis: the vertical
// displacement field is amp·(2u−1)², u = x/w — zero at the centre,
// amp at both ends — and feDisplacementMap samples the source at
// +scale·(C−0.5), so the map's positive lobe pulls content toward
// −y: positive `amp` LIFTS the ends (a smile ∪) and negative `amp`
// droops them (a frown ∩) — the visual direction is the opposite of
// the field's sign, verified on stills (see the `bend` test notes:
// +40 lifts the hero's end centroids ~16px, −32 drops the sub-line's
// ~12px). `axis:'y'` is the mirror (horizontal displacement
// amp·(2v−1)², v = y/h, positive amp pulls the top/bottom ends
// left). `amp` (default 24) is the peak bend in px at the arc ends.
// `mode:'in'` (default) bends the picture in over `dur`, eased on
// `fn` (cubicOut default); 'out' unbends it back to flat; 'sustain'
// holds the full arc permanently (`at`/`dur` ignored). The
// displacement fades to zero within `amp` px of the region's edges
// along the displacement axis, so no transparent sliver is ever
// sampled from outside the region. `x`/`y`/`w`/`h` confines the bend
// to a region (default the whole stage); the wrapped html keeps its
// stage coordinates. Confine the region to the element when the arc
// must read: the parabola is flat at its centre, so a centred
// element in a full-stage region barely bends (a straight banner
// spans u ≈ 0.32–0.68, only ~0.13 of peak — caught on the first
// stills round, where the hero looked unbent at amount 1); make the
// region tight on the bend axis so the element spans the full
// parabola, and expand it by `amp` on the displacement axis so the
// edge falloff stays at 1 across the ink and the bent ends are never
// clipped — and lay the wrapped html out with positioned divs, not
// inset:0 flex (inset:0 lays out against the region box, so the text
// lands outside the region and clips away — the first stills round
// lost the title this way). The warp is a true continuous
// displacement — output pixels sample the source along a parabolic
// field — driven by an SVG feDisplacementMap whose map is a
// procedurally generated PNG (the fisheye encoder, no assets); the
// map is static per geometry (like fisheye, unlike waveWarp's
// travelling phase), so only the filter's `scale` rides the envelope.
// Distinct from `waveWarp` (a travelling sine, no standing arc),
// from `textWarp` (text-only arch — it moves letter positions, this
// displaces the whole picture, any HTML) and from `fisheye` (a
// radial lens, not a one-axis arc). From the 2026-12-03 sweep:
// @yune75's Alight Motion techniques reel
// (https://www.facebook.com/reel/969024968876400/ — a red fish bent
// with the Bend tool; the same reel's Wave Warp shipped as
// `waveWarp` in v0.83.0, and the 2026-11-25 note that the Bend tool
// "dedupes against textWarp's arch field" is superseded by this
// backlog entry: textWarp bends letters, bend bends the picture).
interface BendOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  axis?: 'x' | 'y'; amp?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// MeshWarpOpts: free-form lattice warp over wrapped HTML — the AE
// Mesh Warp / Bezier Warp beat: a grid of control points
// (`cols` × `rows`, default 5 × 4) each carries an offset, and the
// picture bends elastically between them, so a title goes wavy and
// jelly-like instead of following a formula. Offsets are
// hash-seeded on `seed` (default 1) in ±`amp` px (default 36) with
// the border points pinned, or caller-supplied via `pts` — a flat
// row-major array of [dx, dy] pairs in px at full amount, length
// cols*rows (border points included; a short array is zero-padded).
// The field between points is smoothstep-interpolated, not bilinear:
// bilinear creases along the lattice lines (C0), smoothstep weights
// flatten at each point so the warp reads elastic, not lumpy — the
// spike this round (3×3 vs 5×5 vs 8×6 on a still) found 3×3 too
// coarse to bend a word (one interior point, a single bulge), 8×6
// busy at title sizes, 5×4 the elastic read. `mode:'in'` (default)
// warps in over `dur`, eased on `fn` (cubicOut default); 'out'
// unwarps back to flat; 'sustain' holds the full warp permanently
// (`at`/`dur` ignored). `wobble` (default 0, clamped 0..1) makes
// each point's offset breathe on its own hash phase at `speed`
// rad/frame (default 0.08) — the jelly sustain; the map then
// carries the frame and is regenerated per frame. The displacement
// fades to zero within `amp` px of the region's edges (both axes),
// so no transparent sliver is ever sampled from outside the region.
// `x`/`y`/`w`/`h` confines the warp to a region (default the whole
// stage); the wrapped html keeps its stage coordinates — confine
// the region to the element so the lattice spans the ink (the bend
// lesson), expanding by `amp` so the edge falloff stays at 1
// across it. The warp is a true continuous displacement driven by
// an SVG feDisplacementMap whose map is a procedurally generated
// PNG (the fisheye encoder, no assets); without wobble the map is
// static per geometry and only the filter `scale` rides the
// envelope. Distinct from `waveWarp` (a sine field, no free-form
// control), from `bend` (one parabola) and from `ribbedGlass` (a
// periodic triangle field). From the 2026-12-09 sweep:
// @tcastro.motion's Mesh Warp + Bezier Warp AE tutorial
// (https://www.instagram.com/reel/Dd9Hr7VxjE1/ — Mesh Warp
// rows/columns manipulated over time into a wavy, elastic text,
// then Bezier Warp corner handles for a fluid morph).
interface MeshWarpOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  cols?: number; rows?: number; amp?: number; seed?: number;
  pts?: Array<[number, number]>; wobble?: number; speed?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// GooeyOpts: liquid blobs that melt into one mass — the classic gooey
// / metaball look: circles passed through an SVG blur + alpha-threshold
// filter (feGaussianBlur, then feColorMatrix with the alpha row
// `0 0 0 k -b`), so overlapping halos fuse into one continuous membrane
// with a curved neck. `mode:'merge'` (default) pulls the blobs from a
// spread ring into one fused mass over `dur`, eased on `fn` (cubicOut
// default); 'split' is the mirror (one mass breaks apart); 'orbit'
// keeps the blobs circling the centre forever, merging and splitting
// as they pass (`at`/`dur` ignored). `blobs` (default 5) is the blob
// count, `r` (default 46) the base radius in px, `spread` (default
// 150) the ring radius the blobs start on, `blur` (default 12) the
// Gaussian stdDeviation in px, `k` (default 20) the threshold
// steepness and `b` (default 9) its offset — the alpha cut sits at
// b/k, so b ≈ k/2 keeps blobs at their drawn size. `speed` (default
// 0.02) is the orbit angular speed in rad/frame, `seed` (default 1)
// the deterministic layout seed. `color` (default '#FF6B81') is the
// blob colour, `colors` a per-blob palette (same-family colours merge
// cleanest — the neck blends whatever the blobs are). `cx`/`cy` is
// the cluster centre (default the region centre); `x`/`y`/`w`/`h`
// confines the cluster to a region (default the whole stage). Distinct
// from `liquidMetal` (WebGL raymarched chrome — a material, not a
// merge) and from `particleField` (ambient dots that never fuse).
// From the 2026-11-25 sweep: @sonduckfilm's liquid morphing
// (https://www.instagram.com/reel/DeNAowePvi7/), corroborated
// 2026-11-27 by Animation Patterns' gooey-blob construction, Miguel
// de Mora's Liquid Spheres (alpha maths 28A−10), sunsided's Gooey
// (k=20, b=9) and Hamza Syrage's Gooey Cursor (links in the
// implementation comment below).
interface GooeyOpts {
  at?: number; dur?: number;
  mode?: 'merge' | 'split' | 'orbit';
  blobs?: number; r?: number; spread?: number;
  blur?: number; k?: number; b?: number;
  speed?: number; seed?: number;
  color?: string; colors?: string[];
  cx?: number; cy?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// RadialBlurOpts: CC Radial Blur (zoom) over wrapped HTML — the
// zoom-blur burst: scaled copies of the content radiating from a
// focal point at falling opacity, the sharp original on top, so the
// streaks read as a radial blur instead of discrete ghosts (the echo
// trick, but scaling from the centre instead of translating — the
// Photoshop recipe in the sources below is exactly this: duplicate
// layers, Radial Blur Zoom, mask the centre sharp, falling opacity).
// `mode:'in'` (default) bursts the blur in over `dur`, eased on `fn`
// (cubicOut default); `mode:'out'` collapses a standing blur back to
// sharp; `mode:'sustain'` holds the full blur permanently
// (`at`/`dur` ignored). `cx`/`cy` is the blur centre (default the
// region centre) — one centre for the whole frame is the honest CC
// Radial Blur behaviour. `copies` (default 16) is the scaled-copy
// count — the spike in this round (see the implementation comment)
// found 6 shows discrete ghost outlines, 12 reads as streaks with
// faint stepping, and 16 at `decay` 0.75 is smooth and
// indistinguishable from 24; `maxScale` (default 1.45) is the
// outermost copy's scale at full amount; `decay` (default 0.75) is
// the opacity falloff per copy (copy i sits at decay^i). `x`/`y`/`w`/`h` confines
// the blur to a region (default the whole stage); the wrapped html
// keeps its stage coordinates, and the copies may paint outside the
// region (the streaks radiate outward — like echo's translate, no
// clipping). Distinct from `echo` (copies translate, no scaling),
// from `smear` (ghosts along a motion path) and from `frost` (a
// uniform blur, no radial direction). From the 2026-11-25 sweep:
// @sonduckfilm's Cine Techniques
// (https://www.instagram.com/reel/DcOm2jGTkHP/ — CC Radial Blur,
// amount animated by expression), corroborated 2026-11-28 by
// @the.motionmagic's CC RADIAL FAST BLUR zoom-burst transition
// (https://www.instagram.com/reel/Df4uZhQqCqo/), @jamovfx's "easy
// impact zoom" (https://www.instagram.com/reel/DZNO9NluV50/),
// @themotionpulse's F1 radial shutter blur
// (https://www.instagram.com/reel/DVoWS7cE5VB/) and the Photoshop
// zoom-blur recipe (@gfx.flexart
// https://www.instagram.com/reel/DdsqvuBs46M/, @hasan.nerabi
// https://www.facebook.com/reel/1488956469642681/).
interface RadialBlurOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  cx?: number; cy?: number;
  copies?: number; maxScale?: number; decay?: number;
  x?: number; y?: number; w?: number; h?: number; fn?: EasingName;
}
// HueCycleOpts: a hue-rotate sweep over wrapped HTML — the CSS
// `filter: hue-rotate()` colour cycle, the "Value Change" panel of
// LottieFiles' "12 Principles of UI in Motion": a multicolour ring
// cycling through hues. `mode:'in'` (default) rotates the hue from
// `from` (default 0) to `to` (default 360 — a full turn through the
// spectrum, landing back on the original colours) over `dur`,
// eased on `fn` (cubicOut default); `mode:'out'` is the mirror —
// the full rotation stands before `at` and unwinds to `from`;
// `mode:'sustain'` holds a fixed hue offset of `to` permanently
// (`at`/`dur` ignored); `mode:'cycle'` rotates the hue forever at
// `speed` deg/frame (default 2 — one full turn in 180 frames at
// 30 fps) from `from`, also ignoring `at`/`dur`. The angle is
// normalised to [0, 360), so a 0° / 360° result passes the html
// through untouched — a full turn is the identity, which is why
// an 'in' sweep with the default `to` ends exactly where it
// started. Hue is circular, so the effect reads on any coloured
// content and does nothing visible on pure greys — that is the
// honest limit, not a bug: cycle a coloured word or a rainbow
// ring, not a monochrome title. Distinct from `chroma` (splits the
// RGB channels apart, no hue rotation) and from `frost` (a blur,
// no colour change). From the 2026-11-25 sweep: LottieFiles' "12
// Principles of UI in Motion"
// (https://www.instagram.com/p/DQRfo65j3nm/ — the "Value Change"
// panel, a multicolour ring cycling through hues).
interface HueCycleOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain' | 'cycle';
  from?: number; to?: number; speed?: number; fn?: EasingName;
}
// HudTrackOpts: a HUD tracking overlay — corner brackets + a label that
// ride a keyframed path (arc-length, like pathFly), the "Tracking Effect"
// panel of Magnific's "Motion Trends with move". `pts` is the subject's
// path ([[x, y], ...]); `mode:'track'` (default) follows it over `dur`,
// eased on `fn` (cubicInOut default), drawing a dotted trace of the
// travelled path behind the box and a live `x,y` readout in the label,
// then holds locked on the last point; `mode:'lock'` snaps the brackets
// onto the first point at `at` with a pop and a blinking reticle that
// settles solid after `dur`. `w`/`h` is the tracked box (default
// 180×120), `label` the status text (default 'TRACK 01'), `color` the
// HUD colour (default '#3FB6FF'), `bracket` the corner-arm length in px
// (default 22), `weight` the line thickness in px (default 3), `blink`
// the lock blink period in frames (default 12), `jitter` the seeded
// tracking wobble in px (default 1 — the runcomfy HUD node's seeded
// jitter; 0 pins the box exactly on the path, which is what the tests
// use). No wrapped html: this is a drawn overlay, like `cursor` and
// `rings` — put the subject itself on the stage with pathFly on the
// same pts/at/dur and the overlay tracks it exactly.
interface HudTrackOpts {
  pts: [number, number][]; at?: number; dur?: number;
  mode?: 'track' | 'lock';
  w?: number; h?: number; label?: string; color?: string;
  trace?: boolean; readout?: boolean;
  bracket?: number; weight?: number; blink?: number;
  jitter?: number; seed?: number; fn?: EasingName;
}
// CursorRevealOpts: a cursor-driven progressive reveal — the wrapped
// content is hidden, and a brush of radius `r` travels the keyframed
// polyline `pts` over `dur` on the same arc-length walk as `pathFly`,
// uncovering the content only where it has passed; the revealed region
// persists (an SVG mask: a white stroked path of the travelled portion,
// round caps/joins, over a black field, applied with `mask:url(#id)`
// like `portalWipe`'s bloom clip). `cursor` (default true) draws the
// same arrow SVG as `cursor` at the head of the trail. `w`/`h` is the
// stage the mask covers (default 1280x720 — pass the demo card's
// 560x260 there). Before `at` it returns '' and after `at + dur` it
// passes the html through untouched, so the reveal always completes.
interface CursorRevealOpts {
  html: string; pts: [number, number][]; at?: number; dur?: number;
  r?: number; cursor?: boolean; color?: string;
  w?: number; h?: number; fn?: EasingName;
}
// PixelateOpts: a retro pixelation resolve over wrapped HTML — the
// content is rendered as chunky pixels that refine to sharp (or the
// reverse), via the classic SVG pixelate filter (a 2x2 feFlood sample
// tiled over the frame, composited with the source, then dilated to
// fill each cell — the Taylor Hunt recipe). `mode:'in'` (default)
// resolves chunky → sharp over the window, eased on `fn` (cubicOut
// default: fast resolve, gentle settle, right for a reveal);
// `mode:'out'` pixelates sharp → chunky; `mode:'sustain'` holds a
// fixed pixel size permanently (`at`/`dur` ignored). `size` (default
// 24) is the chunky pixel size in px at full amount. The pixel size is
// quantised to whole px per frame, so the refinement steps down in
// visible stairs — part of the retro read, not a bug. Before `at` an
// 'in' pixelate shows the fully pixelated content and after `at + dur`
// it passes the html through untouched, so the resolve always
// completes; 'out' is the exact mirror. Distinct from `mosaic` (tiles
// flip A→B, no pixelation), from `pixelDissolve` (cells flip away, no
// refinement) and from `dotText` (a dot field, not square pixels).
// From the 2026-12-02 sweep (@type01's "FAST CAR" pixelated kinetic
// type, corroborated by Fancy Components' Pixelate SVG Filter and the
// Hacker News "Pixelating Live with SVG" thread).
interface PixelateOpts {
  html: string; at?: number; dur?: number;
  mode?: 'in' | 'out' | 'sustain';
  size?: number; fn?: EasingName;
}
// PillSlideOpts: a tab pill that slides between slots and stretches
// while it travels, because its leading and trailing edges ride two
// different damped springs — the front edge on `omegaF` (default 19),
// the back edge on `omegaB` (default 11) — so the pill elongates
// mid-transit and snaps back to its rest width as the slow edge
// catches up (the "Two springs, not one" mechanism). `x0` / `x1` are
// the pill centre positions at rest, `y` its centre line, `w`
// (default 72) the rest width, `h` (default 36) the height (the pill
// is fully rounded, radius h/2). Before `at` the pill rests at `x0`,
// after `at + dur` (default 30) it rests exactly at `x1` — both edges
// settled by then. `zeta` (default 0.7) is the shared damping ratio
// (a little overshoot, the snap-into-place read). Both edges use the
// library's analytic `spring()` (frame-pure, deterministic — the same
// closed form `pop` / `springSheet` ride). Research spike (node,
// closed-form response): with the defaults the stretch peaks at
// 0.36x travel on frame 4 and both edges settle under 1% by frame 16
// — a 160px hop stretches ~58px mid-flight. Direction-agnostic: the
// leading edge is whichever edge travels first, so a leftward slide
// stretches left. Distinct from `travel` (a rigid A→B glide, no
// deformation), from `springSheet` (a sheet that springs open, not a
// pill that stretches in transit) and from `gooey` (blobs that fuse,
// no directed travel). From the 2026-12-03 sweep (@ui_motion_prompts'
// "Tab Bar - Under the Hood", corroborated by @sagarsolves' Tab
// Switcher Motion tip and @instagramsandeep's "Liquid Pill Nav").
interface PillSlideOpts {
  x0: number; x1: number; y?: number;
  w?: number; h?: number; at?: number; dur?: number;
  omegaF?: number; omegaB?: number; zeta?: number; color?: string;
}
interface DotTextOpts {
  text?: string; x?: number; y?: number; w?: number; h?: number;
  size?: number; weight?: number; fontFamily?: string;
  letterSpacing?: number; color?: string; gap?: number; dot?: number;
  at?: number; dur?: number; mode?: 'in' | 'pulse' | 'out';
  fn?: EasingName; pulse?: number; speed?: number; seed?: number;
}
// DotFillOpts: a travelling light fills each letter as it passes —
// the word stands in outline from the first frame, a glowing dot
// walks a dotted arc above it (arc-length walk, the `pathFly`
// pace), and each letter fills solid, eased over `fill` frames
// (default 9), once the dot passes its centre. `mode:'in'`
// (default) fills left to right over [at, at + dur] (default dur
// 60), eased on `fn` (cubicInOut default — the dot accelerates
// out, cruises, and settles at the far end); 'out' is the exact
// mirror (the solid word stands, the dot walks back right to
// left and each letter drains to outline as it passes);
// 'sustain' holds the filled word with the dot parked at the arc
// end (`at`/`dur` ignored). `pts` is a caller arc (polyline
// [x, y] pairs); without it the arc is generated over the word,
// endpoints above the first/last letter, peak `arc` px (default
// size x 1.1) above the endpoints. `color` is the solid fill
// (default #FBF6EC), `outline` the standing outline ink (default
// `color`), `outlineWidth` its stroke (default size x 0.02, min
// 1.5), `dot` the light's colour (default #FFC53D), `dotR` its
// radius (default size x 0.09), `glow` (default true) the halo.
// Letters sit in uniform slots (advance size x 0.66 + `gap`,
// default gap size x 0.1), so the fill timing keys to slot
// centres, not measured glyph widths. Source: @salar.aliyani7's
// reel (the word 'MOTION' in white outline, a glowing dot
// travelling a dotted arc above it, each letter filling solid as
// the dot passes, https://www.instagram.com/reel/DfAThJ5RNpS/,
// 2026-12-09 sweep). Distinct from `cursorReveal` (a mask
// uncovers hidden content along a path — here the letters are
// visible as outlines from the start and only the fill arrives)
// and from `threadPull` (a thread draws through the letters, no
// per-letter fill). Frame-pure, no hash; empty text returns ''.
interface DotFillOpts extends EaseOpts {
  text?: string; x?: number; y?: number; size?: number; weight?: number;
  fontFamily?: string; gap?: number;
  color?: string; outline?: string; outlineWidth?: number;
  dot?: string; dotR?: number; glow?: boolean;
  arc?: number; pts?: [number, number][];
  fill?: number; mode?: 'in' | 'out' | 'sustain';
  w?: number; h?: number;
}
// FlameOpts: abstract fire from bobbing bars — many small rounded
// rectangles of hash-varied heights stand on a baseline, tallest
// and hottest at the centre, each bobbing vertically on its own
// seeded phase with a positional wiggle, a paler core layer in
// front, ember sparks floating up on top, and a soft heat glow
// behind. The construction of @dash_nc's "Fire Breakdown" (base
// shape, small orange/yellow rectangles moving up and down at the
// bottom, more rectangles in varying heights and colours,
// slider-driven extra vertical movement, wiggle, floating sparks,
// https://www.instagram.com/reel/DXfQRrvD1WN/, 2026-12-10 sweep;
// corroborated 2026-12-12 by @mayankg.design's pixelated flame
// and @raghed.alshoufi's cartoon fire). `mode:'in'` (default)
// grows the flames up over [at, at + dur] (default dur 45), each
// bar on its own hash-staggered share of the envelope, eased on
// `fn` (cubicOut default); 'out' dies down to nothing; 'sustain'
// burns forever (`at`/`dur` ignored). `x`/`y` is the baseline
// centre (default stage centre x, 78% of the stage height),
// `width`/`height` the flame body (default 420 x 300), `cols`
// the bar count (default 28; the core layer adds ~55% more),
// `colors` the heat palette cold to hot (default deep red ->
// orange -> amber -> gold -> pale cream; a bar's colour keys to
// its profile height and flicker, so the centre burns palest),
// `sparks` the ember count (default 26), `seed` (default 7) lays
// out heights, phases and embers, `speed` (default 1) the bob
// rate, `glow` (default true) the heat halo. Distinct from
// `particleField` (ambient dots, no flame body) and from
// `noiseGlow` (a glow overlay, no bar construction). Frame-pure;
// `cols <= 0` returns ''.
interface FlameOpts extends EaseOpts {
  x?: number; y?: number; width?: number; height?: number;
  cols?: number; colors?: string[]; sparks?: number;
  seed?: number; speed?: number; glow?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  w?: number; h?: number;
}
// FoldPlaneOpts: perspective fold of stacked content — the wrapped
// html is duplicated into `folds` strips (horizontal by default),
// alternate strips hinged and rotated in perspective (rotateX with
// a shared vanishing point, translateZ carrying each hinge to the
// previous strip's far edge so the zigzag actually joins) so the
// picture folds like a paper fan / accordion, alternate strips
// shaded so the fold reads — the CC Power Pin beat of
// @sebastian_jelic's Motion Tips Ep.8 (a text comp duplicated,
// stacked, Power Pin perspective manipulated into a dynamic
// folding 3-D loop, https://www.instagram.com/reel/DW1-62EESSf/,
// 2026-12-10 sweep). `mode:'in'` (default) folds flat -> folded
// over [at, at + dur] (default dur 45), eased on `fn` (cubicInOut
// default); 'out' unfolds back to flat; 'sustain' holds the fold
// (`at`/`dur` ignored), breathing between 78% and full fold when
// `speed` > 0 (rad/frame, default 0 = still). `angle` (default
// 42, clamped 0-80) is the peak fold in degrees; the folded
// picture compresses to cos(angle) of its height, centred in the
// region. `folds` (default 6) is the strip count, `perspective`
// (default 900) the camera distance in px, `shade` (default
// 0.32) the alternate-strip darkening at full fold, `axis:'y'`
// folds vertical strips around the Y axis instead. `x`/`y`/`w`/`h`
// confines the fold to a region (default the whole stage) while
// the wrapped html keeps its stage coordinates — confine the
// region to the element and give it a solid ground, or the shade
// bands stripe the background. Flat (amount 0) passes the html
// through untouched. Distinct from `flipIn` (the whole element
// flips, no strips) and from `venetianBlinds` (slats reveal, no
// hinge shading). Frame-pure; empty html returns ''.
interface FoldPlaneOpts extends EaseOpts {
  html: string; folds?: number; angle?: number;
  perspective?: number; shade?: number; speed?: number;
  axis?: 'x' | 'y'; mode?: 'in' | 'out' | 'sustain';
  x?: number; y?: number; w?: number; h?: number;
}
interface TileScrollOpts extends EaseOpts {
  html: string; tileW?: number; tileH?: number;
  vx?: number; vy?: number; mirror?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  x?: number; y?: number; w?: number; h?: number;
}
interface VegasStrokeOpts extends EaseOpts {
  text?: string; x?: number; y?: number; size?: number;
  weight?: number; fontFamily?: string; letterSpacing?: number;
  color?: string; core?: string; fill?: string; base?: number;
  segs?: number; len?: number; speed?: number; strokeWidth?: number;
  glow?: number; mode?: 'in' | 'out' | 'sustain'; w?: number; h?: number;
}
interface ParticleTunnelOpts extends EaseOpts {
  n?: number; speed?: number; spin?: number; streak?: number;
  rMax?: number; color?: string; colors?: string[]; seed?: number;
  mode?: 'in' | 'out' | 'sustain';
  x?: number; y?: number; w?: number; h?: number;
}
interface EmitterTrailOpts extends EaseOpts {
  pts: Point2[]; rate?: number; life?: number; r?: number;
  spread?: number; vx?: number; vy?: number; shrink?: number;
  wobble?: number; head?: boolean;
  color?: string; colors?: string[]; seed?: number;
  w?: number; h?: number;
}
interface FlowFieldOpts extends EaseOpts {
  n?: number; steps?: number; step?: number; scale?: number;
  curl?: number; speed?: number; angle?: number; width?: number;
  color?: string; colors?: string[]; seed?: number;
  mode?: 'in' | 'out' | 'sustain';
  x?: number; y?: number; w?: number; h?: number;
}
interface DonutChartOpts extends EaseOpts {
  data: BarDatum[];
  x?: number; y?: number; r?: number; thick?: number;
  gap?: number; start?: number; reverse?: boolean;
  stagger?: number; mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; track?: boolean;
  labels?: boolean; labelSize?: number; labelColor?: string;
  centerLabel?: string; suffix?: string; decimals?: number;
  centerSize?: number; highlight?: number; pull?: number;
  w?: number; h?: number;
}
interface WaveformOpts extends EaseOpts {
  n?: number; data?: number[]; speed?: number; seed?: number;
  profile?: 'bell' | 'fall' | 'flat'; mirror?: number; caps?: boolean;
  gap?: number; radius?: number; baseline?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[];
  x?: number; y?: number; w?: number; h?: number;
}
interface ConstellationOpts extends EaseOpts {
  n?: number; linkDist?: number; drift?: number; speed?: number;
  r?: number; linkWidth?: number; linkOpacity?: number;
  pulse?: boolean; seed?: number;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[];
  x?: number; y?: number; w?: number; h?: number;
}
interface GaugeOpts extends EaseOpts {
  value?: number; min?: number; max?: number; from?: number;
  sweep?: number; start?: number; ticks?: number; majorEvery?: number;
  labels?: boolean; label?: string; suffix?: string; decimals?: number;
  zones?: { from: number; to: number; color: string }[];
  needle?: boolean; arc?: boolean; thick?: number; track?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string; needleColor?: string;
  x?: number; y?: number; r?: number; w?: number; h?: number;
}
interface TopoLinesOpts extends EaseOpts {
  n?: number; amp?: number; detail?: number; twist?: number;
  speed?: number; seed?: number; indexEvery?: number;
  labels?: boolean; step?: number; base?: number; peak?: boolean;
  fill?: boolean; width?: number;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; r?: number; w?: number; h?: number;
}
interface KaleidoscopeOpts extends EaseOpts {
  segments?: number; n?: number; spin?: number; speed?: number;
  amp?: number; seed?: number; ring?: boolean; mirror?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; r?: number; w?: number; h?: number;
}
interface HeatmapOpts extends EaseOpts {
  cols?: number; rows?: number; cell?: number; gap?: number;
  radius?: number; data?: number[]; max?: number; seed?: number;
  sweep?: boolean; speed?: number; labels?: boolean; legend?: boolean;
  peak?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; w?: number; h?: number;
}
interface RadarChartOpts extends EaseOpts {
  axes?: number; data?: number[]; series?: number[][]; labels?: string[];
  names?: string[]; legend?: boolean; max?: number; rings?: number;
  grid?: 'polygon' | 'circle'; fill?: number; dots?: boolean;
  values?: boolean; rotate?: number; spin?: number; seed?: number;
  width?: number;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; r?: number; w?: number; h?: number;
}
interface CandlestickOpts extends EaseOpts {
  n?: number; data?: number[][]; seed?: number; trend?: number;
  vol?: number; cw?: number; ch?: number; up?: string; down?: string;
  ma?: boolean; maPeriod?: number; maColor?: string; volume?: boolean;
  grid?: number; labels?: boolean; last?: boolean; live?: boolean;
  width?: number;
  mode?: 'in' | 'out' | 'sustain';
  ink?: string;
  x?: number; y?: number; w?: number; h?: number;
}
interface SpirographOpts extends EaseOpts {
  ring?: number; wheel?: number; pen?: number; pens?: number;
  gear?: boolean; glow?: boolean; width?: number;
  rotate?: number; spin?: number;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; r?: number; w?: number; h?: number;
}
interface VoronoiOpts extends EaseOpts {
  n?: number; points?: number[][]; seed?: number; relax?: number;
  drift?: number; speed?: number; gap?: number; fill?: number;
  sites?: boolean; siteR?: number; grout?: string; groutWidth?: number;
  cw?: number; ch?: number;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; w?: number; h?: number;
}
interface PhyllotaxisOpts extends EaseOpts {
  n?: number; angle?: number; dot?: number; jitter?: number;
  seed?: number; rotate?: number; spin?: number;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[];
  x?: number; y?: number; r?: number; w?: number; h?: number;
}
interface BoidsOpts extends EaseOpts {
  n?: number; seed?: number; size?: number; speed?: number;
  perception?: number; sep?: number; ali?: number; coh?: number;
  attract?: number; follow?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[];
  x?: number; y?: number; cw?: number; ch?: number;
  w?: number; h?: number;
}
interface PendulumWaveOpts extends EaseOpts {
  n?: number; base?: number; cycle?: number; amp?: number;
  length?: number; bob?: number; cw?: number; release?: number;
  decay?: number; bar?: boolean; trail?: boolean;
  mode?: 'in' | 'out' | 'sustain';
  color?: string; colors?: string[]; ink?: string;
  x?: number; y?: number; w?: number; h?: number;
}
interface BeatGridOpts { bpm: number; at?: number; fps?: number; perBar?: number }
interface BeatInfo { beat: number; index: number; phase: number; pulse: number; bar: number; inBar: number }
interface MorphPolyOpts extends EaseOpts {
  from: [number, number][]; to: [number, number][]; x?: number; y?: number;
  color?: string; stroke?: string; strokeWidth?: number; rot?: number;
}
interface SplitTextOpts extends EaseOpts {
  text: string; x?: number; y?: number; size?: number; stagger?: number;
  mode?: 'rise' | 'pop' | 'fade'; color?: string; fontFamily?: string; weight?: number;
}
interface WipeOpts extends EaseOpts {
  html: string; dir?: 'right' | 'left' | 'up' | 'down';
}
interface ConfettiOpts {
  at?: number; n?: number; x?: number; y?: number; power?: number;
  spread?: number; gravity?: number; life?: number; seed?: number;
  size?: number; colors?: string[];
}
interface IsoBase {
  x?: number; y?: number; z?: number; ox?: number; oy?: number; unit?: number;
}
interface IsoBoxOpts extends IsoBase {
  w?: number; d?: number; h?: number; color?: string;
  top?: string; left?: string; right?: string; stroke?: string;
}
interface IsoCylinderOpts extends IsoBase {
  r?: number; h?: number; color?: string; top?: string; stroke?: string;
}
interface IsoWedgeOpts extends IsoBase {
  len?: number; d?: number; h?: number; color?: string;
  top?: string; side?: string; stroke?: string;
}
interface IsoPipeOpts extends IsoBase {
  path: number[][]; r?: number; color?: string;
}
interface IsoGearOpts extends IsoBase {
  r?: number; h?: number; teeth?: number; rot?: number; color?: string; top?: string; stroke?: string;
}
interface IsoConeOpts extends IsoBase {
  r?: number; h?: number; color?: string; stroke?: string;
}
interface IsoBoltOpts extends IsoBase {
  r?: number; headH?: number; shaftH?: number; color?: string; top?: string; stroke?: string;
}
interface IsoTerrainOpts extends IsoBase {
  cols?: number; rows?: number; amp?: number; sigma?: number;
  fx?: number; fy?: number; auto?: boolean; speed?: number; color?: string;
}
interface IsoPart { x: number; y: number; z?: number; html: string }
interface CursorKey { f: number; x: number; y: number }
interface CursorOpts {
  path: CursorKey[]; clicks?: number[]; size?: number;
  color?: string; ring?: string; showFrom?: number; showTo?: number;
}

__root.Motion = (function () {
  const { interpolate, spring, Easing } = __root.Remotion as RemotionStatic;
  void interpolate; // destructured as in the original; primitives build on spring/Easing
  const FPS = 30;
  const clamp01 = (v: number): number => Math.min(Math.max(v, 0), 1);

  // ---------- value primitives (return numbers / style strings) ----------

  // Springy scale/entrance. Returns a value from→to with physical overshoot.
  function pop(frame: number, o?: PopOpts): number {
    o = o || {};
    const at = o.at || 0;
    if (frame <= at) return o.from == null ? 0 : o.from;
    return spring({
      frame: frame - at, fps: FPS,
      from: o.from == null ? 0 : o.from, to: o.to == null ? 1 : o.to,
      stiffness: o.stiffness || 120, damping: o.damping || 11,
    });
  }

  // Eased 0→1 progress. fn: 'linear'|'cubicIn'|'cubicOut'|'cubicInOut'|'quadOut'|'backOut'
  function ease(frame: number, o?: EaseOpts): number {
    o = o || {};
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    return fn(clamp01((frame - (o.at || 0)) / (o.dur || 20)));
  }

  // Fade + rise entrance as a style string: M.fadeUp(frame, {at, dur, dist})
  function fadeUp(frame: number, o?: FadeUpOpts): string {
    o = o || {};
    const p = ease(frame, { at: o.at, dur: o.dur || 16, fn: o.fn });
    return 'opacity:' + p.toFixed(3) + ';transform:translateY(' + ((1 - p) * (o.dist || 44)).toFixed(1) + 'px);';
  }

  // Breathing scale (for "look here" targets, empty slots, badges).
  function pulse(frame: number, o?: PulseOpts): number {
    o = o || {};
    return (o.base || 1) + (o.amp || 0.07) * Math.sin(frame * (o.speed || 0.09) + (o.phase || 0));
  }

  // Integer count-up (scores, totals, step counters).
  function countUp(frame: number, o?: CountUpOpts): number {
    o = o || {};
    const p = ease(frame, { at: o.at, dur: o.dur || 30, fn: o.fn });
    return Math.round((o.from || 0) + ((o.to || 0) - (o.from || 0)) * p);
  }

  // Delay helper for staggered groups: M.stagger(i, {each:6, base:20}) → start frame
  function stagger(i: number, o?: StaggerOpts): number {
    o = o || {};
    return (o.base || 0) + i * (o.each == null ? 6 : o.each);
  }

  // Arc flight between two points. Returns {x, y, p, done}.
  // The moving thing travels from→to on an eased path with a parabolic arc.
  function fly(frame: number, o: FlyOpts): FlyResult {
    const raw = clamp01((frame - (o.at || 0)) / (o.dur || 90));
    const p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(raw);
    const arc = o.arc == null ? 170 : o.arc;
    return {
      x: o.from.x + (o.to.x - o.from.x) * p,
      y: o.from.y + (o.to.y - o.from.y) * p - Math.sin(p * Math.PI) * arc,
      p, raw, done: raw >= 1,
    };
  }

  // Ghost positions trailing a fly() path (for M.dot rendering by the caller).
  function trail(frame: number, o: TrailOpts): Ghost[] {
    const out: Ghost[] = [];
    const ghosts = o.ghosts || 5, gap = o.gap || 0.045;
    const raw = clamp01((frame - (o.at || 0)) / (o.dur || 90));
    for (let k = ghosts; k >= 1; k--) {
      const tp = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(clamp01(raw - k * gap));
      if (tp <= 0) continue;
      const arc = o.arc == null ? 170 : o.arc;
      out.push({
        x: o.from.x + (o.to.x - o.from.x) * tp,
        y: o.from.y + (o.to.y - o.from.y) * tp - Math.sin(tp * Math.PI) * arc,
        scale: 0.72 - k * 0.07, opacity: 0.36 - k * 0.05,
      });
    }
    return out;
  }

  // Motion blur: exposure ghosts sampled at earlier FRAMES along a fly()
  // path (unlike trail(), which spaces ghosts by progress for a comet look).
  // Blur length follows velocity — at rest the ghosts collapse onto the head
  // and fade out; at speed they stretch behind it. The caller renders the
  // ghosts with dot() under the head, exactly like trail(). Returns [] when
  // the move has not started or has landed. Knob 03 of the six-knobs set.
  function smear(frame: number, o: SmearOpts): Ghost[] {
    const out: Ghost[] = [];
    const samples = o.samples || 6;              // ghost count
    const span = o.span == null ? 5 : o.span;    // exposure window, in frames
    const maxOp = o.opacity == null ? 0.3 : o.opacity;
    const arc = o.arc == null ? 170 : o.arc;
    const easeFn = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const posAt = (f: number) => {
      const raw = clamp01((f - (o.at || 0)) / (o.dur || 90));
      const p = easeFn(raw);
      return {
        x: o.from.x + (o.to.x - o.from.x) * p,
        y: o.from.y + (o.to.y - o.from.y) * p - Math.sin(p * Math.PI) * arc,
        raw,
      };
    };
    const head = posAt(frame);
    if (head.raw <= 0 || head.raw >= 1) return out;
    const tailPos = posAt(frame - span);
    const dist = Math.hypot(head.x - tailPos.x, head.y - tailPos.y);
    // Exposure ∝ distance covered inside the window: slow move, no blur.
    const strength = Math.min(1, dist / (o.fullAt || 60));
    if (strength <= 0.01) return out;
    for (let k = samples; k >= 1; k--) {
      const g = posAt(frame - (span * k) / samples);
      out.push({
        x: g.x, y: g.y,
        scale: 0.94 - (k / samples) * 0.1,
        opacity: maxOp * strength * (1 - k / (samples + 1)),
      });
    }
    return out;
  }

  // Squash-and-settle after a landing: pass frames since landing.
  function squash(frame: number, o?: unknown): { sx: number; sy: number } {
    o = o || {};
    void o;
    if (frame < 0) return { sx: 1, sy: 1 };
    const s = spring({ frame, fps: FPS, from: 1.45, to: 1, stiffness: 160, damping: 9 });
    return { sx: 2 - s, sy: s };
  }

  // ---------- HTML primitives (return markup strings) ----------

  // A circle. candy:true adds a glossy highlight (kid-friendly); glow adds a halo.
  function dot(o: DotOpts): string {
    const r = o.r * (o.scale == null ? 1 : o.scale);
    let bg = o.color;
    if (o.candy) bg = 'radial-gradient(circle at 32% 28%,#ffffffcc 0%,#ffffff22 32%,transparent 55%),' + o.color;
    let shadow = o.candy ? 'box-shadow:0 6px 18px ' + o.color + '66,inset 0 -6px 12px rgba(0,0,0,.12);' : '';
    if (o.glow) shadow = 'box-shadow:0 0 ' + (o.glowSize || 30) + 'px ' + o.color + (o.glowAlpha || '88') + ';';
    return '<div style="position:absolute;left:' + (o.x - r).toFixed(1) + 'px;top:' + (o.y - r).toFixed(1) +
      'px;width:' + (r * 2).toFixed(1) + 'px;height:' + (r * 2).toFixed(1) + 'px;border-radius:50%;background:' + bg + ';' +
      shadow + (o.opacity != null ? 'opacity:' + o.opacity + ';' : '') + (o.extra || '') + '"></div>';
  }

  // Expanding ring after an event (landing, correct answer). '' when finished.
  function ripple(frame: number, o: RippleOpts): string {
    const lf = frame - (o.at || 0), dur = o.dur || 30;
    if (lf < 0 || lf >= dur) return '';
    const rr = (o.r0 || 46) + lf * (o.speed || 5.4);
    const op = Math.max(0, 0.9 - lf * (0.9 / dur));
    return '<div style="position:absolute;left:' + (o.x - rr) + 'px;top:' + (o.y - rr) + 'px;width:' + (rr * 2) +
      'px;height:' + (rr * 2) + 'px;border-radius:50%;border:' + (o.width || 6) + 'px solid ' + o.color +
      ';opacity:' + op.toFixed(3) + ';"></div>';
  }

  // Confetti/particle burst from a point. Caller picks colors; shapes alternate.
  function burst(frame: number, o: BurstOpts): string {
    const p = clamp01((frame - (o.at || 0)) / (o.dur || 34));
    if (p <= 0 || p >= 1) return '';
    const colors = o.colors || ['#FF8A4C', '#3FB6FF', '#4ED06A', '#FFD93D'];
    const n = o.n || 12, dist = o.dist || 150;
    let s = '';
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + 0.25;
      const d = Easing.cubicOut(p) * (dist + (i % 4) * (dist * 0.28));
      const sz = 10 + (i % 3) * 6;
      s += '<div style="position:absolute;left:' + (o.x + Math.cos(ang) * d - sz / 2).toFixed(1) +
        'px;top:' + (o.y + Math.sin(ang) * d * 0.8 - sz / 2).toFixed(1) + 'px;width:' + sz + 'px;height:' + sz +
        'px;border-radius:' + (i % 2 ? '50%' : '4px') + ';background:' + colors[i % colors.length] +
        ';opacity:' + (1 - p).toFixed(3) + ';transform:rotate(' + Math.round(p * 260 + i * 40) + 'deg);"></div>';
    }
    return s;
  }

  // Pill badge that pops in with a slight rotation settle ("Correct!", "Make 10!").
  function badge(frame: number, o: BadgeOpts): string {
    const s = pop(frame, { at: o.at || 0, from: 0, to: 1, stiffness: 120, damping: 9 });
    if (s <= 0) return '';
    const pos = o.right != null
      ? 'right:' + o.right + 'px;top:' + o.top + 'px;'
      : 'left:' + o.left + 'px;top:' + o.top + 'px;';
    return '<div style="position:absolute;' + pos + 'transform:scale(' + s.toFixed(3) + ') rotate(' +
      ((1 - s) * -12).toFixed(1) + 'deg);background:' + o.color + ';color:' + (o.fg || '#fff') +
      ';font:800 ' + (o.size || 36) + 'px sans-serif;padding:18px 30px;border-radius:999px;' +
      'box-shadow:0 10px 28px ' + o.color + '66;">' + o.text + '</div>';
  }

  // Dashed "target slot" ring that breathes until filled.
  function targetSlot(frame: number, o: TargetSlotOpts): string {
    const b = pulse(frame, { amp: 0.08, speed: o.speed || 0.1 });
    const r = o.r * b;
    return '<div style="position:absolute;left:' + (o.x - r).toFixed(1) + 'px;top:' + (o.y - r).toFixed(1) +
      'px;width:' + (r * 2).toFixed(1) + 'px;height:' + (r * 2).toFixed(1) + 'px;border-radius:50%;border:5px dashed ' +
      o.color + ';opacity:.95;"></div>';
  }

  // ---------- scene helpers ----------

  // Which scene are we in? ranges: [[from,to],...] → {index, lf, len}
  function scene(frame: number, ranges: Point2[]): { index: number; lf: number; len: number } {
    for (let i = 0; i < ranges.length; i++) {
      if (frame >= ranges[i][0] && frame < ranges[i][1]) {
        return { index: i, lf: frame - ranges[i][0], len: ranges[i][1] - ranges[i][0] };
      }
    }
    const last = ranges[ranges.length - 1];
    return { index: ranges.length - 1, lf: frame - last[0], len: last[1] - last[0] };
  }

  // Scene-edge transition: fade + micro-zoom at both ends of a scene.
  function transition(lf: number, len: number, frames?: number): { opacity: number; scale: number } {
    const edge = Math.min(lf / (frames || 10), (len - lf) / (frames || 10), 1);
    return { opacity: Math.max(edge, 0), scale: 0.97 + 0.03 * edge };
  }

  // Attention wiggle: a decaying rotational shake ("look at this one!",
  // also the classic wrong-answer shake when amp is fast and short).
  // Returns a CSS transform value: 'rotate(..deg) translateX(..px)'.
  function wiggle(frame: number, o?: WiggleOpts): string {
    o = o || {};
    const lf = frame - (o.at || 0), dur = o.dur || 26;
    if (lf < 0 || lf >= dur) return 'rotate(0deg) translateX(0px)';
    const env = 1 - lf / dur;
    const a = Math.sin(lf * (o.freq || 0.85)) * (o.amp || 9) * env;
    return 'rotate(' + a.toFixed(2) + 'deg) translateX(' + (a * 0.9).toFixed(1) + 'px)';
  }

  // Typewriter: the visible substring of `text` at this frame.
  // cpf = frames per character (default 2). caret:true appends a blinking ▍.
  function typewriter(frame: number, o: TypewriterOpts): string {
    o = o || {};
    const lf = Math.max(frame - (o.at || 0), 0);
    const n = Math.min(Math.floor(lf / (o.cpf || 2)), o.text.length);
    let s = o.text.slice(0, n);
    if (o.caret && Math.floor(frame / 15) % 2 === 0) s += '▍';
    return s;
  }

  /* ------------------------------------------------------------------
     Advanced effects (v0.3). Motion vocabulary adapted from the
     code-video-director skill (beat/drop/punch/shake/flash, pacing
     tiers) and the layer stack from remotion-motion-graphics
     (mesh background -> content -> grade -> grain + vignette).
     All frame-pure and deterministic: hash() is the only "random".
     ------------------------------------------------------------------ */
  function hash(n: number): number { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  // beat(): entrance with anticipation — pull back a touch, rush in,
  // overshoot ~8%, settle with two small oscillations. Returns {x, s}:
  // x = pixel offset along the travel direction, s = scale.
  function beat(frame: number, o?: BeatOpts): { x: number; s: number } {
    o = o || {};
    const lf = frame - (o.at || 0), dist = o.dist || 90;
    if (lf < 0) return { x: -dist, s: 0.9 };
    if (lf > 40) return { x: 0, s: 1 };
    const x = -dist * Math.exp(-lf / 7) * Math.cos(lf * 0.5);
    return { x, s: 1 - (x / dist) * 0.1 };
  }

  // drop(): gravity fall — slow start, fastest at the end, hard stop.
  // Returns the y offset (<= 0). Pair with squash() at the landing frame.
  function drop(frame: number, o?: DropOpts): number {
    o = o || {};
    const lf = frame - (o.at || 0), from = o.from || 320, dur = o.dur || 11;
    if (lf < 0) return -from;
    if (lf >= dur) return 0;
    const p = lf / dur;
    return -from * (1 - p * p);
  }

  // travel(): A->B gliding with a fast start and a soft stop.
  function travel(frame: number, o: TravelOpts): TravelResult {
    o = o || {};
    const lf = frame - (o.at || 0), dur = o.dur || 18;
    const t = clamp01(lf / dur), p = 1 - Math.pow(1 - t, 3);
    return {
      x: o.from.x + (o.to.x - o.from.x) * p,
      y: o.from.y + (o.to.y - o.from.y) * p,
      p, done: lf >= dur,
    };
  }

  // orbit(): pose on a circular orbit around (cx, cy). squash < 1
  // flattens the circle into an ellipse (the classic tilted orbit);
  // depth scales the traveller from 0.72 at the back of the ellipse
  // to 1 at the front. Returns {x, y, angle, scale} like travel /
  // pathFly return poses — place the element yourself.
  function orbit(frame: number, o: OrbitOpts): OrbitResult {
    o = o || {};
    const a = (o.phase || 0) + frame * (o.speed == null ? 0.04 : o.speed);
    const r = o.r == null ? 100 : o.r;
    const sq = o.squash == null ? 1 : o.squash;
    const s = Math.sin(a);
    return {
      x: (o.cx || 0) + Math.cos(a) * r,
      y: (o.cy || 0) + s * r * sq,
      angle: a,
      scale: o.depth ? 0.72 + 0.28 * ((s + 1) / 2) : 1,
    };
  }

  // swing(): pendulum rotation as a rotate() transform string —
  // hang the element from a transform-origin above it (a sign on
  // a rod, a mobile, a hanging tag). angle = maxDeg * sin(2π *
  // lf / period + phase), with an optional exponential decay so a
  // disturbed sign settles to rest.
  function swing(frame: number, o: SwingOpts): string {
    o = o || {};
    const lf = Math.max(0, frame - (o.at || 0));
    const period = o.period || 46;
    const maxDeg = o.maxDeg == null ? 16 : o.maxDeg;
    const env = o.decay ? Math.exp(-o.decay * lf) : 1;
    const deg = maxDeg * Math.sin((lf / period) * Math.PI * 2 + (o.phase || 0)) * env;
    return 'rotate(' + deg.toFixed(2) + 'deg)';
  }

  // marquee(): a seamless infinite scroll strip. `content` is ONE
  // unit of the strip and `unit` its exact width in px — the strip
  // repeats it ceil(width / unit) + 1 times and translates by
  // (frame * speed) mod unit, so the loop point is invisible.
  // dir 'left' (default) or 'right'. Returns a clipped strip div
  // positioned at (x, y).
  function marquee(frame: number, o: MarqueeOpts): string {
    o = o || { content: '', unit: 100, width: 300 };
    const unit = o.unit || 100, width = o.width || 300;
    const speed = o.speed == null ? 2 : o.speed;
    const off = ((frame * speed) % unit + unit) % unit;
    const shift = o.dir === 'right' ? off - unit : -off;
    const copies = Math.ceil(width / unit) + 1;
    let inner = '';
    for (let i = 0; i < copies; i++) {
      inner += '<div style="flex:none;width:' + unit + 'px;overflow:hidden;">' + (o.content || '') + '</div>';
    }
    return '<div style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) +
      'px;width:' + width + 'px;overflow:hidden;"><div style="display:flex;transform:translateX(' +
      shift.toFixed(1) + 'px);">' + inner + '</div></div>';
  }

  // marchingAnts(): the editor selection outline — a dashed rect
  // whose dashes crawl around the border (dashoffset advances by
  // speed each frame, wrapping over the dash period). The
  // tutorial "look at this region" language.
  function marchingAnts(frame: number, o: MarchingAntsOpts): string {
    o = o || { w: 100, h: 60 };
    const w = o.w || 100, h = o.h || 60;
    const lw = o.width || 2, dash = o.dash || 7;
    const speed = o.speed == null ? 1.2 : o.speed;
    const off = -(((frame * speed) % (dash * 2)) + dash * 2) % (dash * 2);
    const inset = lw / 2;
    return '<svg style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) +
      'px;" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><rect x="' + inset +
      '" y="' + inset + '" width="' + (w - lw) + '" height="' + (h - lw) + '" rx="' + (o.r || 0) +
      '" fill="none" stroke="' + (o.color || '#E8E4DA') + '" stroke-width="' + lw +
      '" stroke-dasharray="' + dash + ' ' + dash + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>';
  }

  // highlightBox(): a hand-drawn-feeling box that sketches itself
  // around a region over dur frames and stays — the tutorial
  // "look here" move. Corners and side midpoints carry a small
  // hash wobble (deterministic per seed) so it reads as drawn,
  // not stamped; `pad` inflates the box around the region.
  function highlightBox(frame: number, o: HighlightBoxOpts): string {
    o = o || { w: 100, h: 40 };
    const pad = o.pad == null ? 6 : o.pad;
    const x = (o.x || 0) - pad, y = (o.y || 0) - pad;
    const w = (o.w || 100) + pad * 2, h = (o.h || 40) + pad * 2;
    const at = o.at || 0, dur = o.dur || 16, seed = o.seed || 0;
    const wob = o.wobble == null ? 2 : o.wobble;
    const j = (i: number): number => (hash(seed * 31 + i * 7 + 3) - 0.5) * 2 * wob;
    const c = [
      [x + j(1), y + j(2)], [x + w + j(3), y + j(4)],
      [x + w + j(5), y + h + j(6)], [x + j(7), y + h + j(8)],
    ];
    const mid = (a: number[], b: number[], i: number): number[] =>
      [(a[0] + b[0]) / 2 + j(i), (a[1] + b[1]) / 2 + j(i + 1)];
    const m0 = mid(c[0], c[1], 9), m1 = mid(c[1], c[2], 11), m2 = mid(c[2], c[3], 13), m3 = mid(c[3], c[0], 15);
    const ox = x - wob - 4, oy = y - wob - 4; // svg origin: stage point (ox, oy) becomes local (0, 0)
    const L = (pt: number[]): string => (pt[0] - ox).toFixed(1) + ' ' + (pt[1] - oy).toFixed(1);
    const d = 'M ' + L(c[0]) +
      ' Q ' + L(m0) + ' ' + L(c[1]) +
      ' Q ' + L(m1) + ' ' + L(c[2]) +
      ' Q ' + L(m2) + ' ' + L(c[3]) +
      ' Q ' + L(m3) + ' ' + L(c[0]) + ' Z';
    const per = 2 * (w + h) * 1.02; // slight over-estimate covers the curves
    const p = clamp01((frame - at) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const off = per * (1 - eased);
    const sw = w + wob * 2 + 8, sh = h + wob * 2 + 8;
    return '<svg style="position:absolute;left:' + ox.toFixed(1) + 'px;top:' + oy.toFixed(1) +
      'px;" width="' + sw.toFixed(1) + '" height="' + sh.toFixed(1) +
      '" viewBox="0 0 ' + sw.toFixed(1) + ' ' + sh.toFixed(1) +
      '"><path d="' + d + '" fill="none" stroke="' + (o.color || '#FF8A4C') +
      '" stroke-width="' + (o.width || 3) + '" stroke-linecap="round" stroke-dasharray="' + per.toFixed(1) +
      '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>';
  }

  // waveLine(): an animated sine wave line — the phase scrolls
  // with the frame. `wl` is the wavelength in px, `taper` (0..1)
  // mixes in a sin window so the wave swells in the middle and
  // settles at the ends. Voice/audio visuals, dividers, signals.
  function waveLine(frame: number, o: WaveLineOpts): string {
    o = o || {};
    const w = o.w || 300, amp = o.amp == null ? 10 : o.amp;
    const wl = o.wl || 90, speed = o.speed == null ? 0.18 : o.speed;
    const taper = o.taper || 0;
    const cx = o.x || 0, cy = o.y || 0;
    const step = 4;
    let d = '';
    for (let px = 0; px <= w; px += step) {
      const t = px / w;
      const win = (1 - taper) + taper * Math.sin(Math.PI * t);
      const yy = cy + Math.sin((px / wl) * Math.PI * 2 + frame * speed) * amp * win;
      d += (px === 0 ? 'M ' : ' L ') + (cx + px).toFixed(1) + ' ' + yy.toFixed(1);
    }
    return '<svg style="position:absolute;left:0;top:0;" width="100%" height="100%"><path d="' + d +
      '" fill="none" stroke="' + (o.color || '#5B7BA5') + '" stroke-width="' + (o.width || 3) +
      '" stroke-linecap="round"/></svg>';
  }

  // spotlight(): a dimmed stage with one lit hole — a radial
  // gradient overlay whose centre is static (x, y) or travels
  // between keyframes (keys, cubicInOut, the cursor convention).
  // Place it AFTER the content it should dim. Focus-the-eye for
  // walkthroughs; pairs with cursor.
  function spotlight(frame: number, o: SpotlightOpts): string {
    o = o || {};
    const r = o.r || 110, feather = o.feather == null ? 70 : o.feather;
    const alpha = o.alpha == null ? 0.78 : o.alpha;
    let cx = o.x || 0, cy = o.y || 0;
    const keys = o.keys || [];
    if (keys.length) {
      if (frame <= keys[0].f) { cx = keys[0].x; cy = keys[0].y; }
      else if (frame >= keys[keys.length - 1].f) { cx = keys[keys.length - 1].x; cy = keys[keys.length - 1].y; }
      else {
        for (let i = 0; i < keys.length - 1; i++) {
          const a = keys[i], b = keys[i + 1];
          if (frame >= a.f && frame <= b.f) {
            const p = (frame - a.f) / (b.f - a.f);
            const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            cx = a.x + (b.x - a.x) * e; cy = a.y + (b.y - a.y) * e;
            break;
          }
        }
      }
    }
    return '<div style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at ' +
      cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px, rgba(4,5,9,0) 0px, rgba(4,5,9,0) ' + r.toFixed(1) +
      'px, rgba(4,5,9,' + alpha + ') ' + (r + feather).toFixed(1) + 'px);"></div>';
  }

  // relay(): keyframed geometry for ONE hero element that persists
  // across scene cuts — the "red relay" of @guanmo_ai's Swiss Style
  // film (2026-10-22 sweep). Each key is a pose { at, x, y, w, h,
  // r?, opacity? }; between keys every field is interpolated with
  // one easing (default cubicInOut), so the same element slides,
  // stretches and morphs through the cut instead of vanishing and
  // being replaced. Before the first key and after the last, the
  // pose holds. Returns { x, y, w, h, r, opacity, seg, p, done } —
  // feed x/y/w/h into a div's box, r into border-radius. Keys need
  // not be sorted; a copy is sorted by `at`.
  function relay(frame: number, o: RelayOpts): RelayResult {
    const keys = (o.keys || []).slice().sort((a, b) => a.at - b.at);
    if (!keys.length) return { x: 0, y: 0, w: 0, h: 0, r: 0, opacity: 0, seg: -1, p: 0, done: true };
    const pose = (k: RelayKey): { x: number; y: number; w: number; h: number; r: number; opacity: number } => ({
      x: k.x + 0, y: k.y + 0, w: k.w + 0, h: k.h + 0,
      r: (k.r == null ? 0 : k.r) + 0, opacity: (k.opacity == null ? 1 : k.opacity) + 0,
    });
    const first = keys[0], last = keys[keys.length - 1];
    if (frame <= first.at) return { ...pose(first), seg: 0, p: 0, done: false };
    if (frame >= last.at) return { ...pose(last), seg: keys.length - 1, p: 1, done: true };
    const fn = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i], b = keys[i + 1];
      if (frame >= a.at && frame <= b.at) {
        const span = b.at - a.at;
        const p = fn(span > 0 ? clamp01((frame - a.at) / span) : 1);
        const pa = pose(a), pb = pose(b);
        const mix = (u: number, v: number): number => u + (v - u) * p + 0;
        return {
          x: mix(pa.x, pb.x), y: mix(pa.y, pb.y), w: mix(pa.w, pb.w), h: mix(pa.h, pb.h),
          r: mix(pa.r, pb.r), opacity: mix(pa.opacity, pb.opacity),
          seg: i, p, done: false,
        };
      }
    }
    return { ...pose(last), seg: keys.length - 1, p: 1, done: true };
  }

  // maskReveal(): a scene-change cover — a flat overlay in the
  // OUTGOING scene's colour with an organic blob hole growing
  // through it (SVG mask, hash-wobbled rim), revealing the next
  // scene underneath. Draw the next scene first, then this.
  // Before `at` the cover is whole; after at + dur nothing is
  // left (returns ''). The flat-colour case is the house style:
  // one flat colour per scene.
  function maskReveal(frame: number, o: MaskRevealOpts): string {
    o = o || {};
    const at = o.at || 0, dur = o.dur || 24, seed = o.seed || 1;
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? h / 2 : o.y;
    const color = o.color || '#101014';
    if (frame < at) return '<div style="position:absolute;inset:0;background:' + color + ';"></div>';
    if (frame >= at + dur) return '';
    const p = clamp01((frame - at) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    const maxR = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.08;
    const R = maxR * e;
    const N = 12;
    const pts: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const rr = R * (0.84 + 0.32 * hash(seed * 31 + i * 7.3));
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    let d = '';
    for (let i = 0; i < N; i++) {
      const p0 = pts[i], p1 = pts[(i + 1) % N];
      const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
      if (i === 0) {
        const s = pts[0], prev = pts[N - 1];
        d = 'M ' + ((prev[0] + s[0]) / 2).toFixed(1) + ' ' + ((prev[1] + s[1]) / 2).toFixed(1);
      }
      d += ' Q ' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1);
    }
    d += ' Z';
    const id = 'mr' + seed;
    return '<div style="position:absolute;inset:0;pointer-events:none;"><svg width="' + w + '" height="' + h +
      '" viewBox="0 0 ' + w + ' ' + h + '"><defs><mask id="' + id + '"><rect width="' + w + '" height="' + h +
      '" fill="#fff"/><path d="' + d + '" fill="#000"/></mask></defs><rect width="' + w + '" height="' + h +
      '" fill="' + color + '" mask="url(#' + id + ')"/></svg></div>';
  }

  // matchCut(): the shared-travel driver for a matched cut.
  // One motion path, two elements: the outgoing element
  // accelerates along p (quadratic) and reaches p = 0.8 at the
  // cut frame; the incoming element starts at that exact pose
  // with that exact velocity and decelerates through the
  // remaining 0.2, landing at rest. Pose AND velocity are
  // continuous across the cut, so two different objects read as
  // one motion. Render element A while phase is 'out' and
  // element B while 'in'/'done', both positioned by the same
  // path function of p. The 80% / 1:2 recipe is @ginyboi's #1
  // transition, from the 2026-10-21 X sweep.
  function matchCut(frame: number, o: MatchCutOpts): MatchCutResult {
    o = o || {};
    const at = o.at || 0, out = o.out || 18;
    const t = frame - at;
    const inDur = out / 4; // distance 0.2 at matched velocity, triangular profile
    if (t <= 0) return { phase: 'out', p: 0, v: 0 };
    if (t < out) {
      const u = t / out;
      return { phase: 'out', p: 0.8 * u * u, v: 1.6 * u / out };
    }
    const tau = t - out;
    if (tau >= inDur) return { phase: 'done', p: 1, v: 0 };
    const v0 = 1.6 / out;
    return { phase: 'in', p: 0.8 + v0 * tau - (v0 / (2 * inDur)) * tau * tau, v: v0 * (1 - tau / inDur) };
  }

  // inertia(): a thrown object's glide, closed form — position
  // x(t) = x0 + vx * (1 - e^(-k*t)) / k, velocity vx * e^(-k*t).
  // The endpoint is physics, not a keyframe: total travel is
  // exactly v0 / k, so where it stops is predictable to the
  // pixel. Returns { x, y, vx, vy, t }; k is per-frame friction
  // (0.06 ≈ a long glide). From the X sweep (@webflow's GSAP
  // Inertia notes).
  function inertia(frame: number, o: InertiaOpts): InertiaResult {
    o = o || {};
    const k = o.k || 0.06, at = o.at || 0;
    const t = Math.max(0, frame - at);
    const decay = Math.exp(-k * t);
    const span = (1 - decay) / k;
    return {
      x: (o.x0 || 0) + (o.vx || 0) * span,
      y: (o.y0 || 0) + (o.vy || 0) * span,
      vx: (o.vx || 0) * decay, vy: (o.vy || 0) * decay, t,
    };
  }

  // anticipate(): the wind-up before the move. Progress first
  // dips below zero (the crouch, the pull-back), then releases
  // through the mark with an easeOutBack overshoot and lands
  // exactly on 1. Feed it into any 0→1 journey —
  //   x = from + (to - from) * M.anticipate(frame, o)
  // and the journey gathers itself before it goes: the single
  // cheapest "alive" upgrade (animation principle 2).
  function anticipate(frame: number, o: AnticipateOpts): number {
    o = o || {};
    const at = o.at || 0, wind = o.wind == null ? 8 : o.wind, dur = o.dur || 18, depth = o.depth == null ? 0.18 : o.depth;
    const f = frame - at;
    if (f <= 0) return 0;
    if (f < wind) { const p = f / wind; return -depth * (1 - Math.cos(p * Math.PI)) / 2 + 0; }
    const p = clamp01((f - wind) / dur);
    const c1 = 1.70158, c3 = c1 + 1; // easeOutBack, 0→1
    const back = p <= 0 ? 0 : p >= 1 ? 1 : 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
    return -depth + (1 + depth) * back + 0;
  }

  // followThrough(): a row of progress values for trailing
  // parts — element i starts `lag` frames after element i−1 and
  // overshoots a little more than the one before (boost), the
  // way a tail, a scarf or a line of dominoes settles after its
  // leader (animation principle 5). Each value ends exactly 1.
  function followThrough(frame: number, o: FollowThroughOpts): number[] {
    o = o || {};
    const at = o.at || 0, dur = o.dur || 16, count = o.count || 4, lag = o.lag == null ? 3 : o.lag, boost = o.boost == null ? 0.35 : o.boost;
    const out: number[] = [];
    for (let i = 0; i < count; i++) {
      const p = clamp01((frame - at - i * lag) / dur);
      const c1 = 1.70158 * (1 + i * boost), c3 = c1 + 1;
      out.push(p <= 0 ? 0 : p >= 1 ? 1 : 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2));
    }
    return out;
  }

  // pixelDissolve(): a mosaic scene transition — the outgoing
  // scene as a grid of flat cells that flip away one by one at
  // hash-staggered frames across [at, at + dur], each cell
  // swelling slightly just before it flips. Draw the next scene
  // first, then this cover. Full grid before `at`, '' after.
  // From the X sweep (@webflow's pixel transition).
  function pixelDissolve(frame: number, o: PixelDissolveOpts): string {
    o = o || {};
    const at = o.at || 0, dur = o.dur || 30, seed = o.seed || 1;
    const w = o.w || 1280, h = o.h || 720;
    const cols = o.cols || 16, rows = o.rows || 9;
    const color = o.color || '#101014';
    if (frame >= at + dur) return '';
    const cw = w / cols, ch = h / rows;
    let cells = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const flip = at + hash(seed * 57 + i * 3.7) * dur;
        if (frame >= flip) continue;
        const swell = 1 + 0.35 * Math.max(0, 1 - (flip - frame) / 4);
        cells += '<div style="position:absolute;left:' + (c * cw).toFixed(1) + 'px;top:' + (r * ch).toFixed(1) +
          'px;width:' + cw.toFixed(1) + 'px;height:' + ch.toFixed(1) + 'px;background:' + color +
          ';transform:scale(' + swell.toFixed(3) + ');"></div>';
      }
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;">' + cells + '</div>';
  }

  // mosaic(): the orderly counterpart to glitch — a pixel-grid
  // scene transition where every tile shows a cropped window of
  // scene A, then at its hash-staggered flip moment swaps to the
  // same window of scene B, swelling briefly around the flip so
  // the cut reads as a tile "turn". Draw the incoming scene (B)
  // first, then this layer: before `at` the whole grid shows A,
  // after `at + dur` it returns ''. From the 2026-10-21 sweep
  // backlog (@webflow's pixelated transition demo).
  function mosaic(frame: number, o: MosaicOpts): string {
    o = o || ({} as MosaicOpts);
    const at = o.at || 0, dur = o.dur || 40, seed = o.seed || 1;
    const w = o.w || 1280, h = o.h || 720;
    const cols = Math.max(1, o.cols || 14), rows = Math.max(1, o.rows || 8);
    const htmlA = o.htmlA || '', htmlB = o.htmlB || '';
    const swellAmt = o.swell == null ? 0.28 : o.swell;
    const gap = Math.max(0, o.gap == null ? 0 : o.gap);
    if (frame < at) return htmlA; // outgoing scene, full-bleed, hides B beneath
    if (frame >= at + dur) return '';
    const cw = w / cols, ch = h / rows;
    let cells = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const flip = at + hash(seed * 57 + i * 3.7) * dur;
        const showingB = frame >= flip;
        const swell = 1 + swellAmt * Math.max(0, 1 - Math.abs(flip - frame) / 6);
        const x = c * cw, y = r * ch;
        const scene = showingB ? htmlB : htmlA;
        cells += '<div style="position:absolute;left:' + (x + gap / 2).toFixed(1) +
          'px;top:' + (y + gap / 2).toFixed(1) + 'px;width:' + (cw - gap).toFixed(1) +
          'px;height:' + (ch - gap).toFixed(1) + 'px;overflow:hidden;transform:scale(' +
          swell.toFixed(3) + ');">' +
          '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' +
          (-x).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;">' + scene + '</div></div>';
      }
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;">' + cells + '</div>';
  }

  // charGrid(): a living wall of glyphs — every cell flips to a
  // new character at hash-staggered intervals, brightness and the
  // occasional accent cell hash-picked per flip. Data-wall /
  // terminal ambience that stays frame-pure. From the X sweep
  // (@antonin.work's character walls).
  function charGrid(frame: number, o: CharGridOpts): string {
    o = o || {};
    const cols = o.cols || 28, rows = o.rows || 10, size = o.size || 18;
    const chars = o.chars || '01<>/#@$%&*+=';
    const color = o.color || '#7FB069', accent = o.accent || '#D9ED92';
    const seed = o.seed || 1, interval = o.interval || 6;
    let spans = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const step = Math.floor(frame / interval + hash(seed * 3 + i * 1.37) * 9);
        const pick = hash(seed * 13 + i * 7.3 + step * 3.1);
        const glyph = chars.charAt(Math.floor(pick * chars.length) % chars.length);
        const isAccent = hash(seed * 29 + i * 3.9 + step * 1.7) > 0.93;
        const op = 0.3 + 0.7 * hash(seed * 7 + i * 5.1 + step * 2.3);
        spans += '<span style="display:inline-block;width:' + (size * 0.62).toFixed(1) + 'px;color:' +
          (isAccent ? accent : color) + ';opacity:' + op.toFixed(2) + ';">' +
          (glyph === '<' ? '&lt;' : glyph === '&' ? '&amp;' : glyph) + '</span>';
      }
      spans += '<br/>';
    }
    return '<div style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;font-family:ui-monospace,Menlo,monospace;font-size:' +
      size + 'px;line-height:1.25;white-space:nowrap;">' + spans + '</div>';
  }

  // assembleText(): glyphs fly in from a hash scatter to their
  // typeset slots, staggered letter by letter, untwisting as
  // they land — splitText's travelling sibling. mode 'out'
  // plays it in reverse (the sentence disperses). Monospace
  // advance, so it suits type-led layouts. From the X sweep
  // (@antonin.work's flying letters).
  function assembleText(frame: number, o: AssembleTextOpts): string {
    o = o || ({} as AssembleTextOpts);
    const text = o.text || '', at = o.at || 0, dur = o.dur || 22;
    const size = o.size || 48, seed = o.seed || 1;
    const out = o.mode === 'out';
    const adv = size * 0.62;
    let spans = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text.charAt(i);
      if (ch === ' ') { spans += '<span style="display:inline-block;width:' + adv.toFixed(1) + 'px;"></span>'; continue; }
      let p = clamp01((frame - at - i * 2) / dur);
      if (out) p = 1 - p;
      const e = 1 - Math.pow(1 - p, 3);
      const ang = hash(seed * 17 + i * 3.1) * Math.PI * 2;
      const dist = 130 + hash(seed * 23 + i * 7.7) * 280;
      const dx = Math.cos(ang) * dist * (1 - e), dy = Math.sin(ang) * dist * 0.72 * (1 - e);
      const rot = (hash(seed * 31 + i * 5.3) - 0.5) * 160 * (1 - e);
      spans += '<span style="display:inline-block;width:' + adv.toFixed(1) + 'px;text-align:center;transform:translate(' +
        dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg);opacity:' + (0.15 + 0.85 * p).toFixed(2) + ';">' +
        (ch === '<' ? '&lt;' : ch === '&' ? '&amp;' : ch) + '</span>';
    }
    return '<div style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;font-family:ui-monospace,Menlo,monospace;font-size:' +
      size + 'px;font-weight:' + (o.weight || 700) + ';color:' + (o.color || '#E8E4DA') + ';white-space:nowrap;">' + spans + '</div>';
  }

  // textOnPath(): a string typeset along a smoothed polyline by
  // arc length — each glyph sits on the curve, rotated to its
  // tangent. The whole string flows along the path at `speed`
  // px/frame (plus a static `offset`); glyphs past the end hide
  // unless `loop` wraps them around. Kinetic type for ribbons,
  // labels on wires, credits on a road. From the X sweep
  // (@holke79's text-on-path work).
  function textOnPath(frame: number, o: TextOnPathOpts): string {
    o = o || ({} as TextOnPathOpts);
    const text = o.text || '', raw = o.pts || [];
    if (raw.length < 2 || !text) return '';
    // smooth the polyline (midpoint quadratics), then sample it
    const sm: [number, number][] = [[raw[0][0], raw[0][1]]];
    for (let i = 1; i < raw.length - 1; i++) {
      const mx = (raw[i][0] + raw[i + 1][0]) / 2, my = (raw[i][1] + raw[i + 1][1]) / 2;
      const sx = sm[sm.length - 1][0], sy = sm[sm.length - 1][1]; // segment start, fixed for all 8 steps
      for (let s = 1; s <= 8; s++) {
        const t = s / 8, u = 1 - t;
        sm.push([u * u * sx + 2 * u * t * raw[i][0] + t * t * mx,
                 u * u * sy + 2 * u * t * raw[i][1] + t * t * my]);
      }
    }
    sm.push([raw[raw.length - 1][0], raw[raw.length - 1][1]]);
    const cum: number[] = [0];
    for (let i = 1; i < sm.length; i++) cum.push(cum[i - 1] + Math.hypot(sm[i][0] - sm[i - 1][0], sm[i][1] - sm[i - 1][1]));
    const total = cum[cum.length - 1];
    const at = (d: number): [number, number, number] => {
      let lo = 0, hi = cum.length - 1;
      while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= d) lo = mid; else hi = mid; }
      const segLen = cum[hi] - cum[lo] || 1, f = (d - cum[lo]) / segLen;
      const x = sm[lo][0] + (sm[hi][0] - sm[lo][0]) * f, y = sm[lo][1] + (sm[hi][1] - sm[lo][1]) * f;
      return [x, y, Math.atan2(sm[hi][1] - sm[lo][1], sm[hi][0] - sm[lo][0]) * 180 / Math.PI];
    };
    const size = o.size || 28, adv = size * 0.62;
    const flow = (o.offset || 0) + frame * (o.speed || 0);
    let spans = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text.charAt(i);
      if (ch === ' ') continue;
      let d = flow + i * adv;
      if (o.loop && total > 0) d = ((d % total) + total) % total;
      if (d < 0 || d > total) continue;
      const [px, py, ang] = at(d);
      spans += '<span style="position:absolute;left:0;top:0;transform:translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) +
        'px) rotate(' + ang.toFixed(1) + 'deg) translate(-50%,-50%);">' +
        (ch === '<' ? '&lt;' : ch === '&' ? '&amp;' : ch) + '</span>';
    }
    return '<div style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;font-family:ui-monospace,Menlo,monospace;font-size:' +
      size + 'px;font-weight:' + (o.weight || 700) + ';color:' + (o.color || '#E8E4DA') + ';">' + spans + '</div>';
  }

  // patternField(): a seamless pattern backdrop — one motif
  // tiled across the stage, every tile animated with a phase
  // that travels across the grid (spin / pulse / wave), so the
  // whole wall breathes as one surface. Motifs: dot, ring,
  // diamond, cross. From the X sweep (@studio.baseline's
  // seamless-pattern tutorial).
  function patternField(frame: number, o: PatternFieldOpts): string {
    o = o || {};
    const w = o.w || 1280, h = o.h || 720, tile = o.tile || 64;
    const motif = o.motif || 'diamond', motion = o.motion || 'wave';
    const color = o.color || '#3A4A63', speed = o.speed || 0.06;
    const cols = Math.ceil(w / tile), rows = Math.ceil(h / tile);
    const s = tile * 0.3;
    let tiles = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * tile + tile / 2, cy = r * tile + tile / 2;
        const ph = frame * speed + (c + r) * 0.55;
        let tr = '';
        if (motion === 'spin') tr = ' rotate(' + (ph * 40).toFixed(1) + ')';
        else if (motion === 'pulse') tr = ' scale(' + (0.75 + 0.35 * (0.5 + 0.5 * Math.sin(ph))).toFixed(3) + ')';
        else tr = ' rotate(' + (Math.sin(ph) * 38).toFixed(1) + ')'; // wave: tiles rock back and forth
        let shape = '';
        if (motif === 'dot') shape = '<circle r="' + (s * 0.5).toFixed(1) + '" fill="' + color + '"/>';
        else if (motif === 'ring') shape = '<circle r="' + (s * 0.55).toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="' + (tile * 0.07).toFixed(1) + '"/>';
        else if (motif === 'cross') shape = '<path d="M ' + (-s / 2) + ' 0 H ' + (s / 2) + ' M 0 ' + (-s / 2) + ' V ' + (s / 2) + '" stroke="' + color + '" stroke-width="' + (tile * 0.09).toFixed(1) + '" stroke-linecap="round"/>';
        else shape = '<rect x="' + (-s / 2).toFixed(1) + '" y="' + (-s / 2).toFixed(1) + '" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" fill="' + color + '"/>';
        tiles += '<g transform="translate(' + cx + ' ' + cy + ')' + tr + '">' + shape + '</g>';
      }
    }
    return '<div style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;width:' + w + 'px;height:' + h +
      'px;overflow:hidden;' + (o.bg ? 'background:' + o.bg + ';' : '') + '"><svg width="' + w + '" height="' + h + '">' + tiles + '</svg></div>';
  }

  // slitScan(): a smooth streak warp over wrapped HTML — the
  // content is re-rendered in horizontal bands, each band
  // clipped and shifted by a travelling sine field,
  // A·sin(phase + band·k): the Superman-titles smear. Where
  // glitch is jagged and random, this is continuous. With
  // `dur` set it windows over [at, at + dur] under a sine
  // envelope; without, it runs sustained. From the X sweep
  // (@CcampFx's streak thread — the sweep's one true X post).
  function slitScan(frame: number, o: SlitScanOpts): string {
    o = o || ({} as SlitScanOpts);
    const html = o.html || '';
    const at = o.at || 0;
    if (frame < at) return html;
    let env = 1;
    if (o.dur != null) {
      if (frame >= at + o.dur) return html;
      env = Math.sin(Math.PI * (frame - at) / o.dur);
    }
    const h = o.h || 720, bands = o.bands || 14;
    const rawAmp = o.amp == null ? 26 : o.amp;
    const amp = rawAmp * env, waves = o.waves || 1.5, speed = o.speed || 0.11;
    const bh = h / bands;
    const over = Math.ceil(Math.abs(rawAmp)) + 1; // overscan: band copies widen past both edges so a shift never opens a gap
    let out = '';
    for (let b = 0; b < bands; b++) {
      const dx = amp * Math.sin(frame * speed + b * (Math.PI * 2 * waves / bands));
      out += '<div style="position:absolute;top:0;bottom:0;left:-' + over + 'px;right:-' + over +
        'px;clip-path:inset(' + (b * bh).toFixed(1) + 'px 0 ' + (h - (b + 1) * bh).toFixed(1) +
        'px 0);transform:translateX(' + dx.toFixed(1) + 'px);">' + html + '</div>';
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;">' + out + '</div>';
  }

  // sliceWave(): a travelling wave packet across horizontal slices of
  // arbitrary HTML — the frame-by-frame wave feel behind @sebv_tv's
  // slice-split precomp technique (2026-10-23 sweep backlog, low
  // priority, last item in the queue). The content is split into
  // `slices` horizontal strips; a wavefront travels from the top
  // (`dir:'down'`, default) or the bottom (`dir:'up'`) over `dur`
  // frames, and each strip is shifted horizontally by a sine field
  // wrapped in a gaussian packet around the front — strips far from
  // the front sit still, so the wave visibly passes through the
  // scene and leaves it undisturbed. Before `at` and after
  // `at + dur` the return is the input HTML untouched. Distinct
  // from slitScan (a continuous sine warp that never rests) and
  // from waveLine (a drawn wavy stroke, not displaced content).
  // Strip copies are overscanned horizontally like slitScan's, so a
  // shift never opens an edge gap.
  function sliceWave(frame: number, o: SliceWaveOpts): string {
    o = o || ({} as SliceWaveOpts);
    const html = o.html || '';
    const at = o.at || 0, dur = o.dur == null ? 60 : o.dur;
    if (frame < at || dur <= 0 || frame >= at + dur) return html;
    const t = (frame - at) / dur;
    const slices = Math.max(2, Math.floor(o.slices == null ? 16 : o.slices));
    const amp = o.amp == null ? 36 : o.amp;
    const waves = o.waves == null ? 2 : o.waves;
    const width = o.width == null ? 0.28 : Math.max(0.05, o.width);
    const front = o.dir === 'up' ? 1 - t : t;
    const over = Math.ceil(Math.abs(amp)) + 1;
    let out = '';
    for (let b = 0; b < slices; b++) {
      const cy = (b + 0.5) / slices;
      const d = cy - front;
      const env = Math.exp(-((d / width) * (d / width)));
      const dx = amp * env * Math.sin(2 * Math.PI * waves * d / width);
      out += '<div style="position:absolute;top:0;bottom:0;left:-' + over + 'px;right:-' + over +
        'px;clip-path:inset(' + (b * 100 / slices).toFixed(2) + '% 0 ' +
        ((slices - b - 1) * 100 / slices).toFixed(2) + '% 0);transform:translateX(' +
        dx.toFixed(1) + 'px);">' + html + '</div>';
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;">' + out + '</div>';
  }

  // letterTrack(): animated letter-spacing (tracking) reveal — the
  // whole word's letter-spacing animates from `from` to `to` as one
  // unit on an easeOutCubic curve, with opacity riding the same ease
  // (two attributes moving together, per the entrance rule). The
  // kinetic-type move behind Jitter's letter-spacing animation
  // (2026-10-27 sweep): wide `from` (default 28 px) settles into the
  // resting spacing, or a tight negative `from` squeezes out to it.
  // Distinct from splitText (per-character staggered entrances) and
  // from drawText's static letterSpacing option (a set value, not an
  // animation). Before `at` the word sits at `from` spacing, fully
  // transparent; after `at + dur` it rests at `to`, fully opaque.
  function letterTrack(frame: number, o: LetterTrackOpts): string {
    o = o || ({} as LetterTrackOpts);
    const text = o.text || '';
    const at = o.at || 0, dur = o.dur == null ? 45 : o.dur;
    const from = o.from == null ? 28 : o.from;
    const to = o.to == null ? 0 : o.to;
    const p = dur <= 0 ? (frame >= at ? 1 : 0) : clamp01((frame - at) / dur);
    const e = 1 - Math.pow(1 - p, 3); // easeOutCubic: fast settle, soft land
    const ls = from + (to - from) * e;
    const size = o.size == null ? 64 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const color = o.color || '#26221F';
    const fontFamily = o.fontFamily || 'system-ui';
    return '<span style="display:inline-block;font:' + weight + ' ' + size +
      'px ' + fontFamily + ';color:' + color + ';letter-spacing:' +
      ls.toFixed(1) + 'px;opacity:' + e.toFixed(3) + ';">' + text + '</span>';
  }

  // speedLines(): anime-style speed lines — thin streaks radiating
  // from (x, y) during a fast window, the "SPEED LINES" panel of
  // @ersharium's fast-motion tutorial (2026-10-28 sweep): lines pop
  // in hash-staggered over the first frames, stretch outward, then
  // fade over the last quarter of `dur`. `angle` + `spread` aim the
  // fan: spread 360 (default) is a full impact burst; a narrow cone
  // (e.g. angle 180, spread 80) centred on a moving element each
  // frame reads as lines trailing behind the motion. Distinct from
  // smear (exposure ghosts of the element itself), trail (ghost
  // positions) and burst (radial particles) — these are straight
  // streaks, not copies of anything. Before `at` and after
  // `at + dur` it returns ''.
  function speedLines(frame: number, o: SpeedLinesOpts): string {
    o = o || ({} as SpeedLinesOpts);
    const x = o.x == null ? 640 : o.x, y = o.y == null ? 360 : o.y;
    const at = o.at || 0, dur = o.dur == null ? 36 : o.dur;
    if (dur <= 0 || frame < at || frame >= at + dur) return '';
    const n = Math.max(0, Math.round(o.n == null ? 14 : o.n));
    if (n === 0) return '';
    const color = o.color || '#26221F';
    const width = o.width == null ? 4 : o.width;
    const minLen = o.minLen == null ? 40 : o.minLen;
    const maxLen = o.maxLen == null ? 140 : o.maxLen;
    const gap = o.gap == null ? 36 : o.gap;
    const angle = o.angle || 0, spread = o.spread == null ? 360 : o.spread;
    const seed = o.seed == null ? 1 : o.seed;
    const t = frame - at;
    const fadeStart = dur * 0.75;
    const fade = t >= fadeStart ? Math.max(0, 1 - (t - fadeStart) / Math.max(1, dur - fadeStart)) : 1;
    let out = '';
    for (let i = 0; i < n; i++) {
      const a = angle + (hash(seed * 97 + i * 13 + 5) - 0.5) * spread;
      const len = minLen + hash(seed * 131 + i * 29 + 7) * (maxLen - minLen);
      const delay = hash(seed * 17 + i * 11 + 3) * 8;
      const grow = clamp01((t - delay) / Math.max(1, dur * 0.25));
      if (grow <= 0 || fade <= 0) continue;
      const showLen = len * (0.25 + 0.75 * grow);
      out += '<div style="position:absolute;left:' + x + 'px;top:' + y +
        'px;width:' + showLen.toFixed(1) + 'px;height:' + width +
        'px;margin-top:' + (-width / 2) + 'px;background:' + color +
        ';border-radius:' + (width / 2) + 'px;opacity:' +
        (grow * fade).toFixed(3) + ';transform:rotate(' + a.toFixed(1) +
        'deg) translateX(' + gap + 'px);transform-origin:0 50%;"></div>';
    }
    if (!out) return '';
    return '<div style="position:absolute;inset:0;pointer-events:none;">' + out + '</div>';
  }

  // waveText(): a travelling sine wave over a typeset string — the
  // kinetic-type move behind the Cavalry piece in the 2026-10-29
  // sweep, where letters drift horizontally (Submesh X + staggered
  // Time Offset) and coalesce into a sentence. Each glyph rides the
  // same sine field with a per-letter phase stagger (phase =
  // 2π·i/wl − frame·speed), so the sentence itself ripples instead
  // of entering: `axis:'x'` (default) drifts letters sideways,
  // `axis:'y'` bobs them vertically. Sustained, looping, no window
  // — unlike splitText/assembleText (entrances) and letterTrack
  // (spacing animation), and unlike waveLine (a drawn stroke, not
  // text). Frame-pure, no hash; empty text returns ''.
  function waveText(frame: number, o: WaveTextOpts): string {
    o = o || ({} as WaveTextOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const amp = o.amp == null ? 14 : o.amp;
    const wl = o.wl == null || o.wl === 0 ? 6 : Math.abs(o.wl);
    const speed = o.speed == null ? 0.15 : o.speed;
    const axis = o.axis === 'y' ? 'y' : 'x';
    const size = o.size == null ? 64 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const color = o.color || '#26221F';
    const fontFamily = o.fontFamily || 'system-ui';
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    const spans = text.split('').map((ch, i) => {
      const d = (amp * Math.sin(2 * Math.PI * i / wl - frame * speed)).toFixed(1);
      const transform = axis === 'y' ? 'translateY(' + d + 'px)' : 'translateX(' + d + 'px)';
      return '<span style="display:inline-block;white-space:pre;transform:' + transform + ';">' + esc(ch) + '</span>';
    }).join('');
    return '<div style="position:absolute;left:' + (o.x == null ? 640 : o.x) + 'px;top:' + (o.y == null ? 360 : o.y) +
      'px;transform:translate(-50%,-50%);font-family:' + fontFamily + ';font-size:' + size +
      'px;font-weight:' + weight + ';color:' + color + ';white-space:nowrap;">' + spans + '</div>';
  }

  // textWarp(): a whole string typeset along a 2-D deformation
  // field — each glyph is placed on the field and rotated to its
  // local tangent, so the sentence itself flows like water instead
  // of drifting as a rigid line. Two fields: `arch` (default) bends
  // the baseline into a parabola peaking `amp` px above the centre
  // — a negative amp hangs it into a valley — and the arch breathes
  // slowly on `speed`; `ripple` sends mirrored sine ripples outward
  // from the string centre (phase = 2π·|x − cx|/wl − frame·speed), so
  // the wave flows away from the middle in both directions. Sustained
  // and looping, no window. Source: @kiel.d.m's STG V.EXPOGRID —
  // "'LAST WAVE FRONT' creating concentric arches, 'GOING GONE'
  // producing undulating letter flows"
  // (https://www.instagram.com/p/DHly2ppxbdT/, 2026-11-14 sweep).
  // Distinct from waveText (1-D sine drift, no rotation, no arch)
  // and from textOnPath (letters on one fixed path, not a live
  // field). Frame-pure, no hash; empty text returns ''.
  function textWarp(frame: number, o: TextWarpOpts): string {
    o = o || ({} as TextWarpOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const field = o.field === 'ripple' ? 'ripple' : 'arch';
    const size = o.size == null ? 64 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const color = o.color || '#26221F';
    const fontFamily = o.fontFamily || 'system-ui';
    const cx = o.x == null ? 640 : o.x, cy = o.y == null ? 360 : o.y;
    const amp = o.amp == null ? 40 : o.amp;
    const wl = o.wl == null || o.wl === 0 ? 6 : Math.abs(o.wl);
    const speed = o.speed == null ? 0.1 : o.speed;
    const adv = size * 0.62;
    const W = text.length * adv;
    if (W <= 0) return '';
    const x0 = cx - W / 2;
    // Field height at an absolute x: arch is a parabola peaking at
    // the string centre (breathing ±15% on speed); ripple is a sine
    // in the distance from centre, mirrored at cx.
    const yAt = (px: number): number => {
      if (field === 'arch') {
        const breathe = 1 + 0.15 * Math.sin(frame * speed);
        const u = (px - x0) / W;
        return cy - amp * breathe * 4 * u * (1 - u);
      }
      const r = Math.abs(px - cx);
      return cy + amp * Math.sin(2 * Math.PI * r / (wl * adv) - frame * speed);
    };
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    const spans = text.split('').map((ch, i) => {
      if (ch === ' ') return '';
      const px = x0 + (i + 0.5) * adv;
      const y = yAt(px);
      // tangent from a 1-px finite difference, like textOnPath's sampler
      const ang = Math.atan2(yAt(px + 1) - yAt(px - 1), 2) * 180 / Math.PI;
      return '<span style="position:absolute;left:0;top:0;transform:translate(' + px.toFixed(1) + 'px,' + y.toFixed(1) +
        'px) rotate(' + ang.toFixed(1) + 'deg) translate(-50%,-50%);">' + esc(ch) + '</span>';
    }).join('');
    return '<div style="position:absolute;left:0;top:0;font-family:' + fontFamily + ';font-size:' + size +
      'px;font-weight:' + weight + ';color:' + color + ';white-space:nowrap;">' + spans + '</div>';
  }

  // varFont(): variable-font kinetic type — no keyframes, no transforms:
  // each glyph's font-variation-settings ride a travelling sine, so the
  // word itself breathes weight and width as the wave passes (phase =
  // 2π·i/wl − frame·speed, the same field convention as waveText).
  // `wght` is the weight range the wave sweeps (default [100, 900]);
  // `wdth` is the width range (default [75, 125]) and it rides the wave
  // inverted — heavy pairs with narrow, thin with wide, the pairing in
  // the Monotype Weight/Width demo. Sustained and looping, no window,
  // no entrance. Source: @joshschaub.ch's "kinetic type without
  // keyframes" — an Expression Selector driving the Variable Font Axes
  // (Weight, Width, Italic) with Math.sin(time + textIndex) * 50 + 50
  // (https://www.instagram.com/reel/DVN0yNWjTnW/, 2026-11-16 sweep,
  // corroborated 2026-11-18 by Monotype's Weight/Width slider demo,
  // https://www.instagram.com/reel/DZXova8FHdd/). The caller must load
  // a variable font for `fontFamily` (the repo vendors Roboto Flex at
  // site/fonts/RobotoFlex-var.woff2, wght 100–1000 / wdth 25–151, and
  // the demo card + var-font composition @font-face it in); with a
  // static font the variation settings are silently ignored and the
  // word renders at its resting weight. Distinct from waveText (moves
  // glyphs, never changes the letterforms) and from letterTrack
  // (spacing animation, no axis change). Frame-pure, no hash; empty
  // text returns ''.
  function varFont(frame: number, o: VarFontOpts): string {
    o = o || ({} as VarFontOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const size = o.size == null ? 64 : o.size;
    const color = o.color || '#26221F';
    const fontFamily = o.fontFamily || 'Roboto Flex';
    const wl = o.wl == null || o.wl === 0 ? 6 : Math.abs(o.wl);
    const speed = o.speed == null ? 0.12 : o.speed;
    const wght = o.wght || [100, 900];
    const wdth = o.wdth || [75, 125];
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    const spans = text.split('').map((ch, i) => {
      const t = 0.5 + 0.5 * Math.sin(2 * Math.PI * i / wl - frame * speed);
      const w = Math.round(wght[0] + (wght[1] - wght[0]) * t);
      const d = Math.round(wdth[0] + (wdth[1] - wdth[0]) * (1 - t));
      return '<span style="display:inline-block;white-space:pre;font-variation-settings:\'wght\' ' + w +
        ', \'wdth\' ' + d + ';">' + esc(ch) + '</span>';
    }).join('');
    return '<div style="position:absolute;left:' + (o.x == null ? 640 : o.x) + 'px;top:' + (o.y == null ? 360 : o.y) +
      'px;transform:translate(-50%,-50%);font-family:' + fontFamily + ';font-size:' + size +
      'px;color:' + color + ';white-space:nowrap;">' + spans + '</div>';
  }

  // letterSquash(): per-letter squash & stretch wave over a typeset
  // string — each glyph scales x/y in opposition as a travelling
  // wave passes (squash one way, stretch the other, volume-preserving
  // like classic squash & stretch), so the word itself flexes instead
  // of the whole element deforming at once. The wave rides the same
  // field convention as waveText (phase = 2π·i/wl − frame·speed):
  // `axis:'y'` (default) squashes vertically — sy = 1 + amp·sin(phase),
  // sx = 1/sy — anchored at the bottom of the glyph's line box
  // (transform-origin 50% 100%, below the baseline, so the baseline
  // drifts ≈ ±14px at amp 0.35 / size 120 — the read is a bounce,
  // not a pin) — so a squashed letter sinks a little and a stretched
  // one reaches up; `axis:'x'` squashes horizontally
  // instead (sx = 1 + amp·sin, sy = 1/sx, origin 50% 50%). `amp`
  // (default 0.3, clamped to 0.6) is the peak fractional squash —
  // sx·sy = 1 at every letter, every frame, so the volume is exactly
  // preserved. Sustained and looping, no window. Source: Max
  // Phillips' "Super Duper Quick Tip" text-animation reel
  // (https://www.instagram.com/reel/DVhGwItiG43/, 2026-12-04 sweep).
  // Distinct from `squash` (one deformation for the whole element),
  // from `textWarp` (a position/rotation field, no per-glyph scale)
  // and from `waveText` (per-letter drift, no scale change).
  // Frame-pure, no hash; empty text returns ''.
  function letterSquash(frame: number, o: LetterSquashOpts): string {
    o = o || ({} as LetterSquashOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const amp = Math.max(0, Math.min(0.6, o.amp == null ? 0.3 : o.amp));
    const wl = o.wl == null || o.wl === 0 ? 6 : Math.abs(o.wl);
    const speed = o.speed == null ? 0.12 : o.speed;
    const axis = o.axis === 'x' ? 'x' : 'y';
    const size = o.size == null ? 64 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const color = o.color || '#26221F';
    const fontFamily = o.fontFamily || 'system-ui';
    const origin = axis === 'y' ? '50% 100%' : '50% 50%';
    const gap = o.gap == null ? 0 : o.gap;
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    const spans = text.split('').map((ch, i) => {
      const t = amp * Math.sin(2 * Math.PI * i / wl - frame * speed);
      const sy = axis === 'y' ? 1 + t : 1 / (1 + t);
      const sx = axis === 'y' ? 1 / (1 + t) : 1 + t;
      return '<span style="display:inline-block;white-space:pre;transform:scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) +
        ');transform-origin:' + origin + ';">' + esc(ch) + '</span>';
    }).join('');
    return '<div style="position:absolute;left:' + (o.x == null ? 640 : o.x) + 'px;top:' + (o.y == null ? 360 : o.y) +
      'px;transform:translate(-50%,-50%);font-family:' + fontFamily + ';font-size:' + size +
      'px;font-weight:' + weight + ';color:' + color + ';letter-spacing:' + gap + 'px;white-space:nowrap;">' + spans + '</div>';
  }

  // threadPull(): a thread that pulls through cursive letterforms —
  // one thread draws the word stroke by stroke, its glowing head
  // leading, the finished letters trailing behind it. The thread
  // runs a smoothed stitch line through the letters' centres,
  // dipping below the baseline between letters like a cursive
  // under-stroke, and each letter fades/scales in as the head passes
  // it. The head's x is monotone (every control point's x increases),
  // so letter reveal keys off head.x: letter i starts appearing once
  // the head has passed its left edge and settles over ~0.9 advances
  // of head travel. The thread is drawn under the letters, the head
  // (a glowing bead) on top, so the stitch shows in the gaps and
  // dips while the letters sit on it. Source: @sheikhsohel.in's
  // "Thread Pulling Text Animation" (golden thread forming 'elise'
  // on a purple ground, forward and reverse,
  // https://www.instagram.com/reel/DXrOj7XCbGX/, 2026-12-05 sweep).
  // Distinct from `drawOn` (an arbitrary polyline, no letterform
  // path, no leading head) and from `textOnPath` (letters statically
  // placed on a path, no drawing). Frame-pure, no hash; empty text
  // returns ''.
  function threadPull(frame: number, o: ThreadPullOpts): string {
    o = o || ({} as ThreadPullOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let p: number;
    if (mode === 'sustain') {
      p = 1;
    } else if (mode === 'in') {
      if (frame < at) return '';
      if (frame >= at + dur) p = 1; else p = easeFn(clamp01((frame - at) / dur));
    } else {
      if (frame < at) p = 1;
      else if (frame >= at + dur) return '';
      else p = 1 - easeFn(clamp01((frame - at) / dur));
    }
    const size = o.size == null ? 64 : o.size;
    const weight = o.weight == null ? 500 : o.weight;
    const color = o.color || '#FBF6EC';
    const fontFamily = o.fontFamily || "'Segoe Script', 'Brush Script MT', 'Snell Roundhand', 'URW Chancery L', cursive";
    const thread = o.thread || '#E8B84B';
    const threadWidth = o.threadWidth == null ? 3 : Math.max(0.5, o.threadWidth);
    const flow = o.flow == null ? size * 0.1 : o.flow;
    const dip = o.dip == null ? size * 0.28 : o.dip;
    const gap = o.gap == null ? 0 : o.gap;
    const cx0 = o.x == null ? 640 : o.x, cy0 = o.y == null ? 360 : o.y;
    const stageW = o.w == null ? 1280 : o.w, stageH = o.h == null ? 720 : o.h;
    const adv = size * 0.55 + gap;
    const n = text.length;
    const totalW = n * adv;
    // Letter centres along a gently waving baseline.
    const cxs: number[] = [], cys: number[] = [];
    for (let i = 0; i < n; i++) {
      cxs.push(cx0 - totalW / 2 + (i + 0.5) * adv);
      cys.push(cy0 + flow * Math.sin(i * 0.85));
    }
    // Thread control points: enter left of the first letter, through
    // every letter's centre, dipping below the baseline between
    // letters, exit right of the last letter.
    const raw: [number, number][] = [[cxs[0] - adv * 1.2, cys[0]]];
    for (let i = 0; i < n; i++) {
      raw.push([cxs[i], cys[i]]);
      if (i < n - 1) raw.push([(cxs[i] + cxs[i + 1]) / 2, cy0 + dip]);
    }
    raw.push([cxs[n - 1] + adv * 1.2, cys[n - 1]]);
    // Smooth the polyline (midpoint quadratics, the textOnPath
    // smoother), then walk it by arc length.
    const sm: [number, number][] = [[raw[0][0], raw[0][1]]];
    for (let i = 1; i < raw.length - 1; i++) {
      const mx = (raw[i][0] + raw[i + 1][0]) / 2, my = (raw[i][1] + raw[i + 1][1]) / 2;
      const sx = sm[sm.length - 1][0], sy = sm[sm.length - 1][1]; // segment start, fixed for all 8 steps
      for (let s = 1; s <= 8; s++) {
        const t = s / 8, u = 1 - t;
        sm.push([u * u * sx + 2 * u * t * raw[i][0] + t * t * mx,
                 u * u * sy + 2 * u * t * raw[i][1] + t * t * my]);
      }
    }
    sm.push([raw[raw.length - 1][0], raw[raw.length - 1][1]]);
    const cum: number[] = [0];
    for (let i = 1; i < sm.length; i++) cum.push(cum[i - 1] + Math.hypot(sm[i][0] - sm[i - 1][0], sm[i][1] - sm[i - 1][1]));
    const total = cum[cum.length - 1] || 1;
    const atD = (d: number): [number, number] => {
      let lo = 0, hi = cum.length - 1;
      while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= d) lo = mid; else hi = mid; }
      const segLen = cum[hi] - cum[lo] || 1, f = (d - cum[lo]) / segLen;
      return [sm[lo][0] + (sm[hi][0] - sm[lo][0]) * f, sm[lo][1] + (sm[hi][1] - sm[lo][1]) * f];
    };
    const drawn = p * total;
    const [hx, hy] = atD(drawn);
    // Thread: one SVG path, revealed by stroke-dashoffset.
    // pathLength normalises the dash to the path's true length, so
    // the toFixed(1) rounding of `d` can never leave a sliver of
    // thread showing at the far end once the dash is retracted
    // (caught on the frame-149 still: a 2px gold speck at the title's
    // end point when the dash was px-based).
    let dAttr = 'M ' + sm[0][0].toFixed(1) + ' ' + sm[0][1].toFixed(1);
    for (let i = 1; i < sm.length; i++) dAttr += ' L ' + sm[i][0].toFixed(1) + ' ' + sm[i][1].toFixed(1);
    const threadSvg = '<div style="position:absolute;inset:0;pointer-events:none;"><svg width="' + stageW + '" height="' + stageH + '">' +
      '<path d="' + dAttr + '" fill="none" stroke="' + thread + '" stroke-width="' + threadWidth +
      '" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="' + (1000 * (1 - p)).toFixed(1) + '"/></svg></div>';
    // Letters: each appears as the head passes its left edge, rising
    // a little and scaling 0.8 → 1, tilted with the local wave slope.
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    let spans = '';
    for (let i = 0; i < n; i++) {
      const r = easeFn(clamp01((hx - (cxs[i] - adv * 0.35)) / (adv * 0.9)));
      if (r <= 0) continue;
      const prev = cys[Math.max(0, i - 1)], next = cys[Math.min(n - 1, i + 1)];
      const span = (next - prev) / (2 * adv);
      const ang = Math.max(-15, Math.min(15, Math.atan(span) * 180 / Math.PI));
      const sc = 0.8 + 0.2 * r;
      spans += '<span style="position:absolute;left:0;top:0;transform:translate(' + cxs[i].toFixed(1) + 'px,' +
        (cys[i] - (1 - r) * 8).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg) translate(-50%,-50%) scale(' +
        sc.toFixed(3) + ');opacity:' + r.toFixed(3) + ';">' + esc(text.charAt(i)) + '</span>';
    }
    const letters = '<div style="position:absolute;left:0;top:0;font-family:' + fontFamily + ';font-size:' + size +
      'px;font-weight:' + weight + ';color:' + color + ';white-space:nowrap;">' + spans + '</div>';
    // Head: a glowing bead at the leading point (halo + core).
    const hr = threadWidth * 2.2;
    const head = '<div style="position:absolute;inset:0;pointer-events:none;"><svg width="' + stageW + '" height="' + stageH + '">' +
      '<circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="' + (hr * 2.2).toFixed(1) +
      '" fill="' + thread + '" opacity="0.25"/>' +
      '<circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="' + hr.toFixed(1) +
      '" fill="' + thread + '"/></svg></div>';
    return threadSvg + letters + head;
  }

  // particleAssemble(): a particle swarm that condenses into a
  // word. Each particle has a hash-seeded start on a polar scatter
  // around the text centre and a slot on a jittered grid over the
  // text's bounding box; it flies start → slot on its own hash-
  // staggered window inside [at, at + dur], eased on `fn`. Two
  // layers crossfade at the landing: the flying layer (unclipped,
  // so the swarm is visible mid-flight) fades out over the last
  // quarter of the flight, while the settled layer — the same
  // circles at their slots, clipped by the text mask (the dotText
  // pattern) — fades in, so only slots inside the letterforms ever
  // show and the word materialises dot by dot out of the swarm.
  // 'out' is the exact mirror (the word stands, then disperses);
  // 'sustain' holds the assembled word permanently. The settled
  // layer's mask id is folded from everything the mask depends on
  // (the dotText discipline), so two assembles never share a mask.
  // Frame-pure, hash only; empty text returns ''.
  function particleAssemble(frame: number, o: ParticleAssembleOpts): string {
    o = o || ({} as ParticleAssembleOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    if (mode === 'in' && frame < at) return '';
    if (mode === 'out' && frame >= at + dur) return '';
    const w = o.w == null ? 1280 : o.w, h = o.h == null ? 720 : o.h;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? h / 2 : o.y;
    const size = o.size == null ? 120 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const fontFamily = o.fontFamily || 'system-ui';
    const letterSpacing = o.letterSpacing || 0;
    const seed = o.seed == null ? 1 : o.seed;
    const shape = o.shape === 'square' ? 'square' : o.shape === 'diamond' ? 'diamond' : 'dot';
    const palette = o.colors && o.colors.length ? o.colors : [o.color || '#FF6B81'];
    const spread = o.spread == null ? Math.min(w, h) * 0.5 : o.spread;
    const fly = Math.max(1, Math.min(dur, o.fly == null ? dur * 0.55 : o.fly));
    // Slot grid over the text's bounding box (monospace advance,
    // the assembleText/dotText convention).
    const adv = size * 0.62 + letterSpacing;
    const boxW = text.length * adv, boxH = size;
    const n = Math.max(1, Math.round(o.n == null ? 300 : o.n));
    const spacing = Math.max(6, Math.min(40, Math.sqrt(boxW * boxH / n)));
    const dotFrac = Math.min(1, Math.max(0.05, o.dot == null ? 0.42 : o.dot));
    const r = spacing * dotFrac;
    const cols = Math.max(1, Math.floor(boxW / spacing)), rows = Math.max(1, Math.floor(boxH / spacing));
    const x0 = cx - boxW / 2, y0 = cy - boxH / 2;
    const slots: [number, number][] = [];
    for (let j = 0; j < rows && slots.length < n; j++) {
      for (let i = 0; i < cols && slots.length < n; i++) {
        const k = slots.length;
        const jx = (hash(seed * 331 + k * 17.3) - 0.5) * spacing * 0.6;
        const jy = (hash(seed * 557 + k * 29.1) - 0.5) * spacing * 0.6;
        slots.push([x0 + (i + 0.5) * spacing + jx, y0 + (j + 0.5) * spacing + jy]);
      }
    }
    const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // Mask id: deterministic from everything the mask depends on.
    const key = text + '|' + size + '|' + weight + '|' + fontFamily + '|' +
      letterSpacing + '|' + cx + '|' + cy + '|' + w + '|' + h;
    let folded = seed;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const mid = 'pam' + Math.floor(hash(folded) * 1e9).toString(36);
    const smooth = (a: number, b: number, v: number): number => {
      const t = clamp01((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    const shapeEl = (px: number, py: number, rr: number, fill: string, op: number): string => {
      const opS = op.toFixed(3);
      // Squares/diamonds tile the plane at the dot radius (their
      // full side is 2r), so they read as solid letters, not a dot
      // field — shrink them to 0.75r so the grid gaps stay visible
      // (caught on the composition stills: the square sub-line
      // rendered as solid gold text at the dot radius).
      const sr = shape === 'dot' ? rr : rr * 0.75;
      if (shape === 'square') {
        return '<rect x="' + (px - sr).toFixed(1) + '" y="' + (py - sr).toFixed(1) + '" width="' + (sr * 2).toFixed(1) +
          '" height="' + (sr * 2).toFixed(1) + '" fill="' + fill + '" opacity="' + opS + '"/>';
      }
      if (shape === 'diamond') {
        return '<rect x="' + (px - sr).toFixed(1) + '" y="' + (py - sr).toFixed(1) + '" width="' + (sr * 2).toFixed(1) +
          '" height="' + (sr * 2).toFixed(1) + '" fill="' + fill + '" opacity="' + opS +
          '" transform="rotate(45 ' + px.toFixed(1) + ' ' + py.toFixed(1) + ')"/>';
      }
      return '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + rr.toFixed(1) +
        '" fill="' + fill + '" opacity="' + opS + '"/>';
    };
    let flying = '', settled = '';
    for (let i = 0; i < slots.length; i++) {
      // Local window: hash-staggered start, `fly` frames of flight.
      const stagger = hash(seed * 7919 + i * 13.7) * (dur - fly);
      let q: number;
      if (mode === 'sustain') q = 1;
      else q = clamp01((frame - at - stagger) / fly);
      // Assembledness: 0 = scattered, 1 = landed. 'out' mirrors 'in'.
      const a = mode === 'out' ? 1 - easeFn(q) : easeFn(q);
      const ang = hash(seed * 104729 + i * 7.3) * Math.PI * 2;
      const rad = spread * (0.35 + 0.65 * hash(seed * 9176 + i * 3.9));
      const sx = cx + Math.cos(ang) * rad, sy = cy + Math.sin(ang) * rad * 0.72;
      const [tx, ty] = slots[i];
      const px = sx + (tx - sx) * a, py = sy + (ty - sy) * a;
      const fill = palette[i % palette.length];
      // Flying layer: visible mid-flight, crossfading out at the
      // landing (in) or at the scattered end (out).
      const fOp = smooth(0, 0.12, q) * (1 - smooth(0.72, 1, q));
      if (fOp > 0.02) flying += shapeEl(px, py, r * (1.3 - 0.3 * a), fill, fOp);
      // Settled layer: fades in over the last quarter of the
      // landing, masked to the letterforms.
      const sOp = smooth(0.72, 1, a);
      if (sOp > 0.02) settled += shapeEl(tx, ty, r, fill, sOp);
    }
    if (!flying && !settled) return '';
    return '<svg style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;">' +
      '<defs><mask id="' + mid + '" x="0" y="0" width="' + w + '" height="' + h + '" maskUnits="userSpaceOnUse">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="black"/>' +
      '<text x="' + cx + '" y="' + cy + '" fill="white" text-anchor="middle" dominant-baseline="central" ' +
      'font-family="' + fontFamily + '" font-size="' + size + '" font-weight="' + weight + '"' +
      (letterSpacing ? ' letter-spacing="' + letterSpacing + '"' : '') + '>' + esc(text) + '</text>' +
      '</mask></defs>' +
      (flying ? '<g>' + flying + '</g>' : '') +
      (settled ? '<g mask="url(#' + mid + ')">' + settled + '</g>' : '') + '</svg>';
  }

  // borderBeam(): a luminous gradient segment travelling around a
  // rounded-rect border, with a fading trail and a soft outer glow.
  // The beam is a conic-gradient masked to the border ring (the
  // Magic UI BorderBeam mechanism): the div carries padding =
  // `border` and its background is the gradient; two mask layers
  // (content-box + border-box, composite exclude) leave only the
  // padding ring visible, so the gradient shows as a border. The
  // gradient's `from` angle advances by `speed` deg/frame, so the
  // beam orbits the perimeter forever in 'orbit' mode; 'in'/'out'
  // ride an opacity envelope over [at, at + dur], eased on `fn`;
  // 'sustain' parks the beam at `from`. The glow layer is the same
  // gradient, blurred, behind the beam. `box-sizing:border-box`
  // keeps the ring inside the region's edge, so the beam traces
  // exactly the pill it wraps. Frame-pure — the angle is a pure
  // function of the frame, no assets, no state.
  function borderBeam(frame: number, o: BorderBeamOpts): string {
    o = o || ({} as BorderBeamOpts);
    const mode = o.mode === 'in' ? 'in' : o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'orbit';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    if (mode === 'in' && frame < at) return '';
    if (mode === 'out' && frame >= at + dur) return '';
    const w = o.w == null ? 1280 : o.w, h = o.h == null ? 720 : o.h;
    const x = o.x || 0, y = o.y || 0;
    const r = o.r == null ? 24 : o.r;
    const border = Math.max(1, o.border == null ? 2 : o.border);
    const palette = o.colors && o.colors.length ? o.colors : [o.color || '#3FB6FF'];
    const trail = o.trail == null ? 90 : Math.max(10, Math.min(330, o.trail));
    const speed = o.speed == null ? 2 : o.speed;
    const dir = o.reverse ? -1 : 1;
    const from = o.from || 0;
    // Beam angle: the segment spans [ang, ang + trail], the bright
    // head near its leading edge; the angle is a pure function of
    // the frame (sustain parks it at `from`).
    let ang: number;
    if (mode === 'sustain') ang = from;
    else ang = from + dir * frame * speed;
    ang = ((ang % 360) + 360) % 360;
    // Opacity envelope for in/out; orbit/sustain are fully on.
    let op = 1;
    if (mode === 'in') op = easeFn(clamp01((frame - at) / dur));
    else if (mode === 'out') op = 1 - easeFn(clamp01((frame - at) / dur));
    if (op <= 0) return '';
    // Gradient stops across the segment: a transparent tail, the
    // palette spread from 0.2·trail to 0.8·trail (bright head near
    // the leading edge), then a short falloff ahead of the head so
    // the leading edge is soft, not a hard cut.
    const k = palette.length;
    const stops: string[] = ['transparent 0deg'];
    palette.forEach((c, i) => {
      const t = k === 1 ? 0.5 : 0.2 + 0.6 * (i / (k - 1));
      stops.push(c + ' ' + (trail * t).toFixed(1) + 'deg');
    });
    stops.push('transparent ' + (trail + 18).toFixed(1) + 'deg');
    stops.push('transparent 360deg');
    const grad = 'conic-gradient(from ' + ang.toFixed(1) + 'deg, ' + stops.join(', ') + ')';
    const ring = 'box-sizing:border-box;padding:' + border + 'px;background:' + grad + ';border-radius:' + r + 'px;' +
      '-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);' +
      '-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);' +
      'mask-composite:exclude;';
    const box = 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;';
    const beam = '<div style="' + box + ring + 'opacity:' + op.toFixed(3) + ';"></div>';
    if (o.glow === false) return beam;
    const glowBlur = o.glowBlur == null ? 12 : o.glowBlur;
    const glowOp = (o.glowOpacity == null ? 0.55 : o.glowOpacity) * op;
    const glow = '<div style="' + box + ring + 'filter:blur(' + glowBlur + 'px);opacity:' + glowOp.toFixed(3) + ';"></div>';
    return glow + beam;
  }

  // portalWipe(): a circular portal transition — a flat disc blooms
  // from (x, y) with an easeOutCubic pop, swallows the outgoing
  // scene, holds, then contracts (cubicInOut) toward (x2, y2),
  // revealing the incoming scene already drawn underneath. Draw the
  // incoming scene FIRST, then pass the OUTGOING scene as `html`:
  // before `at` it renders unclipped (hiding the incoming scene);
  // during the bloom it is clipped to outside the disc (SVG mask);
  // once the disc reaches full coverage the outgoing scene is
  // swallowed and only the disc remains, contracting to reveal the
  // scene beneath. After at + dur it returns ''. Omit `html` and it
  // degrades to a disc-only overlay (advanced manual layering).
  // `echo` trails thin rings behind the rim (motionin's signature
  // framing); `hold` is the full-coverage beat in frames. The portal
  // color must contrast with BOTH scenes, or one phase reads as
  // nothing. From the 2026-10-22 eve sweep via @neropursue's
  // resource list (motionin.design's card transitions).
  function portalWipe(frame: number, o: PortalWipeOpts): string {
    o = o || ({} as PortalWipeOpts);
    const at = o.at || 0, dur = o.dur || 36;
    const hold = o.hold == null ? 4 : Math.max(0, Math.min(o.hold, dur - 2));
    const w = o.w || 1280, h = o.h || 720;
    const x0 = o.x == null ? w / 2 : o.x, y0 = o.y == null ? h / 2 : o.y;
    const x1 = o.x2 == null ? x0 : o.x2, y1 = o.y2 == null ? y0 : o.y2;
    const color = o.color || '#101014';
    const echoes = Math.max(0, Math.round(o.echo || 0));
    const html = o.html || '';
    const t = frame - at;
    if (t < 0) return html; // outgoing scene, full-bleed, hides the scene drawn beneath
    if (frame >= at + dur) return '';
    const motion = dur - hold;
    const expDur = Math.max(1, Math.round(motion * 0.55));
    const conDur = Math.max(1, motion - expDur);
    // Full coverage from EITHER center — the portal must swallow the
    // stage whichever side it starts or ends on.
    const maxR = Math.hypot(
      Math.max(x0, x1, w - x0, w - x1),
      Math.max(y0, y1, h - y0, h - y1)
    ) * 1.06;
    let r: number, cx: number, cy: number;
    if (t < expDur) {
      const p = clamp01(t / expDur);
      r = maxR * (1 - Math.pow(1 - p, 3)); // easeOutCubic: blooms fast, lands soft
      cx = x0; cy = y0;
    } else if (t < expDur + hold) {
      r = maxR; cx = x0; cy = y0;
    } else {
      const q = clamp01((t - expDur - hold) / conDur);
      const e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; // cubicInOut
      r = maxR * (1 - e);
      cx = x0 + (x1 - x0) * e; cy = y0 + (y1 - y0) * e;
    }
    const fx = cx.toFixed(1), fy = cy.toFixed(1);
    let rings = '';
    for (let i = 1; i <= echoes; i++) {
      rings += '<circle cx="' + fx + '" cy="' + fy +
        '" r="' + (r + i * 26).toFixed(1) + '" fill="none" stroke="' + color +
        '" stroke-width="3" opacity="' + (0.45 / i).toFixed(3) + '"/>';
    }
    const disc = r <= 0.5 ? '' :
      '<div style="position:absolute;inset:0;pointer-events:none;"><svg width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><circle cx="' + fx +
      '" cy="' + fy + '" r="' + r.toFixed(1) + '" fill="' + color + '"/>' +
      rings + '</svg></div>';
    if (!html) return disc;
    if (t >= expDur) return disc; // swallowed: the outgoing scene is gone
    // Bloom phase: the outgoing scene survives outside the disc
    // (SVG mask: white stage, black disc hole), the disc on top.
    const id = 'pw' + at + 'x' + Math.round(x0) + 'y' + Math.round(y0);
    const clipped = '<div style="position:absolute;inset:0;pointer-events:none;">' +
      '<svg width="0" height="0"><defs><mask id="' + id + '">' +
      '<rect width="' + w + '" height="' + h + '" fill="#fff"/>' +
      '<circle cx="' + fx + '" cy="' + fy + '" r="' + r.toFixed(1) + '" fill="#000"/>' +
      '</mask></defs></svg>' +
      '<div style="position:absolute;inset:0;-webkit-mask:url(#' + id + ');mask:url(#' + id + ');">' +
      html + '</div></div>';
    return clipped + disc;
  }

  // rings(): concentric thin rings around a focal point — the
  // quiet decoration layer across motionin.design's cards. One
  // geometry (count rings spaced `gap` apart from base radius
  // `r0`), three modes:
  //  - 'pulse' (default): an expanding train — ring i rides phase
  //    ((frame - at) / dur + i / count), growing from r0 out to
  //    r0 + count*gap while its opacity fades; the train loops
  //    forever, so a focal point keeps breathing outward.
  //  - 'breathe': a settled set whose radii swell on a slow sine,
  //    phase-lagged per ring so the swell travels outward.
  //  - 'spin': dashed arcs rotating in place, neighbouring rings
  //    counter-rotating at slightly different rates.
  // Thin lines, one muted colour, alpha doing the depth work —
  // the shell stays plain and the rings carry the calm (the
  // teardown's "shell plain, colour = information" rule). A seeded
  // phase jitter keeps stacked calls from marching in lockstep.
  // Frame-pure: phases are trig/hash of `frame` only; '' before `at`.
  function rings(frame: number, o: RingsOpts): string {
    o = o || ({} as RingsOpts);
    const at = o.at || 0;
    if (frame < at) return '';
    const lf = frame - at;
    const count = Math.max(1, Math.round(o.count || 4));
    const r0 = o.r0 == null ? 26 : o.r0;
    const gap = o.gap == null ? 34 : o.gap;
    const color = o.color || '#8E99AD';
    const width = o.width || 2;
    const mode = o.mode || 'pulse';
    const baseOp = o.opacity == null ? 0.85 : o.opacity;
    const seed = o.seed || 1;
    const cx = o.x == null ? 640 : o.x, cy = o.y == null ? 360 : o.y;
    let maxR = r0 + count * gap;
    if (mode === 'breathe') maxR += 6; // swell headroom
    else if (mode === 'spin') maxR = r0 + (count - 1) * gap;
    const R = Math.ceil(maxR) + width + 1;
    let circles = '';
    for (let i = 0; i < count; i++) {
      const jitter = (hash(seed * 31 + i * 7 + 3) - 0.5) * 0.12; // ±0.06 of a cycle
      let r: number, op: number, extra = '';
      if (mode === 'breathe') {
        const speed = o.speed || 0.045;
        const swell = Math.sin(lf * speed - i * 0.55 + jitter * 4);
        r = r0 + i * gap + swell * 5;
        op = baseOp * (0.62 + 0.28 * (0.5 + 0.5 * swell)) * (1 - i / (count + 2));
      } else if (mode === 'spin') {
        const speed = o.speed == null ? 0.7 : o.speed; // degrees per frame
        r = r0 + i * gap;
        const circ = 2 * Math.PI * r;
        const frac = o.dash == null ? 0.7 : o.dash;
        const dirn = i % 2 === 0 ? 1 : -1;
        const ang = dirn * lf * speed * (1 + i * 0.18) + jitter * 360;
        op = baseOp * (1 - i / (count + 2));
        extra = ' stroke-dasharray="' + (circ * frac).toFixed(1) + ' ' +
          (circ * (1 - frac)).toFixed(1) + '" transform="rotate(' +
          ang.toFixed(1) + ' ' + R + ' ' + R + ')"';
      } else { // pulse
        const dur = o.dur || 90;
        const p = (((lf / dur + i / count + jitter) % 1) + 1) % 1;
        r = r0 + p * count * gap;
        op = baseOp * clamp01(p / 0.12) * (1 - p) * (1 - p * 0.4);
      }
      circles += '<circle cx="' + R + '" cy="' + R + '" r="' + r.toFixed(1) +
        '" fill="none" stroke="' + color + '" stroke-width="' + width +
        '" opacity="' + Math.max(0, op).toFixed(3) + '"' + extra + '/>';
    }
    return '<div style="position:absolute;left:' + (cx - R) + 'px;top:' + (cy - R) +
      'px;width:' + (R * 2) + 'px;height:' + (R * 2) +
      'px;pointer-events:none;"><svg width="' + (R * 2) + '" height="' + (R * 2) +
      '" viewBox="0 0 ' + (R * 2) + ' ' + (R * 2) + '">' + circles + '</svg></div>';
  }

  // springSheet(): a bottom sheet that springs open from a dock bar.
  // The sheet is anchored by its bottom edge: it grows upward from
  // `bottom` as a damped spring (stiffness 300 / damping 18 by
  // default — the @jo_exist "Bouncy Sheet + Dock" territory), so it
  // overshoots its open height briefly before settling. `icons`
  // pop in one by one, `stagger` frames apart, as the sheet opens,
  // and shrink back with the sheet when `closeAt` starts the
  // collapse (the collapse itself is clamped at the dock — no
  // undershoot below dockH, or the dock bar would invert). Before
  // `at` and after the collapse settles, the return is just the
  // dock bar: a sheet that is always present, never absent.
  function springSheet(frame: number, o: SpringSheetOpts): string {
    o = o || ({} as SpringSheetOpts);
    const at = o.at || 0;
    const stiffness = o.stiffness || 300, damping = o.damping || 18;
    const dockH = o.dockH == null ? 64 : o.dockH;
    const openH = Math.max(dockH, o.h == null ? 420 : o.h);
    let p: number;
    if (frame < at) p = 0;
    else if (o.closeAt != null && frame >= o.closeAt)
      p = Math.max(0, 1 - spring({ frame: frame - o.closeAt, fps: FPS, from: 0, to: 1, stiffness, damping }));
    else
      p = spring({ frame: frame - at, fps: FPS, from: 0, to: 1, stiffness, damping });
    const height = dockH + (openH - dockH) * p;
    const x = o.x == null ? 0 : o.x, w = o.w == null ? 560 : o.w;
    const bottom = o.bottom == null ? 720 : o.bottom;
    const color = o.color || '#FFFFFF', dockColor = o.dockColor || '#EDE8DC';
    const radius = o.radius == null ? 24 : o.radius;
    const pc = clamp01(p);
    const icons = o.icons || [];
    const size = o.iconSize == null ? 56 : o.iconSize;
    const gap = 14;
    const rowW = icons.length ? icons.length * size + (icons.length - 1) * gap : 0;
    const stagger = o.stagger == null ? 4 : o.stagger;
    let tiles = '';
    for (let i = 0; i < icons.length; i++) {
      const s = pop(frame, { at: at + i * stagger, stiffness: 200, damping: 12 }) * pc;
      if (s <= 0.02) continue;
      const gx = (w - rowW) / 2 + i * (size + gap);
      tiles += '<div data-sheet-icon="' + i + '" style="position:absolute;left:' + gx.toFixed(1) +
        'px;top:34px;width:' + size + 'px;height:' + size + 'px;border-radius:14px;background:' +
        (icons[i].color || '#FFD93D') + ';display:flex;align-items:center;justify-content:center;font:800 ' +
        Math.round(size * 0.42) + 'px system-ui;color:#26221F;transform:scale(' + s.toFixed(3) +
        ');opacity:' + clamp01(s).toFixed(3) + ';">' + icons[i].glyph + '</div>';
    }
    return '<div style="position:absolute;left:' + x + 'px;top:' + (bottom - height).toFixed(1) +
      'px;width:' + w + 'px;height:' + height.toFixed(1) + 'px;background:' + color +
      ';border-radius:' + radius + 'px ' + radius + 'px 0 0;overflow:hidden;">' +
      '<div style="position:absolute;left:50%;top:12px;width:44px;height:5px;margin-left:-22px;' +
      'border-radius:3px;background:rgba(38,34,31,0.25);"></div>' + tiles +
      '<div style="position:absolute;left:0;right:0;bottom:0;height:' + dockH +
      'px;background:' + dockColor + ';"></div></div>';
  }

  // liquidMetal(): the library's first WebGL primitive — a
  // raymarched SDF chrome blob cluster (smooth-min union of a
  // core sphere and hash-orbiting satellites that merge and
  // split like liquid metal), the Motion Lab opener look. This
  // function returns a <canvas> tag carrying its parameters;
  // the players call liquidMetalDraw() after every render to
  // paint it (one shared GL canvas, shader compiled once, blob
  // positions computed here in JS from `frame` — frame-pure).
  // If WebGL is unavailable it degrades to soft 2-D chrome
  // blobs rather than a blank hole.
  const LM_VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const LM_FRAG = [
    'precision highp float;',
    'uniform vec2 u_res;uniform vec4 u_blobs[8];uniform int u_count;uniform vec3 u_tint;uniform float u_oil;',
    'float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',
    'float sdf(vec3 p){float d=1e5;for(int i=0;i<8;i++){if(i>=u_count)break;vec4 b=u_blobs[i];d=smin(d,length(p-b.xyz)-b.w,.55);}return d;}',
    'vec3 nrm(vec3 p){vec2 e=vec2(.002,0.);float d=sdf(p);return normalize(vec3(sdf(p+e.xyy)-d,sdf(p+e.yxy)-d,sdf(p+e.yyx)-d));}',
    'vec3 env(vec3 d){float y=d.y*.5+.5;vec3 c=mix(vec3(.03,.04,.06),vec3(.16,.19,.24),smoothstep(0.,.45,y));',
    'c=mix(c,vec3(.92,.95,1.),smoothstep(.42,.58,y));c=mix(c,vec3(.35,.4,.48),smoothstep(.58,.78,y));',
    'c=mix(c,vec3(.98),smoothstep(.78,.92,y));c=mix(c,vec3(.05,.06,.08),smoothstep(.92,1.,y));',
    'c+=vec3(1.)*pow(max(0.,1.-abs(d.y+.15)*3.2),6.)*.55;return c*u_tint;}',
    'void main(){vec2 uv=(gl_FragCoord.xy*2.-u_res)/u_res.y;vec3 ro=vec3(0.,0.,4.2);vec3 rd=normalize(vec3(uv,-1.6));',
    'float t=0.;float hit=0.;vec3 p=ro;',
    'for(int i=0;i<72;i++){p=ro+rd*t;float d=sdf(p);if(d<.0015){hit=1.;break;}t+=d;if(t>9.)break;}',
    'if(hit<.5){gl_FragColor=vec4(0.,0.,0.,0.);return;}',
    'vec3 n=nrm(p);vec3 v=-rd;vec3 r=reflect(rd,n);vec3 col=env(r);',
    'if(u_oil>.5){vec3 oil=.72+.38*cos(6.2831*(vec3(0.,.33,.67)+r.y*.85+r.x*.25));col*=oil*1.7;}',
    'float fres=pow(1.-max(0.,dot(n,v)),2.2);col+=vec3(.9,.95,1.)*fres*.5;',
    'vec3 L=normalize(vec3(.5,.8,.6));col+=vec3(1.)*pow(max(0.,dot(reflect(-L,n),v)),90.)*1.1;',
    'gl_FragColor=vec4(col,1.);}',
  ].join('\n');
  let __lmGl: any = null;
  function liquidMetal(frame: number, o: LiquidMetalOpts): string {
    o = o || {};
    const w = o.w || 720, h = o.h || 405;
    const data = { seed: o.seed || 1, palette: o.palette || 'chrome', speed: o.speed == null ? 1 : o.speed, blobs: o.blobs || 6, fps: o.fps || 30, spin: o.spin == null ? 0.25 : o.spin };
    return '<canvas class="mp-liquid" width="' + w + '" height="' + h + '" data-frame="' + frame + '" data-lm=\'' +
      JSON.stringify(data) + '\' style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;width:' +
      (o.size || w) + 'px;height:' + (o.size ? Math.round((o.size * h) / w) : h) + 'px;"></canvas>';
  }
  function liquidMetalDraw(root: any): void {
    const doc: any = (globalThis as any).document;
    if (!doc || !root || !root.querySelectorAll) return;
    const nodes = root.querySelectorAll('canvas.mp-liquid');
    for (let n = 0; n < nodes.length; n++) {
      const cv: any = nodes[n];
      let o: LiquidMetalOpts & { seed?: number } = {};
      try { o = JSON.parse(cv.getAttribute('data-lm') || '{}'); } catch (e) { o = {}; }
      const frame = parseInt(cv.getAttribute('data-frame') || '0', 10);
      const seed = o.seed || 1, fps = o.fps || 30, t = (frame / fps) * (o.speed == null ? 1 : o.speed);
      // blob layout, a pure function of (frame, seed): core + satellites
      const blobs: number[] = [];
      blobs.push(0, Math.sin(t * 0.9) * 0.05, 0, 0.98);
      const count = Math.min(7, o.blobs || 6);
      const spinA = t * ((o as any).spin == null ? 0.25 : (o as any).spin);
      const cs = Math.cos(spinA), sn = Math.sin(spinA);
      for (let i = 0; i < count; i++) {
        const ph = hash(seed * 7 + i * 3.3) * Math.PI * 2;
        const sp = 0.35 + hash(seed * 11 + i * 5.1) * 0.5;
        const R = 1.02 + hash(seed * 13 + i * 7.7) * 0.38;
        const a = ph + t * sp;
        const bx = Math.cos(a) * R, by = Math.sin(a) * R * 0.8, bz = Math.sin(a * 0.7 + ph) * 0.35;
        blobs.push(bx * cs - bz * sn, by, bx * sn + bz * cs, // the whole cluster slowly turns in depth
          (0.4 + hash(seed * 17 + i * 9.3) * 0.22) * (1 + 0.16 * Math.sin(t * 1.3 + ph * 2)));
      }
      const tint = o.palette === 'gold' ? [1.15, 0.92, 0.55] : o.palette === 'copper' ? [1.18, 0.72, 0.5] : [1, 1, 1];
      const ctx2d = cv.getContext('2d');
      if (!ctx2d) continue;
      try {
        if (!__lmGl) {
          const gc = doc.createElement('canvas');
          const gl = gc.getContext('webgl', { alpha: true, antialias: false, preserveDrawingBuffer: true });
          if (!gl) throw new Error('no webgl');
          const sh = (type: number, src: string): any => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
          const prog = gl.createProgram();
          gl.attachShader(prog, sh(gl.VERTEX_SHADER, LM_VERT));
          gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, LM_FRAG));
          gl.linkProgram(prog); gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, 'p');
          gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          __lmGl = { canvas: gc, gl, prog };
        }
        const { canvas: gc, gl, prog } = __lmGl;
        if (gc.width !== cv.width || gc.height !== cv.height) { gc.width = cv.width; gc.height = cv.height; }
        gl.viewport(0, 0, gc.width, gc.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(gl.getUniformLocation(prog, 'u_res'), gc.width, gc.height);
        gl.uniform1i(gl.getUniformLocation(prog, 'u_count'), count + 1);
        gl.uniform3f(gl.getUniformLocation(prog, 'u_tint'), tint[0], tint[1], tint[2]);
        gl.uniform1f(gl.getUniformLocation(prog, 'u_oil'), o.palette === 'oil' ? 1 : 0);
        const flat = new Float32Array(32);
        flat.set(blobs); // up to 8 blobs; the rest stay (0,0,0,0), guarded by u_count
        gl.uniform4fv(gl.getUniformLocation(prog, 'u_blobs'), flat);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        ctx2d.clearRect(0, 0, cv.width, cv.height);
        ctx2d.drawImage(gc, 0, 0);
      } catch (e) {
        // WebGL unavailable: soft 2-D chrome-blob fallback, never a blank hole
        ctx2d.clearRect(0, 0, cv.width, cv.height);
        const cx = cv.width / 2, cy = cv.height / 2, u = cv.height / 3.4;
        for (let i = blobs.length / 4 - 1; i >= 0; i--) {
          const bx = cx + blobs[i * 4] * u, by = cy - blobs[i * 4 + 1] * u, br = blobs[i * 4 + 3] * u;
          const g = ctx2d.createRadialGradient(bx - br * 0.35, by - br * 0.4, br * 0.1, bx, by, br);
          g.addColorStop(0, '#f4f6fa'); g.addColorStop(0.45, '#9aa3b2'); g.addColorStop(0.8, '#3a4150'); g.addColorStop(1, '#14171d');
          ctx2d.fillStyle = g;
          ctx2d.beginPath(); ctx2d.arc(bx, by, br, 0, Math.PI * 2); ctx2d.fill();
        }
      }
    }
  }

  // shake(): decaying screen shake {x, y} inside [at, at+dur].
  function shake(frame: number, o?: ShakeOpts): { x: number; y: number } {
    o = o || {};
    const lf = frame - (o.at || 0), dur = o.dur || 14, amp = o.amp || 10, seed = o.seed || 0;
    if (lf < 0 || lf >= dur) return { x: 0, y: 0 };
    const env = 1 - lf / dur;
    return {
      x: (hash(lf * 2 + seed) - 0.5) * 2 * amp * env,
      y: (hash(lf * 2 + 1 + seed) - 0.5) * 2 * amp * env,
    };
  }

  // velocitySkew(): shear driven by motion. `trail` mode: skew follows the
  // instantaneous velocity of an eased from->to move — the element leans
  // into the move, top lagging behind, like speed lines frozen into the
  // shape. `impact` mode: a decaying ±skew oscillation for hits and
  // transition punches (the "skew shake" edit style). Returns the eased
  // position plus a ready-to-paste CSS transform. Frame-pure, deterministic.
  function velocitySkew(frame: number, o?: VelocitySkewOpts): VelocitySkewResult {
    o = o || {};
    const at = o.at || 0, dur = o.dur || 20, mode = o.mode || 'trail';
    const axis = o.axis || 'x', maxSkew = o.maxSkew == null ? 12 : o.maxSkew;
    const anchor = o.anchor || 'center', h = o.h || 0;
    const lf = frame - at;
    let pos = 0, skew = 0;
    if (mode === 'impact') {
      if (lf >= 0 && lf < dur) skew = maxSkew * Math.sin(lf * (o.freq || 1.2)) * (1 - lf / dur);
    } else {
      const from = o.from || 0, to = o.to == null ? 100 : o.to;
      const ef = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
      const atPos = (f: number): number => {
        const t = Math.max(0, Math.min(1, (f - at) / dur));
        return from + (to - from) * ef(t);
      };
      pos = atPos(frame);
      if (lf >= 0 && lf < dur) {
        const v = atPos(frame + 0.5) - atPos(frame - 0.5); // px per frame
        skew = Math.max(-maxSkew, Math.min(maxSkew, v * (o.gain == null ? 0.5 : o.gain)));
      }
    }
    // Shearing about the leading edge shifts the visual center by
    // tan(skew)*h/2 — pull it back along the axis so the box stays centered.
    const recenter = anchor === 'start' && h > 0 ? -Math.tan(skew * Math.PI / 180) * h / 2 : 0;
    const css = axis === 'x'
      ? 'translate(' + (pos + recenter).toFixed(1) + 'px, 0px) skewX(' + skew.toFixed(2) + 'deg)'
      : 'translate(0px, ' + (pos + recenter).toFixed(1) + 'px) skewY(' + skew.toFixed(2) + 'deg)';
    return { pos, skew, recenter, css };
  }

  // punch(): a quick camera punch-in that settles back. Returns a scale
  // multiplier (1 = neutral). Compose with camera().
  function punch(frame: number, o?: PunchOpts): number {
    o = o || {};
    const lf = frame - (o.at || 0), amp = o.amp || 0.07;
    if (lf < 0) return 1;
    return 1 + amp * Math.min(lf / 2, 1) * Math.exp(-lf / 4.5);
  }

  // flash(): full-stage flash overlay (impact frames). Returns HTML.
  function flash(frame: number, o?: FlashOpts): string {
    o = o || {};
    const lf = frame - (o.at || 0), dur = o.dur || 3;
    if (lf < 0 || lf >= dur) return '';
    const op = (1 - lf / dur) * (o.opacity || 0.9);
    return '<div style="position:absolute;inset:0;background:' + (o.color || '#FFFFFF') +
      ';opacity:' + op.toFixed(3) + ';pointer-events:none;"></div>';
  }

  // Shared camera pose: the eased focus + zoom at a frame,
  // interpolated between keyframes (zoom in log space). camera() and
  // parallax() both consume it, so depth layers can never drift from
  // the camera move they belong to.
  function camPose(frame: number, keys: CamKey[]): { x: number; y: number; z: number } {
    let a = keys[0], b = keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i++) {
      if (frame >= keys[i].f && frame <= keys[i + 1].f) { a = keys[i]; b = keys[i + 1]; break; }
    }
    if (frame <= keys[0].f) { a = b = keys[0]; }
    if (frame >= keys[keys.length - 1].f) { a = b = keys[keys.length - 1]; }
    const span = Math.max(b.f - a.f, 1);
    const t = Easing.cubicInOut(clamp01((frame - a.f) / span));
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * t),
    };
  }

  // camera(): a virtual camera over a world wrapper. keys = [{f, x, y, z}]
  // (focus point in stage coords + zoom), eased between keyframes.
  // Returns a CSS transform for a stage-sized wrapper div.
  function camera(frame: number, keys: CamKey[], stage: StageSize): string {
    const W = stage.w, H = stage.h;
    const p = camPose(frame, keys);
    return 'translate(' + (W / 2) + 'px,' + (H / 2) + 'px) scale(' + p.z.toFixed(4) +
      ') translate(' + (-p.x).toFixed(1) + 'px,' + (-p.y).toFixed(1) + 'px)';
  }

  // parallax(): the same camera move as camera(), felt at `depth`.
  // The layer's focus is pulled toward the stage center by depth and
  // its zoom is z^depth: depth 1 reproduces camera() exactly (the
  // world plane), depth 0 never moves (the sky), and layered scenes
  // live in between — near layers travel faster than far ones.
  function parallax(frame: number, keys: CamKey[], depth: number, stage: StageSize): string {
    const W = stage.w, H = stage.h;
    const p = camPose(frame, keys);
    const x = W / 2 + (p.x - W / 2) * depth;
    const y = H / 2 + (p.y - H / 2) * depth;
    const z = Math.exp(Math.log(p.z) * depth);
    return 'translate(' + (W / 2) + 'px,' + (H / 2) + 'px) scale(' + z.toFixed(4) +
      ') translate(' + (-x).toFixed(1) + 'px,' + (-y).toFixed(1) + 'px)';
  }

  // meshBg(): an animated gradient-mesh background value (drifting blobs).
  // blobs = [{c, x, y, r, dx, dy, sp}] in % — returns a CSS background value.
  function meshBg(frame: number, o?: MeshBgOpts): string {
    o = o || {};
    const blobs = o.blobs || [
      { c: '#3B2FBF', x: 18, y: 22, r: 55, dx: 6, dy: 4, sp: 0.011 },
      { c: '#B83A8C', x: 82, y: 16, r: 48, dx: -5, dy: 6, sp: 0.009 },
      { c: '#1F7A8C', x: 62, y: 84, r: 52, dx: 4, dy: -5, sp: 0.013 },
      { c: '#0E0B26', x: 30, y: 78, r: 60, dx: -4, dy: -3, sp: 0.007 },
    ];
    const parts = blobs.map((b, i) => {
      const cx = b.x + Math.sin(frame * b.sp + i * 1.7) * b.dx;
      const cy = b.y + Math.cos(frame * b.sp * 0.9 + i * 2.3) * b.dy;
      return 'radial-gradient(circle at ' + cx.toFixed(1) + '% ' + cy.toFixed(1) + '%, ' +
        b.c + ' 0%, transparent ' + b.r + '%)';
    });
    parts.push('linear-gradient(160deg, ' + (o.base || '#14101F') + ', ' + (o.base2 || '#0B0916') + ')');
    return parts.join(', ');
  }

  // drawOn(): stroke-dasharray value that draws a path of length `len`.
  function drawOn(frame: number, o: DrawOnOpts): string {
    o = o || {};
    const lf = frame - (o.at || 0), dur = o.dur || 40;
    const p = Easing.cubicInOut(clamp01(lf / dur));
    return (o.len * p).toFixed(1) + ' ' + o.len;
  }
  // Polyline helpers for drawOn: points [[x,y],...] -> {attr, len}.
  function poly(points: Point2[]): { attr: string; len: number } {
    let len = 0;
    for (let i = 1; i < points.length; i++) {
      len += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    }
    return { attr: points.map((p) => p[0] + ',' + p[1]).join(' '), len: Math.round(len) };
  }

  // bars(): an animated bar chart (HTML). Values grow with a stagger.
  function bars(frame: number, o: BarsOpts): string {
    const max = Math.max.apply(null, o.data.map((d) => d.v));
    let s = '';
    o.data.forEach((d, i) => {
      const at = (o.at || 0) + i * (o.stagger || 5);
      const t = clamp01((frame - at) / (o.dur || 22));
      const p = 1 - Math.pow(1 - t, 3);
      const h = Math.max((d.v / max) * o.h * p, 0);
      const x = o.x + i * (o.bw + o.gap), y = o.y - h;
      s += '<div style="position:absolute;left:' + x + 'px;top:' + y.toFixed(1) + 'px;width:' + o.bw +
        'px;height:' + h.toFixed(1) + 'px;background:' + (d.c || o.color || '#FF8A4C') +
        ';border-radius:10px 10px 0 0;"></div>';
      if (t > 0.5) {
        s += '<div style="position:absolute;left:' + (x - 10) + 'px;top:' + (y - 40) + 'px;width:' + (o.bw + 20) +
          'px;text-align:center;font:800 26px sans-serif;color:' + (o.label || '#33302B') + ';">' +
          Math.round(d.v * p) + '</div>';
        s += '<div style="position:absolute;left:' + (x - 16) + 'px;top:' + (o.y + 12) + 'px;width:' + (o.bw + 32) +
          'px;text-align:center;font:600 20px sans-serif;color:' + (o.label || '#33302B') + ';opacity:.75;">' + d.k + '</div>';
      }
    });
    return s;
  }

  // scramble(): text that resolves out of a glyph pool, left to right.
  // Deterministic per frame; glyphs reshuffle every 2 frames until resolved.
  function scramble(frame: number, o: ScrambleOpts): string {
    o = o || {};
    const pool = o.chars || 'ABCDEFGHJKMNPQRSTUVWXYZ23456789#%&';
    const lf = frame - (o.at || 0);
    if (lf < 0) return '';
    const cpf = o.cpf || 3;
    let out = '';
    for (let i = 0; i < o.text.length; i++) {
      const ch = o.text[i];
      if (ch === ' ') { out += ' '; continue; }
      if (lf >= (i + 1) * cpf) out += ch;
      else out += pool[Math.floor(hash(i * 131 + Math.floor(frame / 2) * 17) * pool.length)];
    }
    return out;
  }

  // splitFlap(): airport split-flap board. Each character cycles through
  // an ordered charset starting from blank, one step per flipEvery frames,
  // and clacks into place left to right (stagger frames apart). Unlike
  // scramble() (random glyphs), the intermediate glyphs are the ordered
  // steps a mechanical board would pass through. Characters outside the
  // charset (lowercase, CJK, symbols) appear whole at their turn.
  // Before `at`, every position is blank.
  function splitFlap(frame: number, o: SplitFlapOpts): string {
    o = o || {};
    const charset = o.charset || ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const flipEvery = Math.max(1, o.flipEvery || 2);
    const stagger = o.stagger == null ? 3 : o.stagger;
    const lf = frame - (o.at || 0);
    if (lf < 0) return o.text.replace(/./g, ' ');
    let out = '';
    for (let i = 0; i < o.text.length; i++) {
      const target = o.text[i];
      if (target === ' ') { out += ' '; continue; }
      const ti = charset.indexOf(target);
      if (ti < 0) { out += lf >= i * stagger ? target : ' '; continue; }
      const steps = Math.floor(Math.max(lf - i * stagger, 0) / flipEvery);
      out += steps >= ti ? target : charset[steps];
    }
    return out;
  }

  // kenBurns(): the slow zoom + pan every still asset deserves.
  function kenBurns(frame: number, o?: KenBurnsOpts): string {
    o = o || {};
    const t = clamp01((frame - (o.at || 0)) / (o.dur || 300));
    const z = (o.from || 1) + ((o.to || 1.08) - (o.from || 1)) * t;
    const x = (o.panX || 0) * t, y = (o.panY || 0) * t;
    return 'scale(' + z.toFixed(4) + ') translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  }

  // breathe(): idle micro-motion for anything on screen a while.
  // Returns a scale multiplier around 1.
  function breathe(frame: number, o?: BreatheOpts): number {
    o = o || {};
    return 1 + (o.amp || 0.02) * Math.sin(frame * (o.speed || 0.08) + (o.phase || 0));
  }

  // fx(): the texture stack that ends the "flat AI look" — animated film
  // grain (re-seeded every 3 frames) + vignette, as overlay HTML.
  function fx(frame: number, o?: FxOpts): string {
    o = o || {};
    const jx = Math.floor(hash(Math.floor(frame / 3) * 3) * 140);
    const jy = Math.floor(hash(Math.floor(frame / 3) * 7 + 1) * 140);
    const svg = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";
    let s = '<div style="position:absolute;inset:0;background-image:' + svg +
      ';background-position:' + jx + 'px ' + jy + 'px;opacity:' + (o.grain || 0.07) +
      ';mix-blend-mode:overlay;pointer-events:none;"></div>';
    s += '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,' +
      (o.vignette || 0.28) + ') 100%);pointer-events:none;"></div>';
    return s;
  }

  // ---- Paper-cut pack (v0.6) -------------------------------------------
  // The paper world: flat fills, a hard offset shadow for paper thickness,
  // small resting rotations, puppet joints, stop-motion timing.

  // A cut-paper shape centered on (x, y). shape: 'rect' | 'circle' | 'blob'
  // (blob = irregular hand-cut edge). `thick` is the offset-shadow depth —
  // keep it consistent across a scene so the paper stock reads as one.
  function paperEl(o: PaperElOpts): string {
    const w = o.w || 120, h = o.h || 80;
    const thick = o.thick == null ? 5 : o.thick;
    const shape = o.shape || 'rect';
    let radius = shape === 'circle' ? '50%' : (o.radius == null ? 6 : o.radius) + 'px';
    if (shape === 'blob') radius = '58% 42% 55% 45% / 48% 55% 45% 52%';
    return '<div style="position:absolute;left:' + (o.x - w / 2).toFixed(1) + 'px;top:' + (o.y - h / 2).toFixed(1) +
      'px;width:' + w + 'px;height:' + h + 'px;background:' + o.color + ';border-radius:' + radius +
      ';box-shadow:' + thick + 'px ' + thick + 'px 0 ' + (o.shadow || 'rgba(59,42,28,.32)') +
      ';transform:rotate(' + (o.rot || 0) + 'deg)' + (o.scale ? ' scale(' + o.scale + ')' : '') +
      (o.opacity != null ? ';opacity:' + o.opacity : '') + (o.extra || '') + '"></div>';
  }

  // Paper-puppet joint: eased rotation between two angles, returned as a
  // CSS transform value (like wiggle). The caller positions the element so
  // its transform-origin sits on the joint. `steps` quantizes the swing for
  // stop-motion stiffness.
  function pivot(frame: number, o: PivotOpts): string {
    const dur = o.dur || 30;
    let p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(clamp01((frame - (o.at || 0)) / dur));
    if (o.steps) p = Math.floor(p * o.steps) / o.steps;
    const deg = (o.from || 0) + ((o.to || 0) - (o.from || 0)) * p;
    return 'rotate(' + deg.toFixed(2) + 'deg)';
  }

  // Stop-motion progress: eased progress snapped to N discrete levels, so
  // any motion driven by it advances in visible steps instead of gliding.
  function stepped(frame: number, o: SteppedOpts): number {
    const dur = o.dur || 30, steps = o.steps || 6;
    const raw = clamp01((frame - (o.at || 0)) / dur);
    if (raw >= 1) return 1;
    const p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(raw);
    return Math.floor(p * steps) / steps;
  }

  // Shot-on-twos frame snap: feed the result into any primitive (or a
  // whole composition) and time itself moves in steps — the cheapest
  // stop-motion feel there is. `every: 3` shoots on threes.
  function onTwos(frame: number, o?: OnTwosOpts): number {
    const every = (o && o.every) || 2;
    return frame - (frame % every);
  }

  // Whip-pan transition: lay the outgoing and incoming scenes side by side
  // on a strip of width 2W and translate the strip by `x`. The offset curve
  // is slowest at both ends and fastest mid-pan (where the cut hides), and
  // `blur` peaks there too — feed it to a CSS blur on the strip, or smear
  // the moving elements. dir: 1 pans left (incoming from the right).
  function whip(frame: number, o?: WhipOpts): WhipResult {
    o = o || {};
    const dur = o.dur || 14, dir = o.dir || 1, W = o.width || 1280;
    const raw = clamp01((frame - (o.at || 0)) / dur);
    const p = (Easing.cubicInOut)(raw);
    return {
      x: -dir * W * p + 0, // +0 normalizes -0 at the start point
      blur: Math.sin(raw * Math.PI) * (o.maxBlur == null ? 14 : o.maxBlur),
      raw, active: raw > 0 && raw < 1,
    };
  }

  // Flight along an arbitrary polyline at constant speed (arc-length
  // parameterized), with heading. pts: [[x, y], ...] — feed it a sampled
  // curve for smooth paths. Easing shapes the distance profile, so the
  // traveler neither surges on long legs nor crawls on short ones.
  // Returns {x, y, angle (deg), p, done}.
  function pathFly(frame: number, o: PathFlyOpts): PathFlyResult {
    const pts = o.pts || [];
    if (pts.length < 2) { const q = pts[0] || [0, 0]; return { x: q[0], y: q[1], angle: 0, p: 0, done: false }; }
    const raw = clamp01((frame - (o.at || 0)) / (o.dur || 90));
    const p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(raw);
    const segs: number[] = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segs.push(len); total += len;
    }
    let d = p * total;
    for (let i = 0; i < segs.length; i++) {
      const a = pts[i], b = pts[i + 1];
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
      if (d <= segs[i] || i === segs.length - 1) {
        const t = segs[i] === 0 ? 0 : Math.min(d / segs[i], 1);
        return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, angle, p, done: raw >= 1 };
      }
      d -= segs[i];
    }
    // Unreachable when pts.length >= 2 (the loop always returns); kept so
    // the function has a defined end — the original fell through to
    // undefined in the same unreachable case.
    return { x: 0, y: 0, angle: 0, p, done: raw >= 1 };
  }

  // 3D flip entrance: the element rotates in from edge-on (±`from` degrees)
  // around the X or Y axis and settles with a slight overshoot (backOut).
  // Returns a style string like fadeUp — perspective is baked into the
  // transform, so it works on any element without a prepared parent.
  function flipIn(frame: number, o?: FlipInOpts): string {
    o = o || {};
    const dur = o.dur || 22;
    const raw = clamp01((frame - (o.at || 0)) / dur);
    const from = o.from == null ? 88 : o.from;
    const p = (Easing.backOut || Easing.cubicOut)(raw);
    const deg = from * (1 - p);
    return 'transform:perspective(' + (o.perspective || 800) + 'px) rotate' + (o.axis || 'Y') +
      '(' + deg.toFixed(2) + 'deg);opacity:' + Math.min(1, raw * 3).toFixed(3) + ';';
  }

  // Odometer digit roll: every decimal column is a digit strip sliding
  // inside a clipped window, rolling forward from the `from` digit to the
  // `to` digit (plus `spin` extra full turns for flair). Columns start
  // staggered from the ones place up, so the roll settles in a leftward
  // cascade and lands perfectly aligned. Returns an HTML string.
  function counterRoll(frame: number, o?: CounterRollOpts): string {
    o = o || {};
    const from = Math.max(0, Math.round(o.from || 0));
    const to = Math.max(0, Math.round(o.to == null ? 100 : o.to));
    const size = o.size || 64;
    const digits = Math.max(String(from).length, String(to).length);
    const dur = o.dur || 45, staggerF = o.stagger == null ? 4 : o.stagger;
    const spin = o.spin == null ? 1 : o.spin;
    let cols = '';
    for (let i = 0; i < digits; i++) {
      const k = digits - 1 - i; // place from the right (0 = ones)
      const place = Math.pow(10, k);
      const sd = Math.floor(from / place) % 10;
      const ed = Math.floor(to / place) % 10;
      const delta = (ed - sd + 10) % 10 + 10 * spin;
      const rawK = clamp01((frame - (o.at || 0) - k * staggerF) / dur);
      const p = (Easing[o.fn || 'cubicOut'] || Easing.cubicOut)(rawK);
      let strip = '';
      for (let j = 0; j <= delta; j++) {
        strip += '<div style="height:' + size + 'px;line-height:' + size + 'px;">' + ((sd + j) % 10) + '</div>';
      }
      cols += '<div style="display:inline-block;width:' + (size * 0.62).toFixed(1) + 'px;height:' + size +
        'px;overflow:hidden;vertical-align:top;"><div style="transform:translateY(' +
        (-delta * p * size).toFixed(2) + 'px);">' + strip + '</div></div>';
    }
    return '<div style="display:inline-block;font:800 ' + size + 'px ' +
      (o.fontFamily || 'ui-monospace, Menlo, monospace') + ';color:' + (o.color || '#33302B') +
      ';text-align:center;">' + cols + '</div>';
  }

  // Handwriting-style stroke text: the glyph outlines draw themselves
  // at pen speed, then the fill settles in over the final stretch. The
  // glyph shapes come from the rendered font itself (SVG <text> with a
  // normalized pathLength), so any script the font covers — Latin, CJK,
  // digits — draws the same way; there is no built-in glyph set to run
  // out of. Returns an absolutely-positioned SVG string; '' before `at`.
  function drawText(frame: number, o: DrawTextOpts): string {
    o = o || {};
    const p = (Easing[o.fn || 'linear'] || Easing.linear)(clamp01((frame - (o.at || 0)) / (o.dur || 45)));
    if (p <= 0) return '';
    const size = o.size || 64;
    const fill = o.color || '#33302B';
    const fillFrom = o.fillFrom == null ? 0.65 : o.fillFrom;
    const fo = clamp01((p - fillFrom) / (1 - fillFrom));
    const esc = String(o.text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return '<svg style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;">' +
      '<text x="' + (o.x || 0) + '" y="' + (o.y || 0) + '" text-anchor="' + (o.anchor || 'middle') + '"' +
      ' font-family="' + (o.fontFamily || 'sans-serif') + '" font-size="' + size + '" font-weight="' + (o.weight || 700) + '"' +
      (o.letterSpacing ? ' letter-spacing="' + o.letterSpacing + '"' : '') +
      ' fill="' + fill + '" fill-opacity="' + fo.toFixed(3) + '"' +
      ' stroke="' + (o.stroke || fill) + '" stroke-width="' + (o.strokeWidth == null ? Math.max(1, size / 30) : o.strokeWidth) + '"' +
      ' stroke-linejoin="round" stroke-linecap="round"' +
      ' pathLength="100" stroke-dasharray="100" stroke-dashoffset="' + (100 * (1 - p)).toFixed(2) + '">' +
      esc + '</text></svg>';
  }

  // Ambient particle layer: stars / dust / snow drifting behind (or
  // over) a scene. Every particle's home, size, speed and phase come
  // from hash(seed, i), so the field is a pure function of the frame
  // and never needs state. Modes: 'float' (gentle wander — dust motes,
  // stars), 'snow' (falls, sways, wraps), 'rise' (bubbles / embers
  // climbing, wraps). `twinkle` modulates opacity per particle.
  function particleField(frame: number, o?: ParticleFieldOpts): string {
    o = o || {};
    const n = o.n || 40, w = o.w || 1280, h = o.h || 720;
    const mode = o.mode || 'float';
    const seed = o.seed || 0;
    const rMin = o.rMin == null ? 1.5 : o.rMin, rMax = o.rMax == null ? 3.5 : o.rMax;
    const baseOp = o.opacity == null ? 0.7 : o.opacity;
    const tw = o.twinkle == null ? 0.35 : o.twinkle;
    const swayBase = o.sway == null ? 14 : o.sway;
    const span = h + 20;
    let s = '';
    for (let i = 0; i < n; i++) {
      const hx = hash(i * 12.9 + seed * 7.1 + 11);
      const hy = hash(i * 78.2 + seed * 3.7 + 5);
      const hs = hash(i * 37.7 + seed * 1.9 + 23);
      const hp = hash(i * 53.3 + seed * 0.7 + 41);
      const r = rMin + hs * (rMax - rMin);
      const swayAmp = swayBase * (0.4 + hx);
      const ph = hp * Math.PI * 2;
      const swaySp = 0.008 + hs * 0.012;
      let x: number, y: number;
      if (mode === 'snow') {
        const fall = (o.speed == null ? 0.7 : o.speed) * (0.6 + hp * 0.9);
        y = ((hy * span + frame * fall) % span) - 10;
        x = hx * w + Math.sin(frame * swaySp + ph) * swayAmp;
      } else if (mode === 'rise') {
        const rise = (o.speed == null ? 0.55 : o.speed) * (0.6 + hp * 0.9);
        y = (h + 10) - ((hy * span + frame * rise) % span);
        x = hx * w + Math.sin(frame * swaySp + ph) * swayAmp;
      } else {
        x = hx * w + Math.sin(frame * swaySp + ph) * swayAmp;
        y = hy * h + Math.cos(frame * swaySp * 0.8 + ph) * swayAmp * 0.6;
      }
      const op = baseOp * (1 - tw + tw * (0.5 + 0.5 * Math.sin(frame * (0.03 + hs * 0.05) + ph)));
      s += '<div style="position:absolute;left:' + (x - r).toFixed(1) + 'px;top:' + (y - r).toFixed(1) +
        'px;width:' + (r * 2).toFixed(1) + 'px;height:' + (r * 2).toFixed(1) + 'px;border-radius:50%;background:' +
        (o.color || '#FFFFFF') + ';opacity:' + op.toFixed(3) + ';"></div>';
    }
    return s;
  }

  // noiseGlow(): boiling light — a glow that never sits still.
  // Seeded value noise drives the core's radius and brightness
  // (the flame breathes), six satellite blobs pulse on their own
  // noise channels around it, and sparkles ignite on seeded cycles
  // where the light is hottest — pop in fast, decay slow. The
  // layer composites with mix-blend-mode ('screen' by default;
  // pass 'color-dodge' for the full blow-out). Frame-pure: same
  // frame, same string. Draw it AFTER the light source.
  function noiseGlow(frame: number, o?: NoiseGlowOpts): string {
    o = o || {};
    const x = o.x == null ? 640 : o.x, y = o.y == null ? 360 : o.y;
    const r = o.r || 260;
    const color = o.color || '#FFC46B';
    const inten = o.intensity == null ? 0.85 : o.intensity;
    const boil = o.boil == null ? 1 : o.boil;
    const seed = o.seed || 0;
    const blend = o.blend || 'screen';
    const nSpark = o.sparkles == null ? 14 : o.sparkles;
    const hn = color.replace('#', '');
    const hf = hn.length === 3 ? hn.split('').map((c) => c + c).join('') : hn;
    const hnum = parseInt(hf, 16);
    const cr = (hnum >> 16) & 255, cg = (hnum >> 8) & 255, cb = hnum & 255;
    const rgba = (a: number): string => 'rgba(' + cr + ',' + cg + ',' + cb + ',' +
      Math.max(0, Math.min(1, a)).toFixed(3) + ')';
    // seeded value noise: hash knots, smoothstep interpolation
    const vn = (t: number, s: number): number => {
      const i = Math.floor(t), f = t - i;
      const u = f * f * (3 - 2 * f);
      return hash(i * 17.3 + s * 13.7 + 7) * (1 - u) + hash((i + 1) * 17.3 + s * 13.7 + 7) * u;
    };
    const t = frame * boil;
    const nR = vn(t * 0.045, seed + 1);     // radius breathing
    const nI = vn(t * 0.06 + 31, seed + 2); // brightness boil
    const coreR = r * (0.9 + 0.22 * nR);
    const coreA = inten * (0.5 + 0.3 * nI);
    let s = '<div style="position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;mix-blend-mode:' + blend + ';">';
    for (let i = 0; i < 6; i++) {
      const ha = hash(i * 29.7 + seed * 3.1 + 3);
      const hd = hash(i * 47.3 + seed * 1.7 + 19);
      const ang = ha * Math.PI * 2;
      const dist = r * (0.18 + 0.42 * hd);
      const bx = x + Math.cos(ang) * dist, by = y + Math.sin(ang) * dist * 0.82;
      const br = r * (0.22 + 0.3 * hash(i * 13.9 + seed * 5.3 + 27));
      const ba = inten * 0.34 * (0.35 + 0.65 * vn(t * 0.05 + i * 13.7, seed + 10 + i));
      s += '<div style="position:absolute;left:' + (bx - br).toFixed(1) + 'px;top:' + (by - br).toFixed(1) +
        'px;width:' + (br * 2).toFixed(1) + 'px;height:' + (br * 2).toFixed(1) + 'px;border-radius:50%;background:radial-gradient(circle,' +
        rgba(ba) + ' 0%,' + rgba(0) + ' 70%);"></div>';
    }
    s += '<div style="position:absolute;left:' + (x - coreR).toFixed(1) + 'px;top:' + (y - coreR).toFixed(1) +
      'px;width:' + (coreR * 2).toFixed(1) + 'px;height:' + (coreR * 2).toFixed(1) + 'px;border-radius:50%;background:radial-gradient(circle,' +
      rgba(coreA) + ' 0%,' + rgba(coreA * 0.45) + ' 42%,' + rgba(0) + ' 72%);"></div>';
    for (let i = 0; i < nSpark; i++) {
      const ha = hash(i * 61.7 + seed * 2.3 + 43);
      const hd = hash(i * 83.1 + seed * 4.9 + 59);
      const ang = ha * Math.PI * 2;
      const dist = r * (0.15 + 0.8 * hd);
      const sx = x + Math.cos(ang) * dist, sy = y + Math.sin(ang) * dist * 0.85;
      const L = 80 + Math.floor(hash(i * 7.9 + seed * 6.1 + 71) * 90);
      const ph = hash(i * 19.3 + seed * 8.7 + 83) * L;
      const lt = ((frame + ph) % L) / L;
      const env = lt < 0.14 ? lt / 0.14 : Math.exp(-(lt - 0.14) * 7);
      if (env < 0.03) continue;
      const sz = (5 + hash(i * 3.7 + seed * 9.3 + 97) * 9) * (0.5 + 0.5 * env);
      const op = env * (0.45 + 0.55 * nI);
      s += '<svg style="position:absolute;left:' + (sx - sz).toFixed(1) + 'px;top:' + (sy - sz).toFixed(1) +
        'px;opacity:' + op.toFixed(3) + ';" width="' + (sz * 2).toFixed(1) + '" height="' + (sz * 2).toFixed(1) +
        '" viewBox="0 0 20 20"><path d="M10 0 L12.2 7.8 L20 10 L12.2 12.2 L10 20 L7.8 12.2 L0 10 L7.8 7.8 Z" fill="' + color + '"/></svg>';
    }
    return s + '</div>';
  }

  // ---- shape morphing ------------------------------------------------
  // Every shape is a closed polygon. Both shapes are sampled at the
  // same K angles around the center (ray-cast onto the polygon, so the
  // sampled points lie exactly on the boundary), then corresponding
  // points are lerped. Angle correspondence keeps features at their
  // compass positions — a star's tip grows out of the circle's top
  // instead of swooping in from the side, which is what arc-length
  // correspondence does. All seven shapes are star-convex around their
  // center, so every ray lands exactly once. `size` = bounding radius.
  function shapeVertices(name: ShapeName, R: number): [number, number][] {
    const P = (deg: number, r: number): [number, number] => {
      const a = (deg * Math.PI) / 180;
      return [r * Math.cos(a), r * Math.sin(a)];
    };
    switch (name) {
      case 'square': return [-135, -45, 45, 135].map((d) => P(d, R));
      case 'diamond': return [-90, 0, 90, 180].map((d) => P(d, R));
      case 'triangle': return [-90, 30, 150].map((d) => P(d, R));
      case 'hexagon': return [-90, -30, 30, 90, 150, 210].map((d) => P(d, R));
      case 'star': {
        const v: [number, number][] = [];
        for (let k = 0; k < 5; k++) { v.push(P(-90 + k * 72, R)); v.push(P(-90 + 36 + k * 72, R * 0.45)); }
        return v;
      }
      case 'heart': {
        // Classic parametric heart, recentered by its bounding box and
        // scaled so the larger half-extent equals R.
        const raw: [number, number][] = [];
        for (let k = 0; k < 64; k++) {
          const t = (k / 64) * Math.PI * 2;
          const s = Math.sin(t);
          raw.push([16 * s * s * s, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]);
        }
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (const p of raw) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
        const sc = R / Math.max((x1 - x0) / 2, (y1 - y0) / 2);
        return raw.map((p): [number, number] => [(p[0] - (x0 + x1) / 2) * sc, (p[1] - (y0 + y1) / 2) * sc]);
      }
      default: { // circle
        const v: [number, number][] = [];
        for (let k = 0; k < 64; k++) v.push(P((k / 64) * 360, R));
        return v;
      }
    }
  }
  function sampleShape(verts: [number, number][], K: number, fallbackR: number): [number, number][] {
    const cross = (ax: number, ay: number, bx: number, by: number): number => ax * by - ay * bx;
    const out: [number, number][] = [];
    for (let k = 0; k < K; k++) {
      const a = -Math.PI / 2 + (k / K) * Math.PI * 2;
      const dx = Math.cos(a), dy = Math.sin(a);
      let best = -1;
      for (let i = 0; i < verts.length; i++) {
        const A = verts[i], B = verts[(i + 1) % verts.length];
        const ex = B[0] - A[0], ey = B[1] - A[1];
        const den = cross(dx, dy, ex, ey);
        if (Math.abs(den) < 1e-12) continue;
        const t = cross(A[0], A[1], ex, ey) / den;
        const u = cross(A[0], A[1], dx, dy) / den;
        if (t > 0 && u >= -1e-9 && u <= 1 + 1e-9 && t > best) best = t;
      }
      const r = best > 0 ? best : fallbackR;
      out.push([dx * r, dy * r]);
    }
    return out;
  }
  // Shape A -> B morph (circle, square, triangle, diamond, hexagon,
  // star, heart). Always renders the current interpolated shape —
  // progress clamps, so it holds `from` before `at` and `to` after.
  function morphShape(frame: number, o?: MorphShapeOpts): string {
    o = o || {};
    const names: ShapeName[] = ['circle', 'square', 'triangle', 'diamond', 'hexagon', 'star', 'heart'];
    const pick = (n?: ShapeName): ShapeName => (n && names.indexOf(n) >= 0 ? n : 'circle');
    const R = o.size || 60;
    const A = sampleShape(shapeVertices(pick(o.from), R), 72, R);
    const B = sampleShape(shapeVertices(pick(o.to), R), 72, R);
    const p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(clamp01((frame - (o.at || 0)) / (o.dur || 40)));
    const rot = ((o.rot || 0) * Math.PI) / 180;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const cx = o.x || 0, cy = o.y || 0;
    const pts: string[] = [];
    for (let k = 0; k < A.length; k++) {
      const x = A[k][0] + (B[k][0] - A[k][0]) * p;
      const y = A[k][1] + (B[k][1] - A[k][1]) * p;
      pts.push((cx + x * cr - y * sr).toFixed(1) + ',' + (cy + x * sr + y * cr).toFixed(1));
    }
    return '<svg style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;">' +
      '<polygon points="' + pts.join(' ') + '" fill="' + (o.color || '#E4572E') + '"' +
      (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="' + (o.strokeWidth == null ? 3 : o.strokeWidth) + '" stroke-linejoin="round"' : '') +
      '/></svg>';
  }

  // RGB-split glitch transition — short and tasteful by design. Inside
  // the window the content is rebuilt from horizontal slices that jump
  // sideways (jitter re-rolls every 2 frames, an on-twos stutter), with
  // two channel-isolated ghosts (SVG feColorMatrix) offset behind it.
  // A sine envelope ramps the whole thing in and out, so the first and
  // last frames are clean. Outside the window the html passes through
  // untouched. `blend` picks the ghost composite: 'screen' for dark
  // scenes, 'multiply' for light ones.
  function glitch(frame: number, o: GlitchOpts): string {
    o = o || {};
    const html = o.html || '';
    const at = o.at || 0, dur = o.dur || 18;
    if (frame < at || frame >= at + dur) return html;
    const p = (frame - at) / dur;
    const amount = (o.amount == null ? 14 : o.amount) * Math.sin(Math.PI * p);
    const slices = o.slices || 6;
    const seed = o.seed || 0;
    const q = Math.floor((frame - at) / 2);
    const id = 'gl' + at + 'x' + seed;
    let s = '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + 'r"><feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter>' +
      '<filter id="' + id + 'c"><feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter>' +
      '</defs></svg>';
    const layer = (inner: string): string => '<div style="position:absolute;inset:0;">' + inner + '</div>';
    const ghost = (fid: string, dx: number): string =>
      '<div style="position:absolute;inset:0;opacity:0.55;mix-blend-mode:' + (o.blend || 'multiply') +
      ';filter:url(#' + fid + ');transform:translateX(' + dx.toFixed(1) + 'px);">' + html + '</div>';
    s += ghost(id + 'r', -amount * 0.7) + ghost(id + 'c', amount * 0.7);
    for (let i = 0; i < slices; i++) {
      const top = (i * 100) / slices, bottom = 100 - ((i + 1) * 100) / slices;
      const roll = hash(seed * 7.3 + i * 13.7 + q * 29.1);
      const jump = hash(seed * 3.1 + i * 7.9 + q * 17.3) < 0.4 ? 0 : (roll - 0.5) * 2 * amount;
      s += '<div style="position:absolute;inset:0;clip-path:inset(' + top.toFixed(2) + '% 0 ' + bottom.toFixed(2) +
        '% 0);transform:translateX(' + jump.toFixed(1) + 'px);">' + html + '</div>';
    }
    return layer(s);
  }

  // Chromatic aberration — the Vox look's signature grade: the clean
  // content stays centred while its red and cyan channel ghosts
  // (SVG feColorMatrix isolation, the same machinery family as
  // glitch's ghosts) drift apart along `angle`, so the scene reads
  // as shot through a cheap lens. `mode:'pulse'` (default) rides a
  // sine envelope over the window — a beat-locked fringe spike that
  // is clean at both ends; `mode:'sustain'` holds a constant offset
  // with a slow breathing wobble, a permanent grade. Smooth and
  // continuous where glitch is jagged slices + re-rolled jitter:
  // no slicing, no re-roll, usable as a standing look. Outside the
  // window the html passes through untouched. `blend` picks the
  // ghost composite: 'multiply' (default) for light scenes,
  // 'screen' for dark ones. From the 2026-11-09 sweep (Chris
  // Moran's Vox breakdown; corroborated by the Remotion Motion
  // Design skill's VFX pipeline).
  function chroma(frame: number, o: ChromaOpts): string {
    o = o || ({} as ChromaOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = o.dur || 18;
    if (frame < at || frame >= at + dur) return html;
    const p = (frame - at) / dur;
    const env = o.mode === 'sustain' ? 0.8 + 0.2 * Math.sin(frame * 0.08) : Math.sin(Math.PI * p);
    const amount = (o.amount == null ? 8 : o.amount) * env;
    const rad = ((o.angle || 0) * Math.PI) / 180;
    const dx = amount * Math.cos(rad), dy = amount * Math.sin(rad);
    const seed = o.seed || 0;
    const id = 'ch' + at + 'x' + seed;
    const blend = o.blend || 'multiply';
    let s = '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + 'r"><feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter>' +
      '<filter id="' + id + 'c"><feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter>' +
      '</defs></svg>';
    const ghost = (fid: string, ox: number, oy: number): string =>
      '<div style="position:absolute;inset:0;opacity:0.55;mix-blend-mode:' + blend +
      ';filter:url(#' + fid + ');transform:translate(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px);">' + html + '</div>';
    s += ghost(id + 'r', dx, dy) + ghost(id + 'c', -dx, -dy);
    s += '<div style="position:absolute;inset:0;">' + html + '</div>';
    return '<div style="position:absolute;inset:0;">' + s + '</div>';
  }

  // Shine sweep — one band of light travelling across wrapped HTML:
  // the classic logo/card shine, a localized highlight that crosses
  // the content and leaves it untouched. The band is a linear
  // gradient (transparent edges, bright core) on an overlay div with
  // mix-blend-mode 'screen' (default), so it reads as light falling
  // across the surface; `angle` steers the travel direction in
  // degrees (0 = left→right, 90 = top→bottom), `width` is the band
  // as a fraction of the travel span, `amount` its peak opacity.
  // Progress rides `fn` (cubicInOut default) and the band starts and
  // ends fully off-stage, so the first and last frames are clean.
  // Outside the window the html passes through untouched. Distinct
  // from `flash` (a full-frame impact flash) and from `fx` (grain +
  // vignette): shine is a moving highlight, not a flash or a grade.
  // From the 2026-11-10 sweep (Remotion's effects system lists
  // `shine()` as a keyframed effect).
  function shine(frame: number, o: ShineOpts): string {
    o = o || ({} as ShineOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = o.dur || 18;
    if (frame < at || frame >= at + dur) return html;
    const p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(clamp01((frame - at) / dur));
    const w = o.width == null ? 0.3 : Math.max(0.05, o.width);
    const c = -w / 2 + p * (1 + w); // band centre, 0..1 across the span
    const amount = o.amount == null ? 0.8 : o.amount;
    const color = o.color || '#FFFFFF';
    const hn = color.replace('#', '');
    const hf = hn.length === 3 ? hn.split('').map((ch) => ch + ch).join('') : hn;
    const hnum = parseInt(hf, 16);
    const safe = isNaN(hnum) ? 0xffffff : hnum;
    const cr = (safe >> 16) & 255, cg = (safe >> 8) & 255, cb = safe & 255;
    const rgba = (a: number): string => 'rgba(' + cr + ',' + cg + ',' + cb + ',' +
      Math.max(0, Math.min(1, a)).toFixed(3) + ')';
    const gradAngle = 90 + (o.angle || 0);
    const pct = (v: number): string => (v * 100).toFixed(1) + '%';
    const grad = 'linear-gradient(' + gradAngle + 'deg,' +
      rgba(0) + ' ' + pct(c - w / 2) + ',' +
      rgba(1) + ' ' + pct(c - w / 4) + ',' +
      rgba(1) + ' ' + pct(c + w / 4) + ',' +
      rgba(0) + ' ' + pct(c + w / 2) + ')';
    return '<div style="position:absolute;inset:0;">' + html +
      '<div style="position:absolute;inset:0;background:' + grad +
      ';mix-blend-mode:' + (o.blend || 'screen') + ';opacity:' + amount.toFixed(3) +
      ';pointer-events:none;"></div></div>';
  }

  // Frosted-glass blur over wrapped HTML: the content starts behind
  // frosted glass and clears (or blurs out) over the window — a CSS
  // blur radius animated from `from` (default 12 px) to `to`
  // (default 0) on `fn` (cubicOut default: fast clear, gentle
  // settle, right for a reveal). Reverse it (from 0 to 12) and the
  // content sinks behind the glass instead. Outside the window the
  // html passes through untouched. Distinct from `whip`'s blur value
  // (a mid-pan streak blur, not a content blur) and from `smear`'s
  // motion blur (ghost copies along a path): frost blurs the content
  // itself, in place. From the 2026-11-10 sweep (Remotion's effects
  // system lists `blur()` as a keyframed effect; corroborated by
  // Magnific Move's "Focus Reveal" frosted-glass reveal).
  function frost(frame: number, o: FrostOpts): string {
    o = o || ({} as FrostOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = o.dur || 18;
    if (frame < at || frame >= at + dur) return html;
    const p = (Easing[o.fn || 'cubicOut'] || Easing.cubicOut)(clamp01((frame - at) / dur));
    const from = o.from == null ? 12 : o.from;
    const to = o.to == null ? 0 : o.to;
    const r = Math.max(0, from + (to - from) * p);
    return '<div style="position:absolute;inset:0;filter:blur(' + r.toFixed(2) + 'px);">' + html + '</div>';
  }

  // Edge boil: the hand-drawn "boiling line" wobble — the organic
  // outline movement that makes animation feel alive (AE Roughen
  // Edges + Turbulent Displace with a re-rolled random seed). An SVG
  // feTurbulence + feDisplacementMap filter displaces the wrapped
  // HTML by `amp` px on a noise field of `freq`; the turbulence
  // seed re-rolls every `step` frames on a hash step (default 4 —
  // about 8 swaps a second at 30 fps, the old-cartoon rate
  // @jejestudios quotes for line boil), so the outline shivers
  // instead of sliding smoothly. Sustained when no `dur` is given
  // (a standing hand-drawn grade); with a window the boil ramps in
  // and out over 4 frames so it never pops on or off. Outside the
  // window the html passes through untouched. Distinct from `wiggle`
  // (shakes the whole element, no outline deformation) and from
  // `smear` (motion blur, not a wobble). From the 2026-11-16 sweep
  // (Chris Moran's edge-boil tutorial), corroborated 2026-11-17 by
  // @jejestudios' line-boil breakdown, @sewellkillingstad's
  // hand-traced type boil, and the Vox hand-drawn jitter tutorial.
  function edgeBoil(frame: number, o: EdgeBoilOpts): string {
    o = o || ({} as EdgeBoilOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0;
    const windowed = o.dur != null;
    const dur = windowed ? Math.max(1, o.dur as number) : Number.POSITIVE_INFINITY;
    if (frame < at || frame >= at + dur) return html;
    const t = frame - at;
    // Window edges ramp the boil in/out over 4 frames (clamped to
    // half the window); a sustained boil runs at full amp from
    // frame 0 — the look is a texture, not an entrance.
    const ramp = windowed ? Math.min(4, dur / 2) : 0;
    const ss = (x: number): number => { x = clamp01(x); return x * x * (3 - 2 * x); };
    const env = ramp > 0 ? Math.min(ss(t / ramp), ss((dur - 1 - t) / ramp)) : 1;
    const amp = (o.amp == null ? 4 : Math.max(0, o.amp)) * env;
    const freq = o.freq == null ? 0.02 : Math.max(0.001, o.freq);
    const octaves = Math.max(1, Math.round(o.octaves == null ? 2 : o.octaves));
    const step = Math.max(1, Math.round(o.step == null ? 4 : o.step));
    const seed = o.seed || 0;
    // The turbulence seed re-rolls once per step-block on a hash
    // step, so the displacement field jumps to a new shape instead
    // of drifting — the redrawn-outline boil, not a smooth warp.
    const block = Math.floor(t / step);
    const seedVal = Math.floor(hash(seed * 131 + block * 17.3) * 997);
    const id = 'eb' + seedVal + '_' + Math.round(amp * 10) + '_' + Math.round(freq * 1000) + '_' + octaves;
    return '<div style="position:absolute;inset:0;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="-10%" y="-10%" width="120%" height="120%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="' + freq + '" numOctaves="' + octaves +
      '" seed="' + seedVal + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="' + amp.toFixed(2) +
      '" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>' +
      '<div style="position:absolute;inset:0;filter:url(#' + id + ');">' + html + '</div></div>';
  }

  // Domino topple-chain reveal: a row of standing tiles covers the
  // content and falls one after another, each tile rotating ~90°
  // around its base edge on a gravity ease (quadIn default: the fall
  // accelerates like a real domino), then fading out once flat — so
  // the wave uncovers the content as it passes. The chain is
  // contact-propagated: tile i starts `step` frames after tile i-1,
  // where step is derived so the last tile lands and fades exactly
  // at `at + dur` (keep dur >= fall + fade, or the last tile's fade
  // is cut at the window end). Before `at` the tiles stand (content
  // hidden); after `at + dur` the html passes through untouched.
  // `x/y/w/h` confines the tiles to a band (e.g. one line of type,
  // while the wrapped html keeps its stage coordinates); without
  // them the tiles cover the whole stage. Distinct from `pivot` (a
  // single joint rotation) and from `drop` (a gravity fall): the
  // chained propagation timing is the point. From the 2026-11-11
  // sweep (the "Domino Reveal" panel of @matt_penny_applied_ai's
  // "9 Claude Animation styles" reel, dominos falling to spell
  // 'PHYSICS').
  function dominoReveal(frame: number, o: DominoRevealOpts): string {
    o = o || ({} as DominoRevealOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = o.dur || 30;
    if (frame >= at + dur) return html;
    const count = Math.max(1, Math.round(o.count == null ? 8 : o.count));
    const fall = Math.max(1, o.fall == null ? 10 : o.fall);
    const fade = Math.max(0, o.fade == null ? 8 : o.fade);
    const angle = o.angle == null ? 90 : o.angle;
    const left = o.dir === 'left';
    const step = Math.max(0, (dur - fall - fade) / Math.max(1, count - 1));
    const ease = Easing[o.fn || 'quadIn'] || Easing.quadIn;
    const color = o.color || '#26221F';
    const gap = Math.max(0, o.gap || 0);
    const banded = o.w != null && o.h != null;
    const tileTop = banded ? (o.y || 0) + 'px' : '0';
    const tileH = banded ? o.h + 'px' : '100%';
    const pct = 100 / count;
    let tiles = '';
    for (let i = 0; i < count; i++) {
      const start = at + (left ? count - 1 - i : i) * step;
      const p = ease(clamp01((frame - start) / fall));
      const deg = (left ? -angle : angle) * p;
      const landed = frame - start - fall;
      const op = fade > 0 && landed > 0 ? 1 - clamp01(landed / fade) : 1;
      const z = left ? i + 1 : count - i;
      const leftStr = banded
        ? ((o.x || 0) + i * (o.w as number) / count).toFixed(1) + 'px'
        : (i * pct).toFixed(3) + '%';
      const w = banded
        ? ((o.w as number) / count - gap).toFixed(1) + 'px'
        : gap > 0 ? 'calc(' + pct.toFixed(3) + '% - ' + gap + 'px)' : pct.toFixed(3) + '%';
      tiles += '<div style="position:absolute;left:' + leftStr + ';top:' + tileTop + ';width:' + w +
        ';height:' + tileH + ';background:' + color +
        ';transform-origin:' + (left ? '0% 100%' : '100% 100%') +
        ';transform:rotate(' + deg.toFixed(2) + 'deg);opacity:' + op.toFixed(3) +
        ';z-index:' + z + ';"></div>';
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;">' + html + tiles + '</div>';
  }

  // Iris reveal: the wrapped content is clipped to a circle centred
  // at (x, y) whose radius animates 0 → the farthest stage corner,
  // so the scene arrives through an opening camera iris. `mode`
  // picks the direction of travel: 'open' (default) reveals,
  // 'close' sinks the content into a dot and vanishes it, 'blink'
  // closes, holds as a dot for `hold` frames, then reopens — the
  // cartoon "that's all folks" beat. `feather` softens the rim: 0
  // uses a hard clip-path circle, > 0 a mask radial-gradient with a
  // `feather`-px falloff band. The radius is eased on `fn` (cubicOut
  // opening, cubicIn closing, cubicInOut for the blink halves unless
  // overridden). Before `at` an opening iris shows nothing and a
  // closing/blinking one shows the content untouched; after `at + dur`
  // the open iris passes the html through and the close iris returns
  // ''. Distinct from `portalWipe` (a two-scene transition: an opaque
  // disc blooms, swallows the outgoing scene, holds, then contracts
  // to reveal the scene drawn underneath) and from `wipeReveal` /
  // `maskReveal` (linear / flat covers, no aperture). From the
  // 2026-11-13 sweep (Remotion @remotion/transitions `iris()`,
  // corroborated by Motion.dev curtains `iris()` and Remocn's
  // `iris-wipe`).
  function iris(frame: number, o: IrisOpts): string {
    o = o || ({} as IrisOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const mode = o.mode || 'open';
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x == null ? w / 2 : o.x, y = o.y == null ? h / 2 : o.y;
    if (frame < at) return mode === 'open' ? '' : html;
    if (frame >= at + dur) return mode === 'close' ? '' : html;
    // Farthest-corner radius: the circle must cover the whole stage
    // whichever corner the origin sits nearest.
    const maxR = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.02;
    const defaultFn: EasingName = mode === 'close' ? 'cubicIn' : mode === 'blink' ? 'cubicInOut' : 'cubicOut';
    const ease = Easing[o.fn || defaultFn] || Easing.cubicOut;
    let r: number;
    if (mode === 'blink') {
      const hold = Math.max(0, Math.min(o.hold == null ? Math.round(dur * 0.2) : o.hold, dur - 2));
      const half = (dur - hold) / 2;
      const t = frame - at;
      const dot = Math.max(0, o.dot == null ? 8 : o.dot);
      if (t < half) r = maxR * (1 - ease(clamp01(t / half)));
      else if (t < half + hold) r = dot;
      else r = maxR * ease(clamp01((t - half - hold) / half));
    } else if (mode === 'close') {
      r = maxR * (1 - ease(clamp01((frame - at) / dur)));
    } else {
      r = maxR * ease(clamp01((frame - at) / dur));
    }
    if (r <= 0) return '';
    const feather = Math.max(0, o.feather || 0);
    const cx = x.toFixed(1), cy = y.toFixed(1), rr = r.toFixed(1);
    let clip: string;
    if (feather <= 0) {
      clip = 'clip-path:circle(' + rr + 'px at ' + cx + 'px ' + cy + 'px);';
    } else {
      const inner = Math.max(0, r - feather).toFixed(1);
      const g = 'radial-gradient(circle ' + rr + 'px at ' + cx + 'px ' + cy + 'px,#000 0,#000 ' + inner + 'px,transparent ' + rr + 'px)';
      clip = '-webkit-mask-image:' + g + ';mask-image:' + g + ';';
    }
    return '<div style="position:absolute;inset:0;' + clip + '">' + html + '</div>';
  }

  // Clock wipe: the wrapped content is revealed as a pie sector
  // sweeping 0 → 360° around (x, y), like a clock hand — the angular
  // counterpart to `iris` (radial) and `wipeReveal` (linear). The
  // sector is a conic-gradient mask, so the edge is one straight
  // radial line from the origin and the sweep needs no path math:
  // CSS conic angles start at 12 o'clock and grow clockwise, which
  // is exactly the clock-hand reading. `mode:'close'` runs the hand
  // backwards (360 → 0, the content winds away); `dir:'ccw'` sweeps
  // counter-clockwise; `start` moves the hand's 12-o'clock home
  // (degrees, 0 = top). The sweep eases on `fn` (cubicOut opening,
  // cubicIn closing unless overridden). Before `at` an opening wipe
  // shows nothing and a closing one shows the content untouched;
  // after `at + dur` the open wipe passes the html through and the
  // close wipe returns ''. Distinct from `iris` (a growing circle,
  // no direction of travel) and from `wipeReveal` (a straight edge,
  // no pivot). From the 2026-11-14 sweep (Remotion
  // @remotion/transitions `clockWipe()` — "Reveal the new scene in
  // a circular movement").
  function clockWipe(frame: number, o: ClockWipeOpts): string {
    o = o || ({} as ClockWipeOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const mode = o.mode || 'open';
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x == null ? w / 2 : o.x, y = o.y == null ? h / 2 : o.y;
    if (frame < at) return mode === 'open' ? '' : html;
    if (frame >= at + dur) return mode === 'close' ? '' : html;
    const defaultFn: EasingName = mode === 'close' ? 'cubicIn' : 'cubicOut';
    const ease = Easing[o.fn || defaultFn] || Easing.cubicOut;
    const p = ease(clamp01((frame - at) / dur));
    const sweep = mode === 'close' ? 360 * (1 - p) : 360 * p;
    if (sweep <= 0) return '';
    if (sweep >= 360) return html;
    const start = o.start == null ? 0 : o.start;
    // Clockwise: the sector runs [start, start + sweep]. Counter-
    // clockwise: the same sweep measured backwards, [start - sweep,
    // start] — expressed as a clockwise gradient starting lower.
    const from = o.dir === 'ccw' ? start - sweep : start;
    const g = 'conic-gradient(from ' + from.toFixed(2) + 'deg at ' + x.toFixed(1) + 'px ' + y.toFixed(1) +
      'px,#000 0deg,#000 ' + sweep.toFixed(2) + 'deg,transparent ' + sweep.toFixed(2) + 'deg)';
    return '<div style="position:absolute;inset:0;-webkit-mask-image:' + g + ';mask-image:' + g + ';">' + html + '</div>';
  }

  // tvOff — CRT power-off/on: the picture squashes vertically into a
  // glowing horizontal line at (x, y), the line pinches horizontally
  // into a phosphor dot, and the frame dies to black; `mode:'on'`
  // runs it backwards (dot → line → full picture, the CRT turn-on).
  // Two phases split at `split` (default 0.6) of `dur`: phase 1 is
  // the vertical move (collapse off / growth on), phase 2 the
  // horizontal one (pinch off / widen on), so the collapse order is
  // tall → line → dot and the turn-on is its exact mirror. A glow
  // line div rides the collapse — its opacity ramps in as the picture
  // reaches the line, then it pinches with the picture and winks out
  // in the last quarter of the pinch, so the death is a dot that
  // fades, not a snap. Before `at` an 'off' tvOff shows the content
  // untouched and an 'on' one shows nothing; after `at + dur` the
  // 'off' returns '' (draw black behind it) and the 'on' passes the
  // html through. Distinct from `iris` (a growing circle, no
  // line/dot phases, no glow) and from `wipeReveal` (a mask sweep,
  // no squash). From the 2026-11-19 sweep (Remocn's "TV Power
  // Off" — "the picture collapses into a glowing line, pinches to a
  // phosphor dot, and the frame is left dead black").
  function tvOff(frame: number, o: TvOffOpts): string {
    o = o || ({} as TvOffOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const mode = o.mode || 'off';
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x == null ? w / 2 : o.x, y = o.y == null ? h / 2 : o.y;
    if (frame < at) return mode === 'off' ? html : '';
    if (frame >= at + dur) return mode === 'off' ? '' : html;
    const split = Math.min(0.9, Math.max(0.1, o.split == null ? 0.6 : o.split));
    const lineH = Math.max(1, o.line == null ? 2 : o.line);
    const glow = o.glow || '#FFFFFF';
    const defaultFn: EasingName = mode === 'off' ? 'cubicIn' : 'cubicOut';
    const ease = Easing[o.fn || defaultFn] || Easing.cubicIn;
    const t = (frame - at) / dur;
    const p1 = clamp01(t / split);
    const p2 = clamp01((t - split) / (1 - split));
    let sy: number, sx: number, glowOp: number;
    if (mode === 'off') {
      sy = 1 - ease(p1) * (1 - lineH / h);
      sx = 1 - ease(p2);
      glowOp = p2 <= 0 ? clamp01((p1 - 0.7) / 0.3) : 1 - clamp01((p2 - 0.75) / 0.25);
    } else {
      sx = ease(p1);
      sy = lineH / h + (1 - lineH / h) * ease(p2);
      glowOp = p2 <= 0 ? 1 - 0.5 * ease(p1) : 0.5 * (1 - ease(p2));
    }
    const origin = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
    const wrap = '<div style="position:absolute;inset:0;transform-origin:' + origin +
      ';transform:scaleX(' + sx.toFixed(4) + ') scaleY(' + sy.toFixed(4) + ');">' + html + '</div>';
    const line = '<div style="position:absolute;left:0;top:' + (y - lineH / 2).toFixed(1) +
      'px;width:100%;height:' + lineH.toFixed(1) + 'px;background:' + glow +
      ';box-shadow:0 0 12px 2px ' + glow + ';transform-origin:' + x.toFixed(1) + 'px 50%;' +
      'transform:scaleX(' + sx.toFixed(4) + ');opacity:' + glowOp.toFixed(3) + ';"></div>';
    return wrap + line;
  }

  // venetianBlinds — the classic blinds transition: the frame is cut
  // into `slats` equal horizontal bands and every slat wipes at the
  // same moment to reveal the content beneath, so the scene arrives
  // in N simultaneous strips instead of behind one edge. Each slat
  // is a cropped window of the html (the mosaic crop trick: an inner
  // div offset back to stage origin inside an overflow-hidden band),
  // and the wipe inside the slat is a clip-path inset — 'center'
  // (default) opens from the slat's middle line outward, 'down'
  // grows from the top edge, 'up' from the bottom edge. `mode:'out'`
  // closes the slats over the content instead. `feather` softens
  // each slat's wipe edge with a mask gradient (the iris feather
  // pattern); the stops are clamped so a feather wider than the
  // visible band degrades to a soft peak, never an inverted gradient.
  // The wipe eases on `fn` (cubicOut opening, cubicIn closing unless
  // overridden). Before `at` an 'in' blinds shows nothing and an
  // 'out' one shows the content untouched; after `at + dur` the 'in'
  // passes the html through and the 'out' returns ''. Distinct from
  // `sliceWave` (a travelling wave displaces strips — the strips move,
  // nothing is revealed) and from `wipeReveal` (one edge, not N
  // slats). From the 2026-11-19 sweep (Remotion @remotion/effects
  // `venetianBlinds`, Lumit docs — "The frame is cut into slats of
  // equal width and every slat begins wiping at the same moment").
  function venetianBlinds(frame: number, o: VenetianBlindsOpts): string {
    o = o || ({} as VenetianBlindsOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const mode = o.mode || 'in';
    const x = o.x || 0, y = o.y || 0;
    const w = o.w || 1280, h = o.h || 720;
    const slats = Math.max(1, Math.round(o.slats == null ? 8 : o.slats));
    if (frame < at) return mode === 'in' ? '' : html;
    if (frame >= at + dur) return mode === 'out' ? '' : html;
    const defaultFn: EasingName = mode === 'out' ? 'cubicIn' : 'cubicOut';
    const ease = Easing[o.fn || defaultFn] || Easing.cubicOut;
    let p = ease(clamp01((frame - at) / dur));
    if (mode === 'out') p = 1 - p;
    if (p <= 0) return '';
    if (p >= 1) return html;
    const dir = o.dir || 'center';
    const feather = Math.max(0, o.feather || 0);
    const slatH = h / slats;
    let out = '';
    for (let i = 0; i < slats; i++) {
      const top = y + i * slatH;
      // Visible interval inside this slat, in px from its top edge.
      let v0: number, v1: number;
      if (dir === 'down') { v0 = 0; v1 = p * slatH; }
      else if (dir === 'up') { v0 = (1 - p) * slatH; v1 = slatH; }
      else { v0 = slatH / 2 - p * slatH / 2; v1 = slatH / 2 + p * slatH / 2; }
      let clip: string;
      if (feather <= 0) {
        clip = 'clip-path:inset(' + v0.toFixed(1) + 'px 0px ' + (slatH - v1).toFixed(1) + 'px 0px);';
      } else {
        const lo = Math.min(v0 + feather, v1);
        const hi = Math.max(v1 - feather, v0);
        const a = Math.min(lo, hi), b = Math.max(lo, hi);
        const g = 'linear-gradient(to bottom,transparent 0px,transparent ' + v0.toFixed(1) +
          'px,#000 ' + a.toFixed(1) + 'px,#000 ' + b.toFixed(1) + 'px,transparent ' +
          v1.toFixed(1) + 'px,transparent 100%)';
        clip = '-webkit-mask-image:' + g + ';mask-image:' + g + ';';
      }
      out += '<div style="position:absolute;left:' + x.toFixed(1) + 'px;top:' + top.toFixed(1) +
        'px;width:' + w.toFixed(1) + 'px;height:' + slatH.toFixed(1) + 'px;overflow:hidden;' + clip + '">' +
        '<div style="position:absolute;left:' + (-x).toFixed(1) + 'px;top:' + (-top).toFixed(1) +
        'px;width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;">' + html + '</div></div>';
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;">' + out + '</div>';
  }

  // swipeCover — a solid band sweeps across the frame, covering
  // scene A and revealing scene B behind it: the Swipe Transition
  // (#5) of @ginyboi's "top 5 transitions for motion designers"
  // (an object swipes across the camera to cover and reveal the
  // next scene). The band travels the stage on `fn` (cubicInOut
  // default) over [at, at + dur]: scene A is clipped to the
  // not-yet-swept side, scene B to the swept side, so the swap
  // happens under the band and the frame is never half-empty. With
  // the default `band` (the stage width/height) the band covers the
  // whole stage exactly at the midpoint — the canonical object
  // swipe; a smaller band is a travelling stripe with both scenes
  // visible at once. `color` (default '#101014') is the band — it
  // must contrast with both scenes or the midpoint reads as nothing
  // (the portalWipe lesson). Before `at` it returns `htmlA`
  // untouched; after `at + dur` it returns `htmlB`; omit `htmlB`
  // and the band sweeps over A and A returns; omit `htmlA` and B
  // is revealed from black. Frame-pure — the band position is a
  // pure function of the frame, no assets, no state.
  function swipeCover(frame: number, o: SwipeCoverOpts): string {
    o = o || ({} as SwipeCoverOpts);
    const htmlA = o.htmlA || '', htmlB = o.htmlB || '';
    if (!htmlA && !htmlB) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    if (frame < at) return htmlA;
    if (frame >= at + dur) return htmlB || htmlA;
    const ease = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const p = ease(clamp01((frame - at) / dur));
    const dir = o.dir || 'right';
    const vertical = dir === 'down' || dir === 'up';
    const span = vertical ? h : w;
    const band = Math.max(1, o.band == null ? span : o.band);
    // Band's near edge (the edge on the entry side): travels
    // -band -> span, so the band is fully off-stage at both ends
    // and exactly covers the stage at p = 0.5 when band = span.
    // 'right'/'down' travel forward; 'left'/'up' travel backward.
    const forward = dir === 'right' || dir === 'down';
    const pos = forward ? -band + p * (span + band) : span - p * (span + band);
    const color = o.color || '#101014';
    const clampSpan = (v: number): number => Math.max(0, Math.min(span, v));
    let aClip: string, bClip: string, panel: string;
    if (!vertical) {
      // 'right': B lives left of the band (x < pos), A right of it
      // (x > pos + band). 'left' is the mirror.
      if (forward) {
        bClip = 'clip-path:inset(0px ' + (w - clampSpan(pos)).toFixed(1) + 'px 0px 0px);';
        aClip = 'clip-path:inset(0px 0px 0px ' + clampSpan(pos + band).toFixed(1) + 'px);';
      } else {
        bClip = 'clip-path:inset(0px 0px 0px ' + clampSpan(pos + band).toFixed(1) + 'px);';
        aClip = 'clip-path:inset(0px ' + (w - clampSpan(pos)).toFixed(1) + 'px 0px 0px);';
      }
      panel = '<div style="position:absolute;left:' + pos.toFixed(1) + 'px;top:0px;width:' +
        band.toFixed(1) + 'px;height:100%;background:' + color + ';"></div>';
    } else {
      // 'down': B lives above the band (y < pos), A below it
      // (y > pos + band). 'up' is the mirror.
      if (forward) {
        bClip = 'clip-path:inset(0px 0px ' + (h - clampSpan(pos)).toFixed(1) + 'px 0px);';
        aClip = 'clip-path:inset(' + clampSpan(pos + band).toFixed(1) + 'px 0px 0px 0px);';
      } else {
        bClip = 'clip-path:inset(' + clampSpan(pos + band).toFixed(1) + 'px 0px 0px 0px);';
        aClip = 'clip-path:inset(0px 0px ' + (h - clampSpan(pos)).toFixed(1) + 'px 0px);';
      }
      panel = '<div style="position:absolute;left:0px;top:' + pos.toFixed(1) + 'px;width:100%;height:' +
        band.toFixed(1) + 'px;background:' + color + ';"></div>';
    }
    const layerA = '<div style="position:absolute;inset:0;' + aClip + '">' + htmlA + '</div>';
    const layerB = '<div style="position:absolute;inset:0;' + bClip + '">' + htmlB + '</div>';
    return '<div style="position:absolute;inset:0;overflow:hidden;">' + layerA + layerB + panel + '</div>';
  }

  // shatter — the wrapped content breaks into tiles that fling
  // outward from a force centre with rotation under gravity and
  // fade, so a title or a whole scene bursts apart and is gone by
  // `at + dur` (draw black or the next scene behind it). Before
  // `at` the html passes through untouched. Each tile is a cropped
  // window of the html (the mosaic crop trick: an inner div offset
  // back to stage origin inside an overflow-hidden tile), launched
  // at a hash-staggered moment inside the first 35% of the window
  // so the break reads as one impact. The flight eases on `fn`
  // (cubicOut default) and gravity adds a t^2 fall, so tiles arc;
  // each tile spins on its own hash angle and fades over the last
  // 30% of its flight. Negative `strength` implodes: tiles fly
  // toward the force centre instead of away from it. Distinct from
  // `mosaic` (tiles flip in place to scene B, no flight) and from
  // `pixelDissolve` (cells flip away, no flight, no gravity).
  // From the 2026-11-19 sweep (Remotion v4.0.539 `shatter`,
  // https://www.thereelstack.com/lab/remotion-shatter-curves-hyperframes-gif-export-windows
  // — bricks / glass / hexagon / square / triangle patterns,
  // pattern origin and force centre separate).
  function shatter(frame: number, o: ShatterOpts): string {
    o = o || ({} as ShatterOpts);
    const html = o.html || '';
    if (!html) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 40);
    const seed = o.seed || 1;
    const x = o.x || 0, y = o.y || 0;
    const w = o.w || 1280, h = o.h || 720;
    const cols = Math.max(1, Math.round(o.cols == null ? 12 : o.cols));
    const rows = Math.max(1, Math.round(o.rows == null ? 8 : o.rows));
    const strength = o.strength == null ? 260 : o.strength;
    const gravity = o.gravity == null ? 240 : o.gravity;
    const fx = o.fx == null ? x + w / 2 : o.fx;
    const fy = o.fy == null ? y + h / 2 : o.fy;
    const pattern = o.pattern || 'square';
    if (frame < at) return html;
    if (frame >= at + dur) return '';
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const cw = w / cols, ch = h / rows;
    const sgn = strength < 0 ? -1 : 1;
    const mag = Math.abs(strength);
    let out = '';
    // One tile = one cropped window of the html. `idx` is the
    // tile's hash index (triangle cells count double).
    const tile = (tx: number, ty: number, idx: number, clip: string): void => {
      const cx = tx + cw / 2, cy = ty + ch / 2;
      const launch = at + hash(seed * 57 + idx * 3.7) * dur * 0.35;
      const t = clamp01((frame - launch) / (at + dur - launch));
      const e = ease(t);
      let dx = cx - fx, dy = cy - fy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 0.5) {
        const a = hash(seed * 91 + idx * 2.9) * Math.PI * 2;
        dx = Math.cos(a); dy = Math.sin(a);
      } else { dx /= dist; dy /= dist; }
      const ox = sgn * dx * mag * e;
      const oy = sgn * dy * mag * e + gravity * t * t;
      const spin = (hash(seed * 31 + idx * 5.3) - 0.5) * 360;
      const rot = spin * e;
      const op = 1 - clamp01((t - 0.7) / 0.3);
      out += '<div style="position:absolute;left:' + tx.toFixed(1) + 'px;top:' + ty.toFixed(1) +
        'px;width:' + cw.toFixed(1) + 'px;height:' + ch.toFixed(1) + 'px;overflow:hidden;' + clip +
        'transform:translate(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px) rotate(' + rot.toFixed(1) +
        'deg);opacity:' + op.toFixed(3) + ';">' +
        '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' + (-tx).toFixed(1) +
        'px;top:' + (-ty).toFixed(1) + 'px;">' + html + '</div></div>';
    };
    for (let r = 0; r < rows; r++) {
      const ty = y + r * ch;
      if (pattern === 'bricks' && r % 2 === 1) {
        for (let c = 0; c <= cols; c++) {
          tile(x + c * cw - cw / 2, ty, r * cols + c, '');
        }
      } else if (pattern === 'triangle') {
        for (let c = 0; c < cols; c++) {
          const tx = x + c * cw;
          const i = (r * cols + c) * 2;
          tile(tx, ty, i, 'clip-path:polygon(0 0,100% 0,0 100%);');
          tile(tx, ty, i + 1, 'clip-path:polygon(100% 0,100% 100%,0 100%);');
        }
      } else {
        for (let c = 0; c < cols; c++) {
          tile(x + c * cw, ty, r * cols + c, '');
        }
      }
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;">' + out + '</div>';
  }

  // flicker — neon-sign flicker-on: the content stutters on/off on a
  // hash pattern with a decaying off-probability, then settles on
  // with a glow. `mode:'on'` (default) is the startup: the sign
  // flashes on in brief blips that lengthen as the off-probability
  // decays quadratically over `dur`, then burns solid. `mode:
  // 'sustain'` is the broken neon — the stutter never settles
  // (starts at `at`, `dur` ignored). `mode:'pulse'` breathes the
  // glow on a |sin| envelope with period `rate` (the ALARM register,
  // default 60 frames ≈ 2 s) and `mode:'blink'` toggles on a square
  // wave with period `rate` (default 12 frames, 6 on / 6 off); both
  // are sustained and ignore `at`/`dur`. The halo is two stacked
  // drop-shadows — a tight hot core and a wide soft halo, the
  // @aniakubow layering — scaled by `amount` and by the current
  // brightness, so a dim sign casts no light; `dim` leaves the faint
  // tube visible when the sign is off (the Figma OPEN sign's Off
  // State). On-frames inside the stutter still wobble a little (the
  // wiggle(2, 50) SMOOTH register) instead of sitting at flat 1.
  // Distinct from `flash` (one full-frame impact flash) and from
  // `glitch` (slices + RGB split). From the 2026-11-19 sweep
  // (@shyamx.mov's flicker-glow text, corroborated by the neon
  // signboard reveal and @rize.style_'s neon line-trace logo
  // reveal), re-corroborated 2026-11-22 by @rexadewa's six AE
  // opacity expressions (SMOOTH / BROKEN NEON / GLITCHY /
  // CANDLELIGHT / ALARM / BLINKING).
  function flicker(frame: number, o: FlickerOpts): string {
    o = o || ({} as FlickerOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'on';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const seed = o.seed == null ? 1 : o.seed;
    const step = Math.max(1, Math.round(o.step == null ? 2 : o.step));
    const dim = Math.min(1, Math.max(0, o.dim == null ? 0 : o.dim));
    const amount = Math.max(0, o.amount == null ? 1 : o.amount);
    const glow = o.glow || '#FF2E88';
    const halo = (b: number): string => {
      if (b <= 0 || amount <= 0) return '';
      return 'filter:drop-shadow(0 0 ' + (10 * amount * b).toFixed(1) + 'px ' + glow +
        ') drop-shadow(0 0 ' + (34 * amount * b).toFixed(1) + 'px ' + glow + ');';
    };
    const wrap = (op: number, b: number): string =>
      '<div style="position:absolute;inset:0;opacity:' + op.toFixed(3) + ';' + halo(b) + '">' + html + '</div>';
    const off = (): string => (dim <= 0 ? '' : wrap(dim, 0));
    if (mode === 'pulse') {
      const rate = Math.max(2, Math.round(o.rate == null ? 60 : o.rate));
      const env = Math.abs(Math.sin(Math.PI * (frame % rate) / rate));
      return wrap(dim + (1 - dim) * (0.25 + 0.75 * env), env);
    }
    if (mode === 'blink') {
      const rate = Math.max(2, Math.round(o.rate == null ? 12 : o.rate));
      const half = Math.max(1, Math.round(rate / 2));
      return Math.floor((frame + seed) / half) % 2 === 0 ? wrap(1, 1) : off();
    }
    if (frame < at) return off();
    if (mode === 'on' && frame >= at + dur) return wrap(1, 1);
    const slot = Math.floor((frame - at) / step);
    const roll = hash(seed * 131 + slot * 17.3);
    const pOff = mode === 'sustain'
      ? 0.35
      : 0.85 * Math.pow(1 - clamp01((frame - at) / dur), 2);
    if (roll <= pOff) return off();
    const wob = 0.85 + 0.15 * hash(seed * 733 + slot * 5.1);
    return wrap(wob, wob);
  }

  // echo — AE Echo-style ghost stack: the wrapped content is repeated
  // as N copies at fixed offsets along `angle`, each fainter than the
  // last (opacity decay^i), so the content trails ghosts behind it
  // like the Echo effect's time-offset copies — the retro-typography
  // look of @asyaleksee's Echo + Displacement Map breakdown (the
  // Displacement Map half is pixel-based and stays out of scope).
  // `mode:'in'` (default) stretches the train out from the content
  // over the window, eased on `fn` (cubicOut default): before `at`
  // the html passes through untouched, after `at + dur` the full
  // train stands. `mode:'out'` is the mirror — the full train stands
  // before `at` and collapses back into the content, so after the
  // window the html is clean again. `mode:'sustain'` holds the full
  // train permanently (`at`/`dur` ignored). The original is drawn
  // last, on top, at full opacity; the ghosts are copies of the same
  // html at i·step px along the angle. Distinct from `trail` (ghosts
  // at earlier frames along a motion path — echo needs no motion at
  // all), from `smear` (velocity ghosts) and from `chroma` (RGB
  // channel ghosts). From the 2026-11-23 sweep.
  function echo(frame: number, o: EchoOpts): string {
    o = o || ({} as EchoOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const n = Math.max(0, Math.round(o.echoes == null ? 8 : o.echoes));
    if (n === 0) return html;
    const step = Math.max(0, o.step == null ? 12 : o.step);
    const angle = ((o.angle == null ? 0 : o.angle) * Math.PI) / 180;
    const decay = Math.min(1, Math.max(0, o.decay == null ? 0.8 : o.decay));
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let len: number;
    if (mode === 'sustain') {
      len = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      len = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame <= at) return html;
      len = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (len <= 0) return html;
    const dx = Math.cos(angle), dy = Math.sin(angle);
    let out = '<div style="position:absolute;inset:0;">';
    for (let i = n; i >= 1; i--) {
      const dist = i * step * len;
      out += '<div style="position:absolute;inset:0;transform:translate(' +
        (dx * dist).toFixed(2) + 'px,' + (dy * dist).toFixed(2) + 'px);opacity:' +
        Math.pow(decay, i).toFixed(3) + ';">' + html + '</div>';
    }
    out += '<div style="position:absolute;inset:0;">' + html + '</div></div>';
    return out;
  }

  // --- fisheye support: a pure-TS PNG encoder (RGB8, filter 0 per
  // row, DEFLATE stored blocks — no compression, no dependencies, so
  // it runs identically in Node tests and in the browser player) and
  // a base64 encoder, used to build the radial displacement map as a
  // data-URI PNG for an SVG feDisplacementMap. The map is a function
  // of the lens geometry only — never of the frame — so it is cached
  // per geometry key; the animation rides the filter's `scale`.
  const FISHEYE_CRC_TABLE: number[] = (function (): number[] {
    const t: number[] = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t.push(c >>> 0);
    }
    return t;
  })();
  function fisheyeCrc32(bytes: number[]): number {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = FISHEYE_CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function fisheyeAdler32(bytes: number[]): number {
    let a = 1, b = 0;
    for (let i = 0; i < bytes.length; i++) { a = (a + bytes[i]) % 65521; b = (b + a) % 65521; }
    return ((b << 16) | a) >>> 0;
  }
  function fisheyeU32be(n: number): number[] {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  }
  function fisheyePngChunk(type: string, data: number[]): number[] {
    const td: number[] = [];
    for (let i = 0; i < 4; i++) td.push(type.charCodeAt(i));
    for (let i = 0; i < data.length; i++) td.push(data[i]);
    return fisheyeU32be(data.length).concat(td, fisheyeU32be(fisheyeCrc32(td)));
  }
  function fisheyePng(w: number, h: number, rgb: number[]): number[] {
    const raw: number[] = [];
    for (let y = 0; y < h; y++) {
      raw.push(0);
      for (let i = 0; i < w * 3; i++) raw.push(rgb[y * w * 3 + i]);
    }
    const z: number[] = [0x78, 0x01];
    let off = 0;
    while (off < raw.length) {
      const n = Math.min(65535, raw.length - off);
      const last = off + n >= raw.length ? 1 : 0;
      z.push(last, n & 255, (n >>> 8) & 255, (~n) & 255, ((~n) >>> 8) & 255);
      for (let i = 0; i < n; i++) z.push(raw[off + i]);
      off += n;
    }
    const ad = fisheyeAdler32(raw);
    z.push((ad >>> 24) & 255, (ad >>> 16) & 255, (ad >>> 8) & 255, ad & 255);
    const ihdr: number[] = fisheyeU32be(w).concat(fisheyeU32be(h), [8, 2, 0, 0, 0]);
    return [137, 80, 78, 71, 13, 10, 26, 10]
      .concat(fisheyePngChunk('IHDR', ihdr), fisheyePngChunk('IDAT', z), fisheyePngChunk('IEND', []));
  }
  function fisheyeB64(bytes: number[]): string {
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let s = '';
    for (let i = 0; i < bytes.length; i += 3) {
      const a = bytes[i], b = i + 1 < bytes.length ? bytes[i + 1] : 0, c = i + 2 < bytes.length ? bytes[i + 2] : 0;
      s += A[a >> 2] + A[((a & 3) << 4) | (b >> 4)] +
        (i + 1 < bytes.length ? A[((b & 15) << 2) | (c >> 6)] : '=') +
        (i + 2 < bytes.length ? A[c & 63] : '=');
    }
    return s;
  }
  // Displacement-map cache: one entry per lens geometry (the map
  // never depends on the frame). `uri` is the data-URI PNG, `s0` the
  // reference scale — feDisplacementMap scale = amount · s0.
  const fisheyeMapCache: { [key: string]: { uri: string; s0: number } } = {};
  function fisheyeMap(w: number, h: number, cx: number, cy: number, R: number, strength: number): { uri: string; s0: number } {
    const mw = Math.min(320, Math.max(8, Math.round(w / 8)));
    const mh = Math.min(320, Math.max(8, Math.round(h / 8)));
    const key = w + '|' + h + '|' + cx.toFixed(1) + '|' + cy.toFixed(1) + '|' + R.toFixed(1) + '|' + strength.toFixed(3);
    const hit = fisheyeMapCache[key];
    if (hit) return hit;
    // Per-pixel displacement: output pixel at radius r samples the
    // source at r·(1 − a·(1−u)²), u = (r/R)² — the squared falloff
    // keeps the bend smooth at r = R (value and slope both 0 there),
    // and outside R the displacement is exactly 0. The vector is
    // (dx, dy) · s with s = −a·(1−u)², so the map channels encode
    // the signed x/y displacement directly.
    const dxs: number[] = [], dys: number[] = [];
    let maxComp = 0;
    for (let my = 0; my < mh; my++) {
      for (let mx = 0; mx < mw; mx++) {
        const x = (mx + 0.5) * (w / mw), y = (my + 0.5) * (h / mh);
        const dx = x - cx, dy = y - cy;
        const r = Math.sqrt(dx * dx + dy * dy);
        let sx = 0, sy = 0;
        if (r > 0 && r < R) {
          const u = (r / R) * (r / R);
          const s = -strength * (1 - u) * (1 - u);
          sx = dx * s; sy = dy * s;
        }
        dxs.push(sx); dys.push(sy);
        maxComp = Math.max(maxComp, Math.abs(sx), Math.abs(sy));
      }
    }
    // s0 is the scale that expresses the full-strength map: channel
    // values are d/s0 + 0.5, so |d| ≤ s0/2 never clips. Guard the
    // strength-0 map (maxComp 0) with s0 = 1.
    const s0 = maxComp > 0 ? 2 * maxComp : 1;
    const rgb: number[] = [];
    for (let i = 0; i < mw * mh; i++) {
      rgb.push(Math.max(0, Math.min(255, Math.round((dxs[i] / s0 + 0.5) * 255))));
      rgb.push(Math.max(0, Math.min(255, Math.round((dys[i] / s0 + 0.5) * 255))));
      rgb.push(128);
    }
    const entry = { uri: 'data:image/png;base64,' + fisheyeB64(fisheyePng(mw, mh, rgb)), s0: s0 };
    fisheyeMapCache[key] = entry;
    return entry;
  }

  // fisheye — radial lens distortion over wrapped HTML: the picture
  // bends as if shot through a fisheye lens, the centre bulging
  // toward the viewer while the edges hold — the one effect in the
  // Remotion effects reel with no shipped counterpart (noise →
  // fx, vignette → fx, blur → frost, chromaticAberration → chroma,
  // shine → shine, gridlines → patternField). `mode:'in'` (default)
  // bends the picture in over `dur`, eased on `fn` (cubicOut
  // default); `mode:'out'` unbends it back to flat; `mode:'sustain'`
  // holds the full bend permanently (`at`/`dur` ignored).
  // `strength` (default 0.6, clamped to ±0.9) is the lens power —
  // positive bulges (barrel), negative shrinks (pincushion).
  // `radius` is the lens radius in px (default the distance from
  // (`cx`, `cy`) to the farthest region corner); `cx`/`cy` is the
  // lens centre (default the region centre). Before `at` an 'in'
  // fisheye passes the html through untouched; after `at + dur` the
  // full bend stands, and an 'out' fisheye is clean again. Caveat:
  // like every SVG-filter primitive, the first filtered frame flips
  // text antialiasing from subpixel to grayscale (Chrome disables
  // subpixel AA under a filter) — geometry is pixel-identical at
  // scale 0, verified in the research spike. Distinct from `iris`
  // (a circular clip, no warp), `chroma` (channel ghosts, no warp)
  // and `edgeBoil` (noise wobble, no radial field). From the
  // 2026-11-23 sweep, corroborated 2026-11-24 by @motion.easyy's
  // AE Fish Eye text (Warp FishEye + Optics Compensation FOV 100),
  // @janek_crtv's fisheye text animation, @deyfilmit's Premiere
  // Lens Distortion tutorial and @kirill.blokhin_'s UIKit fisheye
  // lens experiment.
  function fisheye(frame: number, o: FisheyeOpts): string {
    o = o || ({} as FisheyeOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const cx = o.cx == null ? w / 2 : o.cx, cy = o.cy == null ? h / 2 : o.cy;
    const strength = Math.max(-0.9, Math.min(0.9, o.strength == null ? 0.6 : o.strength));
    const R = o.radius == null
      ? Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy))
      : Math.max(1, o.radius);
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let amount: number;
    if (mode === 'sustain') {
      amount = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      amount = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame < at) return html;
      amount = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (amount <= 0) return html;
    const map = fisheyeMap(w, h, cx, cy, R, strength);
    const scale = amount * map.s0;
    // Filter id: deterministic from the lens geometry AND the current
    // scale — the scale is animated, so two fisheyes with the same
    // geometry but different amounts must not share a filter: the
    // browser resolves url(#id) to the FIRST definition in the
    // document, and a shared id would pin every lens on the stage to
    // whichever scale was defined first (caught on the verification
    // stills: frame 30 rendered at frame 55's full scale). Same
    // geometry + same scale still shares one filter, as it should.
    const key = w + '|' + h + '|' + cx.toFixed(1) + '|' + cy.toFixed(1) + '|' + R.toFixed(1) + '|' + strength.toFixed(3) + '|' + scale.toFixed(2);
    let folded = 0;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const id = 'fe' + Math.floor(hash(folded) * 1e9).toString(36);
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;overflow:hidden;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="0" y="0" width="' + w + '" height="' + h + '" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
      '<feImage href="' + map.uri + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale.toFixed(2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;filter:url(#' + id + ');">' +
      '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' + (-x).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;">' + html + '</div></div></div>';
  }

  // Displacement-map cache for waveWarp: one entry per (geometry,
  // phase) — the map carries the travelling phase, so unlike the
  // fisheye map it changes with the frame; the cache only pays off
  // for repeated calls in the same frame. `uri` is the data-URI PNG,
  // `s0` the reference scale — feDisplacementMap scale = amp · s0.
  const waveWarpMapCache: { [key: string]: { uri: string; s0: number } } = {};
  function waveWarpMap(w: number, h: number, angleDeg: number, wl: number, amp: number, phase: number): { uri: string; s0: number } {
    const mw = Math.min(320, Math.max(8, Math.round(w / 8)));
    const mh = Math.min(320, Math.max(8, Math.round(h / 8)));
    const key = w + '|' + h + '|' + angleDeg.toFixed(1) + '|' + wl.toFixed(1) + '|' + amp.toFixed(2) + '|' + phase.toFixed(3);
    const hit = waveWarpMapCache[key];
    if (hit) return hit;
    // The wave propagates along (cos th, sin th) and displaces
    // perpendicular to it, (-sin th, cos th): at stage position
    // (x, y), s = x·cos th + y·sin th is the position along the
    // propagation axis and d = sin(2π·s/wl + phase) the signed wave
    // height. The displacement fades to zero within `amp` px of the
    // region's edges along the displacement axis (smoothstep band),
    // so the warp never samples outside the region — without the
    // falloff the edge pixels would pull in transparent slivers.
    const th = angleDeg * Math.PI / 180;
    const ca = Math.cos(th), sa = Math.sin(th);
    const ux = -sa, uy = ca;
    const t00 = 0, t10 = w * ux, t01 = h * uy, t11 = w * ux + h * uy;
    const tmin = Math.min(t00, t10, t01, t11), tmax = Math.max(t00, t10, t01, t11);
    const band = Math.max(1, Math.min(amp, (tmax - tmin) / 2));
    const smooth = (t: number): number => { const u = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); return u; };
    const k = (Math.PI * 2) / Math.max(1, wl);
    const dxs: number[] = [], dys: number[] = [];
    let maxComp = 0;
    for (let my = 0; my < mh; my++) {
      for (let mx = 0; mx < mw; mx++) {
        const x = (mx + 0.5) * (w / mw), y = (my + 0.5) * (h / mh);
        const s = x * ca + y * sa;
        const d = Math.sin(k * s + phase);
        const t = x * ux + y * uy;
        const f = smooth((t - tmin) / band) * smooth((tmax - t) / band);
        const dx = ux * d * f, dy = uy * d * f;
        dxs.push(dx); dys.push(dy);
        maxComp = Math.max(maxComp, Math.abs(dx), Math.abs(dy));
      }
    }
    // s0 is the scale that expresses the full-strength map: channel
    // values are d/s0 + 0.5, so |d| ≤ s0/2 never clips. Guard the
    // amp-0 map (maxComp 0) with s0 = 1.
    const s0 = maxComp > 0 ? 2 * maxComp : 1;
    const rgb: number[] = [];
    for (let i = 0; i < mw * mh; i++) {
      rgb.push(Math.max(0, Math.min(255, Math.round((dxs[i] / s0 + 0.5) * 255))));
      rgb.push(Math.max(0, Math.min(255, Math.round((dys[i] / s0 + 0.5) * 255))));
      rgb.push(128);
    }
    const entry = { uri: 'data:image/png;base64,' + fisheyeB64(fisheyePng(mw, mh, rgb)), s0: s0 };
    waveWarpMapCache[key] = entry;
    return entry;
  }

  // waveWarp — smooth sinusoidal displacement over wrapped HTML:
  // the AE Wave Warp / Alight Motion Wave Warp effect. The picture
  // ripples as if seen through travelling water — a true continuous
  // displacement, not sliced bands. `mode:'in'` (default) warps the
  // picture in over `dur`, eased on `fn` (cubicOut default);
  // `mode:'out'` unwraps it back to flat; `mode:'sustain'` holds
  // the full travelling wave permanently (`at`/`dur` ignored). The
  // phase keeps scrolling in every mode (phase = `phase` + frame ·
  // `speed`, wrapped to [0, 2π)), so an 'in' warp keeps travelling
  // after its window; only the amplitude rides the envelope.
  // `angle` (default 0) is the propagation direction in degrees —
  // 0 travels +x and displaces vertically (the flag-wave look), 90
  // travels +y and displaces horizontally. `wl` (default 160) is
  // the wavelength in px, `amp` (default 24) the peak displacement
  // in px, `speed` (default 0.12) the phase advance in radians per
  // frame. Before `at` an 'in' waveWarp passes the html through
  // untouched; after `at + dur` the full wave stands travelling,
  // and an 'out' waveWarp is clean again. Caveat: like every
  // SVG-filter primitive, the first filtered frame flips text
  // antialiasing from subpixel to grayscale — geometry is
  // pixel-identical at scale 0. Distinct from `slitScan` (discrete
  // bands), `sliceWave` (discrete slices) and `textWarp` (text-only
  // arch/ripple). From the 2026-11-25 sweep: @yune75's Alight
  // Motion Wave Warp tutorial
  // (https://www.facebook.com/reel/969024968876400/).
  function waveWarp(frame: number, o: WaveWarpOpts): string {
    o = o || ({} as WaveWarpOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const angle = o.angle == null ? 0 : o.angle;
    const wl = Math.max(4, o.wl == null ? 160 : o.wl);
    const amp = Math.max(0, o.amp == null ? 24 : o.amp);
    const speed = o.speed == null ? 0.12 : o.speed;
    const phase0 = o.phase || 0;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let amount: number;
    if (mode === 'sustain') {
      amount = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      amount = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame < at) return html;
      amount = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (amount <= 0 || amp <= 0) return html;
    // Phase is wrapped to [0, 2π) so the map — and the filter id —
    // are exactly periodic in the frame (frame f and f + 2π/speed
    // render byte-identical maps).
    const TWO_PI = Math.PI * 2;
    const phase = ((phase0 + frame * speed) % TWO_PI + TWO_PI) % TWO_PI;
    const map = waveWarpMap(w, h, angle, wl, amp, phase);
    const scale = amount * amp * map.s0;
    // Filter id: deterministic from the geometry, the wave and the
    // current phase AND scale — the scale is animated and the map
    // travels, so two waveWarps with the same geometry but different
    // amounts or phases must not share a filter (the fisheye
    // lesson: url(#id) resolves to the FIRST definition in the
    // document). Same geometry + same phase + same scale still
    // shares one filter, as it should.
    const key = w + '|' + h + '|' + angle.toFixed(1) + '|' + wl.toFixed(1) + '|' + amp.toFixed(2) + '|' + phase.toFixed(3) + '|' + scale.toFixed(2);
    let folded = 0;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const id = 'ww' + Math.floor(hash(folded) * 1e9).toString(36);
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;overflow:hidden;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="0" y="0" width="' + w + '" height="' + h + '" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
      '<feImage href="' + map.uri + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale.toFixed(2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;filter:url(#' + id + ');">' +
      '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' + (-x).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;">' + html + '</div></div></div>';
  }

  // Displacement-map cache for ribbedGlass: one entry per (geometry,
  // rib profile, scroll offset) — the map carries the scroll offset,
  // so like waveWarp it changes with the frame; the cache only pays
  // off for repeated calls in the same frame. `uri` is the data-URI
  // PNG, `s0` the reference scale — feDisplacementMap scale =
  // amp · s0.
  const ribbedGlassMapCache: { [key: string]: { uri: string; s0: number } } = {};
  function ribbedGlassMap(w: number, h: number, axis: string, spacing: number, amp: number, soft: number, offset: number): { uri: string; s0: number } {
    const mw = Math.min(320, Math.max(8, Math.round(w / 8)));
    const mh = Math.min(320, Math.max(8, Math.round(h / 8)));
    const key = w + '|' + h + '|' + axis + '|' + spacing.toFixed(1) + '|' + amp.toFixed(2) + '|' + soft.toFixed(3) + '|' + offset.toFixed(3);
    const hit = ribbedGlassMapCache[key];
    if (hit) return hit;
    // The ribs run perpendicular to `axis`: axis 'x' is vertical
    // ribs (the stripes vary along x) displacing horizontally, axis
    // 'y' horizontal ribs displacing vertically. At stage position s
    // along the rib axis, u = (s + offset) / spacing mod 1 is the
    // position inside one rib, and the displacement is a triangle
    // wave over u — a fluted-glass profile: the displacement rises
    // linearly across each rib and falls back, the sharp crease at
    // each rib boundary being the flute's edge. `soft` blends the
    // triangle toward a sine (soft 1 = the waveWarp profile), so the
    // ribs read rounder. The displacement fades to zero within
    // `amp` px of the region's edges along the displacement axis
    // (smoothstep band), so the warp never samples outside the
    // region — without the falloff the edge pixels would pull in
    // transparent slivers.
    const horizontal = axis !== 'y';
    const span = horizontal ? w : h;
    const band = Math.max(1, Math.min(amp, span / 2));
    const smooth = (t: number): number => { const u = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); return u; };
    const TWO_PI = Math.PI * 2;
    const dxs: number[] = [], dys: number[] = [];
    let maxComp = 0;
    for (let my = 0; my < mh; my++) {
      for (let mx = 0; mx < mw; mx++) {
        const x = (mx + 0.5) * (w / mw), y = (my + 0.5) * (h / mh);
        const s = horizontal ? x : y;
        let u = ((s + offset) / spacing) % 1;
        if (u < 0) u += 1;
        const tri = 1 - 4 * Math.abs(u - 0.5);
        const d = (1 - soft) * tri + soft * Math.sin(TWO_PI * u);
        const f = smooth(s / band) * smooth((span - s) / band);
        const dx = horizontal ? d * f : 0, dy = horizontal ? 0 : d * f;
        dxs.push(dx); dys.push(dy);
        maxComp = Math.max(maxComp, Math.abs(dx), Math.abs(dy));
      }
    }
    // s0 is the scale that expresses the full-strength map: channel
    // values are d/s0 + 0.5, so |d| ≤ s0/2 never clips. Guard the
    // amp-0 map (maxComp 0) with s0 = 1.
    const s0 = maxComp > 0 ? 2 * maxComp : 1;
    const rgb: number[] = [];
    for (let i = 0; i < mw * mh; i++) {
      rgb.push(Math.max(0, Math.min(255, Math.round((dxs[i] / s0 + 0.5) * 255))));
      rgb.push(Math.max(0, Math.min(255, Math.round((dys[i] / s0 + 0.5) * 255))));
      rgb.push(128);
    }
    const entry = { uri: 'data:image/png;base64,' + fisheyeB64(fisheyePng(mw, mh, rgb)), s0: s0 };
    ribbedGlassMapCache[key] = entry;
    return entry;
  }

  // ribbedGlass — ribbed / fluted-glass displacement over wrapped
  // HTML: the picture refracts as if seen through reeded glass —
  // a periodic stripe field, the square-ish-profile cousin of
  // waveWarp's sine. `mode:'in'` (default) ribs the picture in
  // over `dur`, eased on `fn` (cubicOut default); `mode:'out'`
  // unribs it back to flat; `mode:'sustain'` holds the full ribbed
  // look permanently (`at`/`dur` ignored). `axis:'x'` (default) is
  // vertical ribs displacing horizontally — the classic reeded
  // look; `axis:'y'` is horizontal ribs displacing vertically.
  // `spacing` (default 24) is the rib pitch in px, `amp` (default
  // 24) the peak displacement in px, `soft` (default 0) blends the
  // triangle rib profile toward a sine (1 = fully soft), `scroll`
  // (default 0) slides the ribs along their axis in px per frame —
  // the animated-stripe look of the @dsouzanirmala.in tutorial.
  // The scroll offset is wrapped to [0, spacing), so the map is
  // exactly periodic in the frame. Before `at` an 'in' ribbedGlass
  // passes the html through untouched; after `at + dur` the full
  // ribbed look stands, and an 'out' ribbedGlass is clean again.
  // Caveat: like every SVG-filter primitive, the first filtered
  // frame flips text antialiasing from subpixel to grayscale —
  // geometry is pixel-identical at scale 0. Distinct from `waveWarp`
  // (a smooth sine field — ribbedGlass is the periodic stripe
  // field), from `slitScan` (discrete bands) and from `frost` (a
  // blur, no refraction). From the 2026-11-25 sweep: @sonduckfilm's
  // Cine Techniques Glass Map
  // (https://www.instagram.com/reel/DcOm2jGTkHP/), corroborated
  // 2026-11-26 by @dsouzanirmala.in's animated stripe displacement
  // map (https://www.instagram.com/reel/DbLgHytN-zX/),
  // @creationeffects' ribbed glass
  // (https://www.instagram.com/reel/DTBlmyLjvHo/),
  // @thenotorious.rgb's SVG ribbed glass
  // (https://www.instagram.com/reel/DfrUEOYhmYA/),
  // @teamui_in's "REEEDED"
  // (https://www.instagram.com/reel/DG7WKREzD0q/) and @jaidrenj's
  // refracted glass (https://www.instagram.com/reel/DNGWB1lvReA/).
  function ribbedGlass(frame: number, o: RibbedGlassOpts): string {
    o = o || ({} as RibbedGlassOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const axis = o.axis || 'x';
    const spacing = Math.max(4, o.spacing == null ? 24 : o.spacing);
    const amp = Math.max(0, o.amp == null ? 24 : o.amp);
    const soft = Math.min(1, Math.max(0, o.soft == null ? 0 : o.soft));
    const scroll = o.scroll || 0;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let amount: number;
    if (mode === 'sustain') {
      amount = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      amount = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame < at) return html;
      amount = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (amount <= 0 || amp <= 0) return html;
    // The scroll offset is wrapped to [0, spacing) so the map —
    // and the filter id — are exactly periodic in the frame (frame
    // f and f + spacing/scroll render byte-identical maps).
    const offset = ((frame * scroll) % spacing + spacing) % spacing;
    const map = ribbedGlassMap(w, h, axis, spacing, amp, soft, offset);
    const scale = amount * amp * map.s0;
    // Filter id: deterministic from the geometry, the rib profile,
    // the scroll offset AND scale — the scale is animated and the
    // ribs travel, so two ribbedGlass calls with the same geometry
    // but different amounts or offsets must not share a filter (the
    // fisheye lesson: url(#id) resolves to the FIRST definition in
    // the document). Same geometry + same offset + same scale still
    // shares one filter, as it should.
    const key = w + '|' + h + '|' + axis + '|' + spacing.toFixed(1) + '|' + amp.toFixed(2) + '|' + soft.toFixed(3) + '|' + offset.toFixed(3) + '|' + scale.toFixed(2);
    let folded = 0;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const id = 'rg' + Math.floor(hash(folded) * 1e9).toString(36);
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;overflow:hidden;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="0" y="0" width="' + w + '" height="' + h + '" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
      '<feImage href="' + map.uri + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale.toFixed(2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;filter:url(#' + id + ');">' +
      '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' + (-x).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;">' + html + '</div></div></div>';
  }

  // Displacement-map cache for bend: one entry per (geometry, bend
  // axis, amp) — the map is static (the arc never travels), so
  // unlike waveWarp / ribbedGlass it never changes with the frame;
  // the cache only pays off for repeated calls in the same frame.
  // `uri` is the data-URI PNG, `s0` the reference scale —
  // feDisplacementMap scale = amp · s0.
  const bendMapCache: { [key: string]: { uri: string; s0: number } } = {};
  function bendMap(w: number, h: number, axis: string, amp: number): { uri: string; s0: number } {
    const mw = Math.min(320, Math.max(8, Math.round(w / 8)));
    const mh = Math.min(320, Math.max(8, Math.round(h / 8)));
    // The key carries |amp|: the map stores the unit field, so +amp
    // and −amp share one map and the sign rides the filter scale.
    const key = w + '|' + h + '|' + axis + '|' + Math.abs(amp).toFixed(2);
    const hit = bendMapCache[key];
    if (hit) return hit;
    // The bend runs along `axis` and displaces perpendicular to it:
    // axis 'x' bends along the horizontal axis, displacing
    // vertically by amp·(2u−1)² (u = x/w — a parabola, zero at the
    // centre, amp at both ends); axis 'y' is the mirror. The
    // displacement fades to zero within `amp` px of the region's
    // edges along the displacement axis (smoothstep band), so the
    // warp never samples outside the region — without the falloff
    // the edge pixels would pull in transparent slivers. The map
    // stores the unit field (displacement / amp), so the same map
    // serves any sign of amp — the sign rides the filter scale.
    const horizontal = axis !== 'y';
    const span = horizontal ? h : w;
    const band = Math.max(1, Math.min(Math.abs(amp), span / 2));
    const smooth = (t: number): number => { const u = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); return u; };
    const dxs: number[] = [], dys: number[] = [];
    let maxComp = 0;
    for (let my = 0; my < mh; my++) {
      for (let mx = 0; mx < mw; mx++) {
        const x = (mx + 0.5) * (w / mw), y = (my + 0.5) * (h / mh);
        const s = horizontal ? x : y;
        const t = horizontal ? y : x;
        const p = 2 * (s / (horizontal ? w : h)) - 1;
        const d = p * p;
        const f = smooth(t / band) * smooth((span - t) / band);
        const dx = horizontal ? 0 : d * f, dy = horizontal ? d * f : 0;
        dxs.push(dx); dys.push(dy);
        maxComp = Math.max(maxComp, Math.abs(dx), Math.abs(dy));
      }
    }
    // s0 is the scale that expresses the full-strength map: channel
    // values are d/s0 + 0.5, so |d| ≤ s0/2 never clips. Guard the
    // amp-0 map (maxComp 0) with s0 = 1.
    const s0 = maxComp > 0 ? 2 * maxComp : 1;
    const rgb: number[] = [];
    for (let i = 0; i < mw * mh; i++) {
      rgb.push(Math.max(0, Math.min(255, Math.round((dxs[i] / s0 + 0.5) * 255))));
      rgb.push(Math.max(0, Math.min(255, Math.round((dys[i] / s0 + 0.5) * 255))));
      rgb.push(128);
    }
    const entry = { uri: 'data:image/png;base64,' + fisheyeB64(fisheyePng(mw, mh, rgb)), s0: s0 };
    bendMapCache[key] = entry;
    return entry;
  }

  // bend — arc-bend displacement over wrapped HTML: the whole
  // picture curves into an arc (a parabolic displacement field, the
  // Alight Motion Bend tool), so a straight banner smiles or frowns
  // — the static-arc cousin of `waveWarp`'s travelling sine and
  // `fisheye`'s radial bulge, built on the same feDisplacementMap
  // PNG-map machinery. `mode:'in'` (default) bends the picture in
  // over `dur`, eased on `fn` (cubicOut default); `mode:'out'`
  // unbends it back to flat; `mode:'sustain'` holds the full arc
  // permanently (`at`/`dur` ignored). `axis:'x'` (default) bends
  // along the horizontal axis — positive `amp` lifts the ends (a
  // smile ∪), negative `amp` droops them (a frown ∩); `axis:'y'`
  // bends along the vertical axis, displacing horizontally (positive
  // `amp` pulls the top/bottom ends left). `amp` (default 24) is the
  // peak bend in px at the arc ends. Before `at` an 'in' bend passes
  // the html through untouched; after `at + dur` the full arc
  // stands, and an 'out' bend is flat again. Caveat: like every
  // SVG-filter primitive, the first filtered frame flips text
  // antialiasing from subpixel to grayscale — geometry is
  // pixel-identical at scale 0. Distinct from `waveWarp` (a
  // travelling wave, no standing arc), from `textWarp` (text-only
  // arch) and from `fisheye` (a radial lens, not a one-axis arc).
  // From the 2026-12-03 sweep: @yune75's Alight Motion techniques
  // reel (https://www.facebook.com/reel/969024968876400/).
  function bend(frame: number, o: BendOpts): string {
    o = o || ({} as BendOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const axis = o.axis || 'x';
    const amp = o.amp == null ? 24 : o.amp;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let amount: number;
    if (mode === 'sustain') {
      amount = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      amount = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame < at) return html;
      amount = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (amount <= 0 || amp === 0) return html;
    // The map stores the unit field, so the sign of amp rides the
    // filter scale (a negative amp bends the other way with the same
    // map, and the cache key carries |amp| so both signs share it).
    const map = bendMap(w, h, axis, amp);
    const scale = amount * amp * map.s0;
    // Filter id: deterministic from the geometry, the bend axis,
    // the amp AND scale — the scale is animated, so two bends with
    // the same geometry but different amounts must not share a
    // filter (the fisheye lesson: url(#id) resolves to the FIRST
    // definition in the document). Same geometry + same amp + same
    // scale still shares one filter, as it should.
    const key = w + '|' + h + '|' + axis + '|' + amp.toFixed(2) + '|' + scale.toFixed(2);
    let folded = 0;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const id = 'bd' + Math.floor(hash(folded) * 1e9).toString(36);
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;overflow:hidden;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="0" y="0" width="' + w + '" height="' + h + '" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
      '<feImage href="' + map.uri + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale.toFixed(2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;filter:url(#' + id + ');">' +
      '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' + (-x).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;">' + html + '</div></div></div>';
  }


  // Displacement-map cache for meshWarp: one entry per (geometry,
  // lattice, seed/pts, |amp|, wobble phase) — without wobble the map
  // is static and only the filter scale rides the envelope (the
  // bend pattern); with wobble the offsets breathe per frame, so
  // the key carries the frame. `uri` is the data-URI PNG, `s0` the
  // reference scale — feDisplacementMap scale = amount · s0, where
  // the map stores displacement/amount (px at full warp, so `amp`
  // and caller `pts` are already baked into the field).
  const meshWarpMapCache: { [key: string]: { uri: string; s0: number } } = {};
  function meshWarpMap(w: number, h: number, cols: number, rows: number,
    offs: Array<[number, number]>, amp: number): { uri: string; s0: number } {
    const mw = Math.min(320, Math.max(8, Math.round(w / 8)));
    const mh = Math.min(320, Math.max(8, Math.round(h / 8)));
    const smooth = (t: number): number => { const u = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); return u; };
    // Edge falloff band: displacement fades to zero within `amp` px
    // of every region edge, so the warp never samples outside the
    // region (the bend/waveWarp guard, on both axes here).
    const bandX = Math.max(1, Math.min(Math.abs(amp), w / 2));
    const bandY = Math.max(1, Math.min(Math.abs(amp), h / 2));
    const dxs: number[] = [], dys: number[] = [];
    let maxComp = 0;
    for (let my = 0; my < mh; my++) {
      for (let mx = 0; mx < mw; mx++) {
        const x = (mx + 0.5) * (w / mw), y = (my + 0.5) * (h / mh);
        // Lattice coordinates: control points sit on the region
        // border and evenly between, so u in [0, cols-1].
        const u = cols > 1 ? (x / w) * (cols - 1) : 0;
        const v = rows > 1 ? (y / h) * (rows - 1) : 0;
        const i0 = Math.min(cols - 2, Math.max(0, Math.floor(u)));
        const j0 = Math.min(rows - 2, Math.max(0, Math.floor(v)));
        // Smoothstep weights: derivative zero at each control point,
        // so no crease along the lattice lines.
        const tu = cols > 1 ? smooth(u - i0) : 0;
        const tv = rows > 1 ? smooth(v - j0) : 0;
        const p00 = offs[j0 * cols + i0], p10 = offs[j0 * cols + i0 + 1];
        const p01 = offs[(j0 + 1) * cols + i0], p11 = offs[(j0 + 1) * cols + i0 + 1];
        const f = smooth(x / bandX) * smooth((w - x) / bandX) *
          smooth(y / bandY) * smooth((h - y) / bandY);
        const dx = ((p00[0] * (1 - tu) + p10[0] * tu) * (1 - tv) +
          (p01[0] * (1 - tu) + p11[0] * tu) * tv) * f;
        const dy = ((p00[1] * (1 - tu) + p10[1] * tu) * (1 - tv) +
          (p01[1] * (1 - tu) + p11[1] * tu) * tv) * f;
        dxs.push(dx); dys.push(dy);
        maxComp = Math.max(maxComp, Math.abs(dx), Math.abs(dy));
      }
    }
    const s0 = maxComp > 0 ? 2 * maxComp : 1;
    const rgb: number[] = [];
    for (let i = 0; i < mw * mh; i++) {
      rgb.push(Math.max(0, Math.min(255, Math.round((dxs[i] / s0 + 0.5) * 255))));
      rgb.push(Math.max(0, Math.min(255, Math.round((dys[i] / s0 + 0.5) * 255))));
      rgb.push(128);
    }
    return { uri: 'data:image/png;base64,' + fisheyeB64(fisheyePng(mw, mh, rgb)), s0: s0 };
  }

  // meshWarp — free-form lattice warp over wrapped HTML: a
  // cols × rows grid of control points (default 5 × 4) displaced
  // hash-seeded (border pinned) or by caller `pts`, the picture
  // bending elastically between them — the AE Mesh Warp beat,
  // built on the same feDisplacementMap PNG-map machinery as
  // bend/waveWarp. `mode:'in'` (default) warps in over `dur`,
  // eased on `fn` (cubicOut default); 'out' unwarps to flat;
  // 'sustain' holds the warp (`at`/`dur` ignored). `amp` (default
  // 36) is the peak seeded offset in px; `wobble` (default 0)
  // breathes each point on its own phase at `speed` rad/frame for
  // the jelly sustain. Before `at` an 'in' meshWarp passes the
  // html through untouched; after `at + dur` the full warp stands
  // (and keeps wobbling if asked). Caveat: like every SVG-filter
  // primitive, the first filtered frame flips text antialiasing
  // from subpixel to grayscale — geometry is pixel-identical at
  // amount 0. Distinct from `waveWarp` (a sine field), `bend`
  // (one parabola) and `ribbedGlass` (periodic stripes). From the
  // 2026-12-09 sweep: @tcastro.motion's Mesh Warp + Bezier Warp
  // tutorial (https://www.instagram.com/reel/Dd9Hr7VxjE1/).
  function meshWarp(frame: number, o: MeshWarpOpts): string {
    o = o || ({} as MeshWarpOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const cols = Math.max(2, Math.floor(o.cols == null ? 5 : o.cols));
    const rows = Math.max(2, Math.floor(o.rows == null ? 4 : o.rows));
    const amp = o.amp == null ? 36 : o.amp;
    const seed = o.seed == null ? 1 : o.seed;
    const wobble = Math.max(0, Math.min(1, o.wobble || 0));
    const speed = o.speed == null ? 0.08 : o.speed;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let amount: number;
    if (mode === 'sustain') {
      amount = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      amount = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame < at) return html;
      amount = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (amount <= 0 || amp === 0) return html;
    // Control-point offsets at full amount, row-major. Seeded form:
    // interior points hash-scattered in ±amp, border pinned so the
    // frame edge never tears; caller `pts` used as given (px).
    const offs: Array<[number, number]> = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        let dx = 0, dy = 0;
        if (o.pts) {
          const p = o.pts[j * cols + i];
          if (p) { dx = p[0] || 0; dy = p[1] || 0; }
        } else if (i > 0 && j > 0 && i < cols - 1 && j < rows - 1) {
          dx = (hash(seed * 131 + j * cols + i) * 2 - 1) * amp;
          dy = (hash(seed * 197 + j * cols + i + 0.5) * 2 - 1) * amp;
        }
        if (wobble > 0 && (dx !== 0 || dy !== 0)) {
          const ph = hash(seed * 271 + j * cols + i + 0.25) * Math.PI * 2;
          const k = 1 - wobble + wobble * Math.cos(frame * speed + ph);
          dx *= k; dy *= k;
        }
        offs.push([dx, dy]);
      }
    }
    // Cache key: geometry + lattice + the offset source. Wobble
    // makes the field frame-dependent, so the frame joins the key;
    // caller pts are folded in by value.
    let srcKey = o.pts ? 'pts' + o.pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(';') : 'seed' + seed;
    if (wobble > 0) srcKey += '|w' + wobble.toFixed(3) + '|' + speed.toFixed(4) + '|f' + frame;
    const mapKey = w + '|' + h + '|' + cols + 'x' + rows + '|' + Math.abs(amp).toFixed(2) + '|' + srcKey;
    let map = meshWarpMapCache[mapKey];
    if (!map) {
      map = meshWarpMap(w, h, cols, rows, offs, amp);
      meshWarpMapCache[mapKey] = map;
    }
    const scale = amount * map.s0;
    // Filter id: deterministic from the map key AND scale — the
    // scale is animated, so two warps with the same map but
    // different amounts must not share a filter (the fisheye
    // lesson: url(#id) resolves to the FIRST definition).
    const key = mapKey + '|' + scale.toFixed(2);
    let folded = 0;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const id = 'mw' + Math.floor(hash(folded) * 1e9).toString(36);
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;overflow:hidden;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="0" y="0" width="' + w + '" height="' + h + '" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
      '<feImage href="' + map.uri + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale.toFixed(2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;filter:url(#' + id + ');">' +
      '<div style="position:absolute;width:' + w + 'px;height:' + h + 'px;left:' + (-x).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;">' + html + '</div></div></div>';
  }

  // gooey — liquid blobs that melt into one mass: N circles inside a
  // region, passed through one SVG filter — feGaussianBlur softens
  // every edge into an alpha ramp, then feColorMatrix snaps the alpha
  // back through a steep threshold (alpha row `0 0 0 k -b`, the cut at
  // b/k) — so where two halos overlap their alpha adds up past the
  // cut and the gap fills with a curved neck instead of two outlines.
  // That neck is the whole effect: blur so the alpha spills, threshold
  // so the spill snaps into a shape (the metaball trick, no canvas, no
  // JS at render time). `mode:'merge'` (default) pulls the blobs from
  // a spread ring into one fused mass over `dur`, eased on `fn`; the
  // fused mass keeps breathing (a slow sin wobble on each blob's fused
  // offset, scaled by the merge amount, so the mass stays alive after
  // the window). 'split' is the exact mirror; 'orbit' circles the
  // blobs forever at hash-varied speeds and directions, merging and
  // splitting as they pass (`at`/`dur` ignored). Blob sizes, ring
  // radii, fused offsets and orbit phases all derive from
  // hash(seed, i), so the layout is frame-pure. The filter id is
  // derived from blur/k/b only — the filter itself never changes with
  // the frame, so same knobs share one filter (unlike fisheye's
  // animated scale). `blur` 0 skips the filter and returns plain
  // circles. Caveat: like every SVG-filter primitive, the first
  // filtered frame flips text antialiasing — gooey draws blobs, not
  // text, so nothing visible changes. Distinct from `liquidMetal`
  // (WebGL chrome) and from `particleField` (dots that never fuse).
  // From the 2026-11-25 sweep (@sonduckfilm's liquid morphing,
  // https://www.instagram.com/reel/DeNAowePvi7/ — Gaussian Blur +
  // Simple Choker over dark-blue shape layers), corroborated
  // 2026-11-27 by Animation Patterns' gooey-blob construction
  // (https://animationpatterns.art/animations/gooey-blob-construction/
  // — blur + threshold 18/-7, three circles converging through a
  // shared filter region), Miguel de Mora's Liquid Spheres
  // (https://www.mdemora.com/writing/liquid-spheres-svgs — the alpha
  // maths: A_out = 28A − 10, solid above 0.393 / gone below 0.357;
  // orbiting satellites at different speeds), sunsided's Gooey
  // (https://sunsided.github.io/web-visual-fx/gooey — k=20, b=9,
  // b ≈ k/2 keeps shapes at their original size, filter region
  // -20%/140% so the blur never clips) and Hamza Syrage's Gooey
  // Cursor (https://hamza-syrage-portfolio.vercel.app/labs/gooey-cursor
  // — a blob trail melting together, spring follow at different
  // stiffnesses).
  function gooey(frame: number, o: GooeyOpts): string {
    o = o || ({} as GooeyOpts);
    const n = Math.max(0, Math.floor(o.blobs == null ? 5 : o.blobs));
    if (n === 0) return '';
    const mode = o.mode || 'merge';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const cx = o.cx == null ? x + w / 2 : o.cx;
    const cy = o.cy == null ? y + h / 2 : o.cy;
    const r = Math.max(1, o.r == null ? 46 : o.r);
    const spread = Math.max(0, o.spread == null ? 150 : o.spread);
    const blur = Math.max(0, o.blur == null ? 12 : o.blur);
    const k = o.k == null ? 20 : o.k;
    const b = o.b == null ? 9 : o.b;
    const speed = o.speed == null ? 0.02 : o.speed;
    const seed = o.seed == null ? 1 : o.seed;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    // Merge progress m: 0 = spread on the ring, 1 = one fused mass.
    let m: number;
    if (mode === 'orbit') {
      m = 0; // unused: orbit positions are pure frame orbits
    } else if (mode === 'split') {
      if (frame <= at) m = 1;
      else if (frame >= at + dur) m = 0;
      else m = 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame <= at) m = 0;
      else if (frame >= at + dur) m = 1;
      else m = ease(clamp01((frame - at) / dur));
    }
    // Filter id: deterministic from the filter knobs only — the
    // filter never changes with the frame, so same knobs share one
    // filter (the fisheye lesson does not apply here: no animated
    // scale, no per-frame map).
    const key = blur.toFixed(2) + '|' + k.toFixed(3) + '|' + b.toFixed(3);
    let folded = 0;
    for (let i = 0; i < key.length; i++) folded = (folded * 31 + key.charCodeAt(i)) >>> 0;
    const id = 'gy' + Math.floor(hash(folded) * 1e9).toString(36);
    const TWO_PI = Math.PI * 2;
    let blobs = '';
    for (let i = 0; i < n; i++) {
      const ang = hash(seed * 31 + i * 7.3) * TWO_PI;
      const rho = spread * (0.55 + 0.45 * hash(seed * 23 + i * 5.1));
      const rad = r * (0.7 + 0.6 * hash(seed * 41 + i * 11.3));
      const fx = (hash(seed * 17 + i * 3.1) - 0.5) * r * 0.8;
      const fy = (hash(seed * 13 + i * 9.7) - 0.5) * r * 0.8;
      const phase = hash(seed * 19 + i * 4.7) * TWO_PI;
      const color = (o.colors && o.colors.length ? o.colors[i % o.colors.length] : o.color) || '#FF6B81';
      let px: number, py: number;
      if (mode === 'orbit') {
        const sp = speed * (0.6 + 0.8 * hash(seed * 7 + i * 2.9)) * (hash(seed * 3 + i * 6.1) > 0.5 ? 1 : -1);
        px = cx + rho * Math.cos(ang + frame * sp);
        py = cy + rho * Math.sin(ang + frame * sp);
      } else {
        // The fused mass breathes: a slow wobble on each blob's fused
        // offset, scaled by m so the spread ring stands still.
        const bx = fx + 6 * Math.sin(frame * 0.05 + phase);
        const by = fy + 6 * Math.cos(frame * 0.045 + phase);
        px = cx + rho * Math.cos(ang) * (1 - m) + bx * m;
        py = cy + rho * Math.sin(ang) * (1 - m) + by * m;
      }
      const d = (rad * 2).toFixed(1);
      blobs += '<div style="position:absolute;left:' + (px - x - rad).toFixed(1) + 'px;top:' + (py - y - rad).toFixed(1) + 'px;width:' + d + 'px;height:' + d + 'px;border-radius:50%;background:' + color + ';"></div>';
    }
    if (blur <= 0) {
      return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;">' + blobs + '</div>';
    }
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="' + blur + '" result="blur"/>' +
      '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ' + k + ' ' + (-b) + '"/>' +
      '</filter></defs></svg>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;filter:url(#' + id + ');">' + blobs + '</div></div>';
  }

  // radialBlur — CC Radial Blur (zoom) over wrapped HTML: the content
  // is repeated as N copies scaled about a focal point (cx, cy), each
  // fainter than the last (opacity decay^i), the sharp original drawn
  // last on top — so the streaks radiate outward from the point while
  // the centre stays sharp, the zoom-blur burst of @sonduckfilm's Cine
  // Techniques reel (CC Radial Blur, amount animated by expression).
  // The fake is the echo trick with scaling instead of translation,
  // and the Photoshop recipe is the same stack (duplicate layers,
  // Radial Blur Zoom, mask the centre sharp, falling opacity). The
  // spike for this round: two stills. Round 1 (decay 0.6,
  // maxScale 1.45) — 6 copies shows discrete ghost outlines on the
  // word's edge, 12 reads as streaks with faint stepping, 24 is a
  // smooth continuous blur. Round 2 — 16 copies at decay 0.75 is
  // smooth with longer, brighter streaks, indistinguishable from 24
  // at the same decay, while 24 at decay 0.6 is shorter and softer;
  // so the default is copies 16, decay 0.75 (fewer DOM nodes than
  // 24, same read). The smoothness comes from the scale step between
  // the visible copies, which is why a slower decay (more copies
  // above the opacity floor) reads smoother at the same count.
  // Composing note (caught on the composition stills, not by any
  // test): the copy step in px grows with the content's distance
  // from the focal point, so an element far from (cx, cy) needs
  // more copies than the default — the composition's title, 240 px
  // from the focal point, showed discrete ghost outlines at 16
  // copies and reads smooth at 64 (decay 0.92); the sub-line at
  // 170 px takes 48 (decay 0.9). Near the focal point the default
  // 16 is smooth (the spike's centred word).
  // `mode:'in'` (default) bursts the blur in over the window, eased
  // on `fn` (cubicOut default): before `at` the html passes through
  // untouched, after `at + dur` the full blur stands. `mode:'out'`
  // is the mirror — the full blur stands before `at` and collapses
  // back to sharp, so after the window the html is clean again.
  // `mode:'sustain'` holds the full blur permanently (`at`/`dur`
  // ignored). Copy i sits at scale 1 + (i/copies)·(maxScale−1)·amt
  // about (cx, cy) — the displacement of a pixel grows with its
  // distance from the centre, which is what makes the streaks radial
  // instead of uniform (near the centre the copies nearly coincide,
  // so the focal point stays readable). The copies may paint outside
  // the region (no clipping — the streaks radiate outward). Distinct
  // from `echo` (copies translate, no scaling), from `smear`
  // (ghosts along a motion path) and from `frost` (a uniform blur,
  // no radial direction). From the 2026-11-25 sweep, corroborated
  // 2026-11-28 by @the.motionmagic's CC RADIAL FAST BLUR
  // (https://www.instagram.com/reel/Df4uZhQqCqo/), @jamovfx's
  // "easy impact zoom"
  // (https://www.instagram.com/reel/DZNO9NluV50/) and @themotionpulse's
  // F1 radial shutter blur
  // (https://www.instagram.com/reel/DVoWS7cE5VB/).
  function radialBlur(frame: number, o: RadialBlurOpts): string {
    o = o || ({} as RadialBlurOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const w = o.w || 1280, h = o.h || 720;
    const x = o.x || 0, y = o.y || 0;
    const cx = o.cx == null ? x + w / 2 : o.cx;
    const cy = o.cy == null ? y + h / 2 : o.cy;
    const n = Math.max(0, Math.round(o.copies == null ? 16 : o.copies));
    const maxScale = Math.max(1, o.maxScale == null ? 1.45 : o.maxScale);
    const decay = Math.min(1, Math.max(0, o.decay == null ? 0.75 : o.decay));
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let amt: number;
    if (mode === 'sustain') {
      amt = 1;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      amt = frame <= at ? 1 : 1 - ease(clamp01((frame - at) / dur));
    } else {
      if (frame <= at) return html;
      amt = frame >= at + dur ? 1 : ease(clamp01((frame - at) / dur));
    }
    if (n === 0 || amt <= 0 || maxScale <= 1) return html;
    const ox = (cx - x).toFixed(1), oy = (cy - y).toFixed(1);
    let out = '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;">';
    for (let i = n; i >= 1; i--) {
      const s = 1 + (i / n) * (maxScale - 1) * amt;
      out += '<div style="position:absolute;inset:0;transform:scale(' + s.toFixed(4) +
        ');transform-origin:' + ox + 'px ' + oy + 'px;opacity:' +
        Math.pow(decay, i).toFixed(3) + ';">' + html + '</div>';
    }
    out += '<div style="position:absolute;inset:0;">' + html + '</div></div>';
    return out;
  }

  // hueCycle — a hue-rotate sweep over wrapped HTML: the CSS
  // `filter: hue-rotate()` colour cycle, the "Value Change" panel of
  // LottieFiles' "12 Principles of UI in Motion" (a multicolour ring
  // cycling through hues). `mode:'in'` (default) rotates the hue from
  // `from` (default 0) to `to` (default 360 — a full turn through the
  // spectrum, landing back on the original colours) over the window,
  // eased on `fn` (cubicOut default): before `at` the html passes
  // through untouched, after `at + dur` the full rotation stands.
  // `mode:'out'` is the mirror — the full rotation stands before
  // `at` and unwinds to `from`, so after the window the html is clean
  // again. `mode:'sustain'` holds a fixed hue offset of `to`
  // permanently (`at`/`dur` ignored). `mode:'cycle'` rotates the hue
  // forever at `speed` deg/frame (default 2 — one full turn in 180
  // frames at 30 fps) from `from`, also ignoring `at`/`dur` — the
  // LottieFiles ring look. The angle is normalised to [0, 360), so a
  // 0° / 360° result passes the html through untouched: a full turn
  // is the identity. Hue is circular, so the effect reads on any
  // coloured content and does nothing visible on pure greys — cycle a
  // coloured word or a rainbow ring, not a monochrome title.
  // Distinct from `chroma` (splits the RGB channels apart, no hue
  // rotation) and from `frost` (a blur, no colour change). From the
  // 2026-11-25 sweep (LottieFiles' "12 Principles of UI in Motion",
  // https://www.instagram.com/p/DQRfo65j3nm/).
  function hueCycle(frame: number, o: HueCycleOpts): string {
    o = o || ({} as HueCycleOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const from = o.from == null ? 0 : o.from;
    const to = o.to == null ? 360 : o.to;
    const speed = o.speed == null ? 2 : o.speed;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let deg: number;
    if (mode === 'cycle') {
      deg = from + speed * frame;
    } else if (mode === 'sustain') {
      deg = to;
    } else if (mode === 'out') {
      if (frame >= at + dur) return html;
      deg = frame <= at ? to : to + (from - to) * ease(clamp01((frame - at) / dur));
    } else {
      if (frame <= at) return html;
      deg = frame >= at + dur ? to : from + (to - from) * ease(clamp01((frame - at) / dur));
    }
    // Hue is circular: normalise to [0, 360) so the string stays
    // tidy and a full turn (0° / 360°) is the passthrough identity.
    deg = ((deg % 360) + 360) % 360;
    if (deg === 0) return html;
    return '<div style="position:absolute;inset:0;filter:hue-rotate(' + deg.toFixed(2) + 'deg);">' + html + '</div>';
  }

  // hudTrack — a HUD tracking overlay: corner brackets + a label riding a
  // keyframed path, the "Tracking Effect" panel of Magnific's "Motion
  // Trends with move" (https://www.instagram.com/p/DfVKp0uiK8P/ — HUD
  // corner brackets + a label that follows a subject across the frame).
  // `mode:'track'` (default) follows `pts` over `dur` on the same
  // arc-length walk as pathFly — a subject placed with pathFly on the
  // same pts/at/dur stays exactly inside the brackets — drawing a dotted
  // trace of the travelled path behind the box (the @shcreativedept
  // "Trace Overlays" beat: red tracking boxes + dotted trace paths +
  // coordinate readouts) and a live `x,y` readout in the label; after
  // the window the box holds locked on the last point. `mode:'lock'`
  // snaps the brackets onto the first point at `at` with a pop
  // (1.25 → 1 over 8 frames) and a blinking reticle (the velements HUD
  // beat: "the reticle blinks locked") that settles solid after `dur`
  // (default 24), the label gaining a '· LOCKED' tag. The box carries a
  // faint full-rect outline and a centre crosshair (the OVN Trace /
  // Tracery 2 look: corner-bracket focus rectangles + crosshairs), and a
  // seeded jitter (default 1 px — the runcomfy HUD node's seeded
  // jitter/flicker) keeps the track alive; `jitter:0` pins the box
  // exactly on the path. The label sits above the box, or below it when
  // the box rides too close to the top edge. No wrapped html: this is a
  // drawn overlay, like `cursor` and `rings`. Before `at` it returns ''
  // in both modes; with no `pts` it returns ''. Distinct from `cursor`
  // (a mouse pointer on a path, no brackets/trace/telemetry) and from
  // `rings` (ambient rings around a fixed point, no tracking). From the
  // 2026-11-25 sweep (Magnific, corroborated 2026-11-26 by
  // @mehulsen.in's glowing HUD circle tracked onto a moving watch,
  // @oblivixn.studios' OVN Trace, @shcreativedept's Trace Overlays,
  // @lottie.files' Heatmap HUD plugin, @brokemypencils' motion-analysis
  // tracker and aescripts' Tracery 2).
  function hudTrack(frame: number, o: HudTrackOpts): string {
    o = o || ({} as HudTrackOpts);
    const pts = o.pts || [];
    if (pts.length === 0) return '';
    const mode = o.mode || 'track';
    const at = o.at || 0, dur = Math.max(1, o.dur || (mode === 'lock' ? 24 : 90));
    if (frame < at) return '';
    const w = Math.max(20, o.w == null ? 180 : o.w);
    const h = Math.max(20, o.h == null ? 120 : o.h);
    const color = o.color || '#3FB6FF';
    const label = o.label == null ? 'TRACK 01' : o.label;
    const bracket = Math.max(6, o.bracket == null ? 22 : o.bracket);
    const weight = Math.max(1, o.weight == null ? 3 : o.weight);
    const blink = Math.max(2, o.blink == null ? 12 : o.blink);
    const jitter = o.jitter == null ? 1 : o.jitter;
    const seed = o.seed == null ? 1 : o.seed;
    const ease = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    // Arc-length walk along the path — the same math as pathFly.
    let x = pts[0][0], y = pts[0][1];
    let travelled = 0;
    if (mode === 'track' && pts.length >= 2) {
      const segs: number[] = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segs.push(len); total += len;
      }
      const p = ease(clamp01((frame - at) / dur));
      travelled = p * total;
      let d = travelled;
      for (let i = 0; i < segs.length; i++) {
        const a = pts[i], b = pts[i + 1];
        if (d <= segs[i] || i === segs.length - 1) {
          const t = segs[i] === 0 ? 0 : Math.min(d / segs[i], 1);
          x = a[0] + (b[0] - a[0]) * t; y = a[1] + (b[1] - a[1]) * t;
          break;
        }
        d -= segs[i];
      }
    }
    // Seeded tracking wobble on the box only — the readout reports the
    // true path position, the box hunts around it like a real tracker.
    const jx = (hash(seed * 31 + frame * 7 + 1) - 0.5) * 2 * jitter;
    const jy = (hash(seed * 31 + frame * 7 + 2) - 0.5) * 2 * jitter;
    const cx = x + jx, cy = y + jy;
    const bx = cx - w / 2, by = cy - h / 2;
    // Lock mode: pop in over 8 frames, fade in over 4, corners blink on
    // a square wave of period `blink` until `at + dur`, then solid.
    let boxOpacity = 1, cornerOpacity = 1, scale = 1;
    if (mode === 'lock') {
      const popT = clamp01((frame - at) / 8);
      scale = 1.25 - 0.25 * Easing.cubicOut(popT);
      boxOpacity = clamp01((frame - at) / 4);
      if (frame < at + dur) cornerOpacity = Math.floor((frame - at) / (blink / 2)) % 2 === 0 ? 1 : 0;
    }
    // Dotted trace of the travelled path, over the path's bounding box.
    let trace = '';
    if (o.trace !== false && mode === 'track' && pts.length >= 2) {
      let minX = pts[0][0], maxX = pts[0][0], minY = pts[0][1], maxY = pts[0][1];
      for (let i = 1; i < pts.length; i++) {
        minX = Math.min(minX, pts[i][0]); maxX = Math.max(maxX, pts[i][0]);
        minY = Math.min(minY, pts[i][1]); maxY = Math.max(maxY, pts[i][1]);
      }
      const pad = 24;
      const ox = minX - pad, oy = minY - pad;
      const sw = maxX - minX + pad * 2, sh = maxY - minY + pad * 2;
      // Walk the travelled distance, emitting each vertex passed plus
      // the interpolated point where the travel stops.
      const done: string[] = [];
      let d = travelled;
      for (let i = 0; i < pts.length; i++) {
        const px = pts[i][0] - ox, py = pts[i][1] - oy;
        if (i === 0) { done.push(px.toFixed(1) + ',' + py.toFixed(1)); continue; }
        const segLen = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        if (d >= segLen) { done.push(px.toFixed(1) + ',' + py.toFixed(1)); d -= segLen; continue; }
        const t = segLen === 0 ? 0 : d / segLen;
        if (t === 0) break; // exactly on a vertex — it was just emitted
        const ix = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t - ox;
        const iy = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t - oy;
        done.push(ix.toFixed(1) + ',' + iy.toFixed(1));
        break;
      }
      trace = '<svg style="position:absolute;left:' + ox.toFixed(1) + 'px;top:' + oy.toFixed(1) +
        'px;" width="' + sw.toFixed(1) + '" height="' + sh.toFixed(1) + '" viewBox="0 0 ' +
        sw.toFixed(1) + ' ' + sh.toFixed(1) + '"><polyline points="' + done.join(' ') +
        '" fill="none" stroke="' + color + '" stroke-width="' + weight + '" stroke-dasharray="0.1 7" stroke-linecap="round" opacity="0.8"/></svg>';
    }
    const corner = (pos: string, borders: string): string =>
      '<div style="position:absolute;' + pos + ';width:' + bracket + 'px;height:' + bracket +
      'px;border:0 solid ' + color + ';' + borders + ';opacity:' + cornerOpacity + ';"></div>';
    const text = label + (o.readout !== false ? ' · ' + Math.round(x) + ',' + Math.round(y) : '') +
      (mode === 'lock' ? ' · LOCKED' : '');
    const labelTop = by - 26 < 4 ? by + h + 8 : by - 26;
    const boxStyle = 'position:absolute;left:' + bx.toFixed(1) + 'px;top:' + by.toFixed(1) +
      'px;width:' + w + 'px;height:' + h + 'px;opacity:' + boxOpacity.toFixed(2) +
      (scale !== 1 ? ';transform:scale(' + scale.toFixed(3) + ')' : '') + ';';
    return '<div style="position:absolute;left:0;top:0;">' + trace +
      '<div style="' + boxStyle + '">' +
      '<div style="position:absolute;inset:0;border:1px solid ' + color + ';opacity:0.25;"></div>' +
      corner('left:0;top:0', 'border-top-width:' + weight + 'px;border-left-width:' + weight + 'px') +
      corner('right:0;top:0', 'border-top-width:' + weight + 'px;border-right-width:' + weight + 'px') +
      corner('right:0;bottom:0', 'border-bottom-width:' + weight + 'px;border-right-width:' + weight + 'px') +
      corner('left:0;bottom:0', 'border-bottom-width:' + weight + 'px;border-left-width:' + weight + 'px') +
      '<div style="position:absolute;left:50%;top:50%;width:14px;height:2px;transform:translate(-50%,-50%);background:' + color + ';opacity:0.7;"></div>' +
      '<div style="position:absolute;left:50%;top:50%;width:2px;height:14px;transform:translate(-50%,-50%);background:' + color + ';opacity:0.7;"></div>' +
      '</div>' +
      '<div style="position:absolute;left:' + bx.toFixed(1) + 'px;top:' + labelTop.toFixed(1) +
      'px;font:600 15px ui-monospace,Menlo,monospace;color:' + color + ';white-space:nowrap;opacity:' +
      boxOpacity.toFixed(2) + ';"><span style="display:inline-block;width:8px;height:8px;background:' +
      color + ';margin-right:6px;"></span>' + text + '</div>' +
      '</div>';
  }

  // cursorReveal — a cursor-driven progressive reveal: the wrapped
  // content is hidden, and a brush of radius `r` (default 48) travels
  // the keyframed polyline `pts` over `dur` on the same arc-length
  // walk as `pathFly` — a subject placed with `pathFly` on the same
  // pts/at/dur rides exactly at the head of the revealed trail —
  // uncovering the content only where it has passed, the revealed
  // region persisting. The mask is an SVG mask (a white stroked path
  // of the travelled portion, round caps/joins, over a black field)
  // applied with `mask:url(#id)` — the portalWipe bloom-clip pattern.
  // Before `at` it returns '' and after `at + dur` it passes the html
  // through untouched, so the reveal always completes. `cursor`
  // (default true) draws the same arrow SVG as `cursor` at the head.
  // A single point is a disc growing in place. Source: Editory's
  // cursor-reveal text animation
  // (https://www.instagram.com/reel/DaSmOkXDHUb/ — a stroke-only
  // rectangle swapped for a solid fill and set as an alpha matte, so
  // the text appears only where the cursor passes). Distinct from
  // `spotlight` (a dimmed stage with a lit hole that travels — nothing
  // is ever revealed and kept), from `maskReveal` (one growing blob
  // hole from a fixed centre) and from `iris` (a growing circle, no
  // path, no persistence along a trail). From the 2026-12-01 sweep.
  function cursorReveal(frame: number, o: CursorRevealOpts): string {
    o = o || ({} as CursorRevealOpts);
    const html = o.html || '';
    if (!html) return '';
    const pts = o.pts || [];
    if (pts.length === 0) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    if (frame < at) return '';
    if (frame >= at + dur) return html;
    const w = o.w || 1280, h = o.h || 720;
    const r = Math.max(1, o.r == null ? 48 : o.r);
    const ease = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const p = ease(clamp01((frame - at) / dur));
    if (p <= 0) return '';
    // Arc-length walk — the same math as pathFly, so the cursor arrow
    // and any pathFly subject on the same pts/at/dur sit exactly on
    // the head of the revealed trail.
    let headX = pts[0][0], headY = pts[0][1];
    let shape = '';
    if (pts.length === 1) {
      shape = '<circle cx="' + headX.toFixed(1) + '" cy="' + headY.toFixed(1) +
        '" r="' + (r * p).toFixed(1) + '" fill="#fff"/>';
    } else {
      const segs: number[] = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segs.push(len); total += len;
      }
      // Walk the travelled distance, emitting each vertex passed plus
      // the interpolated point where the travel stops (the hudTrack
      // trace walk).
      const done: string[] = [];
      let d = p * total;
      for (let i = 0; i < pts.length; i++) {
        const px = pts[i][0], py = pts[i][1];
        if (i === 0) { done.push(px.toFixed(1) + ' ' + py.toFixed(1)); continue; }
        const segLen = segs[i - 1];
        if (d >= segLen) { done.push(px.toFixed(1) + ' ' + py.toFixed(1)); d -= segLen; continue; }
        const t = segLen === 0 ? 0 : d / segLen;
        if (t === 0) break; // exactly on a vertex — it was just emitted
        const ix = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t;
        const iy = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
        done.push(ix.toFixed(1) + ' ' + iy.toFixed(1));
        break;
      }
      const last = done[done.length - 1].split(' ');
      headX = parseFloat(last[0]); headY = parseFloat(last[1]);
      shape = '<path d="M ' + done.join(' L ') + '" fill="none" stroke="#fff" stroke-width="' +
        (2 * r).toFixed(1) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    // The id carries the geometry, the brush, and the window, so two
    // reveals that differ in anything affecting the mask at a given
    // frame never share one definition (the fisheye lesson).
    let hid = 7;
    for (const q of pts) hid = (hid * 31 + Math.round(q[0]) * 7 + Math.round(q[1]) * 13) % 1000003;
    hid = (hid * 31 + Math.round(r) * 17 + at * 5 + dur * 3) % 1000003;
    const id = 'cr' + hid;
    const masked = '<div style="position:absolute;inset:0;pointer-events:none;">' +
      '<svg width="0" height="0"><defs><mask id="' + id + '">' +
      '<rect width="' + w + '" height="' + h + '" fill="#000"/>' + shape +
      '</mask></defs></svg>' +
      '<div style="position:absolute;inset:0;-webkit-mask:url(#' + id + ');mask:url(#' + id + ');">' +
      html + '</div></div>';
    if (o.cursor === false) return masked;
    // The same arrow SVG as `cursor`, hotspot at the wrapper origin,
    // riding the head of the trail.
    const size = 30;
    const svg = '<svg width="' + size + '" height="' + Math.round(size * 27 / 20) + '" viewBox="0 0 20 27">' +
      '<path d="M1 1 L1 20.5 L6.2 16.4 L9.8 25.4 L12.9 24.1 L9.2 15.6 L16.8 15.6 Z" fill="' + (o.color || '#FFFFFF') +
      '" stroke="#26221F" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    return masked + '<div style="position:absolute;left:' + headX.toFixed(1) + 'px;top:' + headY.toFixed(1) +
      'px;pointer-events:none;">' + svg + '</div>';
  }

  // pixelate — a retro pixelation resolve over wrapped HTML: the
  // content is rendered as chunky square pixels that refine to sharp
  // (or the reverse), the classic SVG pixelate filter — a 2x2 feFlood
  // sample at the centre of each cell, tiled over the frame with
  // feTile, composited with the source (operator="in" keeps only the
  // sample points), then dilated with feMorphology to fill each cell
  // with its sample's colour (the Taylor Hunt recipe, corroborated by
  // Fancy Components' Pixelate SVG Filter and the Hacker News
  // "Pixelating Live with SVG" thread). `mode:'in'` (default) resolves
  // chunky → sharp over the window, eased on `fn` (cubicOut default):
  // before `at` the content is fully pixelated at `size`, after
  // `at + dur` the html passes through untouched, so the resolve always
  // completes. `mode:'out'` is the exact mirror — sharp before `at`,
  // fully pixelated after the window. `mode:'sustain'` holds a fixed
  // pixel size of `size` permanently (`at`/`dur` ignored) — the retro
  // grade. `size` (default 24) is the chunky pixel size in px at full
  // amount. The size is quantised to whole px per frame, so the
  // refinement steps down in visible stairs — the retro read, not a
  // bug. The filter id carries the pixel size, so two pixelates at
  // different sizes never share one definition (the fisheye lesson);
  // same size shares one identical definition, which is correct. At
  // size 1 the filter is the identity, so the html passes through
  // untouched. Caveats, both honest limits: the sample is a single 2x2
  // point per cell, so thin strokes can drop out at large sizes — at
  // size 32 a word is abstract bars (a valid opening state), at 16 it
  // is the legible chunky read (research spike, headless Chrome
  // stills at 32/24/16/8/4); and like every SVG-filter primitive the
  // first filtered frame flips text antialiasing from subpixel to
  // grayscale. Safari does not support this filter recipe (Fancy
  // Components) — the renderer is Chrome, so verification is
  // unaffected, but a Safari-targeted composition should not rely on
  // it. Distinct from `mosaic` (tiles flip A→B, no pixelation), from
  // `pixelDissolve` (cells flip away, no refinement) and from `dotText`
  // (a dot field, not square pixels). From the 2026-12-02 sweep
  // (@type01's "FAST CAR" pixelated kinetic type,
  // https://www.instagram.com/p/DHIvkg-MsV8/).
  function pixelate(frame: number, o: PixelateOpts): string {
    o = o || ({} as PixelateOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const maxSize = Math.max(1, Math.round(o.size == null ? 24 : o.size));
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let size: number;
    if (mode === 'sustain') {
      size = maxSize;
    } else if (mode === 'out') {
      if (frame <= at) return html;
      size = frame >= at + dur ? maxSize : 1 + (maxSize - 1) * ease(clamp01((frame - at) / dur));
    } else {
      if (frame >= at + dur) return html;
      size = frame <= at ? maxSize : maxSize - (maxSize - 1) * ease(clamp01((frame - at) / dur));
    }
    const px = Math.max(1, Math.round(size));
    if (px <= 1) return html;
    // The 2x2 sample sits at the centre of the px-sized cell; the
    // dilate radius is half the cell, so each sample fills its cell.
    const off = ((px - 2) / 2).toFixed(1);
    const rad = (px / 2).toFixed(1);
    const id = 'px' + px;
    return '<div style="position:absolute;inset:0;">' +
      '<svg width="0" height="0" style="position:absolute;"><defs>' +
      '<filter id="' + id + '" x="0%" y="0%" width="100%" height="100%">' +
      '<feFlood x="' + off + '" y="' + off + '" width="2" height="2"/>' +
      '<feComposite width="' + px + '" height="' + px + '"/>' +
      '<feTile result="t"/>' +
      '<feComposite in="SourceGraphic" in2="t" operator="in"/>' +
      '<feMorphology operator="dilate" radius="' + rad + '"/></filter></defs></svg>' +
      '<div style="position:absolute;inset:0;filter:url(#' + id + ');">' + html + '</div></div>';
  }

  // pillSlide — a tab pill that slides between slots and stretches
  // while it travels, because its leading and trailing edges ride two
  // different damped springs: the front edge on omegaF (default 19),
  // the back edge on omegaB (default 11). The pill is the span between
  // the two edge centres, so it elongates mid-transit (the fast edge
  // pulls away) and snaps back to its rest width `w` as the slow edge
  // catches up — the "Two springs, not one" mechanism of the
  // @ui_motion_prompts tab-bar breakdown (Rigid +0px / Stretchy +147px
  // / Gummy +280px are the same mechanism with different back-edge
  // stiffness). Both edges ride the library's analytic `spring()`
  // (frame-pure, deterministic), so the pill is a pure function of the
  // frame. Before `at` the pill rests at `x0`; after `at + dur` it
  // rests exactly at `x1` (both edges settled by then — with the
  // defaults the stretch peaks at 0.36x travel on frame 4 and both
  // edges settle under 1% by frame 16, so a 30-frame window never
  // snaps mid-oscillation). Direction-agnostic: the leading edge is
  // whichever edge travels first, so a leftward slide stretches left.
  // A drawn overlay (no wrapped html), like `cursor` and `rings`.
  function pillSlide(frame: number, o: PillSlideOpts): string {
    o = o || ({} as PillSlideOpts);
    const x0 = o.x0 == null ? 0 : o.x0;
    const x1 = o.x1 == null ? x0 : o.x1;
    const y = o.y == null ? 360 : o.y;
    const w = o.w == null ? 72 : o.w;
    const h = o.h == null ? 36 : o.h;
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const omegaF = Math.max(1, o.omegaF == null ? 19 : o.omegaF);
    const omegaB = Math.max(1, o.omegaB == null ? 11 : o.omegaB);
    const zeta = o.zeta == null ? 0.7 : o.zeta;
    const color = o.color || '#3FB6FF';
    let cF: number, cB: number;
    if (frame <= at) {
      cF = x0; cB = x0;
    } else if (frame >= at + dur) {
      cF = x1; cB = x1;
    } else {
      const t = frame - at;
      cF = spring({ frame: t, fps: FPS, from: x0, to: x1, stiffness: omegaF * omegaF, damping: 2 * zeta * omegaF });
      cB = spring({ frame: t, fps: FPS, from: x0, to: x1, stiffness: omegaB * omegaB, damping: 2 * zeta * omegaB });
    }
    const lo = Math.min(cF, cB), hi = Math.max(cF, cB);
    const left = lo - w / 2, width = (hi - lo) + w;
    return '<div style="position:absolute;left:' + left.toFixed(1) + 'px;top:' + (y - h / 2).toFixed(1) + 'px;width:' + width.toFixed(1) + 'px;height:' + h + 'px;background:' + color + ';border-radius:' + (h / 2) + 'px;"></div>';
  }

  // dotText — halftone dot-filled text: the letterforms are a field of
  // dots, not a solid fill. An SVG dot grid over the stage is clipped
  // by a text mask, so the word reads as a printed halftone poster.
  // `mode:'in'` (default) grows the dots in on a hash stagger — the
  // print developing, eased on `fn`; `mode:'pulse'` breathes every dot
  // on its own hash phase (a living poster, sustained — `at`/`dur`
  // ignored); `mode:'out'` shrinks the dots away. `gap` is the dot
  // spacing, `dot` the dot radius as a fraction of it (default 0.42);
  // `pulse` is the breathe amplitude (default 0.25), `speed` the pulse
  // period in frames (default 30). Dots carry a small deterministic
  // size variation so the field reads as print, not a spreadsheet.
  // Before `at` an 'in' dotText is '', after `at + dur` it settles to
  // the full dot field; 'out' is the mirror. Distinct from `charGrid`
  // (a grid of characters) and `waveText` (per-letter drift, no dot
  // texture). From the 2026-11-14 sweep (Adhemas Batista's "Do All
  // Good" dot-filled letterforms, corroborated by Figma Motion's
  // pixel-dot letters and by Remotion @remotion/effects `dither()`).
  function dotText(frame: number, o: DotTextOpts): string {
    o = o || ({} as DotTextOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const mode = o.mode || 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    if (mode === 'in' && frame < at) return '';
    if (mode === 'out' && frame >= at + dur) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? h / 2 : o.y;
    const size = o.size == null ? 120 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const fontFamily = o.fontFamily || 'system-ui';
    const letterSpacing = o.letterSpacing || 0;
    const color = o.color || '#26221F';
    const gap = Math.max(8, o.gap == null ? 16 : o.gap);
    const dotFrac = Math.min(1, Math.max(0.05, o.dot == null ? 0.42 : o.dot));
    const baseR = gap * dotFrac;
    const seed = o.seed || 0;
    const ease = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const pulseAmp = o.pulse == null ? 0.25 : o.pulse;
    const period = Math.max(1, o.speed == null ? 30 : o.speed);
    const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // Mask id: deterministic from everything the mask depends on, so
    // two dotText calls with the same text at different spots (or
    // sizes) never share — and overwrite — each other's mask.
    const key = text + '|' + size + '|' + weight + '|' + fontFamily + '|' +
      letterSpacing + '|' + cx + '|' + cy + '|' + w + '|' + h;
    let folded = seed;
    for (let k = 0; k < key.length; k++) folded = (folded * 31 + key.charCodeAt(k)) >>> 0;
    const mid = 'dtm' + Math.floor(hash(folded) * 1e9).toString(36);
    const t = (frame - at) / dur;
    const cols = Math.ceil(w / gap), rows = Math.ceil(h / gap);
    const circles: string[] = [];
    for (let j = 0; j < rows; j++) {
      const cyDot = gap / 2 + j * gap;
      for (let i = 0; i < cols; i++) {
        const h1 = hash(seed * 1013 + i * 131 + j * 17 + 7);
        const h2 = hash(seed * 733 + i * 57 + j * 269 + 3);
        const vary = 0.92 + 0.16 * h2;
        let r: number;
        if (mode === 'pulse') {
          r = baseR * vary * (1 + pulseAmp * Math.sin(2 * Math.PI * frame / period + h1 * 2 * Math.PI));
        } else if (mode === 'out') {
          if (frame < at) r = baseR * vary;
          else r = baseR * vary * (1 - ease(clamp01((t - h1 * 0.5) / 0.5)));
        } else {
          r = baseR * vary * ease(clamp01((t - h1 * 0.5) / 0.5));
        }
        if (r < 0.05) continue;
        circles.push('<circle cx="' + (gap / 2 + i * gap).toFixed(1) + '" cy="' + cyDot.toFixed(1) +
          '" r="' + r.toFixed(1) + '" fill="' + color + '"/>');
      }
    }
    if (!circles.length) return '';
    return '<svg style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;">' +
      '<defs><mask id="' + mid + '" x="0" y="0" width="' + w + '" height="' + h + '" maskUnits="userSpaceOnUse">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="black"/>' +
      '<text x="' + cx + '" y="' + cy + '" fill="white" text-anchor="middle" dominant-baseline="central" ' +
      'font-family="' + fontFamily + '" font-size="' + size + '" font-weight="' + weight + '"' +
      (letterSpacing ? ' letter-spacing="' + letterSpacing + '"' : '') + '>' + esc(text) + '</text>' +
      '</mask></defs>' +
      '<g mask="url(#' + mid + ')">' + circles.join('') + '</g></svg>';
  }

  // Beat tools — the BPM half of music-synced work. (Named beatGrid,
  // not beat: `beat` is the older anticipation-entrance primitive.)
  // `beatGrid` reports where a frame sits inside the grid: which beat
  // (index), how far through it (phase 0..1), a decaying pulse for
  // scale/opacity accents, and bar position. `beatFrames` generates
  // the grid itself as frame numbers — drop them straight into an SFX
  // score (frames.map(f => ({ f, s: 'kick' }))) or use as cut points.
  // fps defaults to 30 (the renderer default); pass 60 for the site
  // player or any 60 fps timeline.
  function beatGrid(frame: number, o: BeatGridOpts): BeatInfo {
    const fpb = (60 / (o.bpm || 120)) * (o.fps || 30);
    const t = (frame - (o.at || 0)) / fpb;
    const index = Math.floor(t);
    const phase = t - index;
    const perBar = o.perBar || 4;
    return {
      beat: t, index, phase,
      pulse: (1 - phase) * (1 - phase),
      bar: Math.floor(index / perBar),
      inBar: ((index % perBar) + perBar) % perBar,
    };
  }
  function beatFrames(o: BeatGridOpts & { count: number }): number[] {
    const fpb = (60 / (o.bpm || 120)) * (o.fps || 30);
    const out: number[] = [];
    for (let i = 0; i < (o.count || 0); i++) out.push(Math.round((o.at || 0) + i * fpb));
    return out;
  }

  // morphPoly — morphShape's raw engine for arbitrary polygons:
  // interpolate between two point sets ([[x, y], ...], local coords,
  // placed at o.x/o.y). Point sets pair index-by-index; when counts
  // differ, the shorter polygon's longest edges are split at their
  // midpoints until counts match, so every caller vertex survives.
  // Progress clamps like morphShape (holds `from` / `to` outside the
  // window). Pairing quality depends on the caller listing both sets
  // in the same rotational order from a similar start point.
  function morphPoly(frame: number, o: MorphPolyOpts): string {
    o = o || ({} as MorphPolyOpts);
    const even = (pts: [number, number][], n: number): [number, number][] => {
      const out = pts.slice();
      while (out.length < n) {
        let bi = 0, bl = -1;
        for (let i = 0; i < out.length; i++) {
          const a = out[i], b = out[(i + 1) % out.length];
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (L > bl) { bl = L; bi = i; }
        }
        const a = out[bi], b = out[(bi + 1) % out.length];
        out.splice(bi + 1, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as [number, number]);
      }
      return out;
    };
    const n = Math.max(o.from.length, o.to.length);
    const A = even(o.from, n), B = even(o.to, n);
    const p = (Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut)(clamp01((frame - (o.at || 0)) / (o.dur || 40)));
    const rot = ((o.rot || 0) * Math.PI) / 180;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const cx = o.x || 0, cy = o.y || 0;
    const pts: string[] = [];
    for (let k = 0; k < n; k++) {
      const x = A[k][0] + (B[k][0] - A[k][0]) * p;
      const y = A[k][1] + (B[k][1] - A[k][1]) * p;
      pts.push((cx + x * cr - y * sr).toFixed(1) + ',' + (cy + x * sr + y * cr).toFixed(1));
    }
    return '<svg style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;">' +
      '<polygon points="' + pts.join(' ') + '" fill="' + (o.color || '#3E7CB1') + '"' +
      (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="' + (o.strokeWidth == null ? 3 : o.strokeWidth) + '" stroke-linejoin="round"' : '') +
      '/></svg>';
  }


  // dotFill — a travelling light fills each letter as it passes.
  // The word renders twice per letter: an outline copy that stands
  // from the first frame (-webkit-text-stroke over a transparent
  // fill) and a solid copy on top whose opacity rides the fill
  // amount. The dot walks the arc by arc length; a letter's fill
  // starts on the frame the dot's x crosses the letter's slot
  // centre (found by binary search over the window — the dot's x
  // is monotone on a left-to-right arc under a monotone easing)
  // and eases in over `fill` frames with a slight scale settle.
  // The arc itself is drawn dotted, with the travelled portion
  // re-stroked bright in the dot's colour. 'out' mirrors 'in'
  // exactly (dot walks back, letters drain); 'sustain' holds the
  // filled word, dot parked at the arc end. Frame-pure, no hash;
  // empty text returns ''.
  function dotFill(frame: number, o: DotFillOpts): string {
    o = o || ({} as DotFillOpts);
    const text = String(o.text || '');
    if (!text) return '';
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 60);
    const easeFn = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const w = o.w == null ? 1280 : o.w, h = o.h == null ? 720 : o.h;
    const cx0 = o.x == null ? w / 2 : o.x, cy0 = o.y == null ? h / 2 : o.y;
    const size = o.size == null ? 96 : o.size;
    const weight = o.weight == null ? 800 : o.weight;
    const fontFamily = o.fontFamily || 'system-ui';
    const gap = o.gap == null ? size * 0.1 : o.gap;
    const color = o.color || '#FBF6EC';
    const outline = o.outline || color;
    const outlineWidth = o.outlineWidth == null ? Math.max(1.5, size * 0.02) : Math.max(0, o.outlineWidth);
    const dotColor = o.dot || '#FFC53D';
    const dotR = o.dotR == null ? size * 0.09 : Math.max(0, o.dotR);
    const glow = o.glow !== false;
    const fill = Math.max(1, o.fill == null ? 9 : o.fill);
    const n = text.length;
    const adv = size * 0.66 + gap;
    const totalW = n * adv;
    const cxs: number[] = [];
    for (let i = 0; i < n; i++) cxs.push(cx0 - totalW / 2 + (i + 0.5) * adv);
    // The arc: caller polyline, or a quadratic bow over the word —
    // endpoints above the outer letters, peak `arc` px higher.
    let pts: [number, number][];
    if (o.pts && o.pts.length >= 2) {
      pts = o.pts;
    } else if (o.pts && o.pts.length === 1) {
      pts = [o.pts[0], o.pts[0]];
    } else {
      const arc = o.arc == null ? size * 1.1 : o.arc;
      const x0 = cxs[0] - adv * 0.4, x1 = cxs[n - 1] + adv * 0.4;
      const yEnd = cy0 - size * 0.72, yPeak = yEnd - arc;
      pts = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48, u = 1 - t;
        pts.push([u * u * x0 + 2 * u * t * cx0 + t * t * x1,
                  u * u * yEnd + 2 * u * t * (2 * yPeak - yEnd) + t * t * yEnd]);
      }
    }
    const cum: number[] = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = cum[cum.length - 1] || 1;
    const posAtP = (p: number): [number, number] => {
      const d = clamp01(p) * total;
      let lo = 0, hi = cum.length - 1;
      while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= d) lo = mid; else hi = mid; }
      const segLen = cum[hi] - cum[lo] || 1, f = (d - cum[lo]) / segLen;
      return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * f, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * f];
    };
    const pAt = (f: number): number => {
      if (mode === 'sustain') return 1;
      const q = easeFn(clamp01((f - at) / dur));
      return mode === 'out' ? 1 - q : q;
    };
    const p = pAt(frame);
    const [dx, dy] = posAtP(p);
    // Per-letter fill amount. The pass frame is where the dot's x
    // crosses the slot centre; outside the window the amounts are
    // pinned (outline before an 'in', solid before an 'out').
    const amount = (cx: number): number => {
      if (mode === 'sustain') return 1;
      if (mode === 'in') {
        if (frame <= at) return 0;
        if (posAtP(pAt(at + dur))[0] < cx) return 0; // arc never reaches
        let lo = at, hi = at + dur;
        for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (posAtP(pAt(mid))[0] < cx) lo = mid; else hi = mid; }
        return Easing.cubicOut(clamp01((frame - hi) / fill));
      }
      if (frame <= at) return 1;
      if (posAtP(pAt(at + dur))[0] > cx) return 1; // arc never reaches back
      let lo = at, hi = at + dur;
      for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (posAtP(pAt(mid))[0] > cx) lo = mid; else hi = mid; }
      return 1 - Easing.cubicOut(clamp01((frame - hi) / fill));
    };
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    let spans = '';
    for (let i = 0; i < n; i++) {
      const ch = esc(text.charAt(i));
      const place = 'position:absolute;left:0;top:0;white-space:pre;transform:translate(' +
        cxs[i].toFixed(1) + 'px,' + cy0.toFixed(1) + 'px) translate(-50%,-50%)';
      spans += '<span style="' + place + ';color:transparent;-webkit-text-stroke:' +
        outlineWidth.toFixed(2) + 'px ' + outline + ';">' + ch + '</span>';
      const a = amount(cxs[i]);
      if (a > 0) {
        spans += '<span style="' + place + ' scale(' + (0.94 + 0.06 * a).toFixed(3) +
          ');color:' + color + ';opacity:' + a.toFixed(3) + ';">' + ch + '</span>';
      }
    }
    const letters = '<div style="position:absolute;left:0;top:0;font-family:' + fontFamily +
      ';font-size:' + size + 'px;font-weight:' + weight + ';white-space:nowrap;">' + spans + '</div>';
    // The dotted arc, its travelled portion bright, and the light.
    let dAttr = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length; i++) dAttr += ' L ' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
    const bright = mode === 'out'
      ? '0 ' + (p * 1000).toFixed(1) + ' ' + ((1 - p) * 1000).toFixed(1) + ' 1000'
      : (p * 1000).toFixed(1) + ' 1000';
    const arcSvg = '<div style="position:absolute;inset:0;pointer-events:none;"><svg width="' + w + '" height="' + h + '">' +
      '<path d="' + dAttr + '" fill="none" stroke="' + outline + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 11" opacity="0.35"/>' +
      '<path d="' + dAttr + '" fill="none" stroke="' + dotColor + '" stroke-width="3" stroke-linecap="round" pathLength="1000" stroke-dasharray="' + bright + '" opacity="0.8"/>' +
      (glow && dotR > 0 ? '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + (dotR * 2.6).toFixed(1) + '" fill="' + dotColor + '" opacity="0.25"/>' : '') +
      (dotR > 0 ? '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + dotR.toFixed(1) + '" fill="' + dotColor + '"/>' +
        '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + (dotR * 0.45).toFixed(1) + '" fill="#FFFFFF"/>' : '') +
      '</svg></div>';
    return letters + arcSvg;
  }

// flame — abstract fire from bobbing bars. Two bar layers (the
  // body and a paler, shorter core) stand on the baseline; each
  // bar's height is a centre-peaked profile times a hash factor,
  // flickering on its own seeded phase, its bottom bobbing and
  // its x wiggling — the @dash_nc construction. Colour keys to
  // heat (profile + flicker), so the middle burns palest and the
  // edges stay deep red. Embers rise on hash lifecycles above the
  // body; a radial heat glow sits behind. The envelope grows the
  // bars in (each on a hash-staggered share), dies them down, or
  // holds the burn. Frame-pure; cols <= 0 returns ''.
  function flame(frame: number, o: FlameOpts): string {
    o = o || ({} as FlameOpts);
    const cols = o.cols == null ? 28 : Math.floor(o.cols);
    if (cols <= 0) return '';
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const w = o.w == null ? 1280 : o.w, h = o.h == null ? 720 : o.h;
    const cx = o.x == null ? w / 2 : o.x;
    const baseY = o.y == null ? h * 0.78 : o.y;
    const width = o.width == null ? 420 : Math.max(1, o.width);
    const height = o.height == null ? 300 : Math.max(1, o.height);
    const colors = o.colors && o.colors.length ? o.colors
      : ['#C62F1D', '#E85D1F', '#F59E0B', '#FFC53D', '#FFF3C4'];
    const sparks = o.sparks == null ? 26 : Math.max(0, Math.floor(o.sparks));
    const seed = o.seed == null ? 7 : o.seed;
    const speed = o.speed == null ? 1 : o.speed;
    const env = mode === 'sustain' ? 1
      : mode === 'out' ? 1 - easeFn(clamp01((frame - at) / dur))
      : easeFn(clamp01((frame - at) / dur));
    const heatColor = (heat: number): string =>
      colors[Math.min(colors.length - 1, Math.floor(clamp01(heat) * colors.length))];
    const bars = (n: number, wid: number, hei: number, seedOff: number, heatBoost: number): string => {
      const slot = wid / n, barW = slot * 0.84;
      let out = '';
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        const profile = Math.pow(Math.sin(Math.PI * u), 0.6);
        const hVar = 0.86 + 0.28 * hash(seed * 101 + seedOff + i * 7.31);
        const phase = hash(seed * 57 + seedOff + i * 3.97) * Math.PI * 2;
        const rate = (0.16 + 0.15 * hash(seed * 31 + seedOff + i * 5.13)) * speed;
        const flick = 0.88 + 0.2 * Math.sin(frame * rate + phase)
          + 0.05 * Math.sin(frame * rate * 2.7 + phase * 1.7);
        const grow = clamp01(env * 1.35 - hash(seed * 73 + seedOff + i * 9.17) * 0.35);
        const barH = hei * (0.22 + 0.78 * profile) * hVar * flick * grow;
        if (barH < 1) continue;
        const bobY = Math.sin(frame * rate + phase) * hei * 0.035 * grow;
        const wigX = Math.sin(frame * rate * 0.7 + phase * 2.1) * slot * 0.16;
        const bx = cx - wid / 2 + (i + 0.5) * slot + wigX - barW / 2;
        const by = baseY - bobY - barH;
        const heat = profile * 0.72 + (flick - 0.88) * 0.85 + heatBoost;
        const lean = Math.sin(frame * rate * 0.85 + phase * 1.3) * 3.2 * grow;
        out += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) +
          '" width="' + barW.toFixed(1) + '" height="' + barH.toFixed(1) +
          '" rx="' + (barW / 2).toFixed(1) + '" fill="' + heatColor(heat) +
          '" transform="rotate(' + lean.toFixed(2) + ' ' + (bx + barW / 2).toFixed(1) + ' ' + baseY.toFixed(1) + ')"/>';
      }
      return out;
    };
    let body = '';
    if (o.glow !== false && env > 0.01) {
      const gid = 'flame-glow-' + Math.round(seed * 1000);
      body += '<defs><radialGradient id="' + gid + '">' +
        '<stop offset="0%" stop-color="' + colors[Math.min(1, colors.length - 1)] +
        '" stop-opacity="' + (0.34 * env).toFixed(3) + '"/>' +
        '<stop offset="100%" stop-color="' + colors[Math.min(1, colors.length - 1)] +
        '" stop-opacity="0"/></radialGradient></defs>' +
        '<ellipse cx="' + cx.toFixed(1) + '" cy="' + (baseY - height * 0.3).toFixed(1) +
        '" rx="' + (width * 0.74).toFixed(1) + '" ry="' + (height * 0.64).toFixed(1) +
        '" fill="url(#' + gid + ')"/>';
    }
    body += bars(cols, width, height, 0, 0);
    body += bars(Math.max(3, Math.round(cols * 0.55)), width * 0.62, height * 0.56, 401, 0.3);
    for (let j = 0; j < sparks; j++) {
      const life = 46 + hash(seed * 131 + j * 11.3) * 44;
      const t = ((frame + hash(seed * 137 + j * 6.71) * life) % life) / life;
      const op = Math.sin(Math.PI * t) * 0.9 * env;
      if (op < 0.02) continue;
      const sx = cx + (hash(seed * 139 + j * 4.37) - 0.5) * width * 0.8
        + Math.sin(t * 5 + j) * 14 + t * (hash(seed * 149 + j * 8.53) - 0.5) * 70;
      const sy = baseY - height * 0.32 - t * height * 0.98;
      const r = (1 - t) * 3.1 + 0.8;
      body += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) +
        '" r="' + r.toFixed(1) + '" fill="' + heatColor(0.55 + hash(seed * 151 + j) * 0.4) +
        '" opacity="' + op.toFixed(3) + '"/>';
    }
    return '<div style="position:absolute;inset:0;pointer-events:none;"><svg width="' + w +
      '" height="' + h + '">' + body + '</svg></div>';
  }

  // foldPlane — perspective accordion fold over wrapped HTML: the
  // picture is cut into `folds` strips (the venetianBlinds crop
  // window), each strip hinged on its leading edge and rotated
  // alternately +/- angle*amount in perspective. Strip i starts
  // where strip i-1's projected far edge lands (positions compress
  // by cos), and translateZ carries its hinge to that edge's
  // depth (the depth zigzags 0, +d, 0, +d...), so the strips join
  // like a real paper fan instead of floating as separate slats.
  // Alternate strips take a dark shade overlay (and the facing
  // strips a faint light one) so the fold reads even on flat
  // colour. Flat passes the html through untouched.
  function foldPlane(frame: number, o: FoldPlaneOpts): string {
    o = o || ({} as FoldPlaneOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const speed = o.speed || 0;
    const amt = mode === 'sustain'
      ? (speed > 0 ? 0.89 + 0.11 * Math.sin(frame * speed - Math.PI / 2) : 1)
      : mode === 'out' ? 1 - easeFn(clamp01((frame - at) / dur))
      : easeFn(clamp01((frame - at) / dur));
    if (amt <= 0.001) return html;
    const x = o.x || 0, y = o.y || 0;
    const w = o.w || 1280, h = o.h || 720;
    const folds = Math.max(1, Math.round(o.folds == null ? 6 : o.folds));
    const angle = Math.min(80, Math.max(0, o.angle == null ? 42 : o.angle)) * amt;
    const persp = o.perspective == null ? 900 : Math.max(50, o.perspective);
    const shade = Math.min(0.8, Math.max(0, o.shade == null ? 0.32 : o.shade));
    const rad = angle * Math.PI / 180;
    const cosA = Math.cos(rad), sinA = Math.sin(rad);
    const vertical = o.axis === 'y';
    const span = vertical ? w : h;
    const strip = span / folds;
    const start = (vertical ? x : y) + (span - span * cosA) / 2;
    const depth = strip * sinA;
    let out = '';
    for (let i = 0; i < folds; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      const z = i % 2 === 0 ? 0 : depth;
      const pos = start + i * strip * cosA;
      const rot = (vertical ? 'rotateY(' : 'rotateX(') + (dir * angle).toFixed(2) + 'deg)';
      const transform = 'transform:perspective(' + persp + 'px) translateZ(' + z.toFixed(1) + 'px) ' + rot + ';';
      const origin = vertical ? 'transform-origin:0% 50%;' : 'transform-origin:50% 0%;';
      const shadeDiv = shade > 0
        ? '<div style="position:absolute;inset:0;background:' +
          (dir > 0 ? 'rgba(255,255,255,' + (shade * 0.45 * amt).toFixed(3) + ')'
                   : 'rgba(0,0,0,' + (shade * amt).toFixed(3) + ')') + ';"></div>'
        : '';
      const outer = vertical
        ? 'left:' + pos.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;width:' + strip.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;'
        : 'left:' + x.toFixed(1) + 'px;top:' + pos.toFixed(1) + 'px;width:' + w.toFixed(1) + 'px;height:' + strip.toFixed(1) + 'px;';
      const inner = vertical
        ? 'left:' + (-(x + i * strip)).toFixed(1) + 'px;top:' + (-y).toFixed(1) + 'px;'
        : 'left:' + (-x).toFixed(1) + 'px;top:' + (-(y + i * strip)).toFixed(1) + 'px;';
      out += '<div style="position:absolute;' + outer + 'overflow:hidden;' + origin + transform + '">' +
        '<div style="position:absolute;' + inner + 'width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;">' + html + '</div>' +
        shadeDiv + '</div>';
    }
    return '<div style="position:absolute;inset:0;overflow:hidden;">' + out + '</div>';
  }

  // tileScroll — seamless tiling of arbitrary html (CC RepeTile /
  // Motion Tile): the wrapped content, authored in tile coordinates
  // (0..tileW, 0..tileH), repeats in a grid filling the region and
  // the whole field scrolls on vx/vy px/frame, wrapping on the tile
  // period so the loop is seamless. With mirror, alternate cells
  // flip (scaleX/scaleY -1) so edges always match even when the
  // tile art does not wrap, and the wrap period doubles to 2 tiles
  // so parity survives the wrap. mode in/out fades the field over
  // the window; sustain holds it. The region clips.
  function tileScroll(frame: number, o: TileScrollOpts): string {
    o = o || ({} as TileScrollOpts);
    const html = o.html || '';
    if (!html) return '';
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const env = mode === 'sustain' ? 1
      : mode === 'out' ? 1 - easeFn(clamp01((frame - at) / dur))
      : easeFn(clamp01((frame - at) / dur));
    if (env <= 0.001) return '';
    const x = o.x || 0, y = o.y || 0;
    const w = o.w || 1280, h = o.h || 720;
    const tileW = Math.max(20, o.tileW == null ? 320 : o.tileW);
    const tileH = Math.max(20, o.tileH == null ? 180 : o.tileH);
    const mirror = !!o.mirror;
    const wrap = (v: number, period: number): number => ((v % period) + period) % period;
    const ox = wrap(frame * (o.vx == null ? 2 : o.vx), mirror ? tileW * 2 : tileW);
    const oy = wrap(frame * (o.vy || 0), mirror ? tileH * 2 : tileH);
    const cols = Math.min(64, Math.ceil(w / tileW) + 3);
    const rows = Math.min(64, Math.ceil(h / tileH) + 3);
    let cells = '';
    for (let j = -1; j < rows - 1; j++) {
      for (let i = -1; i < cols - 1; i++) {
        const fx = mirror && ((i % 2) + 2) % 2 === 1;
        const fy = mirror && ((j % 2) + 2) % 2 === 1;
        const flip = fx || fy
          ? 'transform:scale(' + (fx ? -1 : 1) + ',' + (fy ? -1 : 1) + ');'
          : '';
        cells += '<div style="position:absolute;left:' + (i * tileW - ox).toFixed(1) +
          'px;top:' + (j * tileH - oy).toFixed(1) + 'px;width:' + tileW.toFixed(1) +
          'px;height:' + tileH.toFixed(1) + 'px;overflow:hidden;' + flip + '">' + html + '</div>';
      }
    }
    return '<div style="position:absolute;left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) +
      'px;width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) +
      'px;overflow:hidden;opacity:' + env.toFixed(3) + ';">' + cells + '</div>';
  }

  // vegasStroke — contour light segments racing around letter
  // outlines (the AE Vegas beat): the word stands as a faint full
  // outline, and short bright segments travel along the glyph
  // contours — SVG text stroke-dasharray whose dashoffset advances
  // by frame, duplicated as two wider, fainter glow layers under a
  // bright core so the streaks bloom like neon. `segs` is how many
  // segment periods fit a size*2.4 contour run (more = shorter,
  // denser segments), `len` the lit fraction of each period,
  // `speed` the travel in px/frame (sign flips direction; the
  // pattern is identical after period/speed frames). mode in/out
  // fades only the racing segments over [at, at + dur] — the base
  // outline (opacity `base`) always stands, so the word is legible
  // before the light arrives; sustain holds the segments lit.
  // Distinct from shine (a band across the content, not along
  // contours), drawOn (a path draws once and stays), borderBeam
  // (a rect border, not glyph contours) and marchingAnts (discrete
  // editor dashes on a rect). Empty text returns ''.
  function vegasStroke(frame: number, o: VegasStrokeOpts): string {
    o = o || ({} as VegasStrokeOpts);
    const text = String(o.text == null ? '' : o.text);
    if (!text) return '';
    const w = o.w || 1280, h = o.h || 720;
    const size = Math.max(8, o.size || 160);
    const x = o.x == null ? w / 2 : o.x;
    const y = o.y == null ? h / 2 : o.y;
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const env = mode === 'sustain' ? 1
      : mode === 'out' ? 1 - easeFn(clamp01((frame - at) / dur))
      : easeFn(clamp01((frame - at) / dur));
    const segs = Math.max(1, Math.min(24, Math.round(o.segs == null ? 3 : o.segs)));
    const period = (size * 2.4) / segs;
    const len = Math.max(0.02, Math.min(0.95, o.len == null ? 0.32 : o.len));
    const dash = period * len, gap = period - dash;
    const speed = o.speed == null ? size * 0.045 : o.speed;
    const off = -(((frame * speed) % period) + period) % period;
    const sw = Math.max(0.5, o.strokeWidth == null ? size * 0.045 : o.strokeWidth);
    const glow = Math.max(0, o.glow == null ? 1 : o.glow);
    const color = o.color || '#4EA8FF';
    const core = o.core || '#EAF6FF';
    const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const common = ' x="' + x.toFixed(1) + '" y="' + y.toFixed(1) +
      '" text-anchor="middle" dominant-baseline="central"' +
      ' font-family="' + (o.fontFamily || 'system-ui, sans-serif') +
      '" font-size="' + size.toFixed(1) + '" font-weight="' + (o.weight || 800) + '"' +
      (o.letterSpacing ? ' letter-spacing="' + o.letterSpacing + '"' : '');
    const seg = (stroke: string, width: number, opacity: number): string =>
      '<text' + common + ' fill="none" stroke="' + stroke +
      '" stroke-width="' + width.toFixed(2) + '" stroke-linecap="round"' +
      ' stroke-dasharray="' + dash.toFixed(2) + ' ' + gap.toFixed(2) +
      '" stroke-dashoffset="' + off.toFixed(2) +
      '" opacity="' + opacity.toFixed(3) + '">' + esc + '</text>';
    let layers = '<text' + common + ' fill="' + (o.fill || 'none') +
      '" stroke="' + color + '" stroke-width="' + sw.toFixed(2) +
      '" opacity="' + Math.max(0, Math.min(1, o.base == null ? 0.2 : o.base)).toFixed(3) +
      '">' + esc + '</text>';
    if (env > 0.001) {
      if (glow > 0) {
        layers += seg(color, sw * (2 + 3.2 * glow), 0.16 * env);
        layers += seg(color, sw * (1 + 1.4 * glow), 0.38 * env);
      }
      layers += seg(core, sw, env);
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + layers + '</svg>';
  }

  // particleTunnel — particles streaming through a tunnel: dots
  // spawn near a vanishing point and rush outward past the camera
  // on a perspective scale (small/faint at the centre, large/bright
  // at the edges), hash-seeded angles, lanes and depths looping
  // seamlessly — each particle's depth phase is
  // frac(hash + frame*speed), so the whole field repeats every
  // 1/speed frames and a wrap is hidden by fading the particle in
  // at birth and out as it passes the camera. The perspective
  // scale s = 0.1/(1-p+0.1) (radius rides s^0.75) keeps the far
  // field compressed near
  // the vanishing point and lets the near field accelerate away,
  // which is the rush read. `streak` (default 1, 0 disables) draws
  // a radial motion streak behind each dot, lengthening as it
  // nears; `spin` rotates the whole field in rad/frame. mode
  // in/out/sustain rides the stream density (visible count =
  // n * envelope), eased on fn (cubicOut default). Distinct from
  // speedLines (streak lines at a fixed gap, no depth scale) and
  // particleField (ambient drift, no vanishing point).
  function particleTunnel(frame: number, o: ParticleTunnelOpts): string {
    o = o || ({} as ParticleTunnelOpts);
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x;
    const cy = o.y == null ? h / 2 : o.y;
    const mode = o.mode === 'out' ? 'out' : o.mode === 'sustain' ? 'sustain' : 'in';
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const easeFn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const env = mode === 'sustain' ? 1
      : mode === 'out' ? 1 - easeFn(clamp01((frame - at) / dur))
      : easeFn(clamp01((frame - at) / dur));
    const n = Math.max(0, Math.min(600, Math.round(o.n == null ? 160 : o.n)));
    const visible = Math.round(n * env);
    if (visible <= 0) return '';
    const speed = o.speed == null ? 0.009 : o.speed;
    const spin = o.spin || 0;
    const streak = Math.max(0, o.streak == null ? 1 : o.streak);
    const rMax = Math.max(1, o.rMax == null ? 7 : o.rMax);
    const seed = o.seed == null ? 1 : o.seed;
    const colors = o.colors && o.colors.length ? o.colors : [o.color || '#BFE3FF'];
    const maxR = Math.hypot(w, h) / 2 * 1.15;
    interface Dot { p: number; html: string }
    const dots: Dot[] = [];
    for (let i = 0; i < visible; i++) {
      const ha = hash(i * 12.9 + seed * 7.1 + 31);
      const hl = hash(i * 78.2 + seed * 3.7 + 17);
      const hd = hash(i * 37.7 + seed * 1.9 + 43);
      const hs = hash(i * 53.3 + seed * 0.7 + 59);
      const raw = hd + frame * speed;
      const p = raw - Math.floor(raw);
      const s = 0.1 / (1 - p + 0.1);
      const ang = ha * Math.PI * 2 + frame * spin;
      const lane = 0.3 + 0.85 * hl;
      const rad = maxR * lane * Math.pow(s, 0.75);
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      const r = (0.7 + (rMax - 0.7) * Math.pow(s, 1.4)) * (0.6 + 0.7 * hs);
      const fade = clamp01(p / 0.07) * clamp01((1 - p) / 0.06);
      const op = fade * (0.22 + 0.78 * s);
      if (op <= 0.004) continue;
      const ink = colors[i % colors.length];
      let html = '';
      if (streak > 0) {
        const back = Math.max(0, 1 - 0.16 * streak * (0.35 + s));
        html += '<line x1="' + (cx + Math.cos(ang) * rad * back).toFixed(1) +
          '" y1="' + (cy + Math.sin(ang) * rad * back).toFixed(1) +
          '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) +
          '" stroke="' + ink + '" stroke-width="' + Math.max(0.6, r * 0.85).toFixed(2) +
          '" stroke-linecap="round" opacity="' + (op * 0.5).toFixed(3) + '"/>';
      }
      html += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
        '" r="' + r.toFixed(2) + '" fill="' + ink +
        '" opacity="' + op.toFixed(3) + '"/>';
      dots.push({ p, html });
    }
    if (!dots.length) return '';
    dots.sort((a, b) => a.p - b.p);
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      dots.map((d) => d.html).join('') + '</svg>';
  }


  // emitterTrail — a particle emitter riding a path: sparks are
  // born at a moving producer point (the pathFly arc-length walk,
  // so a traveller placed with pathFly on the same pts/at/dur/fn
  // sits exactly at the head of its wake), then age in place —
  // hash-jittered at birth, drifting on vx/vy, shrinking and
  // fading over their longevity — so the trail is a decaying
  // wake behind the traveller, not copies of it. Births are a
  // pure function of the frame: particle k is born at
  // at + k / rate (fractional, so births spread along the path
  // instead of clustering once per frame), its birth position
  // is the producer
  // position on that frame, and it lives `life` frames; only
  // births inside [at, at + dur] happen, so after the producer
  // stops the wake decays to nothing by at + dur + life.
  // `rate` (default 3) births per frame (fractional rates
  // spread evenly), `life` (default 45) the longevity in
  // frames, `r` (default 6) the birth radius, `spread`
  // (default 7) the birth jitter radius, `vx`/`vy` the drift
  // in px/frame (vy negative rises like smoke), `shrink`
  // (default 0.8) the fraction of radius lost over a life —
  // negative grows, the smoke-puff read — `wobble` (default 2)
  // a per-particle sway in px, `head` (default true) draws a
  // bright core at the producer while it travels. Distinct
  // from trail (ghost copies of the traveller itself), burst
  // (one explosion, no moving producer) and particleField
  // (ambient drift, no producer at all).
  function emitterTrail(frame: number, o: EmitterTrailOpts): string {
    o = o || ({} as EmitterTrailOpts);
    const pts = o.pts || [];
    if (!pts.length) return '';
    const w = o.w || 1280, h = o.h || 720;
    const at = o.at || 0, dur = Math.max(1, o.dur || 90);
    const rate = Math.max(0, Math.min(20, o.rate == null ? 3 : o.rate));
    const life = Math.max(1, Math.min(300, o.life == null ? 45 : o.life));
    if (rate <= 0 || frame < at || frame >= at + dur + life) return '';
    const r0 = Math.max(0.5, o.r == null ? 6 : o.r);
    const spread = Math.max(0, o.spread == null ? 7 : o.spread);
    const vx = o.vx || 0, vy = o.vy || 0;
    const shrink = Math.max(-3, Math.min(0.98, o.shrink == null ? 0.8 : o.shrink));
    const wobble = Math.max(0, o.wobble == null ? 2 : o.wobble);
    const seed = o.seed == null ? 1 : o.seed;
    const colors = o.colors && o.colors.length ? o.colors : [o.color || '#FFC53D'];
    const flyOpts: PathFlyOpts = { pts, at, dur, fn: o.fn };
    // Particle k is born at at + k / rate; only births in
    // [at, at + dur] and younger than `life` can be visible, so
    // the k window is bounded by rate * life however long the
    // producer has been travelling.
    const kFirst = Math.max(0, Math.ceil((frame - life - at + 1) * rate));
    const kLast = Math.min(Math.floor((dur + 1) * rate) - 1, Math.floor((frame - at + 1) * rate) - 1);
    let body = '';
    for (let k = kFirst; k <= kLast; k++) {
      const birth = at + k / rate;
      if (birth > at + dur) continue;
      const age = frame - birth;
      if (age < 0 || age >= life) continue;
      const q = pathFly(birth, flyOpts);
      const ha = hash(k * 12.9 + seed * 7.1 + 101) * Math.PI * 2;
      const hj = Math.sqrt(hash(k * 78.2 + seed * 3.7 + 103)) * spread;
      const hs = 0.55 + 0.75 * hash(k * 37.7 + seed * 1.9 + 107);
      const hp = hash(k * 53.3 + seed * 0.7 + 109) * Math.PI * 2;
      const f = age / life;
      const px = q.x + Math.cos(ha) * hj + vx * age + Math.sin(age * 0.32 + hp) * wobble * f;
      const py = q.y + Math.sin(ha) * hj + vy * age + Math.cos(age * 0.27 + hp) * wobble * f;
      const r = Math.max(0.3, r0 * hs * (1 - shrink * f));
      const op = clamp01((age + 1) / Math.max(1, life * 0.08)) * Math.pow(1 - f, 1.4) * 0.95;
      if (op <= 0.004) continue;
      body += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
        '" r="' + r.toFixed(2) + '" fill="' + colors[k % colors.length] +
        '" opacity="' + op.toFixed(3) + '"/>';
    }
    if (o.head !== false && frame >= at && frame <= at + dur) {
      const q = pathFly(frame, flyOpts);
      body += '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) +
        '" r="' + (r0 * 0.9).toFixed(2) + '" fill="#FFFFFF" opacity="0.95"/>' +
        '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) +
        '" r="' + (r0 * 0.45).toFixed(2) + '" fill="' + colors[0] + '" opacity="1"/>';
    }
    if (!body) return '';
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }


  // flowField — streamlines through a seeded noise angle field:
  // every point of the stage holds a direction (value noise over
  // hash knots, smoothstep-interpolated, scaled by `curl` turns),
  // and `n` streamlines are integrated through it step by step
  // from hash-scattered starts, so the picture is the classic
  // generative flow field — silk currents that never cross
  // themselves the way random walks do. The field itself drifts
  // (`speed` noise-units/frame along the noise y axis), so in
  // sustain the currents slowly re-route instead of freezing;
  // speed 0 freezes the field exactly. `mode:'in'` (default)
  // grows each streamline along its own length on a hash
  // stagger over [at, at + dur]; 'out' retracts them the same
  // way; 'sustain' holds them full (`at`/`dur` ignored).
  // `steps` (default 42) x `step` px (default 9) is the line
  // length, `scale` (default 0.0016) the noise frequency per
  // px (smaller = broader currents), `curl` (default 2) how
  // many full turns the noise range maps to — 0 makes every
  // line straight along `angle` (default 0 rad). Distinct from
  // particleField (drifting dots, no field), waveLine (one sine
  // ribbon) and meshWarp (warps html, draws nothing).
  function flowField(frame: number, o: FlowFieldOpts): string {
    o = o || ({} as FlowFieldOpts);
    const w = o.w || 1280, h = o.h || 720;
    const x0 = o.x || 0, y0 = o.y || 0;
    const at = o.at || 0, dur = Math.max(1, o.dur || 45);
    const mode = o.mode || 'in';
    const fnE = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    let env = 1;
    if (mode === 'in') env = fnE(clamp01((frame - at) / dur));
    else if (mode === 'out') env = 1 - fnE(clamp01((frame - at) / dur));
    if (env <= 0) return '';
    const n = Math.max(0, Math.min(600, Math.round(o.n == null ? 90 : o.n)));
    if (!n) return '';
    const steps = Math.max(2, Math.min(240, Math.round(o.steps == null ? 42 : o.steps)));
    const step = Math.max(1, o.step == null ? 9 : o.step);
    const scale = o.scale == null ? 0.0016 : o.scale;
    const curl = o.curl == null ? 2 : o.curl;
    const speed = o.speed == null ? 0.0035 : o.speed;
    const base = o.angle || 0;
    const width = Math.max(0.4, o.width == null ? 2 : o.width);
    const seed = o.seed == null ? 1 : o.seed;
    const colors = o.colors && o.colors.length ? o.colors : [o.color || '#4EA8FF'];
    const drift = frame * speed;
    const lat = (ix: number, iy: number): number =>
      hash(ix * 127.1 + iy * 311.7 + seed * 74.7 + 13);
    const noise = (nx: number, ny: number): number => {
      const ix = Math.floor(nx), iy = Math.floor(ny);
      const fx = nx - ix, fy = ny - iy;
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const a = lat(ix, iy), b = lat(ix + 1, iy);
      const c = lat(ix, iy + 1), d = lat(ix + 1, iy + 1);
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
    let body = '';
    for (let i = 0; i < n; i++) {
      const hs = hash(i * 12.9 + seed * 7.1 + 211);
      const reveal = clamp01(env * 1.35 - hs * 0.35);
      const drawn = Math.floor(steps * reveal);
      if (drawn < 2) continue;
      let px = x0 + hash(i * 78.2 + seed * 3.7 + 223) * w;
      let py = y0 + hash(i * 37.7 + seed * 1.9 + 227) * h;
      let pts = px.toFixed(1) + ',' + py.toFixed(1);
      for (let k = 0; k < drawn; k++) {
        const ang = base + noise(px * scale, py * scale + drift) * curl * Math.PI * 2;
        px += Math.cos(ang) * step;
        py += Math.sin(ang) * step;
        pts += ' ' + px.toFixed(1) + ',' + py.toFixed(1);
      }
      const op = (0.3 + 0.65 * hash(i * 53.3 + seed * 0.7 + 229)) * Math.min(1, reveal * 3);
      body += '<polyline points="' + pts + '" fill="none" stroke="' +
        colors[i % colors.length] + '" stroke-width="' + width.toFixed(2) +
        '" stroke-linecap="round" stroke-linejoin="round" opacity="' +
        op.toFixed(3) + '"/>';
    }
    if (!body) return '';
    return '<svg style="position:absolute;left:0;top:0;" width="' + (x0 + w) +
      '" height="' + (y0 + h) + '" viewBox="0 0 ' + (x0 + w) + ' ' + (y0 + h) +
      '">' + body + '</svg>';
  }

  // donutChart — an animated donut/pie: each datum owns a slice
  // of the ring (share = v / total) and sweeps in clockwise from
  // its slot start on a stagger (the chart gap next to `bars`;
  // remotion-bits ships charts as a headline category), while
  // the centre number counts up by exactly the share that has
  // landed, so it reads the total the moment the last slice
  // settles. `data` is [{ v, k?, c? }] like `bars`; `r`
  // (default 180) is the outer radius, `thick` (default r*0.42)
  // the ring thickness — thick = r is a pie. `gap` (default 2)
  // degrees of breathing room between slices, `start` (default
  // -90, the top) where the first slice begins, `reverse`
  // sweeps counter-clockwise. Each slice sweeps over `dur`
  // (default 36) starting `stagger` (default 6) frames after
  // the previous, eased on `fn` (cubicOut default);
  // `mode:'out'` drains in reverse stagger (centre counts back
  // down), 'sustain' holds the finished chart. Outside labels
  // (`labels`, default true) name each slice with its percent
  // and slide out as it lands; `centerLabel` sits under the
  // counted total (`suffix`/`decimals` format it), `highlight`
  // pulls one slice radially out by `pull` (default 14) px as
  // it lands. A faint `track` ring (default true) stands
  // behind the slices while the chart is on stage. Label ink
  // defaults cream for dark stages; pass `labelColor` on light
  // grounds. Distinct from `bars` (columns, no shares) and
  // `rings` (ambient pulses, no data).
  function donutChart(frame: number, o: DonutChartOpts): string {
    o = o || ({} as DonutChartOpts);
    const data = (o.data || []).filter((d) => d && d.v > 0);
    if (!data.length) return '';
    const total = data.reduce((a, d) => a + d.v, 0);
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? h / 2 : o.y;
    const r = Math.max(10, o.r == null ? 180 : o.r);
    const thick = Math.max(2, Math.min(r, o.thick == null ? r * 0.42 : o.thick));
    const rm = r - thick / 2;
    const gap = Math.max(0, o.gap == null ? 2 : o.gap);
    const start = o.start == null ? -90 : o.start;
    const dir = o.reverse ? -1 : 1;
    const at = o.at || 0, dur = Math.max(1, o.dur || 36);
    const stagger = o.stagger == null ? 6 : o.stagger;
    const mode = o.mode || 'in';
    const fnE = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const n = data.length;
    const prog = data.map((d, i) => {
      if (mode === 'sustain') return 1;
      if (mode === 'out') return 1 - fnE(clamp01((frame - at - (n - 1 - i) * stagger) / dur));
      return fnE(clamp01((frame - at - i * stagger) / dur));
    });
    if (prog.every((p) => p <= 0)) return '';
    const palette = o.colors && o.colors.length ? o.colors :
      ['#4EA8FF', '#FFC53D', '#FF6B81', '#3FB6A8', '#B18CFF', '#FF8A4C'];
    const ink = o.labelColor || '#FBF6EC';
    const esc = (t: string): string =>
      t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const pt = (ccx: number, ccy: number, deg: number, rad: number): [number, number] => {
      const a = deg * Math.PI / 180;
      return [ccx + Math.cos(a) * rad, ccy + Math.sin(a) * rad];
    };
    let body = '';
    if (o.track !== false) {
      body += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
        '" r="' + rm.toFixed(1) + '" fill="none" stroke="' + ink +
        '" stroke-width="' + thick.toFixed(1) + '" opacity="0.12"/>';
    }
    let acc = 0, landed = 0;
    const labelEls: string[] = [];
    data.forEach((d, i) => {
      const frac = d.v / total;
      const slot = frac * 360;
      const p = prog[i];
      landed += d.v * p;
      const a0 = start + dir * (acc + gap / 2);
      const sweep = Math.max(0, (slot - gap) * p);
      const mid = start + dir * (acc + slot / 2);
      acc += slot;
      if (sweep <= 0.01) return;
      const pull = (o.highlight === i ? (o.pull == null ? 14 : o.pull) : 0) * p;
      const [pcx, pcy] = pt(cx, cy, mid, pull);
      const col = d.c || o.color || palette[i % palette.length];
      if (sweep >= 359.9) {
        body += '<circle cx="' + pcx.toFixed(1) + '" cy="' + pcy.toFixed(1) +
          '" r="' + rm.toFixed(1) + '" fill="none" stroke="' + col +
          '" stroke-width="' + thick.toFixed(1) + '"/>';
      } else {
        const [sx, sy] = pt(pcx, pcy, a0, rm);
        const [ex, ey] = pt(pcx, pcy, a0 + dir * sweep, rm);
        body += '<path d="M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
          ' A ' + rm.toFixed(1) + ' ' + rm.toFixed(1) + ' 0 ' +
          (sweep > 180 ? 1 : 0) + ' ' + (dir > 0 ? 1 : 0) + ' ' +
          ex.toFixed(1) + ' ' + ey.toFixed(1) + '" fill="none" stroke="' + col +
          '" stroke-width="' + thick.toFixed(1) + '"/>';
      }
      if (o.labels !== false && p > 0.01) {
        const lr = r + 16 + 14 * p + pull;
        const [lx, ly] = pt(cx, cy, mid, lr);
        const anchor = Math.cos(mid * Math.PI / 180) > 0.25 ? 'start' :
          Math.cos(mid * Math.PI / 180) < -0.25 ? 'end' : 'middle';
        const name = d.k ? esc(d.k) + ' ' : '';
        labelEls.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) +
          '" text-anchor="' + anchor + '" dominant-baseline="middle" font-family="system-ui" font-size="' +
          (o.labelSize || 24) + '" font-weight="700" fill="' + ink +
          '" opacity="' + p.toFixed(3) + '">' + name +
          Math.round(frac * 100) + '%</text>');
      }
    });
    body += labelEls.join('');
    const dec = Math.max(0, Math.min(3, Math.round(o.decimals || 0)));
    const cSize = o.centerSize || Math.round(r * 0.4);
    body += '<text x="' + cx.toFixed(1) + '" y="' +
      (cy + (o.centerLabel ? -cSize * 0.18 : 0)).toFixed(1) +
      '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="' +
      cSize + '" font-weight="800" fill="' + ink + '">' +
      landed.toFixed(dec) + esc(o.suffix || '') + '</text>';
    if (o.centerLabel) {
      body += '<text x="' + cx.toFixed(1) + '" y="' +
        (cy + cSize * 0.52).toFixed(1) +
        '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="' +
        Math.max(11, Math.round(cSize * 0.3)) +
        '" font-weight="600" letter-spacing="3" fill="' + ink +
        '" opacity="0.65">' + esc(o.centerLabel) + '</text>';
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }


  // waveform — an audio-style spectrum visualizer: `n` (default
  // 48) rounded bars bounce on seeded hash phases (two sines per
  // bar at hash-drawn frequencies, so neighbours never move in
  // lockstep), the podcast / voice-note read that pairs with the
  // sfx score. `profile` shapes the resting spectrum: 'bell'
  // (default, centre tall — a voice), 'fall' (low end tall, the
  // classic analyser slope) or 'flat'. Pass `data` (levels 0..1)
  // to drive the bars from real levels instead — n follows the
  // data and the bounce shrinks to a breathing modulation.
  // `speed` (default 0.16) is the bounce rate in rad/frame
  // (0 freezes the spectrum exactly), `mirror` (default 0.35)
  // reflects each bar under the baseline at that height fraction
  // and fading opacity (0 disables), `caps` (default true) floats
  // a peak cap over each bar at its trailing-24-frame maximum,
  // so caps hang and fall like a real analyser's peak hold.
  // `colors` with 2+ stops is a level gradient (quiet bars take
  // the first stop, loud bars the last); `color` is single ink.
  // `x`/`y`/`w`/`h` is the region (default centred 1000x300 on
  // the 1280x720 stage; the baseline sits at y + h*(1-mirror)
  // scaled so bar + reflection fit), `gap` (default 0.38) the
  // gutter fraction of each slot, `radius` the corner radius
  // (default half the bar width — pills), `baseline` (default
  // true) the hairline the bars stand on. `mode:'in'` (default)
  // ramps the whole spectrum up over [at, at + dur] (default dur
  // 30, cubicOut default), 'out' ramps it back down, 'sustain'
  // bounces at full level (`at`/`dur` ignored). Distinct from
  // `bars` (data columns that land and stay) and `waveLine` (one
  // sine ribbon, no spectrum). Returns '' before an 'in' window,
  // after an 'out' one, and for n 0 / empty data.
  function waveform(frame: number, o: WaveformOpts): string {
    o = o || ({} as WaveformOpts);
    const data = o.data && o.data.length ? o.data : null;
    const n = data ? data.length : Math.max(0, Math.round(o.n == null ? 48 : o.n));
    if (!n) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 30);
    const mode = o.mode || 'in';
    const fnE = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const env = mode === 'sustain' ? 1 :
      mode === 'out' ? 1 - fnE(clamp01((frame - at) / dur)) :
      fnE(clamp01((frame - at) / dur));
    if (env <= 0) return '';
    const x = o.x == null ? 140 : o.x, y = o.y == null ? 210 : o.y;
    const w = o.w || 1000, h = o.h || 300;
    const mirror = Math.max(0, Math.min(1, o.mirror == null ? 0.35 : o.mirror));
    const speed = o.speed == null ? 0.16 : o.speed;
    const seed = o.seed || 0;
    const profile = o.profile || 'bell';
    const slot = w / n;
    const gapF = Math.max(0, Math.min(0.9, o.gap == null ? 0.38 : o.gap));
    const bw = Math.max(1, slot * (1 - gapF));
    const rx = o.radius == null ? bw / 2 : Math.max(0, o.radius);
    const barH = h / (1 + mirror);
    const baseY = y + barH;
    const stops = o.colors && o.colors.length ? o.colors : null;
    const lerpCol = (t: number): string => {
      if (!stops) return o.color || '#4EA8FF';
      if (stops.length === 1) return stops[0];
      const pos = clamp01(t) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(pos));
      const f = pos - i;
      const ch = (c: string, k: number): number =>
        parseInt(c.slice(1 + k * 2, 3 + k * 2), 16);
      const mix = [0, 1, 2].map((k) =>
        Math.round(ch(stops[i], k) + (ch(stops[i + 1], k) - ch(stops[i], k)) * f));
      return 'rgb(' + mix.join(',') + ')';
    };
    const level = (i: number, f: number): number => {
      const ph1 = hash(seed * 131 + i * 17 + 3) * Math.PI * 2;
      const ph2 = hash(seed * 197 + i * 29 + 11) * Math.PI * 2;
      const fr1 = 0.7 + hash(seed * 71 + i * 7 + 5) * 0.9;
      const bounce = 0.55 + 0.45 * Math.sin(f * speed * fr1 + ph1) *
        (0.6 + 0.4 * Math.sin(f * speed * 2.7 + ph2));
      if (data) return clamp01(data[i]) * (0.85 + 0.15 * bounce);
      const u = (i + 0.5) / n;
      const shape = profile === 'flat' ? 1 :
        profile === 'fall' ? 1 - u * 0.62 :
        0.3 + 0.7 * Math.pow(Math.sin(Math.PI * u), 0.8);
      return clamp01(shape * (0.18 + 0.82 * bounce));
    };
    let body = '';
    if (o.baseline !== false) {
      body += '<rect x="' + x.toFixed(1) + '" y="' + baseY.toFixed(1) +
        '" width="' + w.toFixed(1) + '" height="2" fill="' +
        (o.color || (stops ? stops[0] : '#4EA8FF')) + '" opacity="0.25"/>';
    }
    for (let i = 0; i < n; i++) {
      const lv = level(i, frame) * env;
      const bh = Math.max(2, lv * barH);
      const bx = x + i * slot + (slot - bw) / 2;
      const col = lerpCol(lv);
      body += '<rect x="' + bx.toFixed(1) + '" y="' + (baseY - bh).toFixed(1) +
        '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) +
        '" rx="' + rx.toFixed(1) + '" fill="' + col + '"/>';
      if (mirror > 0) {
        const mh = Math.max(1, bh * mirror);
        body += '<rect x="' + bx.toFixed(1) + '" y="' + (baseY + 4).toFixed(1) +
          '" width="' + bw.toFixed(1) + '" height="' + mh.toFixed(1) +
          '" rx="' + rx.toFixed(1) + '" fill="' + col + '" opacity="0.28"/>';
      }
      if (o.caps !== false) {
        let peak = lv;
        for (let k = 1; k <= 24; k++) {
          peak = Math.max(peak, level(i, frame - k) * env);
        }
        const capY = baseY - Math.max(2, peak * barH) - 7;
        body += '<rect x="' + bx.toFixed(1) + '" y="' + capY.toFixed(1) +
          '" width="' + bw.toFixed(1) + '" height="4" rx="2" fill="' +
          col + '" opacity="0.9"/>';
      }
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + (x + w) +
      '" height="' + (y + h) + '" viewBox="0 0 ' + (x + w) + ' ' + (y + h) +
      '">' + body + '</svg>';
  }

  // constellation — the plexus network background: `n` (default
  // 64) nodes drift on small hash-drawn elliptical orbits around
  // seeded anchors, and every pair closer than `linkDist`
  // (default 170) is joined by a hairline whose opacity fades
  // with distance, so links kindle and die as nodes wander —
  // the network / AI / data backdrop. `drift` (default 30) is
  // the orbit radius scale in px (0 pins nodes to their
  // anchors), `speed` (default 0.016) the orbit rate in
  // rad/frame (0 freezes the whole web exactly; each node
  // draws its own rate and direction from the hash, so the
  // web never pulses in lockstep). `r` (default 3) is the base
  // node radius; roughly one node in seven is a hub — bigger,
  // with a soft halo. `linkWidth` (default 1.2) and
  // `linkOpacity` (default 0.55) style the hairlines; `pulse`
  // (default true) sends a bright packet travelling along a
  // hash-chosen subset of links. `colors` is the node palette
  // (hash-picked per node; links take the nearer node's ink),
  // `color` single ink (default #7FD4FF). `x`/`y`/`w`/`h` is
  // the region (default 80/110/1120x500 on the 1280x720
  // stage), `seed` the layout. `mode:'in'` (default) fades
  // the web in over [at, at + dur] (default dur 36, cubicOut
  // default), 'out' fades it away, 'sustain' holds it at full
  // strength (`at`/`dur` ignored). Distinct from
  // `particleField` (drifting dots, no links) and `flowField`
  // (streamlines through a noise field, no nodes). Returns ''
  // before an 'in' window, after an 'out' one, and for n 0.
  function constellation(frame: number, o: ConstellationOpts): string {
    o = o || ({} as ConstellationOpts);
    const n = Math.max(0, Math.round(o.n == null ? 64 : o.n));
    if (!n) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 36);
    const mode = o.mode || 'in';
    const fnE = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const env = mode === 'sustain' ? 1 :
      mode === 'out' ? 1 - fnE(clamp01((frame - at) / dur)) :
      fnE(clamp01((frame - at) / dur));
    if (env <= 0) return '';
    const x = o.x == null ? 80 : o.x, y = o.y == null ? 110 : o.y;
    const w = o.w || 1120, h = o.h || 500;
    const seed = o.seed || 0;
    const drift = o.drift == null ? 30 : o.drift;
    const speed = o.speed == null ? 0.016 : o.speed;
    const linkDist = Math.max(1, o.linkDist == null ? 170 : o.linkDist);
    const baseR = Math.max(0.5, o.r == null ? 3 : o.r);
    const linkW = o.linkWidth == null ? 1.2 : o.linkWidth;
    const linkO = o.linkOpacity == null ? 0.55 : o.linkOpacity;
    const palette = o.colors && o.colors.length ? o.colors : null;
    const ink = (i: number): string => palette
      ? palette[Math.floor(hash(seed * 389 + i * 31 + 7) * palette.length) % palette.length]
      : (o.color || '#7FD4FF');
    const nodes: { px: number; py: number; r: number; hub: boolean }[] = [];
    for (let i = 0; i < n; i++) {
      const ax = x + (0.04 + hash(seed * 131 + i * 17 + 3) * 0.92) * w;
      const ay = y + (0.04 + hash(seed * 197 + i * 29 + 11) * 0.92) * h;
      const orb = drift * (0.35 + hash(seed * 71 + i * 7 + 5) * 0.85);
      const dir = hash(seed * 53 + i * 13 + 19) < 0.5 ? -1 : 1;
      const rate = speed * dir * (0.5 + hash(seed * 97 + i * 23 + 2));
      const ph = hash(seed * 167 + i * 37 + 23) * Math.PI * 2;
      const squash = 0.45 + hash(seed * 61 + i * 41 + 13) * 0.55;
      const hub = hash(seed * 271 + i * 43 + 29) > 0.86;
      nodes.push({
        px: ax + Math.cos(ph + frame * rate) * orb,
        py: ay + Math.sin(ph + frame * rate) * orb * squash,
        r: baseR * (0.6 + hash(seed * 83 + i * 19 + 31) * 0.8) * (hub ? 1.9 : 1),
        hub,
      });
    }
    let links = '', packets = '';
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const dx = nodes[j].px - nodes[i].px;
        const dy = nodes[j].py - nodes[i].py;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d >= linkDist) continue;
        const fade = Math.pow(1 - d / linkDist, 1.5);
        links += '<line x1="' + nodes[i].px.toFixed(1) + '" y1="' + nodes[i].py.toFixed(1) +
          '" x2="' + nodes[j].px.toFixed(1) + '" y2="' + nodes[j].py.toFixed(1) +
          '" stroke="' + ink(i) + '" stroke-width="' + linkW.toFixed(2) +
          '" opacity="' + (fade * linkO * env).toFixed(3) + '"/>';
        if (o.pulse !== false && hash(seed * 307 + i * 101 + j * 57 + 41) > 0.84) {
          const tRaw = frame * 0.011 * (speed / 0.016) + hash(seed * 337 + i * 67 + j * 89 + 3);
          const t = tRaw - Math.floor(tRaw);
          packets += '<circle cx="' + (nodes[i].px + dx * t).toFixed(1) +
            '" cy="' + (nodes[i].py + dy * t).toFixed(1) + '" r="' +
            (baseR * 0.85).toFixed(2) + '" fill="' + ink(j) +
            '" opacity="' + (0.9 * env * Math.sin(Math.PI * t)).toFixed(3) + '"/>';
        }
      }
    }
    let dots = '';
    for (let i = 0; i < n; i++) {
      if (nodes[i].hub) {
        dots += '<circle cx="' + nodes[i].px.toFixed(1) + '" cy="' + nodes[i].py.toFixed(1) +
          '" r="' + (nodes[i].r * 3.1).toFixed(2) + '" fill="' + ink(i) +
          '" opacity="' + (0.14 * env).toFixed(3) + '"/>';
      }
      dots += '<circle cx="' + nodes[i].px.toFixed(1) + '" cy="' + nodes[i].py.toFixed(1) +
        '" r="' + nodes[i].r.toFixed(2) + '" fill="' + ink(i) +
        '" opacity="' + (0.92 * env).toFixed(3) + '"/>';
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + (x + w) +
      '" height="' + (y + h) + '" viewBox="0 0 ' + (x + w) + ' ' + (y + h) +
      '">' + links + packets + dots + '</svg>';
  }


  // gauge — a dial gauge: tick ring, arc fill and a needle that
  // sweeps from `from` (default `min`) to `value` on an overshoot
  // ease (backOut default), so the needle swings past the mark
  // and settles back like a real instrument — the speedometer /
  // pressure-gauge read. The arc fill rides the needle exactly
  // and the centre readout counts the needle's actual position,
  // overshoot included. `min`/`max` (default 0/100) set the
  // scale, `value` (default 72) the target; `sweep` (default
  // 240) is the dial's angular span in degrees, opening at the
  // bottom (`start` overrides where `min` sits, degrees, 0 =
  // east, clockwise). `ticks` (default 50) minor intervals,
  // every `majorEvery`-th (default 10) longer with a numeric
  // label inside the ring (`labels:false` hides them). `zones`
  // ([{ from, to, color }] in scale units) paint coloured bands
  // behind the fill — the redline. `colors` with 2+ stops is a
  // gradient along the arc (drawn as segments), `color` single
  // ink (default #4EA8FF); `ink` (default cream) is ticks /
  // labels / readout, `needleColor` the needle (default ink).
  // `thick` (default r*0.14) the arc band, `needle:false` /
  // `arc:false` drop those layers, `track` (default true) the
  // faint full-sweep band behind. `label` sits under the
  // readout (`suffix`/`decimals` format it). `x`/`y` is the
  // centre (default stage centre, y 340), `r` (default 210)
  // the outer radius. `mode:'in'` (default) sweeps in over
  // [at, at + dur] (default dur 42), 'out' sweeps the needle
  // back to `from` while fading, 'sustain' holds the settled
  // dial (`at`/`dur` ignored). Distinct from `donutChart`
  // (shares of a ring, no needle or scale) and `countUp` (a
  // bare number, no dial). Returns '' before an 'in' window
  // and after an 'out' one.
  function gauge(frame: number, o: GaugeOpts): string {
    o = o || ({} as GaugeOpts);
    const min = o.min == null ? 0 : o.min;
    const max = o.max == null ? 100 : o.max;
    if (!(max > min)) return '';
    const value = Math.max(min, Math.min(max, o.value == null ? 72 : o.value));
    const from = Math.max(min, Math.min(max, o.from == null ? min : o.from));
    const at = o.at || 0, dur = Math.max(1, o.dur || 42);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    let cur: number, opacity: number;
    if (mode === 'sustain') { cur = value; opacity = 1; }
    else if (mode === 'out') {
      if (raw >= 1) return '';
      const fnE = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
      cur = value + (from - value) * fnE(raw);
      opacity = 1 - raw;
    } else {
      if (raw <= 0) return '';
      const fnE = Easing[o.fn || 'backOut'] || Easing.backOut;
      cur = from + (value - from) * fnE(raw);
      opacity = Math.min(1, raw * 3);
    }
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 340 : o.y;
    const r = Math.max(20, o.r == null ? 210 : o.r);
    const thick = Math.max(2, Math.min(r * 0.5, o.thick == null ? r * 0.14 : o.thick));
    const rm = r - thick / 2;
    const sweep = Math.max(30, Math.min(360, o.sweep == null ? 240 : o.sweep));
    const start = o.start == null ? 90 + (360 - sweep) / 2 : o.start;
    const ink = o.ink || '#FBF6EC';
    const esc = (t: string): string =>
      t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const pt = (deg: number, rad: number): [number, number] => {
      const a = deg * Math.PI / 180;
      return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
    };
    const arcPath = (f0: number, f1: number, rad: number): string => {
      const a0 = start + sweep * f0, a1 = start + sweep * f1;
      const [sx, sy] = pt(a0, rad), [ex, ey] = pt(a1, rad);
      return 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' A ' +
        rad.toFixed(1) + ' ' + rad.toFixed(1) + ' 0 ' +
        (Math.abs(a1 - a0) > 180 ? 1 : 0) + ' ' + (a1 >= a0 ? 1 : 0) +
        ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
    };
    const stops = o.colors && o.colors.length ? o.colors : null;
    const lerpCol = (t: number): string => {
      if (!stops) return o.color || '#4EA8FF';
      if (stops.length === 1) return stops[0];
      const pos = clamp01(t) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(pos));
      const f = pos - i;
      const ch = (c: string, k: number): number =>
        parseInt(c.slice(1 + k * 2, 3 + k * 2), 16);
      const mix = [0, 1, 2].map((k) =>
        Math.round(ch(stops[i], k) + (ch(stops[i + 1], k) - ch(stops[i], k)) * f));
      return 'rgb(' + mix.join(',') + ')';
    };
    let body = '';
    if (o.track !== false) {
      body += '<path d="' + arcPath(0, 1, rm) + '" fill="none" stroke="' + ink +
        '" stroke-width="' + thick.toFixed(1) + '" opacity="0.14"/>';
    }
    (o.zones || []).forEach((z) => {
      const f0 = clamp01((z.from - min) / (max - min));
      const f1 = clamp01((z.to - min) / (max - min));
      if (f1 <= f0) return;
      body += '<path d="' + arcPath(f0, f1, rm) + '" fill="none" stroke="' +
        z.color + '" stroke-width="' + thick.toFixed(1) + '" opacity="0.85"/>';
    });
    const frac = (cur - min) / (max - min);
    const fracFrom = (from - min) / (max - min);
    if (o.arc !== false) {
      const lo = Math.min(fracFrom, frac), hi = Math.max(fracFrom, frac);
      const cLo = clamp01(lo), cHi = clamp01(hi);
      if (cHi > cLo + 0.0005) {
        if (stops && stops.length > 1) {
          const segs = 48;
          for (let i = 0; i < segs; i++) {
            const s0 = cLo + (cHi - cLo) * i / segs;
            const s1 = Math.min(cHi, cLo + (cHi - cLo) * (i + 1) / segs + 0.002);
            body += '<path d="' + arcPath(s0, s1, rm) + '" fill="none" stroke="' +
              lerpCol((s0 + s1) / 2) + '" stroke-width="' +
              (thick * 0.62).toFixed(1) + '"/>';
          }
        } else {
          body += '<path d="' + arcPath(cLo, cHi, rm) + '" fill="none" stroke="' +
            lerpCol(0) + '" stroke-width="' + (thick * 0.62).toFixed(1) + '"/>';
        }
      }
    }
    const ticks = Math.max(1, Math.round(o.ticks == null ? 50 : o.ticks));
    const majorEvery = Math.max(1, Math.round(o.majorEvery == null ? 10 : o.majorEvery));
    const tickR = r - thick - Math.max(4, r * 0.03);
    for (let i = 0; i <= ticks; i++) {
      const major = i % majorEvery === 0;
      const deg = start + sweep * i / ticks;
      const len = r * (major ? 0.085 : 0.045);
      const [x1, y1] = pt(deg, tickR), [x2, y2] = pt(deg, tickR - len);
      body += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) +
        '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' +
        ink + '" stroke-width="' + (major ? 3 : 1.6) + '" opacity="' +
        (major ? 0.9 : 0.45) + '"/>';
      if (major && o.labels !== false) {
        const [lx, ly] = pt(deg, tickR - len - r * 0.085);
        const v = min + (max - min) * i / ticks;
        body += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) +
          '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="' +
          Math.max(10, Math.round(r * 0.105)) + '" font-weight="700" fill="' +
          ink + '" opacity="0.75">' +
          (Math.round(v * 10) / 10) + '</text>';
      }
    }
    if (o.needle !== false) {
      const deg = start + sweep * frac;
      const tip = pt(deg, r - thick - r * 0.06);
      const tail = pt(deg, -r * 0.2);
      const bw = Math.max(2, r * 0.032);
      const b1 = pt(deg + 90, bw), b2 = pt(deg - 90, bw);
      body += '<polygon points="' + tip[0].toFixed(1) + ',' + tip[1].toFixed(1) +
        ' ' + b1[0].toFixed(1) + ',' + b1[1].toFixed(1) +
        ' ' + tail[0].toFixed(1) + ',' + tail[1].toFixed(1) +
        ' ' + b2[0].toFixed(1) + ',' + b2[1].toFixed(1) + '" fill="' +
        (o.needleColor || ink) + '"/>';
    }
    body += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
      '" r="' + Math.max(4, r * 0.055).toFixed(1) + '" fill="' +
      (o.needleColor || ink) + '"/>';
    const dec = Math.max(0, Math.min(3, Math.round(o.decimals || 0)));
    body += '<text x="' + cx.toFixed(1) + '" y="' + (cy + r * 0.44).toFixed(1) +
      '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="' +
      Math.round(r * 0.32) + '" font-weight="800" fill="' + ink + '">' +
      cur.toFixed(dec) + esc(o.suffix || '') + '</text>';
    if (o.label) {
      body += '<text x="' + cx.toFixed(1) + '" y="' + (cy + r * 0.66).toFixed(1) +
        '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="' +
        Math.max(10, Math.round(r * 0.1)) +
        '" font-weight="600" letter-spacing="3" fill="' + ink +
        '" opacity="0.65">' + esc(o.label) + '</text>';
    }
    return '<svg style="position:absolute;left:0;top:0;opacity:' +
      opacity.toFixed(3) + ';" width="' + w + '" height="' + h +
      '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }


  // topoLines — a topographic map: concentric contour rings whose
  // radius is displaced by a seeded harmonic field (sum of sines
  // over the angle, hash phases), so the rings wobble like real
  // elevation lines instead of perfect circles. The field twists
  // a little per ring (`twist`) and breathes over time (`speed`
  // rad/frame, 0 freezes exactly), so the terrain slowly morphs
  // while staying frame-pure. `n` (default 14) rings out to `r`
  // (default 250) around (`x`,`y`); `amp` (default 0.16) is the
  // displacement as a fraction of each ring's radius, `detail`
  // (default 4) how many harmonics stack. Every `indexEvery`-th
  // ring (default 5, counting out from the peak) is an index
  // contour — thicker, full opacity — and carries an elevation
  // label (`labels:false` hides; value = `base` + ring*`step`,
  // defaults 0/20) sitting on the ring at a hash angle. `fill`
  // (default true) washes each ring's disc at low opacity so the
  // bands stack into terrain shading; `peak` (default true) marks
  // the summit with a dot. `colors` with 2+ stops grades the
  // rings peak-to-plain, `color` single ink (default #3FB6A8),
  // `ink` the labels/peak (default cream). `mode:'in'` (default)
  // grows the rings peak-outward on a stagger over
  // [at, at + dur] (default dur 42), 'out' drains plain-inward,
  // 'sustain' holds the breathing terrain. Distinct from `rings`
  // (expanding pulse circles, no terrain) and `flowField`
  // (streamlines through a direction field, no contours).
  // Returns '' before an 'in' window and after an 'out' one.
  function topoLines(frame: number, o: TopoLinesOpts): string {
    o = o || ({} as TopoLinesOpts);
    const n = Math.max(0, Math.round(o.n == null ? 14 : o.n));
    if (n === 0) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 42);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 350 : o.y;
    const rMax = Math.max(30, o.r == null ? 250 : o.r);
    const amp = Math.max(0, Math.min(0.45, o.amp == null ? 0.16 : o.amp));
    const detail = Math.max(1, Math.min(8, Math.round(o.detail == null ? 4 : o.detail)));
    const twist = o.twist == null ? 0.35 : o.twist;
    const speed = o.speed == null ? 0.008 : o.speed;
    const seed = o.seed || 0;
    const indexEvery = Math.max(1, Math.round(o.indexEvery == null ? 5 : o.indexEvery));
    const width = Math.max(0.5, o.width == null ? 1.6 : o.width);
    const ink = o.ink || '#FBF6EC';
    const stops = o.colors && o.colors.length ? o.colors : null;
    const lerpCol = (t: number): string => {
      if (!stops) return o.color || '#3FB6A8';
      if (stops.length === 1) return stops[0];
      const pos = clamp01(t) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(pos));
      const f = pos - i;
      const ch = (c: string, k: number): number =>
        parseInt(c.slice(1 + k * 2, 3 + k * 2), 16);
      const mix = [0, 1, 2].map((k) =>
        Math.round(ch(stops[i], k) + (ch(stops[i + 1], k) - ch(stops[i], k)) * f));
      return 'rgb(' + mix.join(',') + ')';
    };
    // Harmonic field: fixed hash phases per harmonic; the time
    // term advances each harmonic at its own rate so the terrain
    // morphs without rotating as a rigid body.
    const harm: { k: number; a: number; ph: number; rate: number }[] = [];
    let aSum = 0;
    for (let j = 0; j < detail; j++) {
      const a = 1 / (j + 1);
      aSum += a;
      harm.push({
        k: j + 2, a,
        ph: hash(seed * 17.3 + j * 3.7 + 1.1) * Math.PI * 2,
        rate: (0.6 + hash(seed * 9.1 + j * 5.3 + 2.9)) * (j % 2 ? -1 : 1),
      });
    }
    const field = (theta: number, ring: number): number => {
      let v = 0;
      for (const hm of harm) {
        v += hm.a * Math.sin(hm.k * theta + hm.ph +
          ring * twist + frame * speed * hm.rate);
      }
      return v / aSum;
    };
    const SEG = 72;
    let body = '';
    // Paint plain-first so inner bands stack over outer ones.
    for (let i = n - 1; i >= 0; i--) {
      const frac = (i + 1) / n;
      // Stagger: 'in' grows peak-outward, 'out' drains plain-inward.
      let p: number;
      if (mode === 'sustain') p = 1;
      else if (mode === 'out') p = clamp01(1 - raw * 1.35 + (1 - frac) * 0.35);
      else p = clamp01(raw * 1.35 - frac * 0.35);
      if (p <= 0) continue;
      const grow = 0.72 + 0.28 * p;
      const baseR = rMax * frac * grow;
      let d = '';
      for (let sIdx = 0; sIdx <= SEG; sIdx++) {
        const theta = sIdx / SEG * Math.PI * 2;
        const rr = baseR * (1 + amp * field(theta, i));
        d += (sIdx === 0 ? 'M ' : 'L ') +
          (cx + Math.cos(theta) * rr).toFixed(1) + ' ' +
          (cy + Math.sin(theta) * rr).toFixed(1) + ' ';
      }
      d += 'Z';
      const col = lerpCol(frac);
      const isIndex = (i + 1) % indexEvery === 0;
      if (o.fill !== false) {
        body += '<path d="' + d + '" fill="' + col +
          '" fill-opacity="' + (0.055 * p).toFixed(3) + '" stroke="none"/>';
      }
      body += '<path d="' + d + '" fill="none" stroke="' + col +
        '" stroke-width="' + (isIndex ? width * 2.1 : width).toFixed(2) +
        '" opacity="' + ((isIndex ? 0.95 : 0.62) * p).toFixed(3) + '"/>';
      if (isIndex && o.labels !== false && p >= 1) {
        const theta = hash(seed * 4.7 + i * 1.31 + 0.7) * Math.PI * 2;
        const rr = baseR * (1 + amp * field(theta, i));
        const val = (o.base || 0) + (i + 1) * (o.step == null ? 20 : o.step);
        body += '<text x="' + (cx + Math.cos(theta) * rr).toFixed(1) +
          '" y="' + (cy + Math.sin(theta) * rr).toFixed(1) +
          '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="15" font-weight="700" fill="' +
          ink + '" opacity="0.85">' + val + '</text>';
      }
    }
    if (o.peak !== false && mode !== 'out') {
      const pp = mode === 'sustain' ? 1 : clamp01(raw * 3);
      body += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
        '" r="5" fill="' + ink + '" opacity="' + pp.toFixed(3) + '"/>';
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      body + '</svg>';
  }

  // kaleidoscope — a mirrored mandala: a seeded motif of petals,
  // dots, diamonds, arcs and rings is drawn inside one half-wedge,
  // mirrored across the wedge bisector, then rotated into
  // `segments` (default 12) copies around (`x`,`y`) out to `r`
  // (default 250), clipped to the disc — the classic kaleidoscope
  // read of the looping mandala reels. `n` (default 38) motif
  // elements sit at hash polar coordinates; each breathes radially
  // on its own hash phase (`speed` rad/frame, default 0.03,
  // `amp` default 0.045 of r; speed 0 freezes the motif) while
  // the whole mandala turns at `spin` deg/frame (default 0.2,
  // 0 parks it, sign reverses). `mirror:false` drops the mirrored
  // half (rotational symmetry only). `colors` is the motif
  // palette (hash-picked per element), `color` single ink;
  // `ring` (default true) strokes the rim and `ink` colours the
  // centre jewel. `mode:'in'` (default) blooms centre-outward
  // over [at, at + dur] (default dur 42) — inner elements land
  // first while the disc scales up — 'out' folds back in,
  // 'sustain' holds the turning mandala. Distinct from
  // `patternField` (a flat tiled motif, no wedge symmetry) and
  // `tileScroll` (arbitrary html tiled, no mirroring).
  // Returns '' before an 'in' window and after an 'out' one.
  function kaleidoscope(frame: number, o: KaleidoscopeOpts): string {
    o = o || ({} as KaleidoscopeOpts);
    const n = Math.max(0, Math.round(o.n == null ? 38 : o.n));
    if (n === 0) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 42);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const env = mode === 'sustain' ? 1 : mode === 'out' ? 1 - fn(raw) : fn(raw);
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 350 : o.y;
    const rMax = Math.max(30, o.r == null ? 250 : o.r);
    const segments = Math.max(2, Math.min(36, Math.round(o.segments == null ? 12 : o.segments)));
    const spin = o.spin == null ? 0.2 : o.spin;
    const speed = o.speed == null ? 0.03 : o.speed;
    const amp = Math.max(0, Math.min(0.15, o.amp == null ? 0.045 : o.amp));
    const seed = o.seed || 0;
    const ink = o.ink || '#FBF6EC';
    const palette = o.colors && o.colors.length ? o.colors
      : o.color ? [o.color]
      : ['#FF6B81', '#FFC53D', '#3FB6A8', '#4EA8FF', '#B388FF'];
    const half = Math.PI / segments;
    let motif = '';
    for (let i = 0; i < n; i++) {
      const h1 = hash(seed * 13.7 + i * 1.618 + 0.3);
      const h2 = hash(seed * 7.9 + i * 2.39 + 1.7);
      const h3 = hash(seed * 3.1 + i * 4.17 + 2.9);
      const h4 = hash(seed * 5.3 + i * 6.71 + 4.1);
      const rhoF = i < 6 ? 0.07 + i * 0.045 : 0.16 + 0.82 * Math.sqrt(h1);
      // Centre-outward bloom: inner elements land first.
      const lp = clamp01(env * 1.45 - rhoF * 0.45);
      if (lp <= 0) continue;
      const breathe = 1 + amp * Math.sin(frame * speed + h4 * Math.PI * 2);
      const rho = rhoF * rMax * breathe;
      const theta = (h2 * 2 - 1) * half * 0.92;
      const px = cx + Math.cos(theta) * rho;
      const py = cy + Math.sin(theta) * rho;
      const col = palette[Math.floor(h3 * palette.length) % palette.length];
      const size = (0.02 + h4 * 0.038) * rMax * (0.4 + 0.6 * lp);
      const op = (0.55 + h3 * 0.45) * lp;
      const kind = Math.floor(h2 * 5) % 5;
      if (kind === 0) {
        // Petal: ellipse pointing outward along its radius.
        motif += '<ellipse cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
          '" rx="' + (size * 1.7).toFixed(1) + '" ry="' + (size * 0.62).toFixed(1) +
          '" fill="' + col + '" opacity="' + op.toFixed(3) +
          '" transform="rotate(' + (theta * 180 / Math.PI).toFixed(1) + ' ' +
          px.toFixed(1) + ' ' + py.toFixed(1) + ')"/>';
      } else if (kind === 1) {
        motif += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
          '" r="' + size.toFixed(1) + '" fill="' + col +
          '" opacity="' + op.toFixed(3) + '"/>';
      } else if (kind === 2) {
        const dx = Math.cos(theta), dy = Math.sin(theta);
        const qx = -dy, qy = dx;
        const pt = (a: number, b: number): string =>
          (px + dx * a + qx * b).toFixed(1) + ',' + (py + dy * a + qy * b).toFixed(1);
        motif += '<polygon points="' + pt(size * 1.6, 0) + ' ' + pt(0, size * 0.8) +
          ' ' + pt(-size * 1.6, 0) + ' ' + pt(0, -size * 0.8) +
          '" fill="' + col + '" opacity="' + op.toFixed(3) + '"/>';
      } else if (kind === 3) {
        // Arc hugging its own radius, spanning most of the wedge.
        const a0 = theta - half * 0.8, a1 = theta + half * 0.8;
        motif += '<path d="M ' + (cx + Math.cos(a0) * rho).toFixed(1) + ' ' +
          (cy + Math.sin(a0) * rho).toFixed(1) + ' A ' + rho.toFixed(1) + ' ' +
          rho.toFixed(1) + ' 0 0 1 ' + (cx + Math.cos(a1) * rho).toFixed(1) + ' ' +
          (cy + Math.sin(a1) * rho).toFixed(1) + '" fill="none" stroke="' + col +
          '" stroke-width="' + Math.max(1.2, size * 0.42).toFixed(1) +
          '" stroke-linecap="round" opacity="' + op.toFixed(3) + '"/>';
      } else {
        motif += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
          '" r="' + (size * 1.25).toFixed(1) + '" fill="none" stroke="' + col +
          '" stroke-width="' + Math.max(1.2, size * 0.34).toFixed(1) +
          '" opacity="' + op.toFixed(3) + '"/>';
      }
    }
    if (!motif) return '';
    const wedge = o.mirror === false ? motif
      : motif + '<g transform="translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
        ') scale(1 -1) translate(' + (-cx).toFixed(1) + ' ' + (-cy).toFixed(1) +
        ')">' + motif + '</g>';
    const base = frame * spin;
    let copies = '';
    for (let k = 0; k < segments; k++) {
      copies += '<g transform="rotate(' + (base + k * 360 / segments).toFixed(2) +
        ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')">' + wedge + '</g>';
    }
    const clipId = 'kal-' + Math.round(cx) + '-' + Math.round(cy) + '-' +
      Math.round(rMax) + '-' + segments + '-' + seed;
    const scale = 0.62 + 0.38 * env;
    let body = '<defs><clipPath id="' + clipId + '"><circle cx="' + cx.toFixed(1) +
      '" cy="' + cy.toFixed(1) + '" r="' + rMax.toFixed(1) + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + clipId + ')" opacity="' + env.toFixed(3) +
      '" transform="translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') scale(' +
      scale.toFixed(3) + ') translate(' + (-cx).toFixed(1) + ' ' + (-cy).toFixed(1) +
      ')">' + copies + '</g>';
    if (o.ring !== false) {
      body += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
        '" r="' + rMax.toFixed(1) + '" fill="none" stroke="' + ink +
        '" stroke-width="2" opacity="' + (0.35 * env).toFixed(3) + '"/>';
    }
    body += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
      '" r="' + Math.max(3, rMax * 0.035).toFixed(1) + '" fill="' + ink +
      '" opacity="' + env.toFixed(3) + '"/>';
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }



  // heatmap — a calendar contribution grid: `cols` (default 26)
  // week-columns by `rows` (default 7) weekday rows of rounded
  // cells, each cell's intensity on a low-to-high colour scale —
  // the GitHub-graph / activity-heatmap read. Intensity is seeded
  // (hash clusters with weekday/weekend rhythm, so streaks and
  // quiet stretches read like real activity) or caller `data`
  // (flat, column-major: index = col*rows + row, normalised by
  // `max` or the data's own peak). `colors` is the level scale
  // (default five greens, faint empty to bright); `color` single
  // ink rides opacity instead. Cells pop in on a diagonal wave
  // (col+row order, backOut overshoot) over [at, at + dur]
  // (default dur 48); 'out' drains back along the same diagonal,
  // 'sustain' holds. A light band sweeps the columns (`sweep`,
  // default true; `speed` columns/frame default 0.35) lifting
  // cells as it passes. `labels` adds Mon/Wed/Fri row labels,
  // `legend` a Less->More scale under the grid, `peak` rings the
  // hottest cell. `x`/`y` is the grid centre, `cell` (default 26)
  // and `gap` (default 5) size it. Distinct from `bars` (columns
  // of values) and `patternField` (decorative motif, no data).
  // Returns '' before an 'in' window, after an 'out' one, and
  // for cols/rows 0.
  function heatmap(frame: number, o: HeatmapOpts): string {
    o = o || ({} as HeatmapOpts);
    const cols = Math.max(0, Math.round(o.cols == null ? 26 : o.cols));
    const rows = Math.max(0, Math.round(o.rows == null ? 7 : o.rows));
    if (cols === 0 || rows === 0) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 48);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 350 : o.y;
    const cell = Math.max(2, o.cell == null ? 26 : o.cell);
    const gap = Math.max(0, o.gap == null ? 5 : o.gap);
    const pitch = cell + gap;
    const gridW = cols * cell + (cols - 1) * gap;
    const gridH = rows * cell + (rows - 1) * gap;
    const x0 = cx - gridW / 2, y0 = cy - gridH / 2;
    const radius = o.radius == null ? cell * 0.22 : Math.max(0, o.radius);
    const seed = o.seed || 0;
    const ink = o.ink || '#FBF6EC';
    const scale = o.colors && o.colors.length ? o.colors
      : ['#1E2A24', '#0E4429', '#006D32', '#26A641', '#39D353'];
    const data = o.data && o.data.length ? o.data : null;
    let dataMax = o.max || 0;
    if (data && !dataMax) for (const v of data) dataMax = Math.max(dataMax, v);
    if (!dataMax) dataMax = 1;
    const intensity = (c: number, r: number): number => {
      if (data) return clamp01((data[c * rows + r] || 0) / dataMax);
      // Seeded activity: slow cluster field + weekday rhythm +
      // per-cell hash, thresholded so quiet days stay empty.
      const cluster = 0.5 + 0.5 * Math.sin(c * 0.55 + seed * 1.7 +
        Math.sin(r * 1.3 + seed) * 1.2);
      const weekday = r === 0 || r === rows - 1 ? 0.45 : 1;
      const jitter = hash(seed * 31.7 + c * 7.13 + r * 3.71 + 0.9);
      const v = cluster * 0.62 * weekday + jitter * 0.55 - 0.18;
      return clamp01(v);
    };
    let peakIdx = -1, peakVal = -1;
    const vals: number[] = [];
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const v = intensity(c, r);
      vals.push(v);
      if (v > peakVal) { peakVal = v; peakIdx = c * rows + r; }
    }
    const sweep = o.sweep !== false;
    const speed = o.speed == null ? 0.35 : o.speed;
    const bandPos = sweep ? ((frame * speed) % (cols + 14)) - 7 : -999;
    const diagMax = Math.max(1, cols + rows - 2);
    let body = '';
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const diag = (c + r) / diagMax;
      // Each cell pops over a slice of the window, diagonal order;
      // 'out' is the exact reverse drain.
      let lp: number;
      if (mode === 'sustain') lp = 1;
      else if (mode === 'out') lp = clamp01((1 - raw) * 1.5 - (1 - diag) * 0.5);
      else lp = clamp01(raw * 1.5 - diag * 0.5);
      if (lp <= 0) continue;
      const c1 = 1.70158, c3 = c1 + 1;
      const back = lp >= 1 ? 1 : 1 + c3 * Math.pow(lp - 1, 3) + c1 * Math.pow(lp - 1, 2);
      const v = vals[c * rows + r];
      const lvl = Math.min(scale.length - 1,
        Math.floor(Math.pow(v, 0.85) * scale.length));
      const band = Math.max(0, 1 - Math.abs(c - bandPos) / 3.5);
      const sc = Math.max(0.01, (0.25 + 0.75 * back) * (1 + band * 0.14));
      const size = cell * sc;
      const px = x0 + c * pitch + (cell - size) / 2;
      const py = y0 + r * pitch + (cell - size) / 2;
      const fill = o.color || scale[lvl];
      const op = (o.color ? 0.1 + 0.9 * (lvl / Math.max(1, scale.length - 1)) : 1) *
        Math.min(1, lp * 1.6) * (0.82 + band * 0.18);
      body += '<rect x="' + px.toFixed(1) + '" y="' + py.toFixed(1) +
        '" width="' + size.toFixed(1) + '" height="' + size.toFixed(1) +
        '" rx="' + (radius * sc).toFixed(1) + '" fill="' + fill +
        '" opacity="' + op.toFixed(3) + '"/>';
      if (o.peak && c * rows + r === peakIdx && lp >= 1) {
        body += '<rect x="' + (x0 + c * pitch - 3).toFixed(1) + '" y="' +
          (y0 + r * pitch - 3).toFixed(1) + '" width="' + (cell + 6).toFixed(1) +
          '" height="' + (cell + 6).toFixed(1) + '" rx="' + (radius + 3).toFixed(1) +
          '" fill="none" stroke="' + ink + '" stroke-width="2.5" opacity="0.9"/>';
      }
    }
    if (!body) return '';
    if (o.labels) {
      const names = ['Mon', '', 'Wed', '', 'Fri', '', ''];
      for (let r = 0; r < Math.min(rows, 7); r++) {
        if (!names[r]) continue;
        body += '<text x="' + (x0 - 12).toFixed(1) + '" y="' +
          (y0 + r * pitch + cell / 2).toFixed(1) +
          '" text-anchor="end" dominant-baseline="middle" font-family="system-ui" font-size="' +
          Math.max(10, cell * 0.52).toFixed(0) + '" font-weight="600" fill="' + ink +
          '" opacity="0.65">' + names[r] + '</text>';
      }
    }
    if (o.legend) {
      const ls = Math.max(8, cell * 0.62), lg = Math.max(2, gap * 0.8);
      const lw = scale.length * ls + (scale.length - 1) * lg;
      const lx = x0 + gridW - lw, ly = y0 + gridH + Math.max(10, cell * 0.55);
      body += '<text x="' + (lx - 10).toFixed(1) + '" y="' + (ly + ls / 2).toFixed(1) +
        '" text-anchor="end" dominant-baseline="middle" font-family="system-ui" font-size="' +
        Math.max(10, cell * 0.52).toFixed(0) + '" font-weight="600" fill="' + ink +
        '" opacity="0.65">Less</text>';
      for (let i = 0; i < scale.length; i++) {
        body += '<rect x="' + (lx + i * (ls + lg)).toFixed(1) + '" y="' + ly.toFixed(1) +
          '" width="' + ls.toFixed(1) + '" height="' + ls.toFixed(1) +
          '" rx="' + (ls * 0.22).toFixed(1) + '" fill="' + (o.color || scale[i]) +
          '" opacity="' + (o.color ? (0.1 + 0.9 * i / Math.max(1, scale.length - 1)).toFixed(3) : '1') + '"/>';
      }
      body += '<text x="' + (lx + lw + 10).toFixed(1) + '" y="' + (ly + ls / 2).toFixed(1) +
        '" dominant-baseline="middle" font-family="system-ui" font-size="' +
        Math.max(10, cell * 0.52).toFixed(0) + '" font-weight="600" fill="' + ink +
        '" opacity="0.65">More</text>';
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }


  // radarChart — a spider chart: `axes` (default 6) spokes radiate
  // from the centre over a web of `rings` (default 4) concentric
  // polygons ('circle' for round rings), and each series is a filled
  // polygon whose vertices grow out along their axes to their values
  // — the skills-comparison read. `data` is one series of values on
  // a 0..`max` scale (default max 100); `series` is several, one
  // polygon each, coloured from `colors` (default blue / amber /
  // pink / green) or single `color`. With neither, a seeded profile
  // (hash, 45-95% of max) stands in so the chart reads instantly.
  // `labels` names the axes (its length sets `axes`; default
  // PWR/SPD/RNG/CTL/END/ACC cycling), placed just outside the web,
  // anchored away from the centre. Vertices land axis by axis on a
  // stagger with a backOut overshoot over [at, at + dur] (default
  // dur 42); 'out' drains in reverse axis order, 'sustain' holds.
  // `dots` (default true) marks vertices, `values` counts each
  // vertex's number up as it lands, `fill` (default 0.28) is the
  // polygon wash opacity, `names` + `legend` adds a swatch row
  // under the chart, `rotate` (default -90, first axis up) and
  // `spin` (deg/frame, default 0) turn the whole web — labels stay
  // upright. `x`/`y` is the centre, `r` (default 220) the web
  // radius, `ink` (default cream) the web and labels. Distinct
  // from `donutChart` (shares of a ring) and `gauge` (one value on
  // a dial). Returns '' before an 'in' window, after an 'out' one,
  // and for fewer than 3 axes.
  function radarChart(frame: number, o: RadarChartOpts): string {
    o = o || ({} as RadarChartOpts);
    const labelsIn = o.labels && o.labels.length ? o.labels : null;
    const axes = Math.round(o.axes == null ? (labelsIn ? labelsIn.length : 6) : o.axes);
    if (axes < 3) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 42);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 350 : o.y;
    const r = Math.max(10, o.r == null ? 220 : o.r);
    const max = o.max == null || o.max <= 0 ? 100 : o.max;
    const rings = Math.max(1, Math.round(o.rings == null ? 4 : o.rings));
    const seed = o.seed || 0;
    const ink = o.ink || '#FBF6EC';
    const palette = o.colors && o.colors.length ? o.colors
      : ['#4CC9F0', '#FFC53D', '#FF6B9D', '#39D353'];
    const defLabels = ['PWR', 'SPD', 'RNG', 'CTL', 'END', 'ACC'];
    const labels: string[] = [];
    for (let i = 0; i < axes; i++) {
      labels.push(labelsIn ? String(labelsIn[i % labelsIn.length])
        : defLabels[i % defLabels.length]);
    }
    let series: number[][];
    if (o.series && o.series.length) series = o.series;
    else if (o.data && o.data.length) series = [o.data];
    else {
      const prof: number[] = [];
      for (let i = 0; i < axes; i++) {
        prof.push(max * (0.45 + 0.5 * hash(seed * 13.7 + i * 3.91 + 0.4)));
      }
      series = [prof];
    }
    const rot = ((o.rotate == null ? -90 : o.rotate) +
      (o.spin || 0) * frame) * Math.PI / 180;
    const ang = (i: number): number => rot + i * 2 * Math.PI / axes;
    const pt = (i: number, rad: number): [number, number] =>
      [cx + rad * Math.cos(ang(i)), cy + rad * Math.sin(ang(i))];
    const ptsStr = (rads: number[]): string => rads.map((rad, i) => {
      const p = pt(i, rad);
      return p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join(' ');
    // Per-axis landing progress: staggered in, reverse-staggered out.
    const lpOf = (i: number): number => {
      if (mode === 'sustain') return 1;
      const frac = axes > 1 ? i / (axes - 1) : 0;
      if (mode === 'out') return clamp01((1 - raw) * 1.45 - frac * 0.45);
      return clamp01(raw * 1.45 - frac * 0.45);
    };
    const easeLp = (lp: number): number => {
      if (o.fn && Easing[o.fn]) return Easing[o.fn](lp);
      if (lp >= 1) return 1;
      const c1 = 1.2, c3 = c1 + 1; // mild backOut: vertices overshoot, settle
      return 1 + c3 * Math.pow(lp - 1, 3) + c1 * Math.pow(lp - 1, 2);
    };
    const webP = mode === 'sustain' ? 1
      : mode === 'out' ? clamp01((1 - raw) * 1.6) : clamp01(raw * 1.6);
    let body = '';
    // Web: rings + spokes, fading in ahead of the polygons.
    for (let k = 1; k <= rings; k++) {
      const rr = r * k / rings;
      const op = (k === rings ? 0.5 : 0.22) * webP;
      if (o.grid === 'circle') {
        body += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
          '" r="' + rr.toFixed(1) + '" fill="none" stroke="' + ink +
          '" stroke-width="' + (k === rings ? 2 : 1.2) + '" opacity="' +
          op.toFixed(3) + '"/>';
      } else {
        const rads: number[] = [];
        for (let i = 0; i < axes; i++) rads.push(rr);
        body += '<polygon points="' + ptsStr(rads) + '" fill="none" stroke="' +
          ink + '" stroke-width="' + (k === rings ? 2 : 1.2) + '" opacity="' +
          op.toFixed(3) + '"/>';
      }
    }
    for (let i = 0; i < axes; i++) {
      const p = pt(i, r);
      body += '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) +
        '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) +
        '" stroke="' + ink + '" stroke-width="1.2" opacity="' +
        (0.22 * webP).toFixed(3) + '"/>';
    }
    // Series polygons, vertices riding their axis progress.
    const fillOp = o.fill == null ? 0.28 : Math.max(0, Math.min(1, o.fill));
    const width = o.width == null ? 3 : Math.max(0.5, o.width);
    series.forEach((vals, si) => {
      const col = o.color && series.length === 1 ? o.color
        : palette[si % palette.length];
      const rads: number[] = [];
      for (let i = 0; i < axes; i++) {
        const v = clamp01((vals[i] || 0) / max);
        rads.push(Math.min(r * 1.1, r * v * Math.max(0, easeLp(lpOf(i)))));
      }
      const fade = clamp01(webP * 1.4);
      body += '<polygon points="' + ptsStr(rads) + '" fill="' + col +
        '" fill-opacity="' + (fillOp * fade).toFixed(3) + '" stroke="' + col +
        '" stroke-width="' + width + '" stroke-linejoin="round" opacity="' +
        fade.toFixed(3) + '"/>';
      for (let i = 0; i < axes; i++) {
        const lp = lpOf(i);
        if (lp <= 0.03) continue;
        const p = pt(i, rads[i]);
        if (o.dots !== false) {
          body += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
            '" r="' + (5 * Math.min(1, lp * 1.8)).toFixed(1) + '" fill="' + col +
            '" stroke="' + ink + '" stroke-width="1.6" opacity="' +
            fade.toFixed(3) + '"/>';
        }
        if (o.values) {
          const vp = pt(i, rads[i] + 20);
          const shown = Math.round((vals[i] || 0) * clamp01(easeLp(lp)));
          body += '<text x="' + vp[0].toFixed(1) + '" y="' + vp[1].toFixed(1) +
            '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="19" font-weight="700" fill="' +
            col + '" opacity="' + fade.toFixed(3) + '">' + shown + '</text>';
        }
      }
    });
    // Axis labels just outside the web, anchored away from centre.
    const labelSize = Math.max(13, Math.min(24, r * 0.1));
    for (let i = 0; i < axes; i++) {
      const lp = lpOf(i);
      if (lp <= 0) continue;
      const p = pt(i, r + 30);
      const cos = Math.cos(ang(i));
      const anchor = cos > 0.35 ? 'start' : cos < -0.35 ? 'end' : 'middle';
      body += '<text x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) +
        '" text-anchor="' + anchor + '" dominant-baseline="middle" font-family="system-ui" font-size="' +
        labelSize.toFixed(0) + '" font-weight="700" letter-spacing="2" fill="' +
        ink + '" opacity="' + (0.85 * Math.min(1, lp * 1.8)).toFixed(3) + '">' +
        labels[i] + '</text>';
    }
    if (o.legend) {
      const names = series.map((_, si) =>
        o.names && o.names[si] ? String(o.names[si]) : String.fromCharCode(65 + si));
      const itemW = 150, totalW = itemW * names.length;
      const lx = cx - totalW / 2, ly = cy + r + 62;
      names.forEach((name, si) => {
        const col = o.color && series.length === 1 ? o.color
          : palette[si % palette.length];
        const ix = lx + si * itemW;
        body += '<rect x="' + ix.toFixed(1) + '" y="' + (ly - 8).toFixed(1) +
          '" width="22" height="14" rx="3" fill="' + col + '" opacity="' +
          clamp01(webP * 1.4).toFixed(3) + '"/>' +
          '<text x="' + (ix + 32).toFixed(1) + '" y="' + ly.toFixed(1) +
          '" dominant-baseline="middle" font-family="system-ui" font-size="19" font-weight="600" fill="' +
          ink + '" opacity="' + (0.85 * clamp01(webP * 1.4)).toFixed(3) + '">' +
          name + '</text>';
      });
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }

  // candlestick — an OHLC trading chart: candles land one by one
  // left to right on a price axis, each body growing from its open
  // to its close (mild backOut overshoot) while the wick stretches
  // to the high/low — the trading-chart read. `data` is caller
  // candles as [open, high, low, close] tuples (an optional 5th
  // element is volume); with none, a seeded random walk stands in
  // (`seed` re-lays it, `trend` -1..1 tilts the drift, default
  // 0.35, `vol` scales step and wick size, default 1) so the
  // chart reads instantly. Up candles (close >= open) take `up`
  // (default green), down take `down` (default red). `ma` (default
  // true) draws a `maPeriod`-candle (default 7) moving-average
  // line over the closes as they land, in `maColor` (amber);
  // `volume` adds a volume strip along the bottom; `grid` is the
  // number of price intervals (default 4) with price `labels` on
  // the right; `last` (default true) dashes the final close across
  // the chart into a price tag; `live` pulses a dot on the last
  // close. `x`/`y` is the chart centre, `cw`/`ch` its size
  // (default 760x360), `ink` (default cream) grid and labels.
  // Candles stagger in over [at, at + dur] (default dur 54);
  // 'out' drains in reverse order, 'sustain' holds. Distinct
  // from `bars` (value columns, no OHLC) and `waveform` (audio
  // bars around a centre line). Returns '' before an 'in' window,
  // after an 'out' one, and for n 0.
  function candlestick(frame: number, o: CandlestickOpts): string {
    o = o || ({} as CandlestickOpts);
    const hasData = !!(o.data && o.data.length);
    const n = Math.round(hasData ? (o.data as number[][]).length
      : (o.n == null ? 24 : o.n));
    if (n < 1) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 54);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 350 : o.y;
    const cw = Math.max(60, o.cw == null ? 760 : o.cw);
    const ch = Math.max(60, o.ch == null ? 360 : o.ch);
    const seed = o.seed || 0;
    const ink = o.ink || '#FBF6EC';
    const up = o.up || '#39D353', down = o.down || '#FF5A5A';
    // Candles: caller tuples normalised, or a seeded random walk.
    const candles: number[][] = [];
    if (hasData) {
      (o.data as number[][]).forEach((d) => {
        const open = d[0] || 0, close = d[3] == null ? open : d[3];
        const high = Math.max(open, close, d[1] == null ? Math.max(open, close) : d[1]);
        const low = Math.min(open, close, d[2] == null ? Math.min(open, close) : d[2]);
        candles.push([open, high, low, close, d[4] == null ? 0.5 : Math.max(0, d[4])]);
      });
    } else {
      const trend = Math.max(-1, Math.min(1, o.trend == null ? 0.35 : o.trend));
      const vol = Math.max(0.1, o.vol == null ? 1 : o.vol);
      let price = 100;
      for (let i = 0; i < n; i++) {
        const open = price;
        const step = ((hash(seed * 17.31 + i * 3.71 + 0.6) - 0.5) * 6.4
          + trend * 1.15) * vol;
        const close = open + step;
        const high = Math.max(open, close)
          + hash(seed * 9.17 + i * 5.33 + 1.9) * 1.9 * vol;
        const low = Math.min(open, close)
          - hash(seed * 13.73 + i * 7.91 + 4.2) * 1.9 * vol;
        const volume = 0.25 + 0.55 * hash(seed * 5.61 + i * 11.13 + 2.7)
          + Math.min(0.45, Math.abs(step) * 0.09);
        candles.push([open, high, low, close, volume]);
        price = close;
      }
    }
    let lo = Infinity, hi = -Infinity, volMax = 0.001;
    candles.forEach((c) => {
      lo = Math.min(lo, c[2]); hi = Math.max(hi, c[1]);
      volMax = Math.max(volMax, c[4]);
    });
    const pad = Math.max(0.5, (hi - lo) * 0.08);
    lo -= pad; hi += pad;
    const left = cx - cw / 2, top = cy - ch / 2;
    const priceH = o.volume ? ch * 0.82 : ch;
    const Y = (v: number): number => top + (hi - v) / (hi - lo) * priceH;
    const slot = cw / n, bodyW = Math.max(3, slot * 0.62);
    const lpOf = (i: number): number => {
      if (mode === 'sustain') return 1;
      const frac = n > 1 ? i / (n - 1) : 0;
      if (mode === 'out') return clamp01((1 - raw) * 1.5 - frac * 0.5);
      return clamp01(raw * 1.5 - frac * 0.5);
    };
    const easeLp = (lp: number): number => {
      if (o.fn && Easing[o.fn]) return Easing[o.fn](lp);
      if (lp >= 1) return 1;
      const c1 = 1.0, c3 = c1 + 1; // mild backOut: closes overshoot, settle
      return 1 + c3 * Math.pow(lp - 1, 3) + c1 * Math.pow(lp - 1, 2);
    };
    const gridP = mode === 'sustain' ? 1
      : mode === 'out' ? clamp01((1 - raw) * 1.8) : clamp01(raw * 1.8);
    const decimals = hi - lo >= 50 ? 0 : hi - lo >= 5 ? 1 : 2;
    let body = '';
    // Price grid + labels, ahead of the candles.
    const rows = Math.max(1, Math.round(o.grid == null ? 4 : o.grid));
    for (let k = 0; k <= rows; k++) {
      const v = lo + (hi - lo) * k / rows, gy = Y(v);
      body += '<line x1="' + left.toFixed(1) + '" y1="' + gy.toFixed(1) +
        '" x2="' + (left + cw).toFixed(1) + '" y2="' + gy.toFixed(1) +
        '" stroke="' + ink + '" stroke-width="' + (k === 0 ? 2 : 1.2) +
        '" opacity="' + ((k === 0 ? 0.45 : 0.16) * gridP).toFixed(3) + '"/>';
      if (o.labels !== false) {
        body += '<text x="' + (left + cw + 12).toFixed(1) + '" y="' +
          gy.toFixed(1) + '" dominant-baseline="middle" font-family="system-ui" font-size="16" font-weight="600" fill="' +
          ink + '" opacity="' + (0.65 * gridP).toFixed(3) + '">' +
          v.toFixed(decimals) + '</text>';
      }
    }
    if (o.volume) {
      const sepY = top + priceH + ch * 0.03;
      body += '<line x1="' + left.toFixed(1) + '" y1="' + sepY.toFixed(1) +
        '" x2="' + (left + cw).toFixed(1) + '" y2="' + sepY.toFixed(1) +
        '" stroke="' + ink + '" stroke-width="1.2" opacity="' +
        (0.25 * gridP).toFixed(3) + '"/>';
    }
    // Candles, each growing open -> close with its wick.
    const width = o.width == null ? 2.4 : Math.max(0.5, o.width);
    candles.forEach((c, i) => {
      const lp = lpOf(i);
      if (lp <= 0.01) return;
      const e = easeLp(lp), ec = clamp01(e);
      const col = c[3] >= c[0] ? up : down;
      const shown = c[0] + (c[3] - c[0]) * e;
      const hiShown = Math.max(c[0], shown)
        + (c[1] - Math.max(c[0], c[3])) * ec;
      const loShown = Math.min(c[0], shown)
        - (Math.min(c[0], c[3]) - c[2]) * ec;
      const x = left + slot * (i + 0.5);
      const op = Math.min(1, lp * 2.2);
      body += '<line x1="' + x.toFixed(1) + '" y1="' + Y(hiShown).toFixed(1) +
        '" x2="' + x.toFixed(1) + '" y2="' + Y(loShown).toFixed(1) +
        '" stroke="' + col + '" stroke-width="' + width +
        '" opacity="' + op.toFixed(3) + '"/>';
      const yTop = Y(Math.max(c[0], shown));
      const yBot = Y(Math.min(c[0], shown));
      body += '<rect x="' + (x - bodyW / 2).toFixed(1) + '" y="' +
        yTop.toFixed(1) + '" width="' + bodyW.toFixed(1) + '" height="' +
        Math.max(2.5, yBot - yTop).toFixed(1) + '" rx="2" fill="' + col +
        '" opacity="' + op.toFixed(3) + '"/>';
      if (o.volume) {
        const vh = ch * 0.15 * (c[4] / volMax) * ec;
        body += '<rect x="' + (x - bodyW / 2).toFixed(1) + '" y="' +
          (top + ch - vh).toFixed(1) + '" width="' + bodyW.toFixed(1) +
          '" height="' + Math.max(1, vh).toFixed(1) + '" rx="1.5" fill="' +
          col + '" opacity="' + (0.34 * op).toFixed(3) + '"/>';
      }
    });
    // Moving average over the closes, drawn as candles land.
    if (o.ma !== false) {
      const period = Math.max(2, Math.round(o.maPeriod == null ? 7 : o.maPeriod));
      const pts: string[] = [];
      for (let i = period - 1; i < n; i++) {
        if (lpOf(i) <= 0.3) continue;
        let sum = 0;
        for (let j = i - period + 1; j <= i; j++) sum += candles[j][3];
        const x = left + slot * (i + 0.5);
        pts.push(x.toFixed(1) + ',' + Y(sum / period).toFixed(1));
      }
      if (pts.length > 1) {
        body += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' +
          (o.maColor || '#FFC53D') + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>';
      }
    }
    // Last close: dashed line into a price tag (+ optional live dot).
    const lastC = candles[n - 1];
    if (o.last !== false && lpOf(n - 1) > 0.4) {
      const col = lastC[3] >= lastC[0] ? up : down;
      const ly = Y(lastC[3]);
      const fade = clamp01((lpOf(n - 1) - 0.4) / 0.6);
      body += '<line x1="' + left.toFixed(1) + '" y1="' + ly.toFixed(1) +
        '" x2="' + (left + cw).toFixed(1) + '" y2="' + ly.toFixed(1) +
        '" stroke="' + col + '" stroke-width="1.6" stroke-dasharray="7 6" opacity="' +
        (0.55 * fade).toFixed(3) + '"/>' +
        '<rect x="' + (left + cw + 8).toFixed(1) + '" y="' + (ly - 14).toFixed(1) +
        '" width="68" height="28" rx="5" fill="' + col + '" opacity="' +
        fade.toFixed(3) + '"/>' +
        '<text x="' + (left + cw + 42).toFixed(1) + '" y="' + ly.toFixed(1) +
        '" text-anchor="middle" dominant-baseline="middle" font-family="system-ui" font-size="17" font-weight="800" fill="#141118" opacity="' +
        fade.toFixed(3) + '">' + lastC[3].toFixed(decimals) + '</text>';
      if (o.live) {
        const x = left + slot * (n - 0.5);
        const pr = 5 + 2.2 * Math.sin(frame * 0.35);
        body += '<circle cx="' + x.toFixed(1) + '" cy="' + ly.toFixed(1) +
          '" r="' + pr.toFixed(1) + '" fill="' + col + '" stroke="' + ink +
          '" stroke-width="1.8" opacity="' + (0.9 * fade).toFixed(3) + '"/>';
      }
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }

  // spirograph — a hypotrochoid rosette drawing itself: a pen
  // riding a toothed wheel rolling inside a toothed ring traces
  // the curve, the harmonograph read. `ring`/`wheel` are gear
  // teeth (default 84/36): petals = ring/gcd(ring, wheel) (7 by
  // default), the pen closes after wheel/gcd turns of the wheel
  // centre. `pen` (default 0.78) is the pen's distance from the
  // wheel centre as a fraction of the wheel radius — near 1 the
  // lobes cusp, small values round into a wavy ring, above 1
  // loops. `pens` (default 3) nests extra pens at shrinking pen
  // radii, each turned half a petal-step further and coloured
  // from `colors` (or single `color`). `gear` (default true)
  // shows the ring with tooth ticks, the rolling wheel and the
  // pen arm while the curve draws, fading out as it completes;
  // `glow` (default true) under-strokes each curve wide and
  // faint. `x`/`y` is the centre, `r` (default 210) the ring
  // radius, `ink` (default cream) the gear. Draws over
  // [at, at + dur] (default dur 72); 'out' retracts the curve
  // back along itself, 'sustain' holds the full rosette with
  // the pen still riding. `rotate`/`spin` (deg, deg/frame) turn
  // the whole figure. Distinct from `kaleidoscope` (mirrored
  // motif, no traced curve) and `drawOn` (caller path). Returns
  // '' before an 'in' window, after an 'out' one, and for
  // pens 0.
  function spirograph(frame: number, o: SpirographOpts): string {
    o = o || ({} as SpirographOpts);
    const pens = Math.round(o.pens == null ? 3 : o.pens);
    if (pens < 1) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 72);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const fn = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const frac = mode === 'sustain' ? 1 : mode === 'out' ? 1 - fn(raw) : fn(raw);
    if (frac <= 0) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 350 : o.y;
    const rMax = Math.max(30, o.r == null ? 210 : o.r);
    const ring = Math.max(6, Math.round(o.ring == null ? 84 : o.ring));
    const wheel = Math.max(3, Math.min(ring - 1,
      Math.round(o.wheel == null ? 36 : o.wheel)));
    const pen = Math.max(0, Math.min(1.6, o.pen == null ? 0.78 : o.pen));
    const width = Math.max(0.6, o.width == null ? 2.6 : o.width);
    const ink = o.ink || '#FBF6EC';
    const palette = o.colors && o.colors.length ? o.colors
      : o.color ? [o.color]
      : ['#FF6B81', '#FFC53D', '#3FB6A8', '#4EA8FF', '#B388FF'];
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const g = gcd(ring, wheel);
    const petals = ring / g, turns = wheel / g;
    const rr = wheel / ring; // wheel radius, ring radius = 1
    const total = Math.PI * 2 * turns;
    const steps = Math.max(360, Math.min(1600, Math.round(turns * 220)));
    const drawn = Math.max(2, Math.round(frac * steps));
    // Pen point at wheel-centre angle t, pen radius d (ring = 1).
    const pt = (t: number, d: number, rot: number): [number, number] => {
      const px = (1 - rr) * Math.cos(t) + d * Math.cos(((1 - rr) / rr) * t);
      const py = (1 - rr) * Math.sin(t) - d * Math.sin(((1 - rr) / rr) * t);
      const cr = Math.cos(rot), sr = Math.sin(rot);
      return [cx + (px * cr - py * sr) * rMax, cy + (px * sr + py * cr) * rMax];
    };
    let body = '';
    for (let k = pens - 1; k >= 0; k--) {
      const d = pen * rr * (1 - k * 0.3);
      const rot = k * (Math.PI / petals) * 0.5;
      const col = palette[k % palette.length];
      let dAttr = '';
      for (let i = 0; i <= drawn; i++) {
        const p = pt((i / steps) * total, d, rot);
        dAttr += (i === 0 ? 'M ' : ' L ') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      }
      if (o.glow !== false) {
        body += '<path d="' + dAttr + '" fill="none" stroke="' + col +
          '" stroke-width="' + (width * 3.4).toFixed(1) +
          '" stroke-linecap="round" stroke-linejoin="round" opacity="0.16"/>';
      }
      body += '<path d="' + dAttr + '" fill="none" stroke="' + col +
        '" stroke-width="' + width.toFixed(1) +
        '" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>';
    }
    if (o.gear !== false) {
      const gearOp = mode === 'sustain' ? 0.85
        : clamp01(Math.min(raw, 1 - raw) * 8) * 0.85;
      if (gearOp > 0.01) {
        // Head angle: where the pen is now (sustain keeps riding).
        const tHead = mode === 'sustain'
          ? total + (frame - at) * (total / dur)
          : frac * total;
        const wx = cx + (1 - rr) * rMax * Math.cos(tHead);
        const wy = cy + (1 - rr) * rMax * Math.sin(tHead);
        const head = pt(tHead, pen * rr, 0);
        let ticks = '';
        const tickEvery = Math.max(1, Math.round(ring / 42));
        for (let i = 0; i < ring; i += tickEvery) {
          const a = (i / ring) * Math.PI * 2;
          ticks += '<line x1="' + (cx + Math.cos(a) * rMax * 0.965).toFixed(1) +
            '" y1="' + (cy + Math.sin(a) * rMax * 0.965).toFixed(1) +
            '" x2="' + (cx + Math.cos(a) * rMax).toFixed(1) +
            '" y2="' + (cy + Math.sin(a) * rMax).toFixed(1) +
            '" stroke="' + ink + '" stroke-width="1.6"/>';
        }
        body += '<g opacity="' + gearOp.toFixed(3) + '">' + ticks +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
          '" r="' + rMax.toFixed(1) + '" fill="none" stroke="' + ink +
          '" stroke-width="1.6" opacity="0.55"/>' +
          '<circle cx="' + wx.toFixed(1) + '" cy="' + wy.toFixed(1) +
          '" r="' + (rr * rMax).toFixed(1) + '" fill="none" stroke="' + ink +
          '" stroke-width="1.6" opacity="0.8"/>' +
          '<line x1="' + wx.toFixed(1) + '" y1="' + wy.toFixed(1) +
          '" x2="' + head[0].toFixed(1) + '" y2="' + head[1].toFixed(1) +
          '" stroke="' + ink + '" stroke-width="1.6" opacity="0.8"/>' +
          '<circle cx="' + head[0].toFixed(1) + '" cy="' + head[1].toFixed(1) +
          '" r="5" fill="' + palette[0] + '" stroke="' + ink +
          '" stroke-width="1.8"/></g>';
      }
    }
    const rotDeg = (o.rotate || 0) + frame * (o.spin || 0);
    if (rotDeg) {
      body = '<g transform="rotate(' + rotDeg.toFixed(2) + ' ' + cx.toFixed(1) +
        ' ' + cy.toFixed(1) + ')">' + body + '</g>';
    }
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  }

  // voronoi — seeded sites drifting slowly, cells recomputed per
  // frame by half-plane clipping (each cell is the region nearer
  // its site than any other), fills graded by hash, sites as
  // dots; the stained-glass / cell read. `n` (default 28) sites
  // scatter by hash inside a `cw` x `ch` (default 760x440) panel
  // centred on (`x`,`y`), or caller `points` as [fx, fy] fractions
  // of the panel. `relax` (default 2) Lloyd iterations pull each
  // anchor to its cell centroid before drifting, so cells come out
  // even instead of clumped (0 keeps the raw scatter). Sites orbit
  // their anchors at `drift` px (default 26) and `speed` rad/frame
  // (default 0.01, 0 freezes the glass exactly), each on its own
  // hash rate, phase and direction, so borders breathe and cells
  // trade area. `gap` (default 0.05) shrinks each cell toward its
  // centroid, opening grout lines of background between cells;
  // `grout`/`groutWidth` stroke the cell edges, `fill` (default
  // 0.88) scales fill opacity (graded per cell by hash; single
  // `color` rides a wider opacity grade), `sites` (default true)
  // marks each site with a dot in `ink` (default cream). Cells
  // grow out of their sites centre-first with a mild backOut over
  // [at, at + dur] (default dur 48); 'out' drains back into the
  // sites outside-in, 'sustain' holds the living glass. Distinct
  // from `constellation` (nodes and links, no cells) and
  // `kaleidoscope` (mirrored motif). Returns '' before an 'in'
  // window, after an 'out' one, and for n 0.
  function voronoi(frame: number, o: VoronoiOpts): string {
    o = o || ({} as VoronoiOpts);
    const seed = o.seed == null ? 7 : o.seed;
    const pts = o.points && o.points.length ? o.points : null;
    const n = Math.min(160, Math.round(pts ? pts.length
      : o.n == null ? 28 : o.n));
    if (n < 1) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 48);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const frac = mode === 'sustain' ? 1 : mode === 'out' ? 1 - fn(raw) : fn(raw);
    if (frac <= 0) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cw = Math.max(40, o.cw == null ? 760 : o.cw);
    const ch = Math.max(40, o.ch == null ? 440 : o.ch);
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 360 : o.y;
    const x0 = cx - cw / 2, y0 = cy - ch / 2;
    const drift = o.drift == null ? 26 : o.drift;
    const speed = o.speed == null ? 0.01 : o.speed;
    const gap = Math.max(0, Math.min(0.3, o.gap == null ? 0.05 : o.gap));
    const fill = o.fill == null ? 0.88 : o.fill;
    const ink = o.ink || '#FBF6EC';
    const grout = o.grout || '#141118';
    const groutWidth = o.groutWidth == null ? 2 : o.groutWidth;
    const siteR = o.siteR == null ? 4 : o.siteR;
    const palette = o.colors && o.colors.length ? o.colors
      : o.color ? [o.color]
      : ['#FF6B81', '#FFC53D', '#3FB6A8', '#4EA8FF', '#B388FF', '#FF8A5B'];
    type Pt = [number, number];
    // Anchors in panel coordinates.
    let anchors: Pt[] = [];
    for (let i = 0; i < n; i++) {
      if (pts) {
        anchors.push([clamp01(pts[i][0]) * cw, clamp01(pts[i][1]) * ch]);
      } else {
        anchors.push([
          (0.06 + 0.88 * hash(seed * 31 + i * 7.13)) * cw,
          (0.06 + 0.88 * hash(seed * 57 + i * 3.71)) * ch,
        ]);
      }
    }
    // One cell: the panel rect clipped by the bisector half-plane
    // against every other site (Sutherland-Hodgman).
    const cellOf = (sites: Pt[], i: number): Pt[] => {
      let poly: Pt[] = [[0, 0], [cw, 0], [cw, ch], [0, ch]];
      const a = sites[i];
      for (let j = 0; j < sites.length && poly.length; j++) {
        if (j === i) continue;
        const b = sites[j];
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const dx = b[0] - a[0], dy = b[1] - a[1];
        if (dx === 0 && dy === 0) continue;
        const side = (p: Pt): number => (p[0] - mx) * dx + (p[1] - my) * dy;
        const next: Pt[] = [];
        for (let k = 0; k < poly.length; k++) {
          const cur = poly[k], prev = poly[(k + poly.length - 1) % poly.length];
          const sc = side(cur), sp = side(prev);
          if (sc <= 0) {
            if (sp > 0) {
              const t = sp / (sp - sc);
              next.push([prev[0] + (cur[0] - prev[0]) * t,
                prev[1] + (cur[1] - prev[1]) * t]);
            }
            next.push(cur);
          } else if (sp <= 0) {
            const t = sp / (sp - sc);
            next.push([prev[0] + (cur[0] - prev[0]) * t,
              prev[1] + (cur[1] - prev[1]) * t]);
          }
        }
        poly = next;
      }
      return poly;
    };
    const centroid = (poly: Pt[]): Pt => {
      let area = 0, px = 0, py = 0;
      for (let k = 0; k < poly.length; k++) {
        const cur = poly[k], nxt = poly[(k + 1) % poly.length];
        const cross = cur[0] * nxt[1] - nxt[0] * cur[1];
        area += cross;
        px += (cur[0] + nxt[0]) * cross;
        py += (cur[1] + nxt[1]) * cross;
      }
      if (Math.abs(area) < 1e-6) return poly[0] || [cw / 2, ch / 2];
      return [px / (3 * area), py / (3 * area)];
    };
    const relax = Math.max(0, Math.min(8,
      Math.round(o.relax == null ? 2 : o.relax)));
    for (let it = 0; it < relax; it++) {
      anchors = anchors.map((a, i) => {
        const poly = cellOf(anchors, i);
        if (poly.length < 3) return a;
        const c = centroid(poly);
        return [Math.max(4, Math.min(cw - 4, c[0])),
          Math.max(4, Math.min(ch - 4, c[1]))] as Pt;
      });
    }
    // Sites drift on hash orbits around their anchors.
    const sites: Pt[] = anchors.map((a, i) => {
      const rate = speed * (0.6 + 0.8 * hash(seed * 13 + i * 5.37)) *
        (hash(seed * 17 + i * 9.1) < 0.5 ? 1 : -1);
      const phase = hash(seed * 23 + i * 4.73) * Math.PI * 2;
      const rad = drift * (0.4 + 0.6 * hash(seed * 29 + i * 6.19));
      const ang = phase + frame * rate;
      return [a[0] + Math.cos(ang) * rad,
        a[1] + Math.sin(ang) * rad * 0.7] as Pt;
    });
    const maxDist = Math.hypot(cw, ch) / 2 || 1;
    let body = '';
    let dots = '';
    for (let i = 0; i < n; i++) {
      const poly = cellOf(sites, i);
      if (poly.length < 3) continue;
      const stag = Math.hypot(anchors[i][0] - cw / 2,
        anchors[i][1] - ch / 2) / maxDist * 0.45;
      const lr = clamp01((frac - stag) / (1 - 0.45));
      if (lr <= 0) continue;
      const c1 = 1.4, c3 = c1 + 1;
      const grow = 1 + c3 * Math.pow(lr - 1, 3) + c1 * Math.pow(lr - 1, 2);
      const cen = centroid(poly);
      const col = palette[Math.floor(hash(seed * 41 + i * 8.53) *
        palette.length) % palette.length];
      const grade = hash(seed * 43 + i * 2.97);
      const op = fill * (palette.length === 1 && o.color
        ? 0.3 + 0.7 * grade : 0.62 + 0.38 * grade) * clamp01(lr * 3);
      let dAttr = '';
      poly.forEach((p, k) => {
        const gx = p[0] + (cen[0] - p[0]) * gap;
        const gy = p[1] + (cen[1] - p[1]) * gap;
        const vx = x0 + sites[i][0] + (gx - sites[i][0]) * grow;
        const vy = y0 + sites[i][1] + (gy - sites[i][1]) * grow;
        dAttr += (k === 0 ? 'M ' : ' L ') + vx.toFixed(1) + ' ' +
          vy.toFixed(1);
      });
      body += '<path d="' + dAttr + ' Z" fill="' + col +
        '" fill-opacity="' + op.toFixed(3) + '" stroke="' + grout +
        '" stroke-width="' + groutWidth.toFixed(1) +
        '" stroke-linejoin="round"/>';
      if (o.sites !== false) {
        dots += '<circle cx="' + (x0 + sites[i][0]).toFixed(1) +
          '" cy="' + (y0 + sites[i][1]).toFixed(1) + '" r="' +
          siteR.toFixed(1) + '" fill="' + ink + '" stroke="' + grout +
          '" stroke-width="1.4" opacity="' +
          (0.92 * clamp01(lr * 3)).toFixed(3) + '"/>';
      }
    }
    if (!body) return '';
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      body + dots + '</svg>';
  }

  // phyllotaxis — golden-angle seed spiral: seed i sits at angle
  // i * 137.507764 degrees (360/phi^2) and radius r * sqrt(i / n),
  // so seeds pack with no gaps and no spokes — the sunflower /
  // pinecone read. `n` (default 420) seeds inside radius `r`
  // (default 230) around (`x`,`y`); `angle` (default the golden
  // angle) is the divergence in degrees — nudge it to 137 or 144
  // and the head collapses into spokes, which is the whole lesson
  // of the pattern. Seed size grades up with radius (`dot`
  // overrides the rim radius; default packs the head), colour
  // grades centre-to-rim through `colors` (single `color` rides
  // an opacity grade instead), `jitter` (default 0) hash-scatters
  // seeds off the lattice, `seed` re-rolls the jitter/phase.
  // Seeds bloom centre-out over [at, at + dur] (default dur 54),
  // each popping with a mild backOut as its turn comes; 'out'
  // drains rim-first back into the centre, 'sustain' holds the
  // head turning at `spin` deg/frame (default 0.04, 0 freezes).
  // Distinct from `constellation` (hash-scattered nodes/links)
  // and `dotFill` (grid fill): the lattice itself is the point.
  // Returns '' before an 'in' window, after an 'out' one, n 0.
  function phyllotaxis(frame: number, o: PhyllotaxisOpts): string {
    o = o || ({} as PhyllotaxisOpts);
    const n = Math.min(4000, Math.round(o.n == null ? 420 : o.n));
    if (n < 1) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 54);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const frac = mode === 'sustain' ? 1 : mode === 'out' ? 1 - fn(raw) : fn(raw);
    if (frac <= 0) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 360 : o.y;
    const rMax = Math.max(10, o.r == null ? 230 : o.r);
    const angle = (o.angle == null ? 137.50776405003785 : o.angle) *
      Math.PI / 180;
    const seed = o.seed == null ? 7 : o.seed;
    const jitter = Math.max(0, o.jitter || 0);
    const rimDot = o.dot == null
      ? Math.max(1.2, rMax / Math.sqrt(n) * 0.92) : o.dot;
    const palette = o.colors && o.colors.length ? o.colors
      : o.color ? [o.color]
      : ['#8A5A2B', '#E8A33D', '#FFC53D', '#FF8A5B', '#FF6B81'];
    const hex = (c: string): [number, number, number] => {
      const m = /^#?([0-9a-f]{6})$/i.exec(c);
      if (!m) return [255, 197, 61];
      const v = parseInt(m[1], 16);
      return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
    };
    const stops = palette.map(hex);
    const grade = (t: number): string => {
      if (stops.length === 1) return palette[0];
      const pos = clamp01(t) * (stops.length - 1);
      const k = Math.min(stops.length - 2, Math.floor(pos));
      const f = pos - k;
      const ch = (a: number, b: number): number =>
        Math.round(a + (b - a) * f);
      return 'rgb(' + ch(stops[k][0], stops[k + 1][0]) + ',' +
        ch(stops[k][1], stops[k + 1][1]) + ',' +
        ch(stops[k][2], stops[k + 1][2]) + ')';
    };
    const rot = ((o.rotate || 0) +
      frame * (o.spin == null ? 0.04 : o.spin)) * Math.PI / 180 +
      hash(seed * 3.7) * Math.PI * 2;
    let body = '';
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0 : i / (n - 1);
      // Centre-out stagger: seed i's turn comes at t * 0.8 of the
      // window, then it pops over the remaining fifth.
      const lr = clamp01((frac - t * 0.8) / 0.2);
      if (lr <= 0) continue;
      const c1 = 1.4, c3 = c1 + 1;
      const pop = 1 + c3 * Math.pow(lr - 1, 3) + c1 * Math.pow(lr - 1, 2);
      const rad = rMax * Math.sqrt((i + 0.5) / n) *
        (1 + jitter * (hash(seed * 11 + i * 6.31) - 0.5));
      const ang = rot + i * angle +
        jitter * (hash(seed * 19 + i * 4.17) - 0.5) * 0.6;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      const dr = Math.max(0.4,
        rimDot * (0.32 + 0.68 * Math.sqrt(t)) * pop);
      const op = (palette.length === 1 && o.color
        ? 0.35 + 0.65 * t : 0.92) * clamp01(lr * 3);
      body += '<circle cx="' + px.toFixed(1) + '" cy="' +
        py.toFixed(1) + '" r="' + dr.toFixed(2) + '" fill="' +
        grade(t) + '" opacity="' + op.toFixed(3) + '"/>';
    }
    if (!body) return '';
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      body + '</svg>';
  }

  // boids — flocking agents (Reynolds 1987): `n` (default 70)
  // triangular agents steer by separation / alignment / cohesion
  // over neighbours inside `perception` (default 56 px), weights
  // `sep` 1.6 / `ali` 1.0 / `coh` 0.7. The simulation integrates
  // deterministically from frame 0 (initial positions/velocities
  // from `seed` hashes), so any frame is a pure function of the
  // frame number — no state, no clock. An attractor orbits the
  // panel centre and the flock follows it (`attract` default
  // 0.9, `follow:false` lets the flock mill on its own); soft
  // boundary steering keeps agents inside the `cw` x `ch`
  // (default 760x440) panel around (`x`,`y`). `speed` (default
  // 3.2) caps px/frame, `size` (default 7) is the agent length;
  // agents point along velocity and grade opacity with speed.
  // Reveal is hash-staggered over [at, at + dur] (default dur
  // 40) while the flock already flies; 'out' shrinks agents
  // away, 'sustain' holds the murmuration. Distinct from
  // `flowField` (particles advected by a fixed field — no
  // neighbour interaction) and `constellation` (static links).
  // Returns '' before an 'in' window, after an 'out' one, n 0.
  function boids(frame: number, o: BoidsOpts): string {
    o = o || ({} as BoidsOpts);
    const n = Math.min(400, Math.round(o.n == null ? 70 : o.n));
    if (n < 1) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 40);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const frac = mode === 'sustain' ? 1 : mode === 'out' ? 1 - fn(raw) : fn(raw);
    if (frac <= 0) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cw = o.cw || 760, ch = o.ch || 440;
    const cx = o.x == null ? w / 2 : o.x, cy = o.y == null ? 360 : o.y;
    const x0 = cx - cw / 2, y0 = cy - ch / 2;
    const seed = o.seed == null ? 7 : o.seed;
    const maxSpeed = Math.max(0.2, o.speed == null ? 3.2 : o.speed);
    const minSpeed = maxSpeed * 0.45;
    const perc = Math.max(8, o.perception == null ? 56 : o.perception);
    const wSep = o.sep == null ? 1.6 : o.sep;
    const wAli = o.ali == null ? 1.0 : o.ali;
    const wCoh = o.coh == null ? 0.7 : o.coh;
    const wAtt = o.follow === false ? 0
      : (o.attract == null ? 0.9 : o.attract);
    const size = Math.max(2, o.size == null ? 7 : o.size);
    const palette = o.colors && o.colors.length ? o.colors
      : o.color ? [o.color]
      : ['#FF6B81', '#FFC53D', '#3FB6A8', '#4EA8FF', '#B388FF'];
    // Deterministic integration from frame 0.
    const px = new Float64Array(n), py = new Float64Array(n);
    const vx = new Float64Array(n), vy = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      px[i] = x0 + cw * (0.15 + 0.7 * hash(seed * 13 + i * 7.13));
      py[i] = y0 + ch * (0.15 + 0.7 * hash(seed * 17 + i * 9.31));
      const a = hash(seed * 23 + i * 5.77) * Math.PI * 2;
      vx[i] = Math.cos(a) * maxSpeed * 0.8;
      vy[i] = Math.sin(a) * maxSpeed * 0.8;
    }
    const steps = Math.max(0, Math.min(3600, Math.round(frame)));
    const orbitR = Math.min(cw, ch) * 0.34;
    for (let s = 0; s < steps; s++) {
      const ta = s * 0.011 + hash(seed * 3.1) * Math.PI * 2;
      const tx = cx + Math.cos(ta) * orbitR;
      const ty = cy + Math.sin(ta * 1.37) * orbitR * 0.72;
      const ax = new Float64Array(n), ay = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        let sx = 0, sy = 0, alx = 0, aly = 0, cox = 0, coy = 0, cnt = 0;
        for (let j = 0; j < n; j++) {
          if (j === i) continue;
          const dx = px[i] - px[j], dy = py[i] - py[j];
          const d2 = dx * dx + dy * dy;
          if (d2 > perc * perc || d2 === 0) continue;
          const d = Math.sqrt(d2);
          const repel = (1 - d / perc) / Math.max(d, 4);
          sx += dx * repel; sy += dy * repel;
          alx += vx[j]; aly += vy[j];
          cox += px[j]; coy += py[j];
          cnt++;
        }
        let fx = sx * wSep * 0.14, fy = sy * wSep * 0.14;
        if (cnt > 0) {
          fx += (alx / cnt - vx[i]) * wAli * 0.06;
          fy += (aly / cnt - vy[i]) * wAli * 0.06;
          fx += (cox / cnt - px[i]) * wCoh * 0.0032;
          fy += (coy / cnt - py[i]) * wCoh * 0.0032;
        }
        if (wAtt > 0) {
          const dx = tx - px[i], dy = ty - py[i];
          const d = Math.max(1, Math.sqrt(dx * dx + dy * dy));
          fx += dx / d * wAtt * 0.075;
          fy += dy / d * wAtt * 0.075;
        }
        // Soft boundary: steer back inside the panel.
        const m = 46;
        if (px[i] < x0 + m) fx += (x0 + m - px[i]) * 0.012;
        if (px[i] > x0 + cw - m) fx -= (px[i] - (x0 + cw - m)) * 0.012;
        if (py[i] < y0 + m) fy += (y0 + m - py[i]) * 0.012;
        if (py[i] > y0 + ch - m) fy -= (py[i] - (y0 + ch - m)) * 0.012;
        ax[i] = fx; ay[i] = fy;
      }
      for (let i = 0; i < n; i++) {
        vx[i] += ax[i]; vy[i] += ay[i];
        const sp = Math.sqrt(vx[i] * vx[i] + vy[i] * vy[i]) || 1;
        const cl = sp > maxSpeed ? maxSpeed / sp
          : sp < minSpeed ? minSpeed / sp : 1;
        vx[i] *= cl; vy[i] *= cl;
        px[i] += vx[i]; py[i] += vy[i];
      }
    }
    let body = '';
    for (let i = 0; i < n; i++) {
      const lr = clamp01((frac - hash(seed * 29 + i * 3.97) * 0.7) / 0.3);
      if (lr <= 0) continue;
      const c1 = 1.4, c3 = c1 + 1;
      const pop = 1 + c3 * Math.pow(lr - 1, 3) + c1 * Math.pow(lr - 1, 2);
      const sp = Math.sqrt(vx[i] * vx[i] + vy[i] * vy[i]);
      const ux = vx[i] / (sp || 1), uy = vy[i] / (sp || 1);
      const L = size * pop, Wd = size * 0.42 * pop;
      const tipX = px[i] + ux * L, tipY = py[i] + uy * L;
      const b1x = px[i] - ux * L * 0.7 - uy * Wd;
      const b1y = py[i] - uy * L * 0.7 + ux * Wd;
      const b2x = px[i] - ux * L * 0.7 + uy * Wd;
      const b2y = py[i] - uy * L * 0.7 - ux * Wd;
      const op = (0.55 + 0.45 * clamp01(sp / maxSpeed)) * clamp01(lr * 3);
      body += '<polygon points="' +
        tipX.toFixed(1) + ',' + tipY.toFixed(1) + ' ' +
        b1x.toFixed(1) + ',' + b1y.toFixed(1) + ' ' +
        b2x.toFixed(1) + ',' + b2y.toFixed(1) +
        '" fill="' + palette[i % palette.length] +
        '" opacity="' + op.toFixed(3) + '"/>';
    }
    if (!body) return '';
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      body + '</svg>';
  }

  // pendulumWave — the pendulum-wave apparatus: `n` (default 15)
  // pendulums hang from one bar, released together in phase, but
  // each is a little shorter than its neighbour so it swings a
  // little faster — in one `cycle` (default 360 frames) pendulum
  // i completes `base + i` full swings (default base 24), so the
  // row drifts out of phase into travelling waves, braids and
  // chaos, then snaps back into unison exactly at cycle's end.
  // Lengths follow the physics: period grows with sqrt(length),
  // so L_i = length * (base / (base + i))^2 with `length`
  // (default 340) the longest string. `amp` (default 26) is the
  // release angle in degrees, `release` (default 0) the frame
  // they were let go in phase, `decay` shrinks the swing per
  // cycle (default 0 = forever), `bob` (default 15) bob radius,
  // `cw` (default 760) the bar span, `trail` (default true) the
  // faint swing arc under each bob, `bar` (default true) the
  // support bar. Bob colour grades across `colors` left to right
  // (single `color` solid), `ink` strings/bar. (`x`,`y`) is the
  // bar centre. Reveal staggers left to right over
  // [at, at + dur] (default dur 36) while the wave already runs;
  // 'out' shrinks bobs away, 'sustain' keeps swinging. Distinct
  // from `swing` (one element rocking) and `waveLine` (a sine
  // ribbon, no apparatus). Returns '' before an 'in' window,
  // after an 'out' one, and for n 0.
  function pendulumWave(frame: number, o: PendulumWaveOpts): string {
    o = o || ({} as PendulumWaveOpts);
    const n = Math.min(60, Math.round(o.n == null ? 15 : o.n));
    if (n < 1) return '';
    const at = o.at || 0, dur = Math.max(1, o.dur || 36);
    const mode = o.mode || 'in';
    const raw = clamp01((frame - at) / dur);
    if (mode === 'in' && raw <= 0) return '';
    if (mode === 'out' && raw >= 1) return '';
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const frac = mode === 'sustain' ? 1 : mode === 'out' ? 1 - fn(raw) : fn(raw);
    if (frac <= 0) return '';
    const w = o.w || 1280, h = o.h || 720;
    const cx = o.x == null ? w / 2 : o.x, barY = o.y == null ? 160 : o.y;
    const cw = o.cw || 760;
    const base = Math.max(1, o.base == null ? 24 : o.base);
    const cycle = Math.max(10, o.cycle == null ? 360 : o.cycle);
    const amp = (o.amp == null ? 26 : o.amp) * Math.PI / 180;
    const length = Math.max(10, o.length == null ? 340 : o.length);
    const bob = Math.max(1, o.bob == null ? 15 : o.bob);
    const release = o.release || 0;
    const decay = o.decay || 0;
    const ink = o.ink || '#FBF6EC';
    const stops = o.colors && o.colors.length ? o.colors
      : o.color ? [o.color]
      : ['#FF6B81', '#FFC53D', '#3FB6A8', '#4EA8FF', '#B388FF'];
    const hex = (c: string): number[] => {
      const m = /^#?([0-9a-f]{6})$/i.exec(c);
      if (!m) return [251, 246, 236];
      const v = parseInt(m[1], 16);
      return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
    };
    const grade = (t: number): string => {
      if (stops.length === 1) return stops[0];
      const pos = clamp01(t) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(pos));
      const f = pos - i, a = hex(stops[i]), b = hex(stops[i + 1]);
      return 'rgb(' + a.map((v, k) =>
        Math.round(v + (b[k] - v) * f)).join(',') + ')';
    };
    const t = frame - release;
    const swingAmp = amp * Math.pow(Math.max(0, 1 - decay),
      Math.max(0, t) / cycle);
    let body = '';
    if (o.bar !== false) {
      const bw = cw * clamp01(frac * 1.6);
      body += '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' +
        (barY - 5).toFixed(1) + '" width="' + bw.toFixed(1) +
        '" height="10" rx="5" fill="' + ink + '" opacity="' +
        (0.85 * clamp01(frac * 2)).toFixed(3) + '"/>';
    }
    for (let i = 0; i < n; i++) {
      const lr = clamp01((frac - (n === 1 ? 0 : i / (n - 1)) * 0.6) / 0.4);
      if (lr <= 0) continue;
      const c1 = 1.4, c3 = c1 + 1;
      const pop = 1 + c3 * Math.pow(lr - 1, 3) + c1 * Math.pow(lr - 1, 2);
      const px = n === 1 ? cx : cx - cw / 2 + cw * i / (n - 1);
      const L = length * Math.pow(base / (base + i), 2);
      const ang = swingAmp * Math.cos(2 * Math.PI * (base + i) * t / cycle);
      const bx = px + Math.sin(ang) * L, by = barY + Math.cos(ang) * L;
      const col = grade(n === 1 ? 0 : i / (n - 1));
      if (o.trail !== false && swingAmp > 0.001) {
        const ax1 = px + Math.sin(-swingAmp) * L;
        const ay1 = barY + Math.cos(swingAmp) * L;
        const ax2 = px + Math.sin(swingAmp) * L;
        body += '<path d="M' + ax1.toFixed(1) + ' ' + ay1.toFixed(1) +
          ' A' + L.toFixed(1) + ' ' + L.toFixed(1) + ' 0 0 1 ' +
          ax2.toFixed(1) + ' ' + ay1.toFixed(1) + '" fill="none" stroke="' +
          col + '" stroke-width="2" opacity="' +
          (0.16 * lr).toFixed(3) + '"/>';
      }
      body += '<line x1="' + px.toFixed(1) + '" y1="' + barY.toFixed(1) +
        '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) +
        '" stroke="' + ink + '" stroke-width="2" opacity="' +
        (0.45 * lr).toFixed(3) + '"/>' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + barY.toFixed(1) +
        '" r="3.5" fill="' + ink + '" opacity="' +
        (0.8 * lr).toFixed(3) + '"/>' +
        '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) +
        '" r="' + (bob * pop).toFixed(1) + '" fill="' + col +
        '" opacity="' + clamp01(lr * 3).toFixed(3) + '"/>';
    }
    if (!body) return '';
    return '<svg style="position:absolute;left:0;top:0;" width="' + w +
      '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      body + '</svg>';
  }

  // Split-text entrance: every character animates in on its own
  // stagger — the title workhorse. Modes: 'rise' (floats up while
  // fading in), 'pop' (scales in with an easeOutBack overshoot),
  // 'fade' (opacity only). Characters are inline-block spans, so the
  // line layout never shifts; the wrapper centers on (x, y).
  function splitText(frame: number, o: SplitTextOpts): string {
    o = o || ({} as SplitTextOpts);
    const size = o.size || 64;
    const stag = o.stagger == null ? 3 : o.stagger;
    const dur = o.dur || 16;
    const mode = o.mode || 'rise';
    const fn = Easing[o.fn || 'cubicOut'] || Easing.cubicOut;
    const esc = (ch: string): string => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch);
    const spans = String(o.text || '').split('').map((ch, i) => {
      const raw = clamp01((frame - (o.at || 0) - i * stag) / dur);
      const p = fn(raw);
      let transform = '';
      if (mode === 'rise') transform = 'transform:translateY(' + ((1 - p) * size * 0.55).toFixed(1) + 'px);';
      else if (mode === 'pop') {
        const c1 = 1.70158, c3 = c1 + 1; // easeOutBack, applied to the raw progress
        const back = 1 + c3 * Math.pow(raw - 1, 3) + c1 * Math.pow(raw - 1, 2);
        transform = 'transform:scale(' + (raw <= 0 ? 0 : 0.3 + 0.7 * back).toFixed(3) + ');';
      }
      return '<span style="display:inline-block;white-space:pre;opacity:' + p.toFixed(3) + ';' + transform + '">' + esc(ch) + '</span>';
    }).join('');
    return '<div style="position:absolute;left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;transform:translate(-50%,-50%);font-family:' +
      (o.fontFamily || 'sans-serif') + ';font-size:' + size + 'px;font-weight:' + (o.weight || 800) + ';color:' + (o.color || '#26221F') +
      ';white-space:nowrap;">' + spans + '</div>';
  }

  // Directional wipe reveal: wraps any HTML in a full-stage layer
  // whose clip-path inset sweeps open in `dir` (the direction the
  // reveal travels). The content itself never moves — unlike whip,
  // which pans whole scenes — so text and diagrams land exactly
  // where they will stay.
  function wipeReveal(frame: number, o: WipeOpts): string {
    o = o || ({} as WipeOpts);
    const dur = o.dur || 24;
    const fn = Easing[o.fn || 'cubicInOut'] || Easing.cubicInOut;
    const p = fn(clamp01((frame - (o.at || 0)) / dur));
    const hidden = ((1 - p) * 100).toFixed(1);
    let inset: string;
    switch (o.dir || 'right') {
      case 'left': inset = 'inset(0 0 0 ' + hidden + '%)'; break;
      case 'up': inset = 'inset(' + hidden + '% 0 0 0)'; break;
      case 'down': inset = 'inset(0 0 ' + hidden + '% 0)'; break;
      default: inset = 'inset(0 ' + hidden + '% 0 0)';
    }
    return '<div style="position:absolute;inset:0;clip-path:' + inset + ';">' + (o.html || '') + '</div>';
  }

  // Confetti cannon: n paper bits burst from (x, y) in an upward
  // cone (spread degrees around vertical), tumble as they fly
  // (rotation + a scaleX paper-flip), and fall under gravity.
  // Every bit's launch, size, color, and tumble derive from
  // hash() mixes of the bit index and `seed` — same seed, same
  // celebration. Bits fade over the last 18 frames of `life`,
  // then the layer is gone.
  function confetti(frame: number, o: ConfettiOpts): string {
    o = o || {};
    const t = frame - (o.at || 0);
    const life = o.life || 75;
    if (t < 0 || t > life) return '';
    const n = o.n || 60;
    const power = o.power || 13;
    const spread = o.spread || 80;
    const g = o.gravity == null ? 0.32 : o.gravity;
    const seed = o.seed || 1;
    const base = o.size || 9;
    const colors = o.colors || ['#F4604E', '#FFC53D', '#3FB6FF', '#39D98A', '#FF7AB6'];
    const fade = clamp01((life - t) / 18);
    let bits = '';
    for (let i = 0; i < n; i++) {
      const H = (a: number, b: number): number => hash(i * a + seed * b);
      const ang = (-90 + (H(12.9, 7.1) - 0.5) * spread) * Math.PI / 180;
      const v = power * (0.45 + 0.6 * H(78.2, 3.7));
      const px = (o.x || 0) + Math.cos(ang) * v * t;
      const py = (o.y || 0) + Math.sin(ang) * v * t + 0.5 * g * t * t;
      const rot = H(37.7, 1.9) * 360 + t * (2 + 5 * H(53.3, 0.7));
      const flip = Math.cos(t * (0.12 + 0.15 * H(91.7, 2.3)) + H(17.3, 5.9) * 6.2832);
      const w = base * (0.6 + 0.7 * H(67.1, 11.3));
      const color = colors[Math.floor(H(29.9, 17.7) * colors.length) % colors.length];
      bits += '<div style="position:absolute;left:' + px.toFixed(1) + 'px;top:' + py.toFixed(1) +
        'px;width:' + w.toFixed(1) + 'px;height:' + (w * 0.62).toFixed(1) + 'px;border-radius:2px;background:' + color +
        ';opacity:' + fade.toFixed(2) + ';transform:rotate(' + rot.toFixed(0) + 'deg) scaleX(' + flip.toFixed(2) + ');"></div>';
    }
    return '<div style="position:absolute;inset:0;">' + bits + '</div>';
  }

  // Animated mouse cursor for software demos and UI walkthroughs.
  // Travels the keyframed `path` (cubicInOut per segment, holds at
  // both ends), dips on each `clicks` frame, and emits an expanding
  // ring from the click point. Visible from the first key's frame
  // (or `showFrom`) until `showTo`. The arrow is an inline SVG with
  // its hotspot at the wrapper's origin.
  function cursor(frame: number, o: CursorOpts): string {
    o = o || ({} as CursorOpts);
    const keys = (o.path || []).slice().sort((a, b) => a.f - b.f);
    if (!keys.length) return '';
    const from = o.showFrom == null ? keys[0].f : o.showFrom;
    const to = o.showTo == null ? Infinity : o.showTo;
    if (frame < from || frame > to) return '';
    const posAt = (f: number): CursorKey => {
      if (f <= keys[0].f) return keys[0];
      for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i], b = keys[i + 1];
        if (f <= b.f) {
          const p = Easing.cubicInOut(clamp01((f - a.f) / Math.max(b.f - a.f, 1)));
          return { f, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
        }
      }
      return keys[keys.length - 1];
    };
    const pos = posAt(frame);
    let scale = 1;
    let rings = '';
    const ringColor = o.ring || '#2F6DB3';
    for (const c of o.clicks || []) {
      const d = frame - c;
      if (d >= 0 && d <= 5) {
        const k = d <= 2 ? d / 2 : (5 - d) / 3;
        scale = Math.min(scale, 1 - 0.2 * k);
      }
      if (d >= 0 && d < 14) {
        const cp = posAt(c);
        const r = 6 + d * 2.2;
        rings += '<div style="position:absolute;left:' + cp.x.toFixed(1) + 'px;top:' + cp.y.toFixed(1) +
          'px;width:' + (r * 2).toFixed(1) + 'px;height:' + (r * 2).toFixed(1) +
          'px;transform:translate(-50%,-50%);border-radius:50%;border:3px solid ' + ringColor +
          ';opacity:' + ((1 - d / 14) * 0.75).toFixed(2) + ';"></div>';
      }
    }
    const size = o.size || 30;
    const svg = '<svg width="' + size + '" height="' + Math.round(size * 27 / 20) + '" viewBox="0 0 20 27">' +
      '<path d="M1 1 L1 20.5 L6.2 16.4 L9.8 25.4 L12.9 24.1 L9.2 15.6 L16.8 15.6 Z" fill="' + (o.color || '#FFFFFF') +
      '" stroke="#26221F" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    return rings + '<div style="position:absolute;left:' + pos.x.toFixed(1) + 'px;top:' + pos.y.toFixed(1) +
      'px;transform:scale(' + scale.toFixed(3) + ');transform-origin:0 0;pointer-events:none;">' + svg + '</div>';
  }

  /* ----------------------------------------------------------------
     Isometric kit: solid parts on one fixed iso camera (30 degrees,
     no perspective), in the anatomy tradition — every part is a
     filled solid, faces shaded by orientation (top lightest), and
     parts paint back to front (isoSort orders them by x + y, then
     z). Geometry is a pure function of the options, so compositions
     animate by varying x / y / z per frame — parts can drop in,
     slide, and assemble. World units project at `unit` px each;
     (ox, oy) is where world (0, 0, 0) lands on stage. */
  const ISO_C = 0.8660254, ISO_S = 0.5;
  function isoPt(o: IsoBase, x: number, y: number, z: number): [number, number] {
    const unit = o.unit || 36;
    return [(o.ox || 0) + (x - y) * unit * ISO_C, (o.oy || 0) + (x + y) * unit * ISO_S - z * unit];
  }
  function shade(hex: string, pct: number): string {
    const n = hex.replace('#', '');
    const full = n.length === 3 ? n.split('').map((c) => c + c).join('') : n;
    const num = parseInt(full, 16);
    const t = pct < 0 ? 0 : 255;
    const p = Math.abs(pct) / 100;
    const r = Math.round(((num >> 16) & 255) + (t - ((num >> 16) & 255)) * p);
    const g = Math.round(((num >> 8) & 255) + (t - ((num >> 8) & 255)) * p);
    const b = Math.round((num & 255) + (t - (num & 255)) * p);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function isoSvg(minX: number, minY: number, w: number, h: number, inner: string): string {
    return '<svg style="position:absolute;left:' + minX.toFixed(1) + 'px;top:' + minY.toFixed(1) +
      'px;" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" viewBox="0 0 ' + w.toFixed(1) + ' ' + h.toFixed(1) + '">' + inner + '</svg>';
  }

  // A solid box: width w (x axis), depth d (y axis), height h (z).
  // Three visible faces, shaded from `color` unless overridden.
  function isoBox(o: IsoBoxOpts): string {
    o = o || {};
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    const w = o.w || 1, d = o.d || 1, h = o.h == null ? 1 : o.h;
    const color = o.color || '#8A93A6';
    const P = (dx: number, dy: number, dz: number): [number, number] => isoPt(o, x + dx, y + dy, z + dz);
    const t0 = P(0, 0, h), t1 = P(w, 0, h), t2 = P(w, d, h), t3 = P(0, d, h);
    const b1 = P(w, 0, 0), b2 = P(w, d, 0), b3 = P(0, d, 0);
    const all = [t0, t1, t2, t3, b1, b2, b3];
    const minX = Math.min(...all.map((p) => p[0])), maxX = Math.max(...all.map((p) => p[0]));
    const minY = Math.min(...all.map((p) => p[1])), maxY = Math.max(...all.map((p) => p[1]));
    const pts = (list: [number, number][]): string => list.map((p) => (p[0] - minX).toFixed(1) + ',' + (p[1] - minY).toFixed(1)).join(' ');
    const edge = o.stroke === 'none' ? '' : ' stroke="' + (o.stroke || shade(color, -48)) + '" stroke-width="1" stroke-linejoin="round"';
    const poly = (list: [number, number][], fill: string): string => '<polygon points="' + pts(list) + '" fill="' + fill + '"' + edge + '/>';
    return isoSvg(minX, minY, maxX - minX, maxY - minY,
      poly([t3, t2, b2, b3], o.left || shade(color, -2)) +   // +y face (left-down)
      poly([t1, t2, b2, b1], o.right || shade(color, -24)) + // +x face (right-down)
      poly([t0, t1, t2, t3], o.top || shade(color, 30)));     // top
  }

  // A solid cylinder standing on the xy plane: radius r, height h.
  // The top is the projected circle — an axis-aligned ellipse with
  // rx = r * unit * sqrt(3/2), ry = r * unit * sqrt(1/2).
  function isoCylinder(o: IsoCylinderOpts): string {
    o = o || {};
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    const r = o.r || 0.5, h = o.h == null ? 1 : o.h, unit = o.unit || 36;
    const color = o.color || '#8A93A6';
    const c0 = isoPt(o, x, y, z), c1 = isoPt(o, x, y, z + h);
    const rx = r * unit * 1.2247, ry = r * unit * 0.7071;
    const minX = c1[0] - rx, maxX = c1[0] + rx;
    const minY = c1[1] - ry, maxY = c0[1] + ry;
    const L = (v: number): string => (v - minX).toFixed(1);
    const T = (v: number): string => (v - minY).toFixed(1);
    const edge = o.stroke === 'none' ? '' : ' stroke="' + (o.stroke || shade(color, -48)) + '" stroke-width="1"';
    const body = 'M ' + L(c1[0] - rx) + ' ' + T(c1[1]) +
      ' L ' + L(c0[0] - rx) + ' ' + T(c0[1]) +
      ' A ' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 0 0 ' + L(c0[0] + rx) + ' ' + T(c0[1]) +
      ' L ' + L(c1[0] + rx) + ' ' + T(c1[1]) + ' Z';
    return isoSvg(minX, minY, maxX - minX, maxY - minY,
      '<path d="' + body + '" fill="' + shade(color, -8) + '"' + edge + '/>' +
      '<ellipse cx="' + L(c1[0]) + '" cy="' + T(c1[1]) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) +
      '" fill="' + (o.top || shade(color, 30)) + '"' + edge + '/>');
  }

  // A wedge (triangular prism): high edge at x, sloping down
  // along +x for `len`, depth d, height h. Two visible faces: the
  // slope and the +y triangle.
  function isoWedge(o: IsoWedgeOpts): string {
    o = o || {};
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    const len = o.len || 1, d = o.d || 1, h = o.h == null ? 1 : o.h;
    const color = o.color || '#8A93A6';
    const P = (dx: number, dy: number, dz: number): [number, number] => isoPt(o, x + dx, y + dy, z + dz);
    const B = P(len, 0, 0), C = P(len, d, 0), D = P(0, d, 0), E = P(0, 0, h), F = P(0, d, h);
    const all = [B, C, D, E, F];
    const minX = Math.min(...all.map((p) => p[0])), maxX = Math.max(...all.map((p) => p[0]));
    const minY = Math.min(...all.map((p) => p[1])), maxY = Math.max(...all.map((p) => p[1]));
    const pts = (list: [number, number][]): string => list.map((p) => (p[0] - minX).toFixed(1) + ',' + (p[1] - minY).toFixed(1)).join(' ');
    const edge = o.stroke === 'none' ? '' : ' stroke="' + (o.stroke || shade(color, -48)) + '" stroke-width="1" stroke-linejoin="round"';
    const poly = (list: [number, number][], fill: string): string => '<polygon points="' + pts(list) + '" fill="' + fill + '"' + edge + '/>';
    return isoSvg(minX, minY, maxX - minX, maxY - minY,
      poly([D, C, F], o.side || shade(color, -6)) +      // +y triangle
      poly([E, F, C, B], o.top || shade(color, 16)));    // the slope
  }

  // A pipe run through world points [[x, y, z], ...]: a stylized
  // tube of constant screen width (2.2 * r * unit), round joints
  // with joint dots at the bends and a shifted highlight stroke
  // for the lit edge. Diagram-style piping that mixes cleanly
  // with the solid parts; route it through connectors, tanks,
  // and housings.
  function isoPipe(o: IsoPipeOpts): string {
    o = o || { path: [] };
    const pts3 = o.path || [];
    if (pts3.length < 2) return '';
    const unit = o.unit || 36;
    const r = o.r || 0.16;
    const w = r * unit * 2.2;
    const color = o.color || '#9AA7BD';
    const sp = pts3.map((p) => isoPt(o, p[0] || 0, p[1] || 0, p[2] || 0));
    const minX = Math.min(...sp.map((p) => p[0])) - w, maxX = Math.max(...sp.map((p) => p[0])) + w;
    const minY = Math.min(...sp.map((p) => p[1])) - w, maxY = Math.max(...sp.map((p) => p[1])) + w;
    const d = sp.map((p, i) => (i ? 'L ' : 'M ') + (p[0] - minX).toFixed(1) + ' ' + (p[1] - minY).toFixed(1)).join(' ');
    const joints = sp.slice(1, -1).map((p) =>
      '<circle cx="' + (p[0] - minX).toFixed(1) + '" cy="' + (p[1] - minY).toFixed(1) + '" r="' + (w / 2).toFixed(1) + '" fill="' + shade(color, -8) + '"/>').join('');
    return isoSvg(minX, minY, maxX - minX, maxY - minY,
      '<path d="' + d + '" fill="none" stroke="' + shade(color, -8) + '" stroke-width="' + w.toFixed(1) + '" stroke-linejoin="round" stroke-linecap="round"/>' +
      joints +
      '<path d="' + d + '" fill="none" stroke="' + shade(color, 34) + '" stroke-width="' + (w * 0.36).toFixed(1) +
      '" stroke-linecap="round" opacity="0.8" transform="translate(' + (-w * 0.16).toFixed(1) + ' ' + (-w * 0.2).toFixed(1) + ')"/>');
  }

  // A gear lying on the iso camera: an isoCylinder body, teeth
  // arranged on the projected rim ellipse (each tangent-rotated),
  // a dark hub hole, and three face bolts so rotation reads.
  // `rot` (radians) turns the whole gear — animate it per frame.
  // Teeth are drawn first and the body over their roots, so tips
  // ring the rim all the way around.
  function isoGear(o: IsoGearOpts): string {
    o = o || {};
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    const r = o.r || 1, h = o.h == null ? 0.35 : o.h, unit = o.unit || 36;
    const teeth = o.teeth || 9, rot = o.rot || 0;
    const color = o.color || '#8A93A6';
    const c1 = isoPt(o, x, y, z + h);
    const cM = isoPt(o, x, y, z + h / 2); // teeth ride the mid-plane so their tips clear both rim arcs
    const rx = r * unit * 1.2247, ry = r * unit * 0.7071;
    const toothLen = r * unit * 0.52 + h * unit * 0.9, toothWid = (2 * Math.PI * r * unit * 0.94) / teeth * 0.52;
    const pad = toothLen / 2 + 4;
    const minX = cM[0] - rx - pad, minY = cM[1] - ry - pad;
    const W = (rx + pad) * 2, H = (ry + pad) * 2;
    const edge = o.stroke === 'none' ? '' : ' stroke="' + (o.stroke || shade(color, -48)) + '" stroke-width="1"';
    let teethSvg = '';
    for (let i = 0; i < teeth; i++) {
      const a = rot + (i / teeth) * Math.PI * 2;
      const px = cM[0] + Math.cos(a) * rx, py = cM[1] + Math.sin(a) * ry;
      const tang = Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180 / Math.PI;
      teethSvg += '<g transform="translate(' + (px - minX).toFixed(1) + ' ' + (py - minY).toFixed(1) +
        ') rotate(' + tang.toFixed(1) + ')"><rect x="' + (-toothWid / 2).toFixed(1) + '" y="' + (-toothLen / 2).toFixed(1) +
        '" width="' + toothWid.toFixed(1) + '" height="' + toothLen.toFixed(1) + '" fill="' + shade(color, -8) + '"' + edge + '/></g>';
    }
    let bolts = '';
    for (let i = 0; i < 3; i++) {
      const a = rot + (i / 3) * Math.PI * 2 + 0.5;
      const bx = (Math.cos(a) * rx * 0.55).toFixed(1), by = (Math.sin(a) * ry * 0.55).toFixed(1);
      bolts += '<circle cx="' + bx + '" cy="' + by + '" r="' + (r * unit * 0.09).toFixed(1) + '" fill="' + shade(color, -38) + '"/>';
    }
    const face = '<svg style="position:absolute;left:' + (c1[0] - rx).toFixed(1) + 'px;top:' + (c1[1] - ry).toFixed(1) +
      'px;" width="' + (rx * 2).toFixed(1) + '" height="' + (ry * 2).toFixed(1) + '" viewBox="' + (-rx).toFixed(1) + ' ' +
      (-ry).toFixed(1) + ' ' + (rx * 2).toFixed(1) + ' ' + (ry * 2).toFixed(1) + '">' + bolts +
      '<ellipse cx="0" cy="0" rx="' + (rx * 0.34).toFixed(1) + '" ry="' + (ry * 0.34).toFixed(1) + '" fill="' + shade(color, -46) + '"' + edge + '/>' +
      '<ellipse cx="0" cy="0" rx="' + (rx * 0.2).toFixed(1) + '" ry="' + (ry * 0.2).toFixed(1) + '" fill="' + shade(color, -64) + '"/></svg>';
    return isoSvg(minX, minY, W, H, teethSvg) + isoCylinder({ ...o, r, h }) + face;
  }

  // A cone on the iso camera: apex above a projected-circle
  // base. The silhouette lines are the true tangents from the
  // apex to the base ellipse (chord-of-contact: the tangent
  // points sit at y = -ry^2 / d for apex distance d), the front
  // arc closes the base, and the surface shades in two halves —
  // lighter left, darker right.
  function isoCone(o: IsoConeOpts): string {
    o = o || {};
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    const r = o.r || 0.6, h = o.h == null ? 1.2 : o.h, unit = o.unit || 36;
    const color = o.color || '#8A93A6';
    const c0 = isoPt(o, x, y, z), apex = isoPt(o, x, y, z + h);
    const rx = r * unit * 1.2247, ry = r * unit * 0.7071;
    const d = h * unit;
    const yt = d > ry ? -ry * ry / d : 0; // tangent-point y relative to the base centre
    const xt = rx * Math.sqrt(Math.max(0, 1 - (yt * yt) / (ry * ry)));
    const lt: [number, number] = [c0[0] - xt, c0[1] + yt], rt: [number, number] = [c0[0] + xt, c0[1] + yt];
    const bot: [number, number] = [c0[0], c0[1] + ry];
    const minX = c0[0] - rx, maxX = c0[0] + rx, minY = apex[1], maxY = c0[1] + ry;
    const L = (v: number): string => (v - minX).toFixed(1);
    const T = (v: number): string => (v - minY).toFixed(1);
    const arc = (to: [number, number]): string => ' A ' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 0 0 ' + L(to[0]) + ' ' + T(to[1]); // sweep 0: the front arc, same as isoCylinder
    const edge = o.stroke === 'none' ? '' : ' stroke="' + (o.stroke || shade(color, -48)) + '" stroke-width="1" stroke-linejoin="round"';
    const leftHalf = 'M ' + L(apex[0]) + ' ' + T(apex[1]) + ' L ' + L(lt[0]) + ' ' + T(lt[1]) + arc(bot) + ' Z';
    const rightHalf = 'M ' + L(apex[0]) + ' ' + T(apex[1]) + ' L ' + L(bot[0]) + ' ' + T(bot[1]) + arc(rt) + ' Z';
    return isoSvg(minX, minY, maxX - minX, maxY - minY,
      '<path d="' + leftHalf + '" fill="' + shade(color, 4) + '"' + edge + '/>' +
      '<path d="' + rightHalf + '" fill="' + shade(color, -20) + '"' + edge + '/>');
  }

  // A bolt: a hex-head prism on a short cylinder shaft. The head
  // is a regular hexagon in the ground plane, projected vertex
  // by vertex; all six side quads are drawn first (the top face,
  // drawn last, covers the back ones — the standard prism trick),
  // sides toned by which half of the screen they fall on.
  function isoBolt(o: IsoBoltOpts): string {
    o = o || {};
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    const r = o.r || 0.32, headH = o.headH == null ? 0.22 : o.headH, shaftH = o.shaftH == null ? 0.3 : o.shaftH;
    const color = o.color || '#9AA7BD';
    const hz = z + shaftH;
    const verts: [number, number][] = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      verts.push(isoPt(o, x + Math.cos(a) * r, y + Math.sin(a) * r, hz + headH));
    }
    const drop: [number, number][] = verts.map((v) => [v[0], v[1] + headH * (o.unit || 36)]);
    const all = verts.concat(drop);
    const minX = Math.min(...all.map((p) => p[0])), maxX = Math.max(...all.map((p) => p[0]));
    const minY = Math.min(...all.map((p) => p[1])), maxY = Math.max(...all.map((p) => p[1]));
    const pts = (list: [number, number][]): string => list.map((p) => (p[0] - minX).toFixed(1) + ',' + (p[1] - minY).toFixed(1)).join(' ');
    const edge = o.stroke === 'none' ? '' : ' stroke="' + (o.stroke || shade(color, -48)) + '" stroke-width="1" stroke-linejoin="round"';
    const centreX = (minX + maxX) / 2;
    let sides = '';
    for (let k = 0; k < 6; k++) {
      const a = verts[k], b = verts[(k + 1) % 6];
      const midX = (a[0] + b[0]) / 2;
      sides += '<polygon points="' + pts([a, b, drop[(k + 1) % 6], drop[k]]) + '" fill="' + shade(color, midX < centreX ? -4 : -22) + '"' + edge + '/>';
    }
    const head = isoSvg(minX, minY, maxX - minX, maxY - minY,
      sides + '<polygon points="' + pts(verts) + '" fill="' + (o.top || shade(color, 28)) + '"' + edge + '/>');
    return isoCylinder({ ...o, r: r * 0.55, h: shaftH }) + head;
  }

  // A data terrain: a grid of iso columns whose heights form a
  // gaussian hill around a focus point. The focus is fixed
  // (fx, fy, in grid cells) or orbits the grid centre when
  // `auto` is on; taller columns shade lighter toward the top
  // colour. One call returns the whole field, painter-sorted.
  // From the X sweep (the Hairline-style iso data landscapes).
  function isoTerrain(frame: number, o: IsoTerrainOpts): string {
    o = o || {};
    const cols = o.cols || 10, rows = o.rows || 10;
    const amp = o.amp == null ? 1.6 : o.amp, sigma = o.sigma || 2.4;
    const color = o.color || '#3E7CB1';
    let fx = o.fx == null ? cols / 2 : o.fx, fy = o.fy == null ? rows / 2 : o.fy;
    if (o.auto) {
      const t = frame * (o.speed || 0.02);
      fx = cols / 2 + Math.cos(t) * cols * 0.28;
      fy = rows / 2 + Math.sin(t) * rows * 0.28;
    }
    const parts: { x: number; y: number; z: number; html: string }[] = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const d2 = (i - fx) * (i - fx) + (j - fy) * (j - fy);
        const h = 0.12 + amp * Math.exp(-d2 / (2 * sigma * sigma));
        parts.push({
          x: i, y: j, z: 0,
          html: isoBox({ ...o, x: i, y: j, z: 0, w: 0.92, d: 0.92, h, color, top: shade(color, Math.round(6 + h * 16)) }),
        });
      }
    }
    return isoSort(parts);
  }

  // Painter's order for iso parts: ascending (x + y), ties by z.
  // Parts carry their resting coords; the html may be built at an
  // animated offset without changing the paint order.
  function isoSort(parts: IsoPart[]): string {
    return parts.slice()
      .sort((a, b) => (a.x + a.y) - (b.x + b.y) || (a.z || 0) - (b.z || 0))
      .map((p) => p.html).join('');
  }

  return {
    pop, ease, fadeUp, pulse, countUp, stagger, fly, trail, smear, squash,
    paperEl, pivot, stepped, onTwos, whip, pathFly, orbit, swing, marquee, marchingAnts, highlightBox, waveLine, spotlight, relay, maskReveal, matchCut, pixelDissolve, charGrid, assembleText, textOnPath, patternField, slitScan, sliceWave, letterTrack, speedLines, portalWipe, rings, mosaic, springSheet, liquidMetal, liquidMetalDraw, flipIn, counterRoll, drawText, particleField, noiseGlow, morphShape, glitch, chroma, shine, frost, edgeBoil, dominoReveal, iris, clockWipe,
    beatGrid, beatFrames, inertia, anticipate, followThrough, velocitySkew, morphPoly, splitText, wipeReveal, confetti, cursor, isoBox, isoCylinder, isoWedge, isoPipe, isoGear, isoCone, isoBolt, isoTerrain, isoSort, waveText, textWarp, varFont, letterSquash, threadPull, particleAssemble, borderBeam, swipeCover, dotFill, flame, foldPlane, tileScroll, vegasStroke, particleTunnel, emitterTrail, flowField, donutChart, waveform, constellation, gauge, topoLines, kaleidoscope, heatmap, radarChart, candlestick, spirograph, voronoi, phyllotaxis, boids, pendulumWave, dotText, tvOff, venetianBlinds, shatter, flicker, echo, fisheye, waveWarp, ribbedGlass, bend, meshWarp, gooey, radialBlur, hueCycle, hudTrack, cursorReveal, pixelate, pillSlide,
    dot, ripple, burst, badge, targetSlot, scene, transition, wiggle, typewriter,
    beat, drop, travel, shake, punch, flash, camera, parallax, meshBg, drawOn, poly, bars,
    scramble, splitFlap, kenBurns, breathe, fx, hash,
    clamp01, Easing,
  };
})();

// Short alias for compositions.
__root.M = __root.Motion;
