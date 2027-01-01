// Prompt Gallery data — one entry per published video.
// The prompt in each entry is the exact production instruction that
// shipped the video (a brief for an AI + the motion skill — NOT a
// text-to-video model prompt). New entries land with each release;
// see the "Prompt Gallery duty" in the daily iteration instructions.
window.PROMPT_GALLERY = [
  {
    id: 'prompt-sting',
    title: 'Prompt Sting — One Prompt In, One Video Out',
    blurb: 'The gallery’s own opener, made by iterating a prompt twice: letters assemble, three verbs pop, and the wordmark locks up over a typed line of code.',
    video: 'videos/prompt-sting.mp4',
    tags: ['kinetic type', 'assembleText · pop · typewriter', '16:9', '8s'],
    rounds: 'prompt 迭代 · 2 轮',
    prompt:
`用 motion-primitives 做一条 8 秒的 kinetic-type 品牌 sting，composition 名 prompt-sting，主题是「一条 prompt 进去，一条视频出来」，给 Prompt Gallery 当开场片。

规格：1280×720，30fps，240 帧，无声，三场硬切。配色只用 Morry 体系：暖米底 #F5F1E8、墨黑 #16171A、抹茶绿 #A6CF5F、酸性绿 #D9F24F，次要文字用柔棕 #8A8272。全片不许出现这五种之外的颜色——粒子也不行。

第 1 场（0–74 帧）拼词：顶部小标签「ONE PROMPT IN」（600 22px，字距 6px，柔棕）fadeUp 入场；中央大字「PROMPT」用 M.assembleText 从散落状态逐字飞入拼合（118px，800 字重，墨黑）；拼完后词尾跟一个 34×96px 的酸性绿方块光标，以 26 帧为周期闪烁；下方小字「typed by a human, rendered by code」（24px，柔棕）淡入。
第 2 场（75–164 帧）三动词：WRITE.（墨黑）→ RENDER.（抹茶绿）→ SHIP.（墨黑），每个 30 帧，全屏居中 138px、800 字重，用 M.pop 弹簧弹出；弹出瞬间在词中心放一圈 M.burst 粒子——只许用当前动词的颜色（colors 只传单色数组），10 颗，半径 220；词下方一条酸性绿 6px 短线（宽 340px，居中），随 pop 同步 scaleX 展开；画面底部等宽小字「step n / 3」跟着换。
第 3 场（165–239 帧）收尾 lockup：大字「motion」（墨黑）+「-primitives」（抹茶绿）同行居中（88px，800 字重）fadeUp 入场；下方一颗墨黑胶囊（圆角 999px），里面用 M.typewriter 打出代码句「M.compose(frame) // no math, just intent」（24px 等宽，米白字，cpf = 1 即每帧 1 字，带闪烁光标，入场后约 1.3 秒内打完）；胶囊必须整行居中——用全宽居中容器包一颗 inline-block 胶囊实现，别让入场位移动画把居中顶偏；最下方一行小字「87 primitives · copy the prompt, ship the video」（26px，柔棕）淡入，定格到结束。

禁用：不要 BGM 和音效；不要渐变背景、不要投影；装饰元素不许越过五色盘。`,
    notes: '迭代小记（2 轮）：v1 静帧审查抓出三处——① 第 2 场 burst 用了库默认四色纸屑，打破五色纪律；② 第 3 场胶囊被入场动画的 transform 顶偏、没居中；③ 打字机速度参数写错，片尾只剩半句。v2 把三条修正直接写进 prompt 本身（单色粒子 / 全宽居中容器 / cpf=1），重渲后静帧复核过线，此版即发布版。',
  },
  {
    id: 'liquid-showcase',
    title: 'Liquid Metal Showcase',
    blurb: 'One WebGL primitive, four scenes: a logo sting, a three-finish trio, a living loader, and a hero card — raymarched chrome, no video assets.',
    video: 'videos/liquid-showcase.mp4',
    tags: ['WebGL', 'liquidMetal', '16:9', '10s'],
    rounds: '复现 prompt · shipped in v0.50',
    prompt:
`用 motion-primitives 做一条 10 秒的 WebGL 液态金属展示片，composition 名 liquid-showcase。

规格：1280×720，30fps，300 帧，无声。四场硬切（不许渐变/叠化转场），深空底：径向渐变 #1A2230（上方）→ #07090D（下方）。核心只用一个原语 M.liquidMetal（原生 WebGL1 SDF 光线步进实现，不用 three.js），四场这样排：

第 1 场 STING（0–89 帧）：画面中央放 800×450 的液态金属簇（palette: chrome，seed 2，speed 0.9）；第 36 帧起，下方用 M.assembleText 拼出字标「MOTION」（64px，#E8E4DA，字母从散落状态飞入拼合）；第 58 帧起，字标下方一条 300×2px 的 #46506A 细线从中心 scaleX 展开。
第 2 场 TRIO（90–164 帧）：顶部居中标题「ONE FIELD, THREE FINISHES」（700 30px，字距 8px，#E8E4DA）；下方三块 400×225 金属簇并排（chrome / gold / oil，seed 分别 2 / 7 / 5），每块下方是 600 21px、字距 4px 的灰蓝标签 #8E99AD：CHROME / GOLD / OIL SLICK。
第 3 场 LOADER（165–224 帧）：中央小金属簇 380×214（chrome，seed 9，speed 1.6，blobs 4）当 living loading 标记；下方 400×8px 进度条（底 #232B3A，填充 #C7CEDA），用本场 60 帧从 0% 走到 100%；再下方等宽字「LOADING n%」，百分比实时跟随。
第 4 场 HERO（225–299 帧）：左侧大标题两行 800 92px——「LIQUID」米白 #E8E4DA、「METAL」金色 #C9A86A，fadeUp 错峰入场；副标题 25px 灰蓝「Raymarched SDF chrome, in one call.」；右侧 540×304 的 gold 金属球（seed 3，speed 0.8）；底部一颗描边胶囊（2px #46506A 边框），里面写代码签名 M.liquidMetal(frame, o)。

禁用：不许用图片/视频素材冒充金属（必须实时 WebGL 渲染）；不配乐、不加音效；不要圆角卡片和投影——这片子只有金属和字。`,
    notes: '回填条目：成片随 v0.49/v0.50 发布，本 prompt 按已上线 composition 源码逐场转写，标注「复现 prompt」。',
  },
  {
    id: 'swiss-relay',
    title: 'Swiss Relay',
    blurb: 'A Swiss International Style study: one red block relays across every cut — square, bar, slab, column — and every keyframe lands on a 120 BPM beat.',
    video: 'videos/swiss-relay.mp4',
    tags: ['Swiss Style', 'relay', '16:9', '8s'],
    rounds: '复现 prompt · shipped in v0.54',
    prompt:
`用 motion-primitives 做一条 8 秒的瑞士国际主义风格短片，composition 名 swiss-relay，主角是一个跨场接力的红色方块（用原语 M.relay 实现）。

规格：1280×720，30fps，240 帧，无声，硬切。配色只有四色：纸白底 #F5F4F0、黑 #111111、灰 #7A7A78、瑞士红 #E30613（全片唯一的彩色）。全程铺 12 列 × 6 行网格辅助线（rgba(17,17,17,.09)，1px）。排版：齐左不齐右、全部直角无圆角、层级只靠字号和字重（标题 800 字重 system-ui，大字字距 -2px；小标签 600 19px、灰色、字距 3px）；每场配一条 3px 黑色粗线 rule。

节拍：120 BPM，30fps 下每拍 15 帧，每场 4 拍 = 60 帧，所有切换和关键帧必须落在拍点上（场景边界 0 / 60 / 120 / 180 / 240）。画面底部一排 16 个 10px 节拍小方格，随播放逐个填黑；右下角等宽小字脚注「M.relay(frame, { keys })」。

红色主角（M.relay 的 keys，at 均为拍点）：0 帧右上 190×190 方块（x970, y80）→ 60 帧左下 760×95 宽条（x90, y470）→ 120 帧左侧 340×340 大方块（x90, y130）→ 180 帧右侧 160×460 竖条（x1030, y110）→ 240 帧回到起点。它不消失、不淡出，直接滑动变形穿过每次硬切——它本身就是转场。

四场文案：第 1 场标签「01 · GRID FIRST — RASTER」，大字「Swiss / Style」（150px 两行），正文「International Typographic Style, 1957 — one grid, one typeface, one red.」；第 2 场文字停在右上、避开接力路线，标签「02 · ONE HERO PER SCENE」，大字「The red / never leaves.」，正文「No wipes, no fades — the hero itself carries the cut.」；第 3 场标签「03 · SQUARE — SACHLICHKEIT」，大字「No rounded / corners.」，正文「Flush left, ragged right. Hierarchy by size and weight only.」；第 4 场标签「04 · EVERY CUT ON A BEAT」，大字「120 BPM. / 15 frames / per beat.」，正文小字注明出处「swiss-relay · a design-style study after @guanmo_ai」。

禁用：不许出现第二个彩色；不许圆角、渐变、阴影；不许叠化/擦除转场。`,
    notes: '回填条目：成片随 v0.54.0 发布（新原语 relay 的演示片），本 prompt 按已上线 composition 源码逐项转写，标注「复现 prompt」。风格出处见片尾署名。',
  },
  {
    id: 'math-make-ten-kids',
    title: '凑十法 · Make-Ten for Kids (9 + 4)',
    blurb: 'A 40-second vertical explainer for first-graders: nine candy dots, one flying dot, and the make-ten trick — the math series’ kids skin.',
    video: 'videos/math-make-ten-kids.mp4',
    vertical: true,
    tags: ['kids skin', 'teaching', '9:16', '40s'],
    rounds: '复现 prompt · math series',
    prompt:
`做一条给一年级小朋友看的数学动画《9+4 凑十法》，竖屏，composition 名 math-coushi-kids（数学系列儿童皮肤）。

规格：720×1280，30fps，1200 帧（40 秒），无声（配音另录，画面底部预留字幕条）。儿童皮肤规范：一切圆角、柔和投影、糖果色；禁用深色背景、锐角和小字。

配色：背景奶油渐变 #FFF8EC → #FFEFD9，右上角一颗带旋转光芒的太阳（#FFD93D），几朵白云缓慢漂移；橙 #FF8A4C（9 的圆点）、天蓝 #3FB6FF（4 的圆点）、绿 #4ED06A（答案与表扬）、墨 #4A3728（正文）、柔棕 #A08B76（次要文字）。圆点是糖果风：实心圆 + 左上白色高光点。

分场（硬切，每场整体入场带轻微缩放呼吸感）：
第 1 场（0–119 帧）标题：小字「一年级 · 20 以内进位加法」（字距 8px）淡入；大字「凑十法」116px 橙色弹簧弹出（白色描边光晕）；「9 + 4 = ?」88px 墨色弹出，问号蓝色；小字「看动画，变个魔术 ✨」。
第 2 场（120–419 帧）摆点：上方十格阵——2 行 × 5 列白色圆角格子（104px，圆角 26px，边框 #FFE3C2）逐个 stagger 弹入；9 个橙点依次弹进前 9 格，第 10 格留空，画成蓝色虚线圆环并轻轻呼吸（暗示「还差 1 个」）；下方横排 4 个蓝点；左上标注「9 个」；下方算式「9 + 4 = ?」，配小字「9 再来 1 个就变成 10 啦」。
第 3 场（420–719 帧）变魔术：蓝色胶囊标签「把 1 个送过去 🚀」出现；1 个蓝点沿抛物线弧线飞进空格（身后带 5 个渐淡拖尾）；落点瞬间橙点 squash 压扁回弹 + 一圈橙色涟漪扩散 + 绿色胶囊徽章「⭐ 凑成 10！」弹出；其余 3 个蓝点开心地小跳一下；标注改「剩 3 个」，算式变「10 + 3」。
第 4 场（720–959 帧）揭晓：14 颗五彩纸屑向外爆开；上方「10 + 3 =」58px，答案「13」210px 绿色大字弹簧弹出；绿色胶囊「你真棒！🎉」。
第 5 场（960–1199 帧）口诀卡：白色圆角大卡片（边框 #FFE3C2）弹入，标题「🌟 凑十法口诀 🌟」，两行橙色大字逐行淡入——「看大数，分小数」「凑成十，加剩数」，一道黄色高光斜扫过卡片；下方绿色大字「9 + 4 = 13 ✓」收尾。

字幕条（全程）：底部上方 56px 处奶油白圆角条（rgba(255,255,255,.92)，边框 #FFE3C2），32px 粗字居中，文案随场切换：①「9 加 4 等于几？我们用凑十法，变个魔术给你看」②「先摆出来：上面 9 个小圆点，下面 4 个，9 再来 1 个就变成 10 啦」③「把下面 1 个送上去，上面变成 10，下面还剩 3 个」④「10 加 3 等于 13，你真棒」⑤「记住口诀：看大数，分小数，凑成十，加剩数」。

数字红线：9 + 4 = 13，凑十拆分 4 = 1 + 3，全片不得出现其他算式或结果。`,
    notes: '回填条目：数学系列已交付成片（儿童皮肤版），本 prompt 按 mini-remotion 的 math-coushi-kids composition 逐场转写，标注「复现 prompt」。本站版本为无声版，配音版在数学系列发布渠道。',
  },
  {
    id: 'flap-board',
    title: 'Flap Board — Departures, Clacking Into Place',
    blurb: 'An airport departures board where every cell cycles through an ordered charset and clacks home — then, mid-film, two statuses re-flap to their new values.',
    video: 'videos/flap-board.mp4',
    tags: ['splitFlap', 'kinetic type', '16:9', '12s'],
    rounds: '复现 prompt · shipped in v0.56',
    prompt:
`用 motion-primitives 做一条 12 秒的机场出发信息牌短片，composition 名 flap-board，全片只用一个新原语 M.splitFlap 驱动文字（每个字符从空白开始、沿有序字符集逐格翻页、从左到右依次咔哒到位；字符集外的字整字出现）。

规格：1280×720，30fps，360 帧，无声，硬切。深色大厅：底 #0E0F12、行面板 #15171B、描边 #26292F、正文 #E8E4D8、次要 #8A8F98；状态色：琥珀 #FFD94D（登机中）、红 #FF7A6B（延误/最后呼叫）、绿 #9BD97A（准点/已出发）。全部等宽字体（ui-monospace），字距 2px。

版式：顶部左「DEPARTURES」800 40px 字距 6px，中间灰色「出 发」（字距 10px，中文标题字直接排版不用 splitFlap），右上琥珀色「SHANGHAI · OCT 22」其中日期也用 splitFlap 翻入。表头一行 19px 灰字：TIME / FLIGHT / DESTINATION / STATUS，与列对齐。

四行航班（行高 84px，圆角 10px 面板；每行四段各自独立 splitFlap，段间 at 依次错开 6 帧：时间灰、航班号正文、目的地正文、状态用状态色）：
1. 0840 · MU5137 · BEIJING · ON TIME（绿，at 28）
2. 0915 · CA1832 · SHENZHEN · BOARDING（琥珀，at 58）
3. 0950 · HO1253 · CHENGDU · DELAYED（红，at 88）
4. 1020 · FM9105 · XIAMEN · ON TIME（绿，at 118）
各行整体 at 再错开 30 帧（10 / 40 / 70 / 100），让整块牌子像真实 Solari 牌一样逐行翻完。

中段更新（这片子的戏眼）：第 215 帧，第 2 行状态从空白重新翻成「LAST CALL」（红）；第 255 帧，第 1 行状态重新翻成「DEPARTED」（绿）。做法：状态段按帧切换 text 与 at——更新帧之前用旧文案+旧 at（已定格），之后用新文案+at=更新帧（从空白重翻）。其余段落不许跟着重翻。

片尾：底部居中一行 17px 灰字「splitFlap · motion-primitives」。禁用：不要音效（翻牌声不许合成冒充）、不要渐变和投影、不要状态以外的第二种字体。`,
    notes: '回填条目：成片随 v0.56.0 发布（splitFlap 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。',
  },
  {
    id: 'portal-demo',
    title: 'Portal Demo — The Disc That Eats the Scene',
    blurb: 'A circular portal transition study: a white disc blooms from the left, swallows the navy title scene, holds one beat, then contracts to the right revealing the red scene — echo rings trail the rim.',
    video: 'videos/portal-demo.mp4',
    tags: ['transitions', 'portalWipe', '16:9', '6s'],
    rounds: '复现 prompt · shipped in v0.57',
    prompt:
`用 motion-primitives 做一条 6 秒的圆形 portal 转场展示片，composition 名 portal-demo，核心只用一个新原语 M.portalWipe。

规格：1280×720，30fps，180 帧，无声，硬切。两场：A 场深海军蓝 #101828（标题「PORTAL WIPE」800 96px 米白 + 等宽代码行 M.portalWipe(frame, { at, dur, x, y, x2, y2, echo })），B 场瑞士红 #E30613（标题「SCENE TWO」+ 小字「the portal is the transition」）。转场在第 60 帧、40 帧时长：白色圆盘从左侧 (220,360) 以 easeOutCubic 爆开吞掉 A 场，满覆盖停 6 帧，再以 cubicInOut 向右侧 (1060,360) 收缩，露出 B 场；盘后拖两圈 echo 回声环。关键：portal 颜色必须同时与 A、B 两场形成对比（白色），否则收缩阶段会隐形；把 A 场作为 html 传给原语——原语在展开期用 SVG mask 把 A 场裁到盘外、满覆盖后直接吞掉，B 场先画在底层。禁用：不许渐变转场、不许音效。
`,
    notes: '回填条目：成片随 v0.57.0 发布（portalWipe 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查抓出一处构图 bug：第一版转场盘用了红色——与 B 场同色导致收缩阶段隐形，改为白色后两阶段都可读。',
  },
  {
    id: 'rings-demo',
    title: 'Rings Demo — One Geometry, Three Tempers',
    blurb: 'A concentric-rings study: the same thin-ring geometry around one round-faced ball in three modes — an expanding pulse train on cream, a slow breathing set on blue, counter-rotating dashed arcs on ink.',
    video: 'videos/rings-demo.mp4',
    tags: ['ambience', 'rings', '16:9', '6s'],
    rounds: '复现 prompt · shipped in v0.58',
    prompt:
`用 motion-primitives 做一条 6 秒的同心圆环展示片，composition 名 rings-demo，核心只用一个新原语 M.rings。

规格：1280×720，30fps，180 帧，无声，三场硬切（不许渐变/叠化），按 STYLE.md 章节公式：一场一个概念，顶部居中大标题（英文 800 64px + 句号）+ 中文小字副题，底部居中深色胶囊代码条写本场确切调用。主角是同一颗圆脸球（半径 54，圆身 + 两眼 + 微笑弧，眼睛每 90 帧眨 4 帧），居中在 (640, 384)；圆环都从 r0=76 起（在球身外）、4 圈、gap=38、线宽 2。

第 1 场 Pulse.（0–59 帧，奶油底 #FBF6EC）：蓝球 #2F6DB3，圆环用同蓝、opacity 0.55、mode pulse、dur 84——一圈圈从球边往外推、边扩边淡，无限循环；副题「脉冲 · 一圈圈往外推」；代码条 M.rings(frame, { mode: 'pulse', dur: 84 })。
第 2 场 Breathe.（60–119 帧，蓝底 #2F6DB3）：奶油球，圆环奶油色、opacity 0.6、mode breathe——定住的四圈在原地慢胀慢缩，相位逐圈滞后，胀缩波从里往外走；副题「呼吸 · 原地慢慢胀缩」；代码条 M.rings(frame, { mode: 'breathe' })。
第 3 场 Spin.（120–179 帧，墨底 #26221F）：黄球 #FFD93D，圆环同黄、opacity 0.75、mode spin、dash 0.7——四圈断弧原地旋转，相邻圈反向、转速逐圈微增；副题「旋转 · 断弧反向转」；代码条 M.rings(frame, { mode: 'spin', dash: 0.7 })。

纪律：细线、低饱和、透明度做纵深，壳面保持素净（motionin.design 的安静框法）；每场只许一种环色，不许给环加发光/投影。禁用：音效、渐变背景、相机运动。
`,
    notes: '回填条目：成片随 v0.58.0 发布（rings 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（30 帧 pulse / 150 帧 spin）确认：环的透明度由内向外递减、spin 断弧缺口可读、三场构图与 STYLE.md 一致，一次过线。',
  },
  {
    id: 'mosaic-demo',
    title: 'Mosaic Demo — The Orderly Flip',
    blurb: 'A pixel-grid transition study: two flat scenes joined by a tile-by-tile flip — every tile shows scene A, turns at its hash-staggered moment, and lands on scene B, swelling briefly as it turns.',
    video: 'videos/mosaic-demo.mp4',
    tags: ['transition', 'mosaic', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.59',
    prompt:
`用 motion-primitives 做一条 5 秒的像素网格转场展示片，composition 名 mosaic-demo，核心只用一个新原语 M.mosaic。

规格：1280×720，30fps，150 帧，无声，两场硬切。A 场：墨底 #26221F，中央大字「MOSAIC」（96px，800 字重，奶油字 #FBF6EC，fadeUp 入场 10–28 帧），下方等宽代码条「M.mosaic(frame, { htmlA, htmlB, at, dur, cols, rows })」（26px，奶油字 0.7 透明度，fadeUp 22–40 帧）。B 场：蓝→青渐变底（120deg，#2F6DB3 → #57C7D4），中央大字「SCENE TWO」（96px，800，奶油），下方小字「every tile turned, the whole scene crossed over」（26px 等宽，奶油 0.8 透明度）。

转场在第 50 帧起、55 帧内完成：M.mosaic(frame, { htmlA: A场, htmlB: B场, at: 50, dur: 55, cols: 16, rows: 9, gap: 3, seed: 7 })，B 场先画在底层。16×9=144 块瓷砖，每块在自己的哈希时刻从 A 翻到 B、翻转瞬间膨胀 1.28 倍再回落——转场要读成「一格格翻过去」，不是整面糊过去。

纪律：瓷砖边距 gap=3 让网格可读，但不许加描边；两场文字排版完全同构（大字+小字居中），转场前后构图可比。禁用：音效、相机运动、渐变/叠化转场。
`,
    notes: '回填条目：成片随 v0.59.0 发布（mosaic 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（20 帧整场 A / 70 帧翻转中网格 / 110 帧整场 B）+ 成片 mp4 抽帧（55 / 70 / 85 / 100 帧）双保险确认：网格在翻转窗内逐格翻转、膨胀只出现在翻转瞬间、无残留 A 瓷砖，一次过线。',
  },
  {
    id: 'chapter-formula',
    title: 'Chapter Formula — The Explainer Skeleton, Codified',
    blurb: 'The house chapter formula as a film that labels itself while it runs: a 2-second hook, three 1.5-second chapters (one hero, one action, one label), a one-glance recap, and an outro card with a source line.',
    video: 'videos/chapter-formula.mp4',
    tags: ['formula', 'composition', '16:9', '9.5s'],
    rounds: '复现 prompt · shipped in v0.60',
    prompt:
`用 motion-primitives 做一条 9.5 秒的「章节公式」示范片，composition 名 chapter-formula。片子本身就是公式，边放边标注：钩子 0–2 秒只说一件事；随后三章、每章恰好 1.5 秒且只含一个主角 + 一个动作 + 一个标签；然后一屏回顾三章；最后片尾卡带出处行。

规格：1280×720，30fps，285 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F、蓝 #2F6DB3、黄 #FFD93D；主角是同一颗圆脸球（半径 54，圆身 + 两眼 + 微笑弧，每 90 帧眨眼 4 帧）。每章左上角 44px 章题（英文 + 中文小字），底部居中深色胶囊条写本章的公式角色。

分段：第 0–59 帧钩子——大标题「One idea per chapter.」+ 蓝球居中 pop 入场并 ripple 一圈，胶囊「hook 0–2s → chapters 1.5s → recap → outro」。第 60–104 帧第一章「01 · One hero」：黄球沿弧线从 (330,430) 飞到 (950,430)（arc 170，36 帧），同色黄色拖影跟随。第 105–149 帧第二章「02 · One action」：四根蓝柱（35/62/48/90）依次升起后定住。第 150–194 帧第三章「03 · One label」：大数字 countUp 到 90，下方一行小字「days in a row · 连续天数」。第 195–239 帧回顾：三张白卡片并排，分别装小黄球、静态小柱状图、大数字 90，卡下各标 01 hero / 02 action / 03 label。第 240–284 帧片尾：墨底卡，「Chapter Formula.」大字 + 公式一行 + 等宽出处行「codified from @guanmo_ai's Swiss-style chapter study · sweep 2026-10-22」。

纪律：一章只许一件事，多一个元素就是违规；拖影必须与主角同色；不许渐变/叠化、相机运动、音效。`,
    notes: '回填条目：成片随 v0.60.0 发布（Chapter formula 定式化，源自 2026-10-22 瑞士风 sweep 的 backlog 条目），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查 6 张（30/90/135/172/215/262）抓出一处穿帮——第一章拖影初版用蓝色、与黄球主角不同色，改为同色黄后复验通过；成片 mp4 抽帧（30/172/262）与静帧一致，ffprobe 285 帧 = durationInFrames。',
  },
  {
    id: 'spring-sheet',
    title: 'Spring Sheet — The Dock That Springs Open',
    blurb: 'A bottom-sheet UI study: a dock bar springs open with a damped bounce, four coloured icons pop in one by one as it opens, then the sheet collapses back to its dock — the whole film is one primitive call.',
    video: 'videos/spring-sheet.mp4',
    tags: ['interface', 'springSheet', '16:9', '6s'],
    rounds: '复现 prompt · shipped in v0.62',
    prompt:
`用 motion-primitives 做一条 6 秒的底部弹层展示片，composition 名 spring-sheet，核心只用一个新原语 M.springSheet。

规格：1280×720，30fps，180 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F；顶部大标题「Spring Sheet.」（64px，800 字重）+ 副标题「dock → spring open → icons pop in → back to dock」（24px，灰字），标题下方居中深色胶囊代码条「M.springSheet(frame, { at, closeAt, icons, stagger })」（22px 等宽）——胶囊必须放在副标题下方、与片顶留出空隙，不许压住副标题。

片子只讲一件事：第 30 帧起底部 dock 条（高 72px，米色 #EDE8DC，居中字母间隔 6px 的「SHEET」字）以弹簧弹开成高 460px 的白片（宽 600px 居中，顶角圆角 28px，顶部一条拖拽把手），弹簧参数 stiffness 300 / damping 18——弹开要带一次可见的超调回落，不是匀速长高；4 颗彩色图标（★ 黄 #FFD93D、♪ 青 #57C7D4、♥ 粉 #FF6B81、● 绿 #4ED06A，64px 圆角方块）在片子弹开过程中每 5 帧逐个 pop 入场；第 140 帧起片子回落，收尾回到只有 dock 条的状态（回落不许跌破 dock 高）。

纪律：片子除标题、胶囊、片、dock 标签外不许加别的元素；图标入场必须错峰，不许齐刷刷出现；dock 标签全程钉在 dock 条内，不随片子伸缩移动。禁用：音效、相机运动、渐变背景。
`,
    notes: '回填条目：成片随 v0.62.0 发布（springSheet 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 帧仅 dock / 45 帧弹开中 3 图标 / 90 帧全开 4 图标）抓出一处穿帮——代码胶囊初版压住副标题，下移至 190px 后复验通过；成片 mp4 抽帧（90 帧）与静帧一致，ffprobe 180 帧 = durationInFrames。',
  },
  {
    id: 'slice-wave',
    title: 'Slice Wave — One Wave Passes Through',
    blurb: 'A whole scene cut into horizontal strips, crossed by a single travelling wave packet: strips near the front slide sideways on a sine field, the rest sit still, and once the wave has passed the scene is exactly as it was.',
    video: 'videos/slice-wave.mp4',
    tags: ['transition', 'sliceWave', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.63',
    prompt:
`用 motion-primitives 做一条 5 秒的切片波展示片，composition 名 slice-wave，核心只用一个新原语 M.sliceWave。

规格：1280×720，30fps，150 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F；画面三条横贯色带（黄 #FFD93D 在 150px、青 #57C7D4 在 246px、粉 #FF6B81 在 420px，各高 54px）；中央大字「SLICE WAVE」（110px，800 字重，墨黑）+ 下方副标题「one wave passes through — the scene comes back whole」（26px 等宽，墨黑 65% 透明）；左下角一行等宽小字「M.sliceWave(frame, { at: 30, dur: 80, slices: 16 })」（22px，墨黑 55% 透明）全程静止、不参与波浪。

波浪只走一次：第 30 帧起、80 帧内，一个波前自上而下穿过整幅画面（slices 16、amp 42、waves 2、width 0.28）；波前附近的条带按正弦场横向滑动，离波前远的条带保持不动；波浪通过后画面恢复原样——第 10 帧与第 149 帧必须逐字节一致。

纪律：除色带、标题、副标题、左下角代码行外不许加别的元素；不许渐变背景、相机运动、音效；波浪参数不许改成常驻抖动——slitScan 的常驻正弦场是另一个原语。
`,
    notes: '回填条目：成片随 v0.63.0 发布（sliceWave 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 帧未扰动 / 70 帧波包穿过标题区、上下色带不动 / 149 帧与 10 帧逐字节一致）通过；成片 mp4 抽帧（70 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。实现中抓到一处真 bug：初版 transform 缺右括号、浏览器会丢弃位移，单测正则先拦住，修后重验通过。',
  },
  {
    id: 'speed-lines',
    title: 'Speed Lines — Fast, Then Impact',
    blurb: 'A dot dashes across the stage trailing a narrow cone of streaks behind it, then lands with a full radial burst — the anime speed-line panel, as one frame-pure primitive with two aiming modes.',
    video: 'videos/speed-lines.mp4',
    tags: ['motion', 'speedLines', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.65',
    prompt:
`用 motion-primitives 做一条 5 秒的速度线展示片，composition 名 speed-lines，核心只用一个新原语 M.speedLines。

规格：1280×720，30fps，150 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F；画面上方一行大字「SPEED LINES」（64px，800 字重）全程静止；一颗粉色圆点（#FF6B81，半径 26）第 20 帧起、80 帧内从 (180,360) 直线飞到 (1060,360)；左下角一行等宽小字「M.speedLines(frame, { angle: 180, spread: 80 })」（22px，墨黑 55% 透明）全程静止；右上角一颗粉色圆点（#FF6B81，18px）点缀。

速度线分两段：第 20 帧起、90 帧内，圆点身后拖一条窄锥速度线（每帧以圆点当前位置为原点，angle 180、spread 80、gap 34、n 10、长度 30–110）；第 105 帧起、30 帧内，落点 (1060,360) 爆一圈全向速度线（spread 360、gap 44、n 20、长度 40–150）。两段窗口外速度线必须为空——第 10 帧与第 149 帧画面除圆点位置外干净无残线。

纪律：速度线必须是直条纹，不许用元素残影（那是 smear/trail 的活）或粒子点（那是 burst 的活）；除标题、圆点、两段速度线、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、音效。
`,
    notes: '回填条目：成片随 v0.65.0 发布（speedLines 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 帧无速度线 / 60 帧拖尾锥在圆点身后 / 120 帧落点放射 / 149 帧干净落定）通过；成片 mp4 抽帧（120 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。',
  },
  {
    id: 'letter-track',
    title: 'Letter Track — Spacing, Animated',
    blurb: 'A word arrives with its letters spread wide and settles into its resting spacing, then a second line squeezes out from tight spacing to prove the reverse direction — tracking animated as one unit, not letter by letter.',
    video: 'videos/letter-track.mp4',
    tags: ['text', 'letterTrack', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.64',
    prompt:
`用 motion-primitives 做一条 5 秒的字距动画展示片，composition 名 letter-track，核心只用一个新原语 M.letterTrack。

规格：1280×720，30fps，150 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F；画面中央一行大字「TRACKING」（110px，800 字重），第 20 帧起、60 帧内字距从 32px 收束到 0；下方一行等宽小字「letter-spacing, animated」（28px，500 字重）第 90 帧起、40 帧内字距从 -4px 舒展到 2px，证明反方向；左下角一行等宽小字「M.letterTrack(frame, { at: 20, dur: 60, from: 32, to: 0 })」（22px，墨黑 55% 透明）全程静止；右上角一颗粉色圆点（#FF6B81，18px）点缀。

纪律：字距动画必须整词一体收束，不许逐字错峰——逐字入场是 splitText 的活；透明度与字距走同一条 easeOutCubic 曲线；除标题、副标题、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、音效。
`,
    notes: '回填条目：成片随 v0.64.0 发布（letterTrack 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 帧标题未出现 / 50 帧大字字距舒展中、副标题未出现 / 149 帧两行均落定）通过；成片 mp4 抽帧（50 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。',
  },
  {
    id: 'wave-text',
    title: 'Wave Text — The Sentence Itself Ripples',
    blurb: 'A sentence rides a travelling sine wave — each letter drifts on its own phase so the line itself ripples — while a second line bobs vertically, proving both axes of one primitive.',
    video: 'videos/wave-text.mp4',
    tags: ['text', 'waveText', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.66',
    prompt:
`用 motion-primitives 做一条 5 秒的波浪文字展示片，composition 名 wave-text，核心只用一个新原语 M.waveText。

规格：1280×720，30fps，150 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F；画面上方一行大字「WAVE TEXT」（64px，800 字重）全程静止；中央一行大字「letters ride the wave」（84px，800 字重，居中于 640,360），每个字母在横向正弦场上漂移（amp 18、wl 6、speed 0.15）；下方一行小字「and bob up and down」（36px，500 字重，居中于 640,500），每个字母在纵向正弦场上起伏（amp 12、wl 5、speed 0.2、axis 'y'）；左下角一行等宽小字「M.waveText(frame, { amp: 18, wl: 6, speed: 0.15 })」（22px，墨黑 55% 透明）全程静止；右上角一颗粉色圆点（#FF6B81，18px）点缀。

纪律：波浪是常驻的行波、不是入场——字母没有进场窗口，整句从第 0 帧就在波上；两行分别证明横轴与纵轴；除标题、两行波浪字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、音效。
`,
    notes: '回填条目：成片随 v0.66.0 发布（waveText 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 / 60 / 120 / 149 帧波形相位各不相同、标题与代码行静止）通过；成片 mp4 抽帧（60 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮改用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 64 卡、waveText 卡在动、0 控制台报错。',
  },
  {
    id: 'shine',
    title: 'Shine — One Band of Light',
    blurb: 'A big word takes two shine sweeps — first horizontal, then diagonal — while a second line wears its own top-to-bottom sweep, proving one primitive across three angles.',
    video: 'videos/shine.mp4',
    tags: ['fx', 'shine', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.68',
    prompt:
`用 motion-primitives 做一条 5 秒的光带展示片，composition 名 shine，核心只用一个新原语 M.shine。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「SHINE」（64px，800 字重）全程静止；中央一行大字「SHINE」（120px，800 字重，珊瑚色，居中于 640,330），先在 20–50 帧吃一次横向光带扫过（amount 0.9、angle 0），再在 90–120 帧吃一次对角光带（amount 0.9、angle 45），两次扫过嵌套调用、窗口外原样返回；下方一行小字「one band of light, two directions」（36px，500 字重，奶油色，居中于 640,500），在 60–90 帧吃一次自上而下的光带（amount 0.7、angle 90）；左下角一行等宽小字「M.shine(frame, { angle: 0, width: 0.3 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。

纪律：光带是单条移动的高光、不是闪光——不许全屏闪白、不许颗粒噪点；光带在窗口首尾帧完全出画、画面干净；干净内容始终居中、只有一条亮带沿 angle 方向扫过；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、音效。
`,
    notes: '回填条目：成片随 v0.68.0 发布（shine 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 帧画面干净 / 35 帧竖直亮带居中、珊瑚字被扫过处变淡 / 75 帧横向亮带居中、扫过处字变淡 / 105 帧对角亮带清晰 / 149 帧落定）通过；成片 mp4 抽帧（35 / 105 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 66 卡、shine 卡在动（6 秒采样 5 个不同画面状态、亮带实际渲染）、0 控制台报错。',
  },
  {
    id: 'frost',
    title: 'Frost — Out of the Glass',
    blurb: 'A big word clears out of frosted glass, sinks back behind it, and clears again, while a second line clears on its own knobs — proving both directions of one primitive.',
    video: 'videos/frost.mp4',
    tags: ['fx', 'frost', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.69',
    prompt:
`用 motion-primitives 做一条 5 秒的磨砂玻璃展示片，composition 名 frost，核心只用一个新原语 M.frost。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「FROST」（64px，800 字重）全程静止；中央一行大字「FROST」（120px，800 字重，珊瑚色，居中于 640,330），开场即在磨砂玻璃后（from 16），0–40 帧化开变清晰，80–110 帧再沉回玻璃后（from 0、to 16、fn linear），110–140 帧第二次化开，三段嵌套调用、沉与化在 110 帧以同一模糊半径衔接、不许跳帧；下方一行小字「from frosted glass, into focus」（36px，500 字重，奶油色，居中于 640,500），0–30 帧从更深的磨砂（from 24、fn linear）化开；左下角一行等宽小字「M.frost(frame, { from: 16, to: 0 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。

纪律：模糊是内容本身的磨砂、不是镜头虚化——不许相机运动、不许颗粒噪点；窗口外内容原样返回；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、音效。
`,
    notes: '回填条目：成片随 v0.69.0 发布（frost 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧双行皆磨砂 / 95 帧主词沉回约 8px、小字清晰 / 125 帧主词二次化开微糊 / 149 帧全片落定清晰）通过；成片 mp4 抽帧（0 / 95 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 67 卡、frost 卡在动（6 秒采样模糊半径 10.42 → 6.66 → 0.67，窗口外无滤镜）、0 控制台报错。',
  },
  {
    id: 'domino',
    title: 'Domino — One Falls, the Next Follows',
    blurb: 'A row of cream tiles stands across the hero word and topples left to right, uncovering DOMINO as the wave passes, while a second reversed wave in coral reveals the sub-line — proving the chain timing and the band geometry of one primitive.',
    video: 'videos/domino.mp4',
    tags: ['reveal', 'domino', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.70',
    prompt:
`用 motion-primitives 做一条 5 秒的多米诺揭示展示片，composition 名 domino，核心只用一个新原语 M.dominoReveal。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「DOMINO」（64px，800 字重）全程静止；中央一行大字「DOMINO」（120px，800 字重，珊瑚色，居中于 640,330），10–70 帧被一排 12 块奶油色骨牌揭示（count 12、fall 12、fade 10，骨牌带 x 0、y 240、w 1280、h 180，只盖住这一行字）；下方一行小字「one falls, the next follows」（36px，500 字重，奶油色，居中于 640,500），85–130 帧被一排 10 块珊瑚色骨牌从右向左揭示（dir left、count 10、fall 10、fade 8，骨牌带 x 0、y 460、w 1280、h 80）；左下角一行等宽小字「M.dominoReveal(frame, { count: 12, fall: 12 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。

纪律：骨牌是站立的色块、不是描边框——倒下时绕底边旋转约 90°、落定后淡出，不许残留色块盖住文字；两排骨牌只盖各自的字行，标题与代码行全程干净；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、音效。
`,
    notes: '回填条目：成片随 v0.70.0 发布（dominoReveal 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧两排骨牌站立、标题干净 / 30 帧主词波前斜切、已倒骨牌叠成淡灰色堆 / 70 帧主词全露、小字行珊瑚带站立 / 110 帧小字行自右向左揭示中 / 149 帧全片落定）通过；成片 mp4 抽帧（30 / 110 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 68 卡、dominoReveal 卡在动、0 控制台报错。',
  },
  {
    id: 'iris',
    title: 'Iris — A Circle Opens, the Scene Arrives',
    blurb: 'The hero word arrives through a camera iris opening from the stage centre, the sub-line through a second iris opening from the bottom-left corner, and the whole stage irises out to a dot — proving the aperture, origin and feather knobs of one primitive.',
    video: 'videos/iris.mp4',
    tags: ['reveal', 'iris', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.71',
    prompt:
`用 motion-primitives 做一条 5 秒的圆形光圈揭示展示片，composition 名 iris，核心只用一个新原语 M.iris。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「IRIS」（64px，800 字重）全程静止；中央一行大字「IRIS」（120px，800 字重，珊瑚色，居中于 640,330），10–60 帧被一个从画面中心张开的光圈揭示（feather 24，边缘柔化）；下方一行小字「a circle opens, the scene arrives」（36px，500 字重，奶油色，居中于 640,500），75–120 帧被第二个光圈从左下角揭示（圆心 x 140、y 640，feather 16）；左下角一行等宽小字「M.iris(frame, { mode: 'open', feather: 24 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀；110–150 帧整个画面以 mode close 向中心收成一个点（feather 12），经典电影 iris-out 收尾。

纪律：光圈是内容本身的圆形裁剪、不是不透明圆盘盖住画面——揭示时画面从圆心向外出现、收尾时向圆心收拢；两个揭示窗口的圆心不同，要读出是两次独立开合；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.71.0 发布（iris 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题、主词未出 / 35 帧主词已开 / 60 帧主词全露、小字未出 / 95 帧小字自左下角揭示中 / 130 帧收尾光圈已裁掉四角、代码行左端被裁 / 149 帧只剩中心一点带柔边的主词残影）通过；成片 mp4 抽帧（35 / 130 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 69 卡、iris 卡在动（实测遮罩半径 283.5px、羽化带 271.5–283.5px；无头 shell 下 rAF 只在 BeginFrame 前进，连续截图可能重复，改以截图哈希变化确认卡片在动）、0 控制台报错。',
  },
  {
    id: 'dotText',
    title: 'Dot Text — The Poster Prints Itself, One Dot at a Time',
    blurb: 'The hero word prints itself dot by dot in coral, the second line follows in cream, and a small third line breathes for the whole film — three rows of halftone letterforms proving the in and pulse modes of one primitive.',
    video: 'videos/dot-text.mp4',
    tags: ['text', 'halftone', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.72',
    prompt:
`用 motion-primitives 做一条 5 秒的半调圆点字展示片，composition 名 dot-text，核心只用一个新原语 M.dotText。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81、天蓝字 #3FB6FF；画面上方一行大字「DOT TEXT」（64px，800 字重）全程静止；中央第一行大字「DOT」（150px，800 字重，珊瑚色，居中于 640,285），10–55 帧以 mode in、gap 16 从圆点逐个长出；第二行大字「TEXT」（150px，800 字重，奶油色，居中于 640,440），60–105 帧同样以 mode in、gap 16 长出；第三行小字「printed, one dot at a time」（34px，500 字重，天蓝色，居中于 640,580），全程以 mode pulse、gap 10、dot 0.45、speed 40 呼吸；左下角一行等宽小字「M.dotText(frame, { mode: 'in', gap: 16 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。

纪律：字形必须是圆点场、不是实心字——圆点网格被文字形状裁剪，字外无点；in 模式的圆点按哈希错峰长出，要读出「印刷显影」的先后而不是整字淡入；pulse 行从第 0 帧就一直在呼吸；除标题、三行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.72.0 发布（dotText 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与呼吸小字、两行大字未出 / 30 帧 DOT 长出一半、圆点大小不一 / 55 帧 DOT 全露、TEXT 未出 / 85 帧 TEXT 长出一半 / 105 帧两行全露、小字呼吸中 / 149 帧全片落定）通过；成片 mp4 抽帧（30 / 85 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 70 卡、dotText 卡在动、0 控制台报错。',
  },
  {
    id: 'clockWipe',
    title: 'Clock Wipe — A Hand Sweeps, the Scene Arrives',
    blurb: 'The hero word is swept in clockwise from 12 o\'clock, the sub-line counter-clockwise from the bottom-left corner, and the whole stage winds away at the end — proving the sector, direction and origin knobs of one primitive.',
    video: 'videos/clock-wipe.mp4',
    tags: ['reveal', 'clock', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.73',
    prompt:
`用 motion-primitives 做一条 5 秒的时钟扇形揭示展示片，composition 名 clock-wipe，核心只用一个新原语 M.clockWipe。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「CLOCK WIPE」（64px，800 字重）全程静止；中央一行大字「CLOCK」（120px，800 字重，珊瑚色，居中于 640,330），10–60 帧被一个从 12 点方向顺时针扫过的扇形揭示（默认 start 0、dir cw）；下方一行小字「a hand sweeps, the scene arrives」（36px，500 字重，奶油色，居中于 640,500），75–120 帧被第二个扇形从左下角逆时针揭示（圆心 x 140、y 640，dir ccw）；左下角一行等宽小字「M.clockWipe(frame, { dir: 'cw' })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀；110–150 帧整个画面以 mode close 顺时针收成一条细缝（收尾时只剩顶部一条窄扇形残影），经典时钟收尾。

纪律：揭示是内容本身的扇形裁剪、不是不透明扇形盖住画面——扇形边缘是一条从圆心出发的直线，扫过之处内容出现、收尾时内容沿同一条线收走；两次揭示的圆心与方向不同，要读出是两次独立扫动；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.73.0 发布（clockWipe 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题、主词未出 / 25 帧主词顺时针扫出一半、左半缺失、右半在 / 60 帧主词全露、小字未出 / 95 帧小字自左下角逆时针揭示中、左端沿斜线裁切 / 130 帧收尾扇形已裁掉左上象限、主词 O 字带斜切口 / 149 帧只剩顶部一条窄扇形残影）通过；成片 mp4 抽帧（25 / 130 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 71 卡、clockWipe 卡在动、0 控制台报错。',
  },
  {
    id: 'textWarp',
    title: 'Text Warp — Letters Flow Like Water',
    blurb: 'The hero word rides a breathing arch while the sub-line flows on mirrored ripples outward from its centre — two live deformation fields, one primitive.',
    video: 'videos/text-warp.mp4',
    tags: ['text', 'warp', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.74',
    prompt:
`用 motion-primitives 做一条 5 秒的场变形动态文字展示片，composition 名 text-warp，核心只用一个新原语 M.textWarp。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「TEXT WARP」（64px，800 字重）全程静止；中央一行大字「WARP」（150px，800 字重，珊瑚色，居中于 640,330），骑在一条缓慢呼吸的拱形场上（field arch、amp 55、speed 0.08）；下方一行小字「letters flow like water」（36px，500 字重，奶油色，居中于 640,500），踩在镜像涟漪场上向两侧流动（field ripple、amp 10、wl 10、speed 0.12）；左下角一行等宽小字「M.textWarp(frame, { field: 'arch' })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。

纪律：字是沿着变形场逐字排布、按场切线旋转的——不是整行平移也不是逐字淡入；拱形要读出中央高、两端低的抛物线，两侧字母向外倾斜；涟漪要读出以行中为界向两侧镜像流动、波峰处字母放平；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.74.0 发布（textWarp 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 WARP 拱形完整、涟漪行清晰可读 / 75 帧拱形呼吸、涟漪反向倾斜）通过；首版涟漪参数 amp 16 / wl 6 在静帧上被抓到字母互叠，改 amp 10 / wl 10 后重验通过；成片 mp4 抽帧（30 / 120 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 72 卡、textWarp 卡在动、0 控制台报错。',
  },
  {
    id: 'varFont',
    title: 'Var Font — The Weight-and-Width Wave',
    blurb: 'The hero word breathes weight and width on one travelling sine — no keyframes, no transforms — while the sub-line rides a gentler wave on the same field, proving the letterforms themselves are the animation.',
    video: 'videos/var-font.mp4',
    tags: ['text', 'variable-font', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.76',
    prompt:
`用 motion-primitives 做一条 5 秒的可变字体动效展示片，composition 名 var-font，核心只用一个新原语 M.varFont。\n\n规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「VAR FONT」（64px，800 字重，系统字体）全程静止；中央一行大字「FLEX」（150px，珊瑚色，居中于 640,330），用 Roboto Flex 可变字体、字重在 150–1000、字宽在 60–145 之间随正弦波逐字流动（wl 4、speed 0.12），粗配窄、细配宽；下方一行小字「weight & width ride one wave」（36px，奶油色，居中于 640,500），同一原语、更温和的波幅（字重 300–800、字宽 80–125、wl 6、speed 0.1）；左下角一行等宽小字「M.varFont(frame, { wght: [100, 900] })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。\n\n纪律：动效只能来自 font-variation-settings 的 wght/wdth 轴——不许位移、不许缩放、不许旋转字母；同一帧里四个字母的字重必须各不相同、波峰处的字母最粗最窄、波谷处最细最宽；标题始终是静态系统字体、与可变字形成对照，证明变化来自字体轴不是字重切换；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。\n`,
    notes: '回填条目：成片随 v0.76.0 发布（varFont 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 F/L 粗、X 极细 / 37 帧波形移位、E 极细 / 75 帧 F/L 细、E/X 粗 / 149 帧波形再移）通过；成片 mp4 抽帧（30 / 120 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 74 卡、varFont 卡在动、0 控制台报错。',
  },
  {
    id: 'edgeBoil',
    title: 'Edge Boil — The Hand-Drawn Wobble',
    blurb: 'The hero word shivers on a sustained turbulence boil while the sub-line boils only inside a window, against a title that stays perfectly still — the contrast proves the wobble is the filter, not a camera move.',
    video: 'videos/edge-boil.mp4',
    tags: ['fx', 'boil', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.75',
    prompt:
`用 motion-primitives 做一条 5 秒的手绘沸腾线展示片，composition 名 edge-boil，核心只用一个新原语 M.edgeBoil。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「EDGE BOIL」（64px，800 字重）全程静止、始终干净；中央一行大字「BOIL」（150px，800 字重，珊瑚色，居中于 640,330），全程挂持续沸腾（amp 5、freq 0.025、step 4）；下方一行小字「outlines redrawn 8× a second」（36px，500 字重，奶油色，居中于 640,500），只在 45–105 帧吃窗口沸腾（amp 6、freq 0.03，窗口边缘 4 帧平滑淡入淡出）；左下角一行等宽小字「M.edgeBoil(frame, { amp: 5, step: 4 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀。

纪律：沸腾是 SVG 湍流位移滤镜——字形边缘要有手绘抖动、不是整字平移也不是缩放呼吸；湍流种子每 4 帧重 roll 一次（30fps 下约每秒换 8 次形），相邻静帧的字形抖动形状必须不同；标题始终干净、与沸腾的字形成对照，证明抖动是滤镜不是相机运动；窗口外的小字原样返回、干净无抖动；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.75.0 发布（edgeBoil 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 hero 沸腾、小字干净 / 75 帧 hero 与小字双沸腾、种子形状与 0 帧不同 / 105 帧窗口关闭小字干净、hero 仍沸腾 / 149 帧 hero 沸腾、小字干净）通过；成片 mp4 抽帧（30 / 120 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 73 卡、edgeBoil 卡在动、0 控制台报错。',
  },
  {
    id: 'chroma',
    title: 'Chroma — The Cheap-Lens Grade',
    blurb: 'A big word takes two RGB-fringe spikes — first horizontal, then vertical — while a second line wears the sustain grade for the whole film, proving both modes of one primitive.',
    video: 'videos/chroma.mp4',
    tags: ['fx', 'chroma', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.67',
    prompt:
`用 motion-primitives 做一条 5 秒的色差展示片，composition 名 chroma，核心只用一个新原语 M.chroma。

规格：1280×720，30fps，150 帧，无声，全程硬切。奶油底 #FBF6EC、墨字 #26221F；画面上方一行大字「CHROMA」（64px，800 字重）全程静止；中央一行大字「PRISM」（120px，800 字重，居中于 640,330），先在 20–50 帧吃一次横向色差脉冲（amount 12、angle 0），再在 90–120 帧吃一次纵向色差脉冲（amount 12、angle 90），两次脉冲嵌套调用、窗口外原样返回；下方一行小字「sustain grade, always on」（36px，500 字重，居中于 640,500），全程挂 sustain 模式色差（amount 4），带缓慢呼吸起伏；左下角一行等宽小字「M.chroma(frame, { amount: 12, mode: 'pulse' })」（22px，墨黑 55% 透明）全程静止；右上角一颗粉色圆点（#FF6B81，18px）点缀。

纪律：色差是平滑连续的 RGB 边缘、不是 glitch——不许切片、不许抖动重 roll；干净内容始终居中、只有红青两个通道鬼影沿 angle 方向分开；脉冲窗口外内容原样返回；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、音效。
`,
    notes: '回填条目：成片随 v0.67.0 发布（chroma 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（10 帧大字干净 / 35 帧横向红青边缘清晰 / 75 帧大字干净、小字带常驻边缘 / 105 帧纵向边缘清晰 / 149 帧落定）通过；成片 mp4 抽帧（35 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 65 卡、chroma 卡在动、0 控制台报错。',
  },
  {
    id: 'tvOff',
    title: 'TV Off — The CRT Sign-Off',
    blurb: 'The hero word squashes into a glowing line and pinches to a phosphor dot, the sub-line powers back on dot → line → full, and the whole stage dies to black — the tube-TV sign-off in one primitive.',
    video: 'videos/tv-off.mp4',
    tags: ['reveal', 'tvOff', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.77',
    prompt:
`用 motion-primitives 做一条 5 秒的 CRT 关机展示片，composition 名 tv-off，核心只用一个新原语 M.tvOff。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「TV OFF」（64px，800 字重，奶油色）全程静止；中央一行大字「TV OFF」（120px，800 字重，珊瑚色，居中于 640,330），在 10–40 帧关机（mode 'off'、glow 珊瑚色）——先纵向压扁成一条发光横线、再横向收成一个荧光点、然后消失；下方一行小字「the tube dies to a dot」（36px，500 字重，奶油色，居中于 640,500），在 55–90 帧开机（mode 'on'）——从一个点张开成线、再长满全字；左下角一行等宽小字「M.tvOff(frame, { mode: 'off' })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀；110–150 帧整屏再关一次机（mode 'off'），片尾落黑。

纪律：关机是真压扁——字形纵向 scaleY 收缩、不是淡出也不是遮罩裁切；压到线时必须有一条横贯全屏的发光线（box-shadow 辉光），收点时光线随字形一起横向收缩、最后四分之一帧内熄灭成点；开机是关机的严格镜像（点→线→满字）；窗口外内容原样返回；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.77.0 发布（tvOff 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 hero 完整 / 20 帧 hero 纵向压扁约 17% / 25 帧 hero 压成珊瑚辉光线 / 40 帧 hero 已消失、标题干净 / 70 帧小字开机中、一条白色辉光线横贯 500 像素线 / 90 帧小字完整 / 125 帧整屏压扁约 24% / 149 帧整屏收成中心荧光短线、下一帧落黑）通过；成片 mp4 抽帧（25 / 70 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 75 卡、tvOff 卡在动、0 控制台报错。',
  },
  {
    id: 'venetianBlinds',
    title: 'Venetian Blinds — Eight Slats, One Wipe',
    blurb: 'The hero word arrives in eight simultaneous slats, the sub-line wipes in top-down on twelve, and the whole stage closes behind blinds at the end — one primitive, both directions.',
    video: 'videos/venetian-blinds.mp4',
    tags: ['reveal', 'venetianBlinds', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.78',
    prompt:
`用 motion-primitives 做一条 5 秒的百叶窗转场展示片，composition 名 venetian-blinds，核心只用一个新原语 M.venetianBlinds。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「VENETIAN BLINDS」（64px，800 字重，奶油色）全程静止；中央一行大字「BLINDS」（120px，800 字重，珊瑚色，居中于 640,330），在 10–40 帧以百叶窗方式入场（slats 8、默认 centre 方向）——画面被切成 8 条等高横条，每条同时从中线向上下张开、字从条缝里长出来；下方一行小字「eight slats, one wipe」（36px，500 字重，奶油色，居中于 640,500），在 55–85 帧入场（slats 12、dir 'down'）——每条从顶边向下展开；左下角一行等宽小字「M.venetianBlinds(frame, { slats: 8 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀；110–150 帧整屏再以百叶窗关一次（mode 'out'、slats 8），片尾只剩条缝、落黑。

纪律：百叶窗是真分条——每条是内容的裁切窗口、不是遮罩色块；8 条同时开合、不许逐条错峰（错峰是 dominoReveal 的活）；centre 方向每条从中线向两边张开、down 方向从顶边向下长；窗口外内容原样返回；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.78.0 发布（venetianBlinds 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题、hero 未入场 / 25 帧 hero 开合中、8 条缝清晰可见 / 40 帧 hero 完整 / 70 帧小字已完整（cubicOut 快、12 条缝内已长满）/ 100 帧全部落定 / 125 帧整屏关合中、标题与 hero 都带条缝 / 149 帧只剩 hero、小字、代码行与圆点的细缝、下一帧落黑）通过；成片 mp4 抽帧（25 / 70 帧）与静帧一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 76 卡、venetianBlinds 卡在动、0 控制台报错。',
  },
  {
    id: 'shatter',
    title: 'Shatter — Tiles Fly, Gravity Wins',
    blurb: 'The hero word bursts apart on square tiles, the sub-line shatters on brickwork, and the rest of the stage closes on triangles — one primitive, three patterns, gravity doing the cleanup.',
    video: 'videos/shatter.mp4',
    tags: ['transition', 'shatter', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.79',
    prompt:
`用 motion-primitives 做一条 5 秒的碎裂转场展示片，composition 名 shatter，核心只用一个新原语 M.shatter。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「SHATTER」（64px，800 字重，奶油色）全程静止；中央一行大字「SHATTER」（120px，800 字重，珊瑚色，居中于 640,330），在 10–50 帧碎裂消失（square、strength 300、gravity 300、力心在字中心 640,330）——字被切成 12×8 的瓦片、每片带旋转向外飞、下落加速、最后淡去；下方一行小字「tiles fly, gravity wins」（36px，500 字重，奶油色，居中于 640,500），在 60–100 帧碎裂（pattern 'bricks'、strength 260、gravity 260、力心 640,500）——奇数行错开半格、砖缝里飞出字块；左下角一行等宽小字「M.shatter(frame, { strength: 300 })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）点缀；110–150 帧整屏再碎一次（pattern 'triangle'、strength 380、gravity 320）——只碎当时还留在屏上的标题、代码行与圆点（hero 与小字已消失、不许复活），片尾只剩淡去的三角残片、落黑。

纪律：碎裂是真分瓦——每片是内容的裁切窗口、不是色块；每片在窗口前 35% 内哈希错峰起飞、飞满整个窗口才淡去，读起来是一次冲击、不是波浪；飞行动画带旋转、重力是 t² 下落（直线下坠不算）；窗口外内容原样返回、窗口结束内容彻底消失；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.79.0 发布（shatter 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题、hero、小字、代码行、圆点齐全 / 30 帧 hero 碎裂中、瓦片带旋转向外飞散、中间已空、小字完好 / 50 帧 hero 已消失、小字完整 / 80 帧小字砖缝碎裂中、字块旋转飞散 / 130 帧整屏三角碎片已飞散、只剩标题字母的细小残片 / 149 帧三角残片淡去中、下一帧落黑）通过；成片 mp4 抽帧（30 / 80 帧）与静帧逐像素一致，ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 77 卡、shatter 卡在动（砖缝窗口内 100 片瓦片、两次采样 HTML 长度 42849→43383 在变）、0 控制台报错。',
  },
  {
    id: 'flicker',
    title: 'Flicker — Broken, Then Burning',
    blurb: 'The hero word stutters on like a neon sign finding its current, the sub-line is a broken tube that never settles, and the corner dot blinks on a square wave — one primitive, three ways to misbehave.',
    video: 'videos/flicker.mp4',
    tags: ['fx', 'flicker', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.80',
    prompt:
`用 motion-primitives 做一条 5 秒的霓虹灯闪烁展示片，composition 名 flicker，核心只用一个新原语 M.flicker。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「FLICKER」（64px，800 字重，奶油色）全程静止；中央一行大字「NEON」（120px，800 字重，珊瑚色，居中于 640,330），在 10–55 帧以霓虹灯点亮方式入场（mode 'on'、dur 45、glow #FF2E88）——字先是短促闪烁、亮灭间隔逐渐拉长、最后稳定亮起并带粉色光晕；下方一行小字「broken, then burning」（36px，500 字重，奶油色，居中于 640,500），在 60 帧起以坏掉的霓虹灯方式闪烁（mode 'sustain'、glow #FFD166）——全程随机亮灭、永不稳定；左下角一行等宽小字「M.flicker(frame, { mode: 'on' })」（22px，奶油 55% 透明）全程静止；右上角一颗奶油圆点（#FBF6EC，18px）以方波闪烁（mode 'blink'、rate 12）全程点缀。

纪律：闪烁是真亮灭——亮帧带双层光晕（紧贴的亮核 + 宽幅柔光）、灭帧只剩暗管或彻底消失，不许用透明度渐变冒充闪烁；'on' 模式的灭帧概率随窗口推进二次方衰减、窗口结束必须稳稳亮着；'sustain' 模式永不稳定、灭帧概率恒定；'blink' 模式是干净方波、6 帧亮 6 帧灭；除标题、两行字、左下角代码行、右上角圆点外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.80.0 发布（flicker 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题、代码行、圆点亮、hero 与小字未亮 / 14 帧 hero 早闪亮起、圆点亮 / 20 帧 hero 灭帧、圆点灭 / 24 帧 hero 亮帧带粉色光晕、圆点亮 / 55 帧 hero 稳定亮起、小字未到、圆点灭 / 70 帧 hero 稳定、小字琥珀色亮起、圆点灭 / 80 与 149 帧小字恰逢灭帧、与 55 帧画面一致——节点核对 sub 在 60–149 帧亮 52 帧、hero 亮帧由稀疏短闪 10/11/14/15 渐变为 38 帧后全亮，确认为采样巧合非渲染故障）通过；成片 mp4 抽帧（24 / 70 帧）与静帧像素比对均值通道差 1.65/1.66（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 78 卡、flicker 卡滚动入视后在动（两次采样 HTML 长度 227→509）、hover 重播复位（NEON 回到灭帧）、0 控制台报错。',
  },
  {
    id: 'echo',
    title: 'Echo — One Voice, Many Ghosts',
    blurb: 'The hero word stretches a train of fading ghosts out to the right, the sub-line trails its copies downward, and the title collapses its own echoes back into itself at the end — one primitive, three modes.',
    video: 'videos/echo.mp4',
    tags: ['fx', 'echo', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.81',
    prompt:
`用 motion-primitives 做一条 5 秒的回声残影展示片，composition 名 echo，核心只用一个新原语 M.echo。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「ECHO」（64px，800 字重，奶油色）全程在位，110–150 帧以 'out' 模式把自己的残影收回（echoes 6、step 10、angle 0、decay 0.8）——开场标题带一串向右的残影、结尾收回成干净的字；中央一行大字「ECHO」（120px，800 字重，珊瑚色，居中于 640,330），在 10–55 帧以 'in' 模式向右伸出残影列（echoes 10、step 16、angle 0、decay 0.82）——残影从字身里滑出、越远越淡、最远一枚只剩约 14% 透明度；下方一行小字「one voice, many ghosts」（36px，500 字重，奶油色，居中于 640,500），在 60–100 帧以 'in' 模式向下拖出残影（echoes 8、step 10、angle 90、decay 0.78）——字向下叠出 8 枚渐淡的影子；左下角一行等宽小字「M.echo(frame, { echoes: 10 })」（22px，奶油 55% 透明）全程静止。

纪律：残影是真复制——每枚残影是原内容的完整拷贝、沿同一角度等距排布、透明度按 decay 的幂次衰减，原字永远在最上层满透明度；'in' 模式窗口前内容原样返回、窗口结束残影列完整站立；'out' 模式窗口前残影列完整站立、窗口结束内容干净；除标题、两行字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.81.0 发布（echo 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题带完整残影列、hero 与小字干净、代码行在位 / 20 帧 hero 残影列伸出一半、向右渐淡 / 55 帧 hero 残影列完整、10 枚向右、最远一枚约 14% / 80 帧小字向下拖出 8 枚渐淡残影 / 130 帧标题残影收回过半、只剩淡淡重影 / 149 帧标题干净、hero 与小字残影列完整站立）通过；成片 mp4 抽帧（20 / 80 帧）与静帧像素比对均值通道差 1.77/1.83（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 79 卡、echo 卡滚动入视后在动（两次采样 HTML 长度 549→4306、字符串变化）、hover 重播复位（回到干净开场、无残影、长度 549）、0 控制台报错。',
  },
  {
    id: 'fisheye',
    title: 'Fisheye — Bent Light, Flat Edges',
    blurb: 'The hero word bends into the lens, the sub-line shows the pincushion mirror, and the title unbends back to flat at the end — one primitive, three modes.',
    video: 'videos/fisheye.mp4',
    tags: ['fx', 'fisheye', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.82',
    prompt:
`用 motion-primitives 做一条 5 秒的鱼眼镜头畸变展示片，composition 名 fisheye，核心只用一个新原语 M.fisheye。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「FISHEYE」（64px，800 字重，奶油色）全程在位，110–150 帧以 'out' 模式从弯曲中回正（strength 0.6）——开场标题是拱起的鱼眼字、结尾收回成干净平直的字；中央一行大字「LENS」（120px，800 字重，珊瑚色，居中于 640,330），在 10–55 帧以 'in' 模式弯进镜头（strength 0.6）——字从平直渐变为中央凸起、边缘收拢的鱼眼弯曲；下方一行小字「bent light, flat edges」（36px，500 字重，奶油色，居中于 640,500），在 60–100 帧以 'in' 模式展示反向的枕形畸变（strength -0.6）——字向中心收缩、呈枕形；左下角一行等宽小字「M.fisheye(frame, { strength: 0.6 })」（22px，奶油 55% 透明）全程静止。

纪律：畸变是真径向位移——输出像素按半径采样源像素、中心凸起边缘收拢，不是缩放或斜切冒充；'in' 模式窗口前内容原样返回、窗口结束完整弯曲站立；'out' 模式窗口前完整弯曲、窗口结束内容平直；负 strength 是枕形收缩、不是反向模糊；除标题、两行字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.82.0 发布（fisheye 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题全弯、hero 与小字平直、代码行在位 / 30 帧 hero 弯曲约 0.83 倍、标题仍弯 / 55 帧 hero 完整弯曲 / 80 帧小字枕形收缩过半 / 100 帧小字完整枕形 / 130 帧标题基本回正、只剩轻微拱起 / 149 帧标题平直、hero 弯曲、小字收缩）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.26/2.07 与 1.24/1.98（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证为 80 卡、fisheye 卡滚动入视后在动（两次采样 HTML 长度 547→117653）、hover 重播复位（回到干净开场、长度 547）、0 控制台报错。研发手记：验证静帧曾抓到 filter id 碰撞——同几何不同弯曲量的两个 fisheye 共用一个 filter id，浏览器按首个定义解析，导致 30 帧按 55 帧的满弯曲渲染；已修为 id 内含当前 scale 并补回归单测。',
  },
  {
    id: 'wavewarp',
    title: 'WaveWarp — Sine in the Picture',
    blurb: 'The hero word ripples into a travelling sine wave, the sub-line shows the horizontal mirror, and the title unwraps back to flat at the end — one primitive, three modes.',
    video: 'videos/wavewarp.mp4',
    tags: ['fx', 'wavewarp', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.83',
    prompt:
`用 motion-primitives 做一条 5 秒的正弦波浪畸变展示片，composition 名 wavewarp，核心只用一个新原语 M.waveWarp。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「WAVEWARP」（64px，800 字重，奶油色）全程在位，110–150 帧以 'out' 模式从波浪中回正（angle 0, wl 160, amp 24）——开场标题是起伏的波浪字、结尾收回成干净平直的字；中央一行大字「WAVE」（120px，800 字重，珊瑚色，居中于 640,330），在 10–55 帧以 'in' 模式弯进波浪（angle 0, wl 160, amp 24, speed 0.12）——字从平直渐变为上下起伏的正弦波浪；下方一行小字「sine in the picture, not slices」（36px，500 字重，奶油色，居中于 640,500），在 60–100 帧以 'in' 模式展示横向波浪（angle 90, wl 160, amp 24）——字左右起伏；左下角一行等宽小字「M.waveWarp(frame, { angle: 0, wl: 160, amp: 24 })」（22px，奶油 55% 透明）全程静止。

纪律：波浪是真连续位移——输出像素沿正弦场采样源像素、不是切片平移冒充；'in' 模式窗口前内容原样返回、窗口结束完整波浪站立且相位继续滚动；'out' 模式窗口前完整波浪、窗口结束内容平直；angle 90 是横向波浪、不是纵向波浪旋转 90 度冒充；除标题、两行字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.83.0 发布（waveWarp 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题全波、hero 与小字平直、代码行在位 / 30 帧 hero 波浪约 0.83 倍、标题仍波 / 55 帧 hero 完整波浪 / 80 帧小字横向波浪过半、呈斜切状 / 100 帧小字完整横向波浪 / 130 帧标题基本回正、只剩轻微起伏 / 149 帧标题平直、hero 与小字波浪站立）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.79 与 1.74（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 27.4 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡待同一浏览器验证（见报告）。研发手记：单测曾抓到 cos(π/2) 的浮点残差（6.1e-17）把 127.5 的舍入边界翻到 127，导致 angle 90 的 G 通道半数像素偏 1 LSB——未改编码器，断言放宽到 ±1 LSB 并留注释；另注意 waveWarp 的 map 随相位逐帧重建，sustain 模式下同帧不同相位的字符串必然不同，断言只验 filter 在位。',
  },
  {
    id: 'ribbedglass',
    title: 'RibbedGlass — Flutes, Not Slices',
    blurb: 'The hero word refracts in through vertical ribs, the sub-line shows the horizontal mirror, and the title unribs back to flat at the end — one primitive, three modes.',
    video: 'videos/ribbedglass.mp4',
    tags: ['fx', 'ribbedglass', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.84',
    prompt:
`用 motion-primitives 做一条 5 秒的肋纹玻璃畸变展示片，composition 名 ribbedglass，核心只用一个新原语 M.ribbedGlass。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚字 #FF6B81；画面上方一行大字「RIBBEDGLASS」（64px，800 字重，奶油色）全程在位，110–150 帧以 'out' 模式从肋纹中回正（axis 'x', spacing 24, amp 24）——开场标题是碎成竖条纹的玻璃字、结尾收回成干净平直的字；中央一行大字「RIBBED」（120px，800 字重，珊瑚色，居中于 640,330），在 10–55 帧以 'in' 模式弯进肋纹（axis 'x', spacing 24, amp 24, scroll 0.8）——字从平直渐变为被竖向肋纹撕开的折射字、肋纹同时横向滑动；下方一行小字「flutes, not slices」（36px，500 字重，奶油色，居中于 640,500），在 60–100 帧以 'in' 模式展示横向肋纹（axis 'y', spacing 24, amp 24, scroll 0.8）——字被横向肋纹上下撕成三行重影；左下角一行等宽小字「M.ribbedGlass(frame, { axis: 'x', spacing: 24, amp: 24 })」（22px，奶油 55% 透明）全程静止。

纪律：肋纹是真连续位移——输出像素沿三角波场采样源像素、不是切片平移冒充；'in' 模式窗口前内容原样返回、窗口结束完整肋纹站立；'out' 模式窗口前完整肋纹、窗口结束内容平直；axis 'y' 是横向肋纹、不是纵向肋纹旋转 90 度冒充；除标题、两行字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.84.0 发布（ribbedGlass 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题全肋纹、hero 与小字平直、代码行在位 / 30 帧 hero 肋纹约 0.83 倍 / 55 帧 hero 完整肋纹、字被竖条纹撕开 / 80 帧小字横向肋纹约 0.88 倍、呈三行重影 / 100 帧小字完整横向肋纹 / 130 帧标题基本回正、只剩末尾轻微起伏 / 149 帧标题平直、hero 与小字肋纹站立）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.85 与 1.83（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 27.1 秒。站点演示卡已在同一 chrome-headless-shell 里验证：滚入视口后卡片渲染出 feDisplacementMap、900ms 内 stage 内容变化、控制台 0 报错。研发手记：单测第一版在 map 第 0 列采样肋纹谷值，撞上边缘衰减带读到 118 而非约 0——改在第 20/29/25 列采样一整根肋纹之后，衰减另有列均值断言覆盖；另注意 amp 与 spacing 相等时字会被撕得很碎，这是肋纹玻璃的本色（与 @dsouzanirmala.in、@teamui_in 的源教程一致），不是 bug。',
  },
  {
    id: 'gooey',
    title: 'Gooey — Melt Into One Mass',
    blurb: 'The hero cluster melts from a spread ring into one breathing mass, a lower cluster orbits forever (merging as the blobs pass), and a small cluster splits apart at the end — one primitive, three modes.',
    video: 'videos/gooey.mp4',
    tags: ['fx', 'gooey', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.85',
    prompt:
`用 motion-primitives 做一条 5 秒的液态 blob 融合展示片，composition 名 gooey，核心只用一个新原语 M.gooey。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81、蓝色 #3FB6FF；画面上方一行大字「GOOEY」（64px，800 字重，奶油色）全程在位；中央一簇 5 枚珊瑚色圆点（r 48、spread 130，中心 640,390），在 10–55 帧以 'merge' 模式从散开的环收拢融成一团呼吸的液态团块——圆点互相靠近、光晕重叠处拉出弯曲的颈部融为一体、合拢后团块缓慢呼吸变形；左下一簇 4 枚小圆点（r 20、spread 55，中心 300,570，蓝白相间），全程以 'orbit' 模式绕圈——经过时互相融并、离开时拉断；右上一簇 3 枚珊瑚色圆点（r 30、spread 90，中心 1050,170），开场是一团融合的圆点，在 110–150 帧以 'split' 模式散开——颈部拉细拉断、三枚分开；左下角一行等宽小字「M.gooey(frame, { mode: 'merge', blobs: 5 })」（22px，奶油 55% 透明）全程静止。

纪律：融合是真液体合并——圆点先过 SVG 模糊+透明度阈值滤镜（feGaussianBlur 再 feColorMatrix，透明度行 0 0 0 k -b），光晕重叠处才融成一膜、不是缩放或透明度淡入冒充；'merge' 模式窗口前圆点散在环上、窗口结束融成一团；'split' 模式窗口前是一团、窗口结束散开；'orbit' 模式圆点绕中心转、经过即融、离开即断；除标题、三簇圆点、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.85.0 发布（gooey 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 hero 五枚散开、两枚已拉出颈部、orbit 簇蓝白相融、split 簇单团、标题与代码行在位 / 30 帧 hero 融成有机团块、orbit 簇融成蓝白渐变长条 / 55 帧 hero 完整团块呼吸、orbit 簇横卧胶囊 / 80 帧 hero 团块换形、split 簇仍单团 / 120 帧 split 簇拉成哑铃形、颈部还在 / 149 帧 split 簇三枚拉开、两枚间仍有细颈在拉断、hero 团块站立、orbit 簇分开）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.69 与 1.69（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 24.9 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：83 卡、gooey 卡滚入视口后在动（900ms 内 stage 内容变化）、真鼠标 hover 重播 150ms 内复位到散开环、0 控制台报错。研发手记：卡片初版把 orbit 簇放在 cy 250，撞上演示卡 560×260 的舞台高度下沿被裁——改到 cy 205、区域改 560×260 后贴合；hover 验证不要用合成 mouseenter 事件派发（本轮实测派发后不复位），真鼠标移动才可靠；内联 node -e 写正则会被 shell 转义，探针一律写文件再跑。',
  },
  {
    id: 'radialblur',
    title: 'Radial Blur — Zoom Burst From One Point',
    blurb: 'The hero word bursts into radial streaks from a single focal point, the sub-line follows with a gentler burst, and the title sharpens out of its standing blur at the close — one primitive, three modes, one focal point for the whole film.',
    video: 'videos/radialblur.mp4',
    tags: ['fx', 'radial blur', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.86',
    prompt:
`用 motion-primitives 做一条 5 秒的径向缩放模糊展示片，composition 名 radialblur，核心只用一个新原语 M.radialBlur。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81；画面上方一行大字「RADIAL BLUR」（64px，800 字重，奶油色）全程在位；中央一个珊瑚色大字「ZOOM」（120px，800 字重，中心 640,330），在 10–55 帧以 'in' 模式从清晰爆开成放射状条纹——16 份缩放副本以焦点为中心向外辐射、透明度逐份衰减、中心保持清晰，55 帧后完整放射模糊站立；下方一行奶油色小字「streaks from a single point」（36px，500 字重，中心 640,500），在 60–100 帧以 'in' 模式跟进、放射幅度更小（maxScale 1.25）；标题开场就带着完整放射模糊站立（'out' 模式、110–150 帧收回清晰作结尾）；左下角一行等宽小字「M.radialBlur(frame, { copies: 16, decay: 0.75 })」（22px，奶油 55% 透明）全程静止；全片共用一个焦点（640,330 / 640,360），条纹全部从这一点辐射出去。

纪律：模糊是真放射——内容按焦点缩放复制、不是整体放大或透明度淡入冒充；'in' 模式窗口前内容清晰、窗口结束完整模糊站立；'out' 模式窗口前完整模糊站立、窗口结束回到清晰；'sustain' 模式全程保持完整模糊；远离焦点的元素要加副本数（副本步长按像素随离焦距离增大——本片标题离焦点 240px 用 64 份、小字 170px 用 48 份，否则边缘会露出离散重影），焦点附近默认 16 份即平滑；除标题、hero 大字、小字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.86.0 发布（radialBlur 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题扇形放射模糊站立、hero 与小字平直、代码行在位 / 30 帧 hero 爆发中、放射条纹平滑 / 55 帧 hero 完整放射模糊站立、标题扇形站立 / 80 帧小字放射爆发中、hero 完整模糊站立 / 120 帧标题回正中、仍带轻微放射残影 / 149 帧标题平直、hero 与小字放射站立）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.77 与 1.76（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 31.2 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：84 卡、radialBlur 卡滚入视口后在动（900ms 内 stage 内容变化）、真鼠标 hover 重播后 stage 变化、0 控制台报错。研发手记：spike 两轮静帧定默认（6 份露离散重影、12 份有轻微台阶、16 份 decay 0.75 平滑且与 24 份无差别）；成片初版三元素全用默认 16 份，静帧抓到标题与小字露出离散重影——副本步长按像素随离焦距离增大，标题（240px）改 64 份 decay 0.92、小字（170px）改 48 份 decay 0.9 后平滑，规则已写入原语注释。',
  },
  {
    id: 'huecycle',
    title: 'Hue Cycle — One Filter, Every Colour',
    blurb: 'The hero word sweeps once through the whole spectrum and lands back on its own colour, while a rainbow ring cycles forever underneath — one filter, every colour.',
    video: 'videos/huecycle.mp4',
    tags: ['fx', 'hue', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.87',
    prompt:
`用 motion-primitives 做一条 5 秒的色相循环展示片，composition 名 huecycle，核心只用一个新原语 M.hueCycle。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81、蓝色 #3FB6FF；画面上方一行大字「HUE CYCLE」（64px，800 字重，奶油色）全程在位；中央一个珊瑚色大字「SPECTRUM」（110px，800 字重，中心 640,300），在 10–55 帧以 'in' 模式扫过一整圈色谱——珊瑚 → 紫 → 绿 → 蓝一路转过去、55 帧后落回原来的珊瑚色；画面中下方一个 160px 的彩虹环（conic-gradient 七色环、中心留 100px 深墨圆孔，中心 640,470），全程以 'cycle' 模式、speed 2 度/帧不停地转——环上的红色一直在绕圈走；下方一行蓝色小字「one filter, every colour」（32px，500 字重，中心 640,610），在 60–100 帧以 'in' 模式转到 180°——蓝色变成橙色、100 帧后橙色站立；左下角一行等宽小字「M.hueCycle(frame, { mode: 'cycle', speed: 2 })」（22px，奶油 55% 透明）全程静止。

纪律：色相是圆的——360° 一整圈等于原色，所以 'in' 默认 to=360 扫完落回原色、不是 bug；'cycle' 按 speed 度/帧一直转、不停；效果只在有色内容上可见——纯灰、近白的奶油色转 180° 也几乎不变，这是预期、不是失效，小字必须用饱和色（本片用蓝色）才看得出 180° 偏移；除标题、hero 大字、彩虹环、小字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.87.0 发布（hueCycle 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 hero 珊瑚色、环顶红色、小字蓝色、标题与代码行在位 / 30 帧 hero 转紫（扫过约 298°）、环上红色移位 / 55 帧 hero 落回珊瑚色、环转 110° / 80 帧小字转到鲑红（进行中 157.5°）、环转 160° / 120 帧 hero 珊瑚色、环转 240° / 149 帧 hero 珊瑚色、环转 298°、小字橙色站立 180°）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 2.06 与 1.82（H.264 压缩噪声级；30 帧超 100 差值的像素全部落在彩虹环与小字带、是高饱和渐变处的 yuv420p 色度渗色，hero 字带零超标），ffprobe 150 帧 = durationInFrames，整片渲染 12.2 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：85 卡、hueCycle 卡滚入视口后在动（900ms 内 stage 内容变化）、真鼠标 hover 重播 150ms 内 stage 变化、0 控制台报错。研发手记：小字初版是奶油色 #FBF6EC（近白、低饱和），180° 色相偏移在静帧上完全看不出来——色相只在有色内容上可见是原语的诚实限制，不是 bug；小字改蓝色 #3FB6FF 后 80/149 帧重渲确认偏移可见，限制已写入原语注释。',
  },
  {
    id: 'hudtrack',
    title: 'HUD Track — Brackets That Follow',
    blurb: 'Corner brackets + a live label ride two travelling subjects across the frame, then the reticle snaps locked onto the title — the tracking overlay, not the footage, does the following.',
    video: 'videos/hudtrack.mp4',
    tags: ['fx', 'hud', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.88',
    prompt:
`用 motion-primitives 做一条 5 秒的 HUD 跟踪展示片，composition 名 hudtrack，核心只用一个新原语 M.hudTrack。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81、青色 #3FB6FF、薄荷绿 #2FD6A3、琥珀色 #FFB020；画面上方一行大字「HUD TRACK」（64px，800 字重，奶油色）全程在位；一个 36px 珊瑚圆点沿三点路径 [240,300] → [640,260] → [1040,420] 走（M.pathFly，10–55 帧），青色 HUD 框（150×110）以 'track' 模式跟在它身上、标签「SUBJECT 01」带实时 x,y 读数、身后留一条青色虚线轨迹，55 帧后框锁定在终点；一个 40px 薄荷方块沿三点路径 [1040,540] → [640,580] → [240,500] 走（60–100 帧），琥珀色 HUD 框（150×110）以 'track' 模式跟它、标签「TARGET 02」带读数；110–134 帧一个青色 'lock' 模式框（560×110）扣在标题上、标签「TITLE · 640,152 · LOCKED」，角框先闪烁再实线站立；左下角一行等宽小字「M.hudTrack(frame, { pts, label: 'SUBJECT 01' })」（22px，奶油 55% 透明）全程静止。

纪律：框跟的是点、不是画面——主体必须用 M.pathFly 在同一 pts/at/dur 上走，框与点才严丝合缝；'track' 窗口前框不存在、窗口后框锁定在终点不动；'lock' 的闪烁是设计（灭相时角框隐去、只剩淡框与十字准星与标签）、不是丢失；读数报的是路径真值、框带 1px 种子抖动所以框会轻微 hunting；除标题、圆点、方块、三个 HUD 框、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.88.0 发布（hudTrack 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题与两主体在起点、无 HUD、代码行在位 / 30 帧 SUBJECT 01 跟踪中、读数 531,271、虚线轨迹已起 / 55 帧 SUBJECT 01 锁定终点 1040,420、轨迹完整 / 80 帧 TARGET 02 琥珀框跟踪中 637,579、SUBJECT 01 锁定站立 / 120 帧 TITLE 锁定中、角框处在闪烁灭相（只剩淡框、十字准星与 LOCKED 标签）/ 149 帧 TITLE 锁定框实线站立、两轨迹完整）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.76 与 1.86（H.264 压缩噪声级；80 帧超 100 差值的 15 个像素全部落在 TARGET 02 琥珀框/标签带、是高对比边缘的 yuv420p 色度渗色，30 帧零超标），ffprobe 150 帧 = durationInFrames，整片渲染 12.4 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：86 卡、hudTrack 卡滚入视口后在动（真鼠标 hover 重播后 stage 变化）、0 控制台报错。研发手记：demo 卡路径终点初版 470，标签「TRACK 01 · 470,160」在卡边被截成「470,1」——标签从框左起、终点太靠右就会出界，终点改 430 后标签完整；120 帧角框隐去是 lock 闪烁的灭相、不是 bug（149 帧实线站立）；headless shell 的 rAF 只在合成器出帧时推进，无输入时卡片看着像静止、截图或鼠标输入即唤醒——站点卡片的 rAF 循环与其它 85 张卡相同，不是本卡独有的问题。',
  },
  {
    id: 'cursorreveal',
    title: 'Cursor Reveal — Only Where the Cursor Has Been',
    blurb: 'The text is hidden until the brush passes over it — what the cursor has uncovered stays uncovered; the reveal is written by the cursor itself.',
    video: 'videos/cursorreveal.mp4',
    tags: ['fx', 'reveal', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.89',
    prompt:
`用 motion-primitives 做一条 5 秒的逐字揭示展示片，composition 名 cursorreveal，核心只用一个新原语 M.cursorReveal。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81、蓝色 #3FB6FF、薄荷绿 #2FD6A3；画面上方一行大字「CURSOR REVEAL」（64px，800 字重，奶油色）全程在位；中央一个珊瑚色大字「REVEAL」（110px，800 字重，中心 640,300），在 10–55 帧被一支画笔沿五点路径 [380,300] → [520,268] → [640,300] → [760,332] → [900,300] 扫过、r=56，字只在画笔走过的地方出现、走过的地方一直留着，画笔头上画着白色鼠标箭头；下方一行蓝色小字「only where the cursor has been」（32px，500 字重，中心 640,610），在 60–100 帧被画笔沿直线 [400,610] → [560,610] → [720,610] → [880,610] 扫过、r=36，同样只在走过处显现；110–145 帧一个薄荷绿大字「AGAIN」（72px，800 字重，中心 640,470）被画笔沿之字路径 [460,470] → [560,440] → [640,470] → [720,500] → [820,470] 以小画笔 r=24 再揭示一次；左下角一行等宽小字「M.cursorReveal(frame, { pts, r: 48 })」（22px，奶油 55% 透明）全程静止。

纪律：揭示是画笔走过的轨迹、不是从一边推过来的整片——窗口前字完全不可见、窗口后字完整站立；画笔头上的鼠标箭头必须跟画笔走过的轨迹末端严丝合缝；三段揭示的画笔大小各不相同（56 / 36 / 24），不要统一；除标题、三个揭示的字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.89.0 发布（cursorReveal 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题与代码行在位、三字全隐 / 30 帧 REVEAL 揭示过半、画笔在字头 / 55 帧 REVEAL 完整站立 / 80 帧小字揭示过半、画笔在行中 / 120 帧 AGAIN 未现、画笔在之字路径前段（493.9,459.8，与 pathFly 同帧同 pts 算出的头位置逐像素一致）/ 149 帧三字全站立）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.69 与 1.78（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 11.5 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：87 卡、cursorReveal 卡真鼠标 hover 后 stage 变化且含 mask + 箭头、0 控制台报错。研发手记：headless shell 的 rAF 只在合成器出帧时推进，无输入时卡片看着像静止、真鼠标移入即唤醒——站点卡片的 rAF 循环与其它 86 张卡相同，不是本卡独有的问题。',
  },
  {
    id: 'pixelate',
    title: 'Pixelate — Chunky Pixels, Then Sharp',
    blurb: 'The word arrives as abstract blocks and refines to sharp type — the retro pixelation resolve, then one word pixelates back out to blocks.',
    video: 'videos/pixelate.mp4',
    tags: ['fx', 'reveal', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.90',
    prompt:
`用 motion-primitives 做一条 5 秒的像素化解像展示片，composition 名 pixelate，核心只用一个新原语 M.pixelate。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81、蓝色 #3FB6FF、薄荷绿 #2FD6A3；画面上方一行大字「PIXELATE」（64px，800 字重，奶油色）全程在位；中央一个珊瑚色大字「PIXEL」（110px，800 字重，中心 640,300），在 10–55 帧从 32px 方块像素化解像到清晰锐利；下方一行蓝色小字「chunky pixels, then sharp」（32px，500 字重，中心 640,610），在 60–100 帧从 24px 方块像素化解像到清晰；110–145 帧一个薄荷绿大字「SHARP」（72px，800 字重，中心 640,470）以 'out' 模式从清晰反向像素化到 20px 方块、收尾停在一团像素块上；左下角一行等宽小字「M.pixelate(frame, { mode: 'in', size: 24 })」（22px，奶油 55% 透明）全程静止。

纪律：'in' 是方块像素化解像、不是淡入——窗口前字已经是满格像素块、窗口后字完整锐利；'out' 是清晰反向像素化、窗口后字停在像素块上；像素格按整像素逐帧收细、收细过程有可见台阶；除标题、三个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.90.0 发布（pixelate 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题与代码行在位、三字全是像素块 / 10 帧 PIXEL 为 32px 抽象色块、SHARP 清晰、副行 4 个蓝块 / 30 帧 PIXEL 约 6px 方块字正在解像 / 55 帧 PIXEL 完整锐利站立 / 80 帧副行约 4px 方块字正在解像 / 120 帧 SHARP 正在像素化 / 149 帧 SHARP 停在 20px 像素块上）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.82 与 1.86（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 53.7 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：88 卡、pixelate 卡真鼠标 hover 后 stage 变化（2577 变化像素、均值通道差 1.99）、0 控制台报错。研发手记：收尾 SHARP 的「out」尺寸初版 28——静帧上只剩两根色条（28px 格采样点打中笔画太少），改 20 后收尾是一团可辨的像素块；细笔画在大格下会掉格是这个滤镜的固有行为、不是 bug（32px 下单词本就是抽象色块，16px 才是可读的方块字——研发 spike 实测 32/24/16/8/4 五档）；headless shell 的 rAF 只在合成器出帧时推进，无输入时卡片看着像静止、真鼠标移入即唤醒——站点卡片的 rAF 循环与其它 87 张卡相同，不是本卡独有的问题。',
  },
  {
    id: 'pillslide',
    title: 'Pill Slide — Two Springs, One Pill',
    blurb: 'A tab pill slides between slots and stretches mid-hop — its leading edge rides a fast spring, its trailing edge a slow one — then snaps back to its rest width as it lands.',
    video: 'videos/pillslide.mp4',
    tags: ['ui', 'spring', 'interface', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.91',
    prompt:
`用 motion-primitives 做一条 5 秒的双弹簧标签药丸滑动展示片，composition 名 pillslide，核心只用一个新原语 M.pillSlide。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、蓝色 #3FB6FF、薄荷绿 #2FD6A3；画面上方一行大字「PILL SLIDE」（64px，800 字重，奶油色）全程在位；中央一条圆角标签栏（900×96，中心 640,300，奶油 7% 透明底、48px 圆角），三个标签 Overview / Analytics / Reports（28px，500 字重，奶油色）分别居中在 x=415 / 640 / 865；一个蓝色药丸（#3FB6FF、静止宽 170、高 64、全圆角）在栏内滑动：10–40 帧从 Overview 滑到 Analytics，55–85 帧从 Analytics 滑到 Reports，100–130 帧从 Reports 长距离滑回 Overview；下方一行薄荷绿小字「two springs, not one — the pill stretches mid-hop」（32px，500 字重，中心 640,470）全程在位；左下角一行等宽小字「M.pillSlide(frame, { x0, x1, omegaF: 19, omegaB: 11 })」（22px，奶油 55% 透明）全程静止。

纪律：药丸不是刚性平移——滑动时药丸必须拉长（前缘弹簧 ω₀=19、后缘弹簧 ω₀=11，拉伸峰值在起跳后第 4 帧、约 0.36 倍行程，落地前收回静止宽度）；每段滑动窗口 30 帧、窗口结束时药丸精确停在目标标签中心、静止宽度 170；回程是 450px 长跳、拉伸最夸张；除标题、标签栏、药丸、副行、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.91.0 发布（pillSlide 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧药丸静止在 Overview 上 / 14 帧药丸拉长横跨 Overview→Analytics / 40 帧药丸静止在 Analytics 上 / 104 帧回程长跳拉伸峰值约 333px 宽、横跨两个标签 / 115 帧回程已近收敛 / 149 帧药丸静止回 Overview、与 0 帧逐字节相同）通过；成片 mp4 抽帧（14 / 104 帧）与静帧像素比对均值通道差均为 1.92（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 10.2 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：89 卡、pillSlide 卡真鼠标 hover 后 stage 变化（1975 变化像素、均值通道差 3.45）、0 控制台报错。研发手记：默认参数来自研发 spike（node 闭式阻尼弹簧响应）：ωF 19 / ωB 11 / ζ 0.7 时拉伸峰值 0.36 倍行程在第 4 帧、双缘 16 帧内收敛到 1% 以内；站点验证初版两次 0 变化像素是量测假象——卡片在折叠线下时 runner 暂停、且 page.screenshot 的 clip 是文档坐标而非视口坐标，改用 element.screenshot + 滚入视口后再真鼠标 hover 即测到变化，不是卡片本身的问题。',
  },
  {
    id: 'bend',
    title: 'Bend — Smile or Frown',
    blurb: 'The whole picture curves into a parabolic arc — the hero word smiles, the sub-line frowns, and the title unbends back to flat.',
    video: 'videos/bend.mp4',
    tags: ['fx', 'displacement', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.92',
    prompt:
`用 motion-primitives 做一条 5 秒的弧形弯曲展示片，composition 名 bend，核心只用一个新原语 M.bend。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81；画面上方一行大字「BEND」（64px，800 字重，奶油色，中心 640,164）全程在位；中央一个珊瑚色大字「BEND」（120px，800 字重，中心 640,330），在 10–55 帧以 amp 40 弯入——两端向上抬起成一个笑脸弧；下方一行奶油小字「a smile, or a frown」（36px，500 字重，中心 640,500），在 60–100 帧以 amp -32 弯入——两端向下垂成一个愁脸弧；110–150 帧标题以 axis 'y'、amp 24 的 'out' 模式从侧向弯曲中展平回直；左下角一行等宽小字「M.bend(frame, { axis: 'x', amp: 24 })」（22px，奶油 55% 透明）全程静止。

纪律：弯曲是整幅画面的抛物线位移、不是字母逐个旋转——弯曲只作用在元素自身的包围盒上（hero 包围盒 x=473 y=246 w=337 h=176；副行 x=473 y=450 w=333 h=106；标题 x=517 y=142 w=231 h=46），不要用整幅画面做弯曲区域（抛物线在中心是平的，整幅区域下居中的字几乎看不出弯曲）；正 amp 两端上抬（笑脸）、负 amp 两端下垂（愁脸），不要写反；标题必须用绝对定位的 div，不要用 inset:0 的 flex 居中（flex 会按包围盒排版、字会落在区域外被裁掉）；三段弯曲的 amp 各不相同（40 / -32 / 24），不要统一；除标题、两个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.92.0 发布（bend 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题侧向弯曲站立（最左墨点 x 538，展平后 x 556）、hero 与副行平直、代码行在位 / 30 帧 hero 弯曲过半 / 55 帧 hero 完全弯成笑脸弧（两端三分区质心上抬约 16px、中间约 2px，峰值约 22px）/ 80 帧副行愁脸弧初现 / 100 帧副行完全垂下（两端三分区质心下沉约 12px）/ 130 帧标题展平过半 / 149 帧标题完全展平、hero 笑脸弧与副行愁脸弧站立）通过；成片 mp4 抽帧（55 / 100 帧）与静帧像素比对均值通道差 1.78 与 1.74（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 14.0 秒。渲染门说明：本地 /opt/meta-chromium 因 Hatch WebGL 策略无法启动，本轮沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：90 卡、bend 卡 DOM 探针证实循环在走（滚入视口 2 秒后 stage 含 feDisplacementMap、scale 28.72；hover 后回 0 帧、再 2 秒 scale 28.41）、两次 stage 截图均值通道差 2.18、1534 变化像素、0 控制台报错。研发手记：本轮静帧门连抓两个真问题——①整幅区域下 hero 在 amount 1 时看似未弯（抛物线中心平坦、居中字只跨 u≈0.32–0.68），改按 frame-0 墨点包围盒量出紧贴区域才读出弧线；②标题初版用 inset:0 flex 居中、在紧贴区域里排版错位被 overflow 裁掉整段丢失，改绝对定位 div 后复现；③符号：正 amp 两端上抬是实测（feDisplacementMap 在 +scale·(C−0.5) 处采样、图谱正瓣把内容拉向 −y），文档写的是实测视觉方向、不是场符号；④量测教训：第一版 PNG 包围盒脚本没解行滤镜（filter 1/2/4）读出的是垃圾值，须先正确 unfilter 再量墨点；站点验证初版两次截图 0 变化像素是取样时相撞上循环的平直段（hover 回放起点前后），不是卡片不动——DOM 探针（scale 在变）+ 换时相重测（1534 变化像素）才定论。',
  },
  {
    id: 'letter-squash',
    title: 'Letter Squash — Every Letter Flexes',
    blurb: 'Each glyph squashes and stretches in opposition as a travelling wave passes — the hero word flexes, the sub-line rides a gentler wave, and the title squashes horizontally instead.',
    video: 'videos/letter-squash.mp4',
    tags: ['text', 'kinetic type', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.93',
    prompt:
`用 motion-primitives 做一条 5 秒的逐字挤压拉伸展示片，composition 名 letter-squash，核心只用一个新原语 M.letterSquash。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81；画面上方一行大字「SQUASH」（64px，800 字重，奶油色，中心 640,164），以 axis 'x'、amp 0.2、wl 5、speed 0.08、gap 8 全程横向挤压波动；中央一个珊瑚色大字「SQUASH」（120px，800 字重，中心 640,330），以 amp 0.35、wl 4、speed 0.12、gap 16 全程纵向挤压波动——行波逐字经过，每个字母纵向压扁时横向变宽、纵向拉长时横向变窄，体积守恒（sx·sy = 1）；下方一行奶油小字「every letter flexes」（36px，500 字重，中心 640,500），以 amp 0.2、wl 6、speed 0.1、gap 4 全程轻柔波动；左下角一行等宽小字「M.letterSquash(frame, { amp: 0.3, wl: 4 })」（22px，奶油 55% 透明）全程静止。

纪律：挤压拉伸是逐个字母的 scale 变化、不是整词变形——字母纵向挤压时以字框底部为支点（transform-origin 50% 100%，在基线下方——基线会随挤压轻微漂移，amp 0.35 / 120px 时约 ±14px，压扁的字母整体下沉一点、拉长的字母整体上抬一点，是弹跳感不是钉死在基线上）；字母之间必须留 gap（≈字号×0.12），压扁的字母会宽到 1/(1−amp) 倍字宽、没有间距会撞上邻居；三段波动的 amp / wl / speed 各不相同（0.2/5/0.08、0.35/4/0.12、0.2/6/0.1），不要统一；除标题、两个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.93.0 发布（letterSquash 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧：Q 拉长（墨顶 y 246）、A 压扁（墨顶 y 332）、U 与两端 S 静止（墨顶 y 291）；13 帧：行波右移一格——U 拉长（墨顶 y 248）、A 回到静止（墨顶 y 291）、S 压扁（墨顶 y 332）、Q 回到静止；26 帧：A 拉长（高 117）——逐列墨顶剖面证实行波在走，三档墨顶 247 / 291 / 332 对应拉长 / 静止 / 压扁）通过；成片 mp4 抽帧（0 / 13 帧）与静帧像素比对均值通道差 1.81 与 1.82（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 17.7 秒。渲染门说明：沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过。研发手记：本轮静帧门抓到一个真问题——首版 hero 在 amp 0.35 下压扁的 A（sx≈1.54）撞上两侧邻居，补了 `gap` 参数（letter-spacing，≈字号×0.12）后字母不再重叠；量测教训：80px 等宽分带与字母实际位置错位（Q 字宽超预期、墨迹跨带），首版分带高度读数把 Q 的墨顶算到 S 头上，改逐列墨顶剖面后三档读数才干净。',
  },
  {
    id: 'thread-pull',
    title: 'Thread Pull — A Thread Pulls the Word',
    blurb: 'One golden thread stitches the word into being — its glowing head leads, the finished letters trail behind it — then the title retracts at the close.',
    video: 'videos/thread-pull.mp4',
    tags: ['text', 'kinetic type', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.94',
    prompt:
`用 motion-primitives 做一条 5 秒的金线穿字展示片，composition 名 thread-pull，核心只用一个新原语 M.threadPull。\n\n规格：1280×720，30fps，150 帧，无声，全程硬切。紫底 #4A2B6B、奶油字 #FBF6EC、金线 #E8B84B；画面上方一行小字「threadPull」（40px，500 字重，奶油色，中心 640,150），110–150 帧以 'out' 模式收线退场——字母按反序逐个消失、线头向左退回起点；中央一个大字「elise」（150px，500 字重，奶油色，中心 640,340），10–55 帧以 'in' 模式由金线逐字穿出——线头在前、字母跟在后面逐个淡入；下方一行奶油小字「a thread pulls the word」（40px，500 字重，中心 640,520），60–100 帧以 'in' 模式穿入；左下角一行等宽小字「M.threadPull(frame, { mode: 'in' })」（22px，奶油 55% 透明）全程静止。\n\n纪律：线是穿过字母中部的缝合线、不是沿字形笔画的描摹——字母在中线上下起伏（flow 波幅）、线在字母之间向下 dip 成针脚，字母只在头经过左缘后才淡入（0.8→1  scale、上浮 8px）；'out' 模式是 'in' 的精确反向（先满后收），不要另写退场；三段的 at / dur / mode 各不相同（10/45/in、60/40/in、110/40/out），不要统一；本机无手写体字体时字母以系统回退衬线渲染——机制（线穿字、头领先、字母跟随）不变，不要为字体另换字号；除标题、两个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。\n`,
    notes: '回填条目：成片随 v0.94.0 发布（threadPull 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（30 帧：hero「elise」e/l/i/s 已稳、末尾 e 透明度 0.812（node 实测）、线头在 x 774 处正穿末尾 e、针脚 dip 可见 / 80 帧：hero 完成、副行穿到一半（「a thread pulls the wo」，线头在 o 上）/ 130 帧：标题收线中、只剩 t、线头向左退 / 149 帧：标题消失、只剩线头停在起点 x 508–520）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.77 与 1.84（H.264 压缩噪声级；超 100 差值像素 2 与 7 个、为金色线头边缘的压缩振铃），ffprobe 150 帧 = durationInFrames，整片渲染 10.9 秒。渲染门说明：沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：92 卡、threadPull 卡 demo-91、DOM 探针证实循环在走（滚入视口 2 秒后 dashoffset 0.0→216.0）、两次 stage 截图均值通道差 1.44、1369 变化像素、0 控制台报错。研发手记：本轮静帧门抓到一个真问题——线头 dash 初版用 px 单位，d 的 toFixed(1) 舍入让路径真长比 dash 长一点、149 帧标题尾点剩一个 2px 金色残点，改 `pathLength="1000"`（dash 按真实路径长度归一化）后重渲 149 帧、残点消失（金色只剩线头 x 508–520）。',
  },
  {
    id: 'particle-assemble',
    title: 'Particle Assemble — A Swarm Becomes a Word',
    blurb: 'Hundreds of particles flow in from a scatter and land dot by dot into the letterforms — the word condenses out of a swarm, then the title disperses back to scatter at the close.',
    video: 'videos/particle-assemble.mp4',
    tags: ['text', 'particles', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.95',
    prompt:
`用 motion-primitives 做一条 5 秒的粒子凝聚展示片，composition 名 particle-assemble，核心只用一个新原语 M.particleAssemble。\n\n规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118；画面上方一行小字「particleAssemble」（40px，500 字重，珍珠白 #F2EDE4，中心 640,150），110–150 帧以 'out' 模式散开退场——字母点阵先满后散、粒子向四周飞回散点；中央一个大字「ASSEMBLE」（130px，800 字重，中心 640,330），10–70 帧以 'in' 模式由粒子流凝聚——数百粒子从极坐标散点飞入、逐个落进字形点阵（珍珠白 / 金 #E8B84B / 蓝 #3FB6FF / 珊瑚 #FF8A7A 四色，n 320、spread 420）；下方一行金色小字「a swarm becomes a word」（36px，500 字重，中心 640,520），70–110 帧以方形粒子 'in' 模式凝聚（n 140、spread 300）；左下角一行等宽小字「M.particleAssemble(frame, { mode: 'in' })」（22px，珍珠白 55% 透明）全程静止。\n\n纪律：粒子是两层交接——飞行层不裁剪（ swarm 在空中可见）、落定层是字形 mask 裁剪的点阵（只有落在字母墨迹里的点才显示），每颗粒子在落地前四分之一程内交叉淡入淡出；方形/菱形粒子的半边要取圆点半径的 0.75 倍（方形整边 2r 会铺满平面、读成实心字）；'out' 模式是 'in' 的精确反向（先满后散），不要另写退场；三段的 at / dur / mode / n / shape 各不相同（110/40/out/220、10/60/in/320/dot、70/40/in/140/square），不要统一；小字号标题要给足 n（40px 字、220 粒才够 4 行点阵，90 粒只有 2 行、读成条码）；除标题、两个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。\n`,
    notes: '回填条目：成片随 v0.95.0 发布（particleAssemble 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（12 帧：散点刚起、只见零星粒子淡入 / 30 帧：粒子流向字形收拢、ASSEMBLE 已见轮廓 / 55 帧：hero 读得出、仍有粒子在途 / 80 帧：hero 完成、副行方形粒子正飞入、标题为点阵字 / 130 帧：标题化作白点向上散开、hero 完成、副行落定 / 149 帧：hero 完成、副行方形点阵落定、标题只剩 2 个 3%–7% 透明度的尾点）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.67 与 1.25（H.264 压缩噪声级；超 100 差值像素 372 与 0 个、372 个全聚在顶部标题区、为密集小白点的压缩振铃，hero 区零超限），ffprobe 150 帧 = durationInFrames，整片渲染 17.7 秒。渲染门说明：沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：93 卡、particleAssemble 卡 demo-92、DOM 探针证实循环在走（滚入视口 1.2 秒后圆点 126→219、副行窗口内 rect 72 个含方形粒子）、两次 stage 截图均值通道差 3.75、2048 变化像素、0 控制台报错。研发手记：本轮静帧门抓到一个真问题——方形粒子初版用圆点半径，整边 2r 几乎铺满平面、副行读成实心金字，方形/菱形改 0.75r 后网格间隙可见、副行恢复点阵读法；小字号标题初版 n 90 只有 2 行点阵、读成条码，n 提到 220 后 4 行点阵、标题恢复半调读法。',
  },
  {
    id: 'border-beam',
    title: 'Border Beam — A Beam Orbits the Border',
    blurb: 'A luminous gradient segment orbits a rounded-rect border — the "Thinking..." hero pill wears a continuously travelling multicolor beam, the Subscribe pill fades its beam in, and the title pill\'s beam fades out at the close.',
    video: 'videos/border-beam.mp4',
    tags: ['fx', 'border', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.96',
    prompt:
`用 motion-primitives 做一条 5 秒的光束绕边展示片，composition 名 border-beam，核心只用一个新原语 M.borderBeam。\n\n规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、药丸底 #211D2B、珍珠白字 #F2EDE4；画面上方一个圆角药丸（440×64，圆角 32，中心 640,150），内写「borderBeam」（40px，500 字重，珍珠白），其光束以 'out' 模式 110–150 帧淡出（珍珠白 / 金 #E8B84B 双色、border 2、speed 2）；中央一个大药丸（600×120，圆角 60，中心 640,340），内写「Thinking...」（54px，600 字重，珍珠白），其光束全程以 'orbit' 模式绕行（蓝 #3FB6FF / 紫 #B388FF / 珊瑚 #FF8A7A 三色、border 3、speed 2，每 180 帧绕一圈）；下方一个小药丸（400×72，圆角 36，中心 640,506），内写「Subscribe」（36px，600 字重，珍珠白），其光束以 'in' 模式 60–100 帧淡入（金 / 珊瑚双色、border 2、speed 2）；左下角一行等宽小字「M.borderBeam(frame, { mode: 'orbit' })」（22px，珍珠白 55% 透明）全程静止。\n\n纪律：光束是 conic-gradient 遮罩出的边框环（mask-composite exclude 只留 padding 环可见），不是 border 属性画的线——光束只走边框，药丸底与文字本身不动；光束段跨 [ang, ang+trail]、亮头在前缘附近、尾部渐隐（trail 默认 90°），不要画成整圈亮边；三段的 at / dur / mode / 颜色各不相同（110/40/out/珍珠白金、orbit/蓝紫珊瑚、60/40/in/金珊瑚），不要统一；辉光层是同一渐变的模糊副本（默认 glow 开、blur 12、透明度 0.55），不要另画光晕；除三个药丸、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。\n`,
    notes: '回填条目：成片随 v0.96.0 发布（borderBeam 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧：hero 光束在顶部、标题光束在右上角、Subscribe 无光束（in 从 60 帧起）/ 30 帧：hero 光束在右上、蓝头紫珊瑚尾、标题光束在右缘 / 75 帧：hero 光束在底部、标题光束只剩底部一小段金色 / 130 帧：hero 光束在左侧、Subscribe 光束完全淡入（金头在左上）、标题光束几近消失（out 窗口 110–150、透明度约 0.125））通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.14 与 1.13（H.264 压缩噪声级；超 100 差值像素均为 0），ffprobe 150 帧 = durationInFrames，整片渲染 12.4 秒。渲染门说明：沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：94 卡、borderBeam 卡 demo-93、DOM 探针证实循环在走（滚入视口后 conic-gradient 角度 26°→36°）、两次视口截图均值通道差 47.98（视口内多张卡同时在动）、0 控制台报错。研发手记：本轮静帧门之前抓到一个真问题——演示卡初版给 borderBeam 同时传了药丸矩形与 `w:560, h:260`（舞台尺寸），对象字面量后 key 覆盖前 key、光束按 560×260 渲染而不是描着药丸走；borderBeam 的 w/h 就是区域本身、永远不传舞台尺寸，修后复核卡内光束贴合药丸边缘。',
  },
  {
    id: 'swipe-cover',
    title: 'Swipe Cover — One Band, Two Scenes',
    blurb: 'A solid band sweeps across the frame, covering scene A and revealing scene B behind it — the hero word SWIPE is covered rightward by a pearl band into teal COVER, a gold stripe sweeps back leftward to STRIPE, and the stage closes downward onto the title.',
    video: 'videos/swipe-cover.mp4',
    tags: ['transition', 'swipe', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.97',
    prompt:
`用 motion-primitives 做一条 5 秒的划动遮罩转场展示片，composition 名 swipe-cover，核心只用一个新原语 M.swipeCover。\n\n规格：1280×720，30fps，150 帧，无声，全程硬切。四个整幅场景：A 梅子色底 #241A2E、珊瑚字「SWIPE」（150px，800 字重）+ 副文案「a band covers the scene」（30px，珍珠白）；B 深青底 #12262B、蓝字「COVER」（150px，800 字重）+ 副文案「and the next one arrives」；C 深底 #141118、珍珠白字「STRIPE」（120px，800 字重）+ 副文案「a stripe lets both scenes show」；D 深底 #141118、珍珠白标题「swipeCover」（64px，800 字重）+ 副文案「one band, two scenes」。每场景左下角同一行等宽小字「M.swipeCover(frame, { htmlA, htmlB })」（22px，珍珠白 55% 透明），代码行属于场景本身、随场景一起划走。\n\n三段转场：10–55 帧（at 10、dur 45）珍珠白实带向右划、默认 band（整幅宽）盖住 A 露出 B；60–100 帧（at 60、dur 40）金 #E8B84B 带宽 640 向左划回、条带形态、两侧场景同时可见；110–150 帧（at 110、dur 40）珍珠白带向下划、整幅盖住收束到标题场景 D。\n\n纪律：转场是 clip-path 裁剪的两个整幅场景层 + 一条实色带 div，不是遮罩扫过单一内容——带子盖住旧场景的同时新场景已在带后等着，画面任何一帧都不半空；band 默认等于舞台宽/高、中点恰好整幅盖住（45 帧窗口的中点落在 32 与 33 帧之间，单帧看不到整幅纯色是正常的）；条带版 band 640 时中点带子在 x 320–960，两侧场景各露约三分之一；三段的 dir / band / color 各不相同（right/整幅/珍珠白、left/640/金、down/整幅/珍珠白），不要统一；带色必须与两侧场景都对比强烈，中点不能读成空；后两段调用在帧门内才参与合成（swipeCover 在窗口外返回 htmlA、不加帧门会盖住前一段的画面）；除四个场景、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。\n`,
    notes: '回填条目：成片随 v0.97.0 发布（swipeCover 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（像素实测：0 帧珊瑚 SWIPE 在梅子色底、字母 x 428–866 / 32 帧珍珠带到 x 1196、右侧剩 83px 梅子色（cubicInOut(22/45)≈0.467、带缘 1196.3——整幅盖住的精确中点在 32 与 33 帧之间）/ 80 帧金带恰在 x 320–959、左侧深青 COVER、右侧深底 STRIPE / 130 帧整幅珍珠色（纵向中点恰好落在整数帧）/ 149 帧落点标题场景「swipeCover」+「one band, two scenes」+ 代码行）通过；成片 mp4 抽帧（30 / 80 帧）与静帧像素比对均值通道差 1.47 与 0.69（H.264 压缩噪声级；超 100 差值像素均为 0），ffprobe 150 帧 = durationInFrames，整片渲染 11.0 秒。渲染门说明：沿用仓库 CI 同款 npx @puppeteer/browsers 装的 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：95 卡、swipeCover 卡 demo-94、DOM 探针证实循环在走（hover 重播后珍珠带左缘 -307.6→235.9→514.4 单调右行）、两次视口截图均值通道差 53.59（视口内多张卡同时在动）、0 控制台报错。研发手记：本轮验证门之前抓到两个真问题——默认 Chrome（/opt/meta-chromium/chrome）被本机 Hatch WebGL 域策略挡住启动，渲染与站点检查须用 CHROME_PATH 指向仓库 CI 同款 chrome-headless-shell；headless shell 下 rAF 只随 CDP 驱动零星推进，卡片循环探针须用新 headless + hover 重播才能采到连续的带位，否则会误判卡片静止。',
  },
  {
    id: 'mesh-warp',
    title: 'Mesh Warp — Elastic, Not Lumpy',
    blurb: 'A lattice of control points bends the picture elastically — the hero word warps in on a 5×4 grid, the sub-line keeps jelly-wobbling, and the title unwarps back to flat.',
    video: 'videos/mesh-warp.mp4',
    tags: ['fx', 'displacement', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.98',
    prompt:
`用 motion-primitives 做一条 5 秒的网格晶格变形展示片，composition 名 mesh-warp，核心只用一个新原语 M.meshWarp。

规格：1280×720，30fps，150 帧，无声，全程硬切。深墨底 #26221F、奶油字 #FBF6EC、珊瑚色 #FF6B81；画面上方一行大字「MESH」（64px，800 字重，奶油色，中心 640,164），开场即以 cols 4、rows 3、amp 20、seed 7 的晶格变形站立，110–150 帧 'out' 模式展平回直；中央一个珊瑚色大字「MESH」（120px，800 字重，中心 640,330），10–55 帧以 cols 5、rows 4、amp 36、seed 3 弯入成弹性波浪字；下方一行奶油小字「elastic, not lumpy」（36px，500 字重，中心 640,500），60–100 帧以 cols 6、rows 3、amp 18、seed 5、wobble 0.7、speed 0.1 弯入、之后每个控制点按各自相位持续果冻呼吸；左下角一行等宽小字「M.meshWarp(frame, { cols: 5, rows: 4, amp: 36 })」（22px，奶油 55% 透明）全程静止。

纪律：变形是整幅画面的晶格位移场、不是字母逐个旋转——控制点之间用 smoothstep 插值（双线性会在晶格线上出折痕），边界点钉住、内部点 hash 种子散布 ±amp；变形只作用在元素自身的包围盒上（hero x=425 y=238 w=430 h=186；副行 x=445 y=448 w=390 h=106；标题 x=510 y=122 w=260 h=86，四边各扩 amp 让边缘衰减在墨迹上保持为 1、变形的笔画不被裁），不要用整幅画面做变形区域（字会落在两个控制点之间、几乎看不出弯）；标题必须用绝对定位的 div，不要用 inset:0 的 flex 居中；三段的 cols / rows / amp / seed 各不相同，不要统一；除标题、两个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.98.0 发布（meshWarp 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧标题晶格变形站立、hero 与副行平直、代码行在位 / 55 帧 hero 完全弹性变形、字母可读 / 100 帧副行 wobble 果冻呼吸中 / 149 帧标题完全展平、hero 变形与副行呼吸站立）通过；晶格密度 spike（同字同 seed 同 amp 36 静帧对照：3×3 只有一个温和隆起、8×6 字母不可读、5×4 弹性且可读——默认值由此定）；成片 mp4 抽帧（55 / 100 帧）与静帧像素比对均值通道差 1.79 与 1.76（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 13.7 秒。渲染门说明：沿用仓库 CI 同款 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：96 卡、meshWarp 卡 demo-56、hover 重播后 DOM 探针 scale 序列 无→20.61→26.26→26.28+8.43（两段变形先后进入）、0 控制台报错。研发手记：gen-api-doc 有分组守卫、新原语必须先登记进 scripts/gen-api-doc.mjs 的分组表否则生成直接报错退出（本轮实测抓到）；站点探针第一版祖先爬 6 层爬过头、截到整幅网格图且 scale 读数恒定，改按 .demo 卡 + #demo-<i> stage 精确定位后读数才动——量测先定位对元素、再谈数值。',
  },
  {
    id: 'dot-fill',
    title: 'Dot Fill — The Light Fills Each Letter',
    blurb: 'The word stands in outline while a glowing dot walks a dotted arc above it — each letter fills solid as the light passes, the sub-line fills the same way smaller, and the title drains back to outline at the close.',
    video: 'videos/dot-fill.mp4',
    tags: ['text', 'kinetic type', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.99',
    prompt:
`用 motion-primitives 做一条 5 秒的光点填字展示片，composition 名 dot-fill，核心只用一个新原语 M.dotFill。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC、金点 #FFC53D、珊瑚副行 #FF8A7A；画面上方一行小字「dotFill」（56px，800 字重，奶油色，中心 640,140，arc 62），开场实心站立，110–150 帧以 'out' 模式排空——金点沿弧向左走回、字母从右到左逐个退回描边；中央一个大字「MOTION」（150px，800 字重，奶油色，中心 640,370，arc 70），开场是描边字，10–70 帧以 'in' 模式填充——金点沿上方点线弧自左向右走、经过每个字母中心后该字母在 9 帧内填实；下方一行珊瑚小字「the light fills each letter」（40px，500 字重，gap -6，中心 640,560，arc 44），70–110 帧以 'in' 模式同样填充；左下角一行等宽小字「M.dotFill(frame, { text: 'MOTION', mode: 'in' })」（22px，奶油 55% 透明）全程静止。

纪律：字母从第一帧起就以描边站立（-webkit-text-stroke + 透明填充），实心层在描边层之上按填充量淡入——不是遮罩揭开隐藏内容，也不是逐字入场；填充时刻由光点实际位置决定（光点 x 越过字母槽中心才开始填，9 帧填满、带轻微 scale 落定），不要用固定 stagger 代替；弧是点线、走过的部分以金色实线点亮，光点带光晕；'out' 模式是 'in' 的精确反向（先满后排、从右往左），不要另写退场；三段的 at / dur / mode / arc 各不相同（110/40/out/62、10/60/in/70、70/40/in/44），不要统一；小写行要给负 gap（字母槽是等宽的，小写字形窄、不收紧会散）；除标题、两个字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.99.0 发布（dotFill 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧：MOTION 描边站立、标题实心、副行珊瑚描边、三颗金点停在弧端 / 40 帧：MO 实心、T 半填（node 实测不透明度 [1, 0.952, 0.443]）、ION 描边、金点在弧顶 x 640 / 95 帧：hero 实心、副行填到 letter 前 / 149 帧：标题排空回描边、hero 与副行实心）通过；成片 mp4 抽帧（40 / 95 帧）与静帧像素比对均值通道差 1.28 与 1.27（H.264 压缩噪声级；两帧零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 11.2 秒。渲染门说明：沿用仓库 CI 同款 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：97 卡、dotFill 卡 demo-96、hover 重播后 DOM 探针金点 cx 138.9→421.1、实心字母数 0→16、0 控制台报错。研发手记：填充时刻不用 stagger 猜——在窗口内二分查找光点 x 越过字母槽中心的帧，填充因此严格跟随光点的缓动位置；弧太短够不到的字母保持描边（单测覆盖），不会凭空填满。',
  },
  {
    id: 'flame',
    title: 'Flame — Fire From Bobbing Bars',
    blurb: 'Abstract fire built from bobbing bars — rounded rectangles of hash-varied heights stand on a baseline, tallest and hottest at the centre, embers rising; two blue side flames ignite, then the hero dies down while they keep burning.',
    video: 'videos/flame.mp4',
    tags: ['fx', 'fire', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.100',
    prompt:
`用 motion-primitives 做一条 5 秒的条形火焰展示片，composition 名 flame，核心只用一个新原语 M.flame。

规格：1280×720，30fps，150 帧，无声，全程硬切。深紫底 #1D1024、奶油字 #FBF6EC；画面上方一行小字「flame」（56px，800 字重，奶油色，居中，top 56）全程静止；中央一团主火焰（基线中心 640,612，宽 520、高 340、cols 30、seed 7，默认热力色板深红→橙→琥珀→金→奶白），10–55 帧以 'in' 模式长起来、之后持续燃烧，118–148 帧切 'out' 模式熄灭；左右各一团蓝色小火焰（基线中心 238,612 与 1042,612，宽 190、高 168、cols 16、seed 21 与 33、蓝色色板 ['#1D4ED8','#2563EB','#38BDF8','#BAE6FD','#FFFFFF']、sparks 14），分别在 62 帧与 74 帧以 'in' 模式点燃（dur 34）、之后一直烧到结尾；左下角一行等宽小字「M.flame(frame, { cols: 30, mode: 'in' })」（22px，奶油 55% 透明）全程静止。

纪律：火焰是圆角矩形条的构造、不是粒子云也不是辉光贴图——每根条站在基线上、高度由中心峰值 profile × hash 因子决定、各自相位上下 bobbing 并带轻微倾斜，前面一层更矮更白的芯层，余烬火星从火体上方升起消散，背后一层径向热辉光；颜色按热度取色（中心最白、边缘深红），不要给每根条随机上色；主火焰的 'in' 与 'out' 是同一个原语的两个 mode、按帧门切换（118 帧前 'in'、之后 'out'），不要另写退场；三团火焰的 seed / at / 尺寸各不相同，不要统一；除标题、三团火焰、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.100.0 发布（flame 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与代码行 / 55 帧主火焰燃烧、余烬升起 / 100 帧主火焰 + 两团蓝焰 / 149 帧主火焰熄灭、蓝焰仍烧）通过；首版静帧偏音频均衡器感（条太细、高度方差太尖），条宽放宽到 0.84 槽宽、hash 方差收窄、加倾斜后才读作火。node 实测：at 前 0 根条、全长 47 根（30 本体 + 17 芯层）、中心条 355.8px vs 边缘 88.3/125.6px（height 340）、五色热力墨齐全、80 帧 26 颗余烬。成片 mp4 抽帧（55 / 100 帧）与静帧像素比对均值通道差 1.22 与 1.41（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 22.9 秒。渲染门说明：沿用仓库 CI 同款 chrome-headless-shell（linux-157.0.8103.38）渲染通过，站点演示卡也在同一浏览器里验证：98 卡、flame 卡 demo-97、hover 重播后 DOM 探针 rect 数 0→37（主火焰）→81（三团齐燃）→44（主火焰熄灭中）→0（循环重启）、0 控制台报错。研发手记：headless shell 下 rAF 只随 CDP 驱动零星推进，探针须截图驱动 + 连续采样，只等时间会读到冻结帧误判静止。',
  },
  {
    id: 'fold-plane',
    title: 'Fold Plane — Paper Fan Accordion',
    blurb: 'A coral FOLD panel folds like a paper fan — six horizontal strips hinged alternately in perspective with alternate shading — while a teal sub-panel stands folded on the vertical axis breathing, then the hero unfolds flat.',
    video: 'videos/fold-plane.mp4',
    tags: ['fx', 'fold', '3d', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.101',
    prompt:
`用 motion-primitives 做一条 5 秒的透视折叠展示片，composition 名 fold-plane，核心只用一个新原语 M.foldPlane。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「foldPlane」（56px，800 字重，奶油色，居中，top 48）全程静止；中央一块珊瑚面板（x 140、y 190、宽 1000、高 300，底 #F4604E，奶油大字「FOLD」190px 居中），10–55 帧以 'in' 模式折起来（folds 6、angle 42，横向条带交替铰链、交替明暗），110–150 帧切 'out' 模式展开回平；下方一块青色小面板（x 340、y 530、宽 600、高 104，底 #1F8A8C，奶油字「paper fan」52px），以 'sustain' 模式全程站立折叠（axis 'y' 竖向条带、folds 10、angle 32、perspective 1500、speed 0.05 缓慢呼吸）；左下角一行等宽小字「M.foldPlane(frame, { html, folds: 6, mode: 'in' })」（22px，奶油 55% 透明）全程静止。

纪律：折叠是条带铰链的构造、不是整块翻转也不是百叶窗揭开——画面切成 folds 条裁剪窗，每条绕领先边交替 ±angle 在透视里旋转，translateZ 把每条的铰链送到上一条远边的深度上（深度锯齿 0、+d、0、+d…），条带才真正接得上像纸扇；折叠后画面按 cos(angle) 压缩并在区域内居中；交替条带加暗影、迎光条带加 faint 亮影，折痕才读得出来；区域必须贴紧元素且元素要有实底，否则影带会条纹化背景；hero 的 'in' 与 'out' 是同一个原语的两个 mode、按帧门切换（110 帧前 'in'、之后 'out'），不要另写退场；副行 axis 'y' 要把 perspective 拉远（1500）并减小 angle，否则竖条带因近相机透视高矮脱节；除标题、两块面板、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.101.0 发布（foldPlane 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧 hero 平展、副行已折 / 32 帧半折 FOLD 仍可读 / 80 帧全折成纸扇锯齿、交替明暗 / 149 帧 hero 展开回平、副行仍折）通过；副行首版 axis y 用 folds 8 / angle 38 / 默认 perspective 900，竖条带高矮脱节，改 folds 10 / angle 32 / perspective 1500 后接合。node 实测：平展时 html 原样直通、全折 6 条 rotateX 交替 ±42°、条带 pitch = 50×cos42°、铰链深度锯齿 0/33.5px、axis y 十条 rotateY、angle 钳制 80。成片 mp4 抽帧（32 / 80 帧）与静帧像素比对均值通道差 1.49 与 1.44（H.264 压缩噪声级，零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 12.4 秒。',
  },
  {
    id: 'tile-scroll',
    title: 'Tile Scroll — Seamless Mirrored Field',
    blurb: 'A coral TILE motif repeats in a mirrored grid drifting diagonally — edges always match — while a teal strip scrolls the other way unmirrored, then the hero field fades out.',
    video: 'videos/tile-scroll.mp4',
    tags: ['fx', 'tile', 'loop', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.102',
    prompt:
`用 motion-primitives 做一条 5 秒的无缝平铺展示片，composition 名 tile-scroll，核心只用一个新原语 M.tileScroll。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「tileScroll」（56px，800 字重，奶油色，居中，top 48）全程静止；中央一块区域（x 140、y 150、宽 1000、高 320）里，珊瑚色 tile（250×160，底 #F4604E，左上奶油圆点、右下奶油大字「TILE」52px）以 mirror 镜像平铺成网格，vx 3、vy 1.5 斜向漂移，10–40 帧 'in' 淡入、110–145 帧切 'out' 淡出；下方一条青色带（x 140、y 510、宽 1000、高 104），tile 300×104（底 #1F8A8C，左侧金色竖条、奶油字「scroll」44px）不镜像、vx -4 反向滚动，全程 'sustain'；左下角一行等宽小字「M.tileScroll(frame, { html, tileW: 250, vx: 3, mirror: true })」（22px，奶油 55% 透明）全程静止。

纪律：平铺是任意 html 按 tile 坐标重复、不是画好的图案也不是单行跑马灯——tile 内容按 0..tileW / 0..tileH 坐标创作，整片场按 vx/vy 每帧滚动并在 tile 周期上回绕，循环才无缝；mirror 时交替格子翻转（scaleX/scaleY -1），tile 图案本身不回绕边缘也接得上，且回绕周期翻倍到两个 tile，奇偶性才不跳；镜像格里的文字是反的，这是镜像的证据不要「修」；hero 的 'in' 与 'out' 是同一个原语的两个 mode、按帧门切换（110 帧前 'in'、之后 'out'），滚动相位骑原始帧号、切换不许跳；除标题、两块平铺场、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.102.0 发布（tileScroll 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与青色带 / 40 帧镜像 TILE 场斜漂、镜像字形可读作镜像证据、青色带反向滚动 / 149 帧 hero 淡出、青色带仍滚）通过；首版静帧抓到真 bug：格子坐标叠加了区域原点（双重偏移），副行被推到画外，改区域内相对坐标后修复。node 实测：200×100 tile 覆盖 1280×720 共 10×11 格、一个 tile 周期（vx 2 / vy 1 下 100 帧）恒等、负 vx 同样回绕、mirror 交替翻转且周期翻倍、tileW 钳制 20。成片 mp4 抽帧（40 帧）与静帧像素比对均值通道差 1.45（H.264 压缩噪声级，零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 14.3 秒。站点演示卡验证：100 卡、tileScroll 卡 demo-99、hover 后 innerHTML 采样持续变化、0 控制台报错。',
  },
  {
    id: 'vegas-stroke',
    title: 'Vegas Stroke — Neon Contour Chase',
    blurb: 'VEGAS stands as a faint blue outline while bright neon segments chase around the glyph contours, then fade out; a gold line below races the other way throughout.',
    video: 'videos/vegas-stroke.mp4',
    tags: ['text', 'neon', 'stroke', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.103',
    prompt:
`用 motion-primitives 做一条 5 秒的字形轮廓光段竞速展示片，composition 名 vegas-stroke，核心只用一个新原语 M.vegasStroke。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「vegasStroke」（56px，800 字重，奶油色，居中，top 48）全程静止；中央大字「VEGAS」（size 230，中心 640,330，蓝色 #4EA8FF）以淡轮廓（base 0.2）全程站立，亮色光段沿字形轮廓竞速（segs 3、len 0.32、speed 9，双层辉光垫在亮芯下），10–40 帧 'in' 淡入光段、110–145 帧切 'out' 熄灭光段只留轮廓；下方一行金色小字「neon contour」（size 84，中心 640,560，#FFC53D、亮芯 #FFF6DE、glow 0.55）segs 5、len 0.4、speed -5 反向竞速，全程 'sustain'；左下角一行等宽小字「M.vegasStroke(frame, { text: 'VEGAS', segs: 3, speed: 9 })」（22px，奶油 55% 透明）全程静止。

纪律：光段是沿字形轮廓跑的、不是横扫的光带也不是描边画一次——SVG 文本 stroke-dasharray 的 dashoffset 随帧推进，双层更宽更淡的辉光层垫在亮芯下才有霓虹 bloom；segs 决定 size×2.4 轮廓行程里塞几个光段周期（越多段越短越密），len 是每周期点亮的比例，speed 符号决定方向、图案每 period/speed 帧重复；'in'/'out' 只淡光段、淡轮廓全程站立，字在光到之前也可读；hero 的 'in' 与 'out' 是同一个原语的两个 mode、按帧门切换（110 帧前 'in'、之后 'out'），dash 相位骑原始帧号、切换不许跳；小字辉光要收（glow 0.55），全辉光会把小字形糊成团；除标题、两行字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.103.0 发布（vegasStroke 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧淡蓝 VEGAS 轮廓站立、金色副行已在竞速 / 40 帧蓝色霓虹光段沿轮廓追逐、双层辉光 / 149 帧 hero 光段熄灭只留轮廓、副行仍反向竞速）通过；副行首版全辉光小字形糊成团，glow 收到 0.55 后可读。node 实测：size 200 / segs 3 / len 0.32 时 dash 51.20/108.80、4 层（淡轮廓+双辉光+亮芯）、一个周期（speed 8 下 20 帧）恒等、负 speed 反向回绕、segs 6 周期减半、len 钳制 0.95、glow 0 只剩轮廓+亮芯、in/out 只淡光段轮廓独站。成片 mp4 抽帧（40 帧）与静帧像素比对均值通道差 1.42（H.264 压缩噪声级，零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 26.5 秒。站点演示卡验证：101 卡、vegasStroke 卡 demo-100、hover 后 dashoffset 采样持续变化、0 控制台报错。',
  },
  {
    id: 'particle-tunnel',
    title: 'Particle Tunnel — Rush Past the Camera',
    blurb: '220 coloured dots spawn at the vanishing point behind TUNNEL and rush outward past the camera, streaking as they near; the stream ramps in, holds, then drains away.',
    video: 'videos/particle-tunnel.mp4',
    tags: ['particles', 'tunnel', 'perspective', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.104',
    prompt:
`用 motion-primitives 做一条 5 秒的粒子隧道展示片，composition 名 particle-tunnel，核心只用一个新原语 M.particleTunnel。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「particleTunnel」（56px，800 字重，奶油色，居中，top 48）全程静止；中央大字「TUNNEL」（92px，800 字重，字距 14px，居中，top 318）全程静止；粒子隧道消失点在 (640,368)——大字正后方，220 个粒子（蓝 #4EA8FF / 金 #FFC53D / 珊瑚 #FF6B81 / 浅蓝 #BFE3FF 四色轮换）从消失点附近出生、沿透视尺度向外冲过镜头，中心小而淡、边缘大而亮并带径向拖尾，speed 0.011、spin 0.0012 缓慢旋转整场；10–50 帧 'in' 让流密度爬满、110–145 帧切 'out' 排空，首尾两帧只有标题与大字；左下角一行等宽小字「M.particleTunnel(frame, { n: 220, speed: 0.011 })」（22px，奶油 55% 透明）全程静止。

纪律：粒子是沿深度冲的、不是平面漂移也不是固定间隙的速度线——每个粒子的深度相位是 frac(hash + frame×speed)，整场每 1/speed 帧无缝重复，出生与过镜头两端都要淡入淡出藏住回绕；透视尺度 s = 0.1/(1-p+0.1)、半径骑 s^0.75，远场压在消失点附近、近场加速甩出，太陡的曲线会把粒子全挤在中心（首版 102/160 挤在 80px 内，node 探针抓到后摊开）；'in'/'out' 骑的是流密度（可见数 = n×包络）不是整体透明度，hero 两个 mode 按帧门切换、深度相位骑原始帧号不许跳；拖尾是径向的、越近越长，streak 0 可关；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.104.0 发布（particleTunnel 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 TUNNEL / 40 帧粒子全速外冲、拖尾径向、中心密边缘大 / 149 帧流排空、与 0 帧字节一致）通过。node 实测：满密度 160 圆点+160 拖尾、一个深度周期（speed 1/128 下 128 帧）恒等、负 speed 反向、中心 300px 内粒子数两倍于外圈且边缘半径两倍于中心、in/out 密度包络、streak 0 只剩圆点。成片 mp4 抽帧（40 帧）与静帧像素比对均值通道差 1.145（H.264 压缩噪声级，零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 15.1 秒。站点演示卡验证：102 卡、particleTunnel 卡末位、hover 后圆点数 0→150 爬升、0 控制台报错。',
  },
  {
    id: 'emitter-trail',
    title: 'Emitter Trail — A Decaying Wake',
    blurb: 'A paper plane swoops over WAKE leaving a three-colour spark wake that ages in place — drifting up, shrinking, fading — while a blue emitter runs a straight line underneath.',
    video: 'videos/emitter-trail.mp4',
    tags: ['particles', 'emitter', 'wake', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.105',
    prompt:
`用 motion-primitives 做一条 5 秒的发射器尾迹展示片，composition 名 emitter-trail，核心只用一个新原语 M.emitterTrail。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「emitterTrail」（56px，800 字重，奶油色，居中，top 48）全程静止；中央大字「WAKE」（92px，800 字重，字距 14px，居中，top 318）全程静止；hero 发射器沿路径 [[140,520],[420,300],[760,430],[1140,220]] 在 10–75 帧飞行，rate 3、life 55、r 7、spread 8、vy -0.35 缓升，金 #FFC53D / 珊瑚 #FF6B81 / 蓝 #4EA8FF 三色火花在移动的生产者处出生、原地老化（漂移、收缩、淡出）；奶油色纸飞机用同一条 pathFly 路径（同 pts/at/dur）骑在尾迹头部、按航向旋转，只在 10–75 帧出现；下方一条蓝色副发射器沿 [[180,630],[1100,630]] 在 70–110 帧直行，rate 4、life 34、r 4.5；hero 尾迹 130 帧前衰减干净，首尾两帧只有标题与大字；左下角一行等宽小字「M.emitterTrail(frame, { pts, rate: 3, life: 55 })」（22px，奶油 55% 透明）全程静止。

纪律：尾迹是原地老化的火花、不是旅行者的幽灵拷贝（那是 trail）也不是一次性爆炸（那是 burst）——第 k 个粒子在 at + k/rate 的分数时刻出生、出生点是该时刻生产者在 pathFly 弧长行走上的位置，整数帧出生会让快速路径上的火花串珠（首版静帧抓到后改分数出生）；出生只发生在 [at, at+dur] 内，生产者停下后尾迹在 at+dur+life 前衰减到无；旅行者必须与生产者共用同一条 pathFly 行走才严丝合缝骑在尾迹头；shrink 为负是烟团膨胀读法、本片不用；除标题、大字、飞机、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.105.0 发布（emitterTrail 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 WAKE / 45 帧飞机骑在连续三色尾迹头部、老火花在路径起点附近变小变淡 / 100 帧 hero 尾迹衰减到路径末端、蓝色副行在跑 / 149 帧与 0 帧字节一致）通过；首版整数帧出生尾迹串珠，改分数出生时刻后连续。node 实测：at 前与 at+dur+life 后为空、45 帧 106 火花+2 头部圆、生产者飞行时尾迹生长停下后衰减、rate/life 缩放数量、分数 rate 可发射、最老火花比新生更小更淡、新生在 pathFly 头部、vy 抬升、负 shrink 膨胀成烟团。成片 mp4 抽帧（45 帧）与静帧像素比对均值通道差 1.117（H.264 压缩噪声级，零超 100 差值像素），ffprobe 150 帧 = durationInFrames，整片渲染 12.4 秒。站点演示卡验证：103 卡、emitterTrail 卡末位、hover 后圆点采样 9→84→45 变化、0 控制台报错。',
  },
  {
    id: 'flow-field',
    title: 'Flow Field — Silk Currents',
    blurb: '150 streamlines grow through a seeded noise angle field around CURRENT, drift as the field re-routes, then retract; a tighter amber band runs along the bottom.',
    video: 'videos/flow-field.mp4',
    tags: ['generative', 'flow-field', 'streamlines', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.106',
    prompt:
`用 motion-primitives 做一条 5 秒的流线场展示片，composition 名 flow-field，核心只用一个新原语 M.flowField。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「flowField」（56px，800 字重，奶油色，居中，top 48）全程静止；中央大字「CURRENT」（92px，800 字重，字距 14px，居中，top 318）全程静止；hero 流线场 n 150、steps 46、step 9、scale 0.0016、curl 2、width 2.2，蓝 #4EA8FF / 天蓝 #3FB6FF / 浅蓝 #BFE3FF / 珊瑚 #FF6B81 四色轮换，10–55 帧 'in' 让每条流线沿自身长度错峰生长、115–145 帧切 'out' 同样错峰收回，中间场持续漂移使流线缓慢改道；下方一条琥珀色副带（y 560、h 110、n 46、scale 0.0032、curl 2.6、seed 7）55–95 帧生长、120–145 帧收回；首尾两帧只有标题与大字；左下角一行等宽小字「M.flowField(frame, { n: 150, curl: 2 })」（22px，奶油 55% 透明）全程静止。

纪律：流线是穿过种子噪声角度场的积分曲线、不是漂移的点（那是 particleField）也不是单条正弦带（那是 waveLine）——每一点的方向由值噪声（hash 节点 + smoothstep 插值）映射到 curl 圈，流线从 hash 散布的起点逐步积分，天然不自交成乱麻；场本身以 speed 漂移（噪声空间 y 轴偏移），sustain 时流线缓慢改道、speed 0 则逐字节冻结；'in'/'out' 骑的是每条线沿自身长度的生长/收回（hash 错峰）不是整体透明度，hero 两个 mode 按帧门切换、场漂移骑原始帧号不许跳；curl 0 时所有线沿 angle 成直线；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.106.0 发布（flowField 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 CURRENT / 45 帧流线绕字生长 / 100 帧满场 + 琥珀副带 / 149 帧与 0 帧字节一致）通过；副带首版 curl 3.2 读作乱涂，降 2.6 后成紧流。node 实测：满场 90 线、每线 steps+1 点、段长 = step、生长中错峰留短线、漂移改道、speed 0 跨帧字节一致、curl 0 水平/angle 转竖直、seed 重排。成片 mp4 抽帧（100 帧）与静帧像素比对均值通道差 2.988（2px 细线 H.264 噪声，邻帧差 9.5 证明帧对齐），ffprobe 150 帧 = durationInFrames，整片渲染 28.2 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'donut-chart',
    title: 'Donut Chart — Shares Sweep In',
    blurb: 'A 42/27/18/13 share donut sweeps in slice by slice around a centre that counts up to 100%, a smaller donut runs bottom-right, then both drain in reverse stagger.',
    video: 'videos/donut-chart.mp4',
    tags: ['chart', 'donut', 'data', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.107',
    prompt:
`用 motion-primitives 做一条 5 秒的环形图展示片，composition 名 donut-chart，核心只用一个新原语 M.donutChart。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「donutChart」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「SHARE」（92px，800 字重，字距 14px，left 800、top 190、宽 450 居中）全程静止；hero 环形图中心 (470,385)、r 190，数据 Video 42 / Audio 27 / Code 18 / Docs 13，10–73 帧 'in'（dur 42、stagger 7）让每段从顶部顺时针错峰扫入自己的份额、段间留 2 度间隙，外侧百分比标签随段落地滑出，中心数字只数已落地的份额、末段落定时正好 100%，中心小字「SHARE」，highlight 0 把 Video 段径向外拉 14px，115–142 帧切 'out'（dur 18、stagger 3）反序排空、中心倒数回 0；右下小环中心 (1025,520)、r 88，数据 55/30/15、无外标签、中心小字「DONE」，青 #3FB6A8 / 金 #FFC53D / 珊瑚 #FF6B81 三色，55–95 帧扫入、120–142 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.donutChart(frame, { data, r: 190 })」（22px，奶油 55% 透明）全程静止。

纪律：每段的份额是 v/total、从自己槽位起点顺时针扫入，不是整环旋转也不是柱状图（那是 bars）——中心计数必须只数已落地份额（中途帧读数是部分总和、末段落定时才到总数）；'out' 是反序错峰排空、中心倒数，hero 与 sub 两个 mode 按帧门切换；标签墨色默认奶油是给深底的，浅底要传 labelColor；thick 等于 r 是饼图、本片不用；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.107.0 发布（donutChart 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 SHARE / 35 帧 hero 中心 75%、两段未满、track 环可见 / 80 帧 hero 落定 100%、小环 97% / 100 帧双环 100% / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、空/非正数据不画、满扫 4 段弧 + 百分比标签 + 中心 100%、中途中心为部分总和、stagger 逐段启动、sustain 保持、reverse 镜像扫向、highlight 外拉、单数据 gap 0 为整环圆。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.274（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 18.3 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'waveform',
    title: 'Waveform — Voice Spectrum',
    blurb: 'A 44-bar bell spectrum bounces on seeded phases, colours grading blue to pink with level, peak caps hanging over the bars and a mirrored reflection below; a teal fall-profile analyser runs bottom-right, then both ramp down.',
    video: 'videos/waveform.mp4',
    tags: ['audio', 'spectrum', 'visualizer', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.108',
    prompt:
`用 motion-primitives 做一条 5 秒的音频频谱展示片，composition 名 waveform，核心只用一个新原语 M.waveform。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「waveform」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「VOICE」（84px，800 字重，字距 12px，left 880、top 190、宽 340 居中）全程静止；hero 频谱区 x 70、y 240、宽 780、高 310，n 44 根圆角柱，bell 轮廓（中间高、两边低），colors 两站渐变 #4EA8FF→#FF6B81 按电平上色（安静蓝、响亮粉），mirror 0.35 在基线下做倒影，caps 峰值帽悬在每根柱的近 24 帧最高点，10–40 帧 'in'（dur 30）整体电平升起、118–138 帧 'out'（dur 20）落下；右下小频谱 x 880、y 470、宽 340、高 130，n 24，fall 轮廓（低频端高），青 #3FB6A8 单色，无倒影无峰值帽，seed 5，55–79 帧升起、122–138 帧落下；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.waveform(frame, { n: 44 })」（22px，奶油 55% 透明）全程静止。

纪律：柱子是种子相位双正弦跳动、相邻柱不许齐步走，不是数据柱状图（那是 bars，落地不动）也不是单条正弦带（那是 waveLine）；峰值帽必须取近 24 帧最大值悬停下落，不许贴着柱顶走；倒影在基线下、高度 mirror 比例、透明度衰减；'in'/'out' 是整体电平包络升降，sustain 才是满电平持续跳；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.108.0 发布（waveform 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 VOICE / 45 帧 bell 频谱跳动中、峰值帽成弧悬在柱顶上方、倒影在基线下 / 90 帧 hero 电平回落、右下青色 fall 小频谱运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、n 0 不画、默认 145 个 rect（基线+48×3）、sustain 持续跳、speed 0 静止、seed 重排、mirror/caps 关剩 49、data 定柱数、fall/bell 轮廓如名、两站 colors 渐变插值。成片 mp4 抽帧（90 帧）与静帧像素比对均值通道差 1.322（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 17.5 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'constellation',
    title: 'Constellation — Plexus Web',
    blurb: 'A 54-node three-colour plexus web drifts on hash orbits, proximity links kindling and fading by distance with packets travelling a subset; a smaller amber web runs bottom-right, then both fade away.',
    video: 'videos/constellation.mp4',
    tags: ['plexus', 'network', 'background', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.109',
    prompt:
`用 motion-primitives 做一条 5 秒的 plexus 网络展示片，composition 名 constellation，核心只用一个新原语 M.constellation。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「constellation」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「PLEXUS」（84px，800 字重，字距 12px，left 880、top 190、宽 340 居中）全程静止；hero 网络区 x 60、y 170、宽 760、高 430，n 54 个节点，linkDist 150，colors 三色 #7FD4FF/#3FB6A8/#FF6B81 按 hash 分给节点，节点绕种子锚点做小椭圆轨道漂移，近距节点间连 hairline、透明度随距离衰减，约七分之一节点是带光晕的 hub，部分连线上有亮色 packet 沿线跑，10–46 帧 'in'（dur 36）整体淡入、118–138 帧 'out'（dur 20）淡出；右下小网络 x 880、y 470、宽 340、高 130，n 22，linkDist 95，琥珀 #FFC53D 单色，seed 5，55–79 帧淡入、122–138 帧淡出；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.constellation(frame, { n: 54 })」（22px，奶油 55% 透明）全程静止。

纪律：连线只连 linkDist 内的节点对、透明度必须随距离衰减（远的先灭、近的亮），不是全连接也不是固定拓扑；节点漂移是各自 hash 轨道（速率/方向各异），不许整网同相位脉动；packet 只跑 hash 选中的一小部分连线并在两端淡入淡出；hub 必须明显大于普通节点并带光晕；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.109.0 发布（constellation 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 PLEXUS / 45 帧三色网络漂移中、hub 光晕可见 / 90 帧 hero 落定、右下琥珀小网络运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、n 0 不画、默认 60 帧 305 条连线/111 个圆、sustain 持续漂移、speed 0 精确冻结（含 packet）、seed 重排、linkDist 1 无连线、linkDist 极大时 n 10 全 45 对相连、pulse 增加 packet、drift 0 钉住锚点。成片 mp4 抽帧（90 帧）与静帧像素比对均值通道差 1.241（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染约 20 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'gauge',
    title: 'Gauge — Needle Overshoot',
    blurb: 'A dial needle sweeps past its mark on an overshoot ease and settles at 86 against a redline zone, arc fill and readout riding the needle; a smaller FPS dial runs bottom-right, then both sweep back.',
    video: 'videos/gauge.mp4',
    tags: ['gauge', 'dial', 'dashboard', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.110',
    prompt:
`用 motion-primitives 做一条 5 秒的仪表盘展示片，composition 名 gauge，核心只用一个新原语 M.gauge。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「gauge」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「GAUGE」（84px，800 字重，字距 12px，left 880、top 190、宽 340 居中）全程静止；hero 表盘圆心 x 400、y 370、半径 230，value 86（量程 0–100），240° 表盘底部开口，50 个小刻度、每 10 个一个大刻度带数字标签（0/20/40/60/80/100 在刻度环内侧），colors 三站渐变 #4EA8FF→#3FB6A8→#FFC53D 沿弧填充，zones 红线区 90–100 用 #FF6B81 垫在填充弧后，label「LOAD %」在读数下方，10–52 帧 'in'（dur 42）针以 backOut 过冲扫过 86（峰值读数约 95、冲进红线区）再落定，118–138 帧 'out'（dur 20）针扫回 0 并淡出；右下小表圆心 x 1050、y 520、半径 105，value 240、max 300、ticks 30，琥珀 #FFC53D 单色，label「FPS」，55–91 帧扫入（过冲峰值约 260）、122–138 帧扫回淡出；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.gauge(frame, { value: 86 })」（22px，奶油 55% 透明）全程静止。

纪律：针必须过冲——'in' 用 backOut，针和读数都要真实越过目标值再落定，不许单调爬升到点停住；弧填充必须跟针走（针到哪弧到哪，过冲时弧也冲进红线区）；读数是针的实际位置不是目标值的计数动画；红线 zone 垫在填充弧之后、露边可见；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.110.0 发布（gauge 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 GAUGE / 35 帧针过冲读数 95 冲进红线区 / 80 帧 hero 落定 86、右下小表过冲读数 260 / 149 帧与 0 帧字节一致）通过；渐变弧分段细缝在首轮静帧发现、加 0.002 重叠后消除。node 实测：at 前为空、out 后排空、空量程不画、默认 51 条刻度线、落定读数 72、sustain 静止、in 落定与 sustain 字节一致、35 帧读数 >72 过冲、zone 色到达表盘、两站 colors 弧上插值、needle:false 无针、ticks 定刻度数。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.191（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 16.4 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'topo-lines',
    title: 'Topo Lines — Breathing Terrain',
    blurb: 'A topographic map grows peak-outward and breathes — contour rings displaced by a seeded harmonic field, index contours carrying elevation labels; a smaller amber hill runs bottom-right, then both drain away.',
    video: 'videos/topo-lines.mp4',
    tags: ['topographic', 'contour', 'terrain', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.111',
    prompt:
`用 motion-primitives 做一条 5 秒的地形等高线展示片，composition 名 topo-lines，核心只用一个新原语 M.topoLines。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「topoLines」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「TOPO」（84px，800 字重，字距 12px，left 880、top 190、宽 340 居中）全程静止；hero 地形圆心 x 400、y 375、半径 245，n 15 条等高线，colors 三站渐变 #FFC53D→#3FB6A8→#4EA8FF 从峰顶向平原分级，每条环的半径被种子谐波场位移（不是正圆、像真实高程线），每 5 条一条 index contour 加粗并带高程标签（100/200/300 落在环上），环内低透明填充叠出地形明暗，峰顶一个奶油圆点，10–52 帧 'in'（dur 42）从峰顶向外逐环生长、之后地形缓慢呼吸变形，118–138 帧 'out'（dur 20）从平原向内排空；右下小山圆心 x 1050、y 520、半径 105，n 10，琥珀 #FFC53D 单色，seed 5，55–91 帧生长、122–138 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.topoLines(frame, { n: 15 })」（22px，奶油 55% 透明）全程静止。

纪律：等高线不许是正圆——半径必须被谐波场位移且逐环扭转，相邻环形状相关但不全等；呼吸是各谐波各自速率的场变形，不许整图刚性旋转或同相位缩放；index contour 必须明显加粗且高程标签落在环线上；填充从外向内叠（内层盖外层）才有地形明暗；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.111.0 发布（topoLines 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 TOPO / 80 帧渐变地形落定、100/200/300 标签在环上、右下琥珀小山运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、n 0 不画、默认 28 条 path（14 环填充+描边）、index 标签 200/100、sustain 呼吸、speed 0 精确冻结、seed 重排地形、amp 0 为真圆（半径极差 <0.2px）。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.602（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 18.9 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'kaleidoscope',
    title: 'Kaleidoscope — Mirrored Mandala',
    blurb: 'A seeded motif mirrored across each wedge and rotated into twelve copies blooms centre-outward, breathing and slowly turning; a smaller eight-segment mandala counter-rotates bottom-right, then both fold back in.',
    video: 'videos/kaleidoscope.mp4',
    tags: ['kaleidoscope', 'mandala', 'symmetry', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.112',
    prompt:
`用 motion-primitives 做一条 5 秒的万花筒曼陀罗展示片，composition 名 kaleidoscope，核心只用一个新原语 M.kaleidoscope。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「kaleidoscope」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「MANDALA」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 曼陀罗圆心 x 400、y 375、半径 245，segments 12，默认五色调色板（#FF6B81/#FFC53D/#3FB6A8/#4EA8FF/#B388FF）按 hash 逐元素取色，种子 motif（花瓣/圆点/菱形/弧/环五种元素）先沿楔形角平分线镜像、再旋转复制 12 份，裁切在圆盘内、奶油细 rim 与中心宝石，10–52 帧 'in'（dur 42）由中心向外绽放（内层先落、圆盘同步放大），之后 motif 各元素按 hash 相位径向呼吸、整盘以 0.2°/帧缓转，118–138 帧 'out'（dur 20）折回消失；右下小曼陀罗圆心 x 1050、y 520、半径 105，segments 8，seed 5，spin -0.35 反向转，colors 琥珀/珊瑚/奶油三色，55–91 帧绽放、122–138 帧折回；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.kaleidoscope(frame, { segments: 12 })」（22px，奶油 55% 透明）全程静止。

纪律：对称必须是真镜像——motif 先镜像再旋转复制，不许只旋转不镜像冒充万花筒；呼吸是各元素 hash 相位的径向位移，不许整盘同相位缩放；旋转与呼吸是两件事，spin 停了呼吸还在；裁切圆盘外不许漏元素；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.112.0 发布（kaleidoscope 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 MANDALA / 80 帧十二重镜像曼陀罗绽放落定、右下八重小曼陀罗反向运行中 / 149 帧与 0 帧字节一致）通过；首轮静帧 motif 过密成团、中心留大洞、MANDALA 大字溢出，n 46→38、元素缩小、强制内圈六元素、大字 84→66px 后消除。node 实测：at 前为空、out 后折回、n 0 不画、默认 12 份 segment 复制、segments 6 为 6 份、镜像 scale(1 -1) 在场、mirror:false 更短、sustain 转动呼吸、spin 0+speed 0 精确冻结、seed 重排 motif、in 中段部分绽放、单色到达 motif。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 2.543（密集细节的 H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 27.2 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'heatmap',
    title: 'Heatmap — Contribution Grid',
    blurb: 'A calendar contribution grid pops in on a diagonal wave over a five-green intensity scale with weekday labels, a Less-to-More legend and the hottest cell ringed; a smaller amber grid runs bottom-right, then both drain back.',
    video: 'videos/heatmap.mp4',
    tags: ['heatmap', 'chart', 'calendar', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.113',
    prompt:
`用 motion-primitives 做一条 5 秒的贡献热力图展示片，composition 名 heatmap，核心只用一个新原语 M.heatmap。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「heatmap」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「STREAK」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 热力图网格中心 x 430、y 350，cols 20 周列 × rows 7 星期行，cell 28、gap 6，种子活动强度（簇状分布+工作日/周末节奏，连续亮格与安静段像真实贡献图），五级绿色阶 #1E2A24→#0E4429→#006D32→#26A641→#39D353，左侧 Mon/Wed/Fri 行标签，右下 Less→More 图例，最热格奶油描边圈出，10–58 帧 'in'（dur 48）格子沿对角线（列+行序）逐格 pop 入场带 backOut 过冲，之后一道光带以 0.35 列/帧扫过各列、经过的格子微微抬升变亮，118–138 帧 'out'（dur 20）沿同一对角线排空；右下小网格中心 x 1050、y 545，cols 14、rows 5、cell 14、gap 4、seed 5，琥珀五级色阶，55–91 帧入场、122–138 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.heatmap(frame, { cols: 20 })」（22px，奶油 55% 透明）全程静止。

纪律：强度必须是簇状的——连续亮格与安静段交替，不许均匀随机撒点冒充贡献图；入场沿对角线逐格 pop，不许整图淡入；光带扫列是持续运动，sweep 关掉必须精确静止；图例色阶与格子色阶必须同一套；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.113.0 发布（heatmap 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 STREAK / 35 帧对角线波浪入场中、Mon/Wed/Fri 标签与 Less→More 图例在场 / 80 帧 hero 落定、最热格奶油圈、右下琥珀小网格运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、cols 0 不画、默认 182 格（26×7）、in 中段对角线部分入场、sweep 光带移动/sweep:false 精确静止、seed 重排、data 峰值取最亮级、legend +5 色块、peak 圈 +1。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.382（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 19.2 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'radar-chart',
    title: 'Radar Chart — Skills Compared',
    blurb: 'Two skill profiles grow out axis by axis over a polygon spider web — YOU in blue, RIVAL in amber, legend underneath; a smaller five-axis chart runs bottom-right, then both drain back.',
    video: 'videos/radar-chart.mp4',
    tags: ['radarChart', 'chart', 'spider', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.114',
    prompt:
`用 motion-primitives 做一条 5 秒的雷达图展示片，composition 名 radar-chart，核心只用一个新原语 M.radarChart。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「radarChart」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「SKILLS」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 雷达图中心 x 430、y 355、半径 200，6 条轴 PWR/SPD/RNG/CTL/END/ACC，4 圈多边形蛛网+辐条，两组数据对比：YOU（蓝 #4CC9F0）[88,64,78,52,71,90] 与 RIVAL（琥珀 #FFC53D）[58,82,46,86,64,55]，填充多边形带顶点圆点，图下方 YOU/RIVAL 色块图例，10–52 帧 'in'（dur 42）顶点逐轴错峰沿轴向外生长、带 backOut 过冲落定，118–138 帧 'out'（dur 20）按轴逆序排空；右下小图中心 x 1050、y 545、半径 100、seed 5、单色琥珀，5 轴 ATK/DEF/HP/MP/AGI 种子画像，55–91 帧入场、122–138 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.radarChart(frame, { series })」（22px，奶油 55% 透明）全程静止。

纪律：顶点必须逐轴错峰生长，不许整图缩放/淡入冒充；两组多边形填充半透明、重叠处颜色相叠可读；轴标签在蛛网外侧、朝外锚定不许压线；图例色块与多边形同色；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.114.0 发布（radarChart 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 SKILLS / 32 帧双画像生长中、ACC/END 轴尚短、图例在场 / 80 帧 hero 落定、右下琥珀五轴小图运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、axes<3 不画、默认 5 个 polygon（4 圈网+1 数据）+6 顶点、in 中段部分生长、双 series 6 polygon、legend 名称、circle 网格 10 圆、seed 重排、spin 转动、values 落定值。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.302（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 12.7 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'candlestick',
    title: 'Candlestick — The Trend Lands',
    blurb: 'Seeded OHLC candles land one by one on a price axis — moving average drawing over them, volume along the bottom, last close dashed into a price tag; a smaller down-trend chart runs bottom-right, then both drain back.',
    video: 'videos/candlestick.mp4',
    tags: ['candlestick', 'chart', 'ohlc', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.115',
    prompt:
`用 motion-primitives 做一条 5 秒的 K 线图展示片，composition 名 candlestick，核心只用一个新原语 M.candlestick。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「candlestick」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「TREND」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero K 线图中心 x 430、y 360，图宽 620、高 380，26 根种子随机游走蜡烛（seed 7、trend 0.5 上行漂移），涨绿 #39D353、跌红 #FF5A5A，实体由开盘价长到收盘价带轻微 backOut 过冲、影线伸到最高/最低，4 档价格网格+右侧价格标签，7 根均线（琥珀 #FFC53D）随蜡烛落地描绘，底部成交量柱带，末根收盘价虚线横贯全图进右侧价格标签、live 脉冲点钉在末价上，10–64 帧 'in'（dur 54）蜡烛自左向右逐根落地，118–138 帧 'out'（dur 20）逆序排空；右下小图中心 x 1050、y 545、宽 330、高 170、18 根、seed 11、trend -0.55 下行、无价格标签无末价标签，55–91 帧入场、122–138 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.candlestick(frame, { trend: 0.5 })」（22px，奶油 55% 透明）全程静止。

纪律：蜡烛必须逐根落地、实体从开盘长到收盘，不许整图淡入/缩放冒充；均线只能跟在已落地的蜡烛后面描，不许抢跑到未成形的蜡烛；涨跌色与量柱色必须同源；价格标签与末价标签数值必须与同一价格轴一致；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.115.0 发布（candlestick 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 TREND / 35 帧蜡烛自左向右落地中、右侧尚小、均线尾随、量柱带填充中 / 80 帧 hero 落定、末价标签 109.1 与 live 点在场、右下下行小图运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、n 0 不画、默认 25 个 rect（24 实体+末价标签）、均线 polyline 在场/ma:false 去掉、volume 49 个 rect、in 中段部分落地、data 涨跌双色+末价标签 105.0、seed 重排、live 脉冲、自定义涨色。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.412（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 15.7 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'spirograph',
    title: 'Spirograph — The Rosette Draws Itself',
    blurb: 'A pen riding a toothed wheel inside a ring traces a 7-petal hypotrochoid in three nested colours, gear fading as it completes; a smaller 10-petal rosette runs bottom-right, then both retract.',
    video: 'videos/spirograph.mp4',
    tags: ['spirograph', 'hypotrochoid', 'rosette', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.116',
    prompt:
`用 motion-primitives 做一条 5 秒的万花尺展示片，composition 名 spirograph，核心只用一个新原语 M.spirograph。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「spirograph」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「ROSETTE」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 玫瑰线中心 x 430、y 365、齿圈半径 205，齿圈 84 齿、滚轮 36 齿（7 瓣、滚轮中心转 3 圈闭合），笔距为滚轮半径的 0.78，三支嵌套笔（半径逐支缩小、逐支转半个瓣距）粉 #FF6B81 / 琥珀 #FFC53D / 青 #3FB6A8，宽淡辉光垫底，描绘时齿圈刻度+滚轮+笔臂可见、画完淡出，10–82 帧 'in'（dur 72）曲线自画成形，118–138 帧 'out'（dur 20）沿原路回收；右下小图中心 x 1050、y 545、半径 105、齿圈 60 齿滚轮 42 齿（10 瓣）、笔距 0.6、双笔琥珀/蓝，55–95 帧入场、122–138 帧回收；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.spirograph(frame, { ring: 84, wheel: 36 })」（22px，奶油 55% 透明）全程静止。

纪律：曲线必须是真 hypotrochoid（笔在滚轮上、滚轮在齿圈内滚动），花瓣数由齿数比决定，不许用旋转复制的花瓣图案冒充；笔尖必须钉在曲线当前端点、滚轮必须与齿圈内切；齿轮只在描绘时出现、完成即淡出，不许整图淡入/缩放冒充描绘；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.116.0 发布（spirograph 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 ROSETTE / 40 帧齿圈+滚轮+笔臂在场、笔尖钉在粉色曲线端点、三笔描绘中 / 95 帧 hero 7 瓣玫瑰线落定齿轮已淡出、右下琥珀/蓝 10 瓣小图运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后回收、pens 0 不画、默认 6 条 path（3 笔+辉光）、单笔无辉光 1 条、in 中段部分描绘、曲线首尾点闭合、ring/wheel 与 pen 改形、gear 线条在场/gear:false 去掉、sustain 笔尖续跑、自定义颜色。成片 mp4 抽帧（95 帧）与静帧像素比对均值通道差 1.535（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 15.6 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'voronoi',
    title: 'Voronoi — Stained Glass That Breathes',
    blurb: 'Thirty seeded sites drift on hash orbits and their stained-glass cells are recomputed every frame by half-plane clipping, borders breathing as cells trade area; a smaller amber/blue panel runs bottom-right, then both drain back into their sites.',
    video: 'videos/voronoi.mp4',
    tags: ['voronoi', 'stained-glass', 'cells', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.117',
    prompt:
`用 motion-primitives 做一条 5 秒的 Voronoi 彩色玻璃展示片，composition 名 voronoi，核心只用一个新原语 M.voronoi。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「voronoi」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「CELLS」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 玻璃面板中心 x 430、y 375、宽 720、高 420，30 个种子站点（seed 7，Lloyd 松弛 2 轮匀布），每帧半平面裁剪重算细胞（每格是离自己站点最近的区域），六色粉/琥珀/青/蓝/紫/橙按 hash 分配、填充透明度按 hash 分级，细胞向质心收缩 5% 露出深色 grout 缝，站点以奶油圆点标记，站点绕锚点以各自 hash 速率/相位/方向漂移、边界呼吸、细胞互换面积，10–58 帧 'in'（dur 48）细胞自站点由中心向外生长（轻微 backOut 过冲），118–138 帧 'out'（dur 20）由外向内排空回站点；右下小图中心 x 1050、y 545、宽 330、高 190、16 个站点、seed 11、琥珀/蓝双色，55–91 帧入场、122–138 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.voronoi(frame, { n: 30 })」（22px，奶油 55% 透明）全程静止。

纪律：细胞必须是真 Voronoi（半平面裁剪、每格离自己站点最近），不许用预画多边形拼贴冒充；站点漂移时边界必须随之重算、相邻细胞严丝合缝只隔 grout 缝，不许整图平移/缩放冒充呼吸；入场细胞自站点生长，不许整面板淡入；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.117.0 发布（voronoi 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 CELLS / 35 帧 hero 玻璃长满、边界呼吸中 / 80 帧 hero 落定漂移、右下 16 站点琥珀/蓝小图运行中 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、n 0 不画、默认 28 细胞+28 站点圆点、sites:false 无圆点、in 中段部分生长（14 帧 11 细胞）、points 自定义 3 细胞、漂移改变画面、speed 0 冻结、seed 重排、relax 改布局、自定义颜色。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.567（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 18.5 秒。站点演示卡无头 Chrome 验证：hover 重播后采样 17 个不同状态、最多 24 细胞、控制台 0 报错。',
  },
  {
    id: 'phyllotaxis',
    title: 'Phyllotaxis — One Angle, a Whole Sunflower',
    blurb: '520 seeds bloom centre-out at the golden angle 137.507764 degrees, radius growing with sqrt(index), colour grading brown centre to pink rim; a smaller blue head at 137 degrees flat collapses into spiral arms — half a degree off and the packing fails.',
    video: 'videos/phyllotaxis.mp4',
    tags: ['phyllotaxis', 'golden-angle', 'sunflower', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.118',
    prompt:
`用 motion-primitives 做一条 5 秒的叶序（phyllotaxis）展示片，composition 名 phyllotaxis，核心只用一个新原语 M.phyllotaxis。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「phyllotaxis」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「137.5°」（66px，800 字重，字距 4px，left 880、top 190、宽 340 居中）全程静止；hero 花头中心 x 430、y 385、半径 248、520 颗种子，第 i 颗种子在发散角 i×137.507764°（360/φ² 金角）、半径 248×√((i+0.5)/520) 处，种子大小随半径放大、颜色自中心向边缘由棕/琥珀/黄/橙渐变到粉，10–64 帧 'in'（dur 54）种子由中心向外依次绽放（每颗轻微 backOut 弹出），花头以 0.04°/帧慢旋，118–138 帧 'out'（dur 20）由边缘向中心排空；右下小图中心 x 1050、y 520、半径 105、300 颗种子、深蓝/蓝/青三色，发散角改 137° 整——差半度，花头塌成旋臂辐条，55–95 帧入场、122–138 帧排空；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.phyllotaxis(frame, { n: 520 })」（22px，奶油 55% 透明）全程静止。

纪律：种子位置必须是真金角叶序（角度 i×137.507764°、半径 ∝√i），不许用同心圆环或预画螺旋冒充；右下小图必须真把 angle 改成 137 让辐条自己塌出来，不许手画旋臂；入场种子由中心向外逐颗绽放，不许整图淡入/缩放；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.118.0 发布（phyllotaxis 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 137.5° / 35 帧 hero 花头中心到边缘严密填充 / 80 帧 hero 落定慢旋、右下 137° 蓝色小图塌成旋臂 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后排空、n 0 不画、默认 420 颗、自定义 n、in 中段部分绽放（20 帧 241/420）、sustain 续旋、spin 0 冻结、angle 137 重排、jitter 散开、自定义颜色。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 2.090（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 18.5 秒。站点演示卡验证见当轮报告。',
  },
  {
    id: 'boids',
    title: 'Boids — Three Rules, One Murmuration',
    blurb: '90 triangular agents steer by separation, alignment and cohesion, integrated deterministically from frame 0 so the flock stays frame-pure, following an attractor that orbits the panel; a smaller amber/blue flock bottom-right mills on its own with follow:false.',
    video: 'videos/boids.mp4',
    tags: ['boids', 'flocking', 'reynolds', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.119',
    prompt:
`用 motion-primitives 做一条 5 秒的 boids 鸟群展示片，composition 名 boids，核心只用一个新原语 M.boids。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「boids」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「FLOCK」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 鸟群面板中心 x 430、y 385、宽 720、高 420，90 只三角形 agent（size 8），按 Reynolds 三规则（分离/对齐/凝聚，感知半径 56px）转向，从第 0 帧确定性积分（初态由 seed hash 生成，任意帧都是帧号的纯函数），跟随一个绕面板中心轨道运行的吸引子巡游，软边界转向把鸟群留在面板内，agent 朝向沿速度方向、透明度随速度分级，五色粉/琥珀/青/蓝/紫，10–50 帧 'in'（dur 40）agent 按 hash 错峰弹出（鸟群已在飞），118–138 帧 'out'（dur 20）缩小消失；右下小图中心 x 1050、y 545、宽 330、高 190、36 只、seed 11、琥珀/蓝双色，follow:false 不跟吸引子、自己盘旋成团，55–91 帧入场、122–138 帧消失；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.boids(frame, { n: 90 })」（22px，奶油 55% 透明）全程静止。

纪律：鸟群必须是真 Reynolds 三规则积分（分离/对齐/凝聚只看感知半径内邻居），不许用预设路径或正弦摆动冒充群飞；从第 0 帧确定性积分保证帧纯函数，不许用时钟或随机数；右下小图必须真把 follow 关掉让它自己盘旋，不许手摆位置；入场 agent 错峰弹出，不许整图淡入；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.119.0 发布（boids 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 FLOCK / 80 帧 hero 鸟群聚拢跟随吸引子、右下琥珀/蓝小群自盘旋 / 110 帧朝向对齐成流线鸟群 / 149 帧与 0 帧字节一致）通过。node 实测：at 前为空、out 后消失、n 0 不画、默认 70 只、自定义 n、in 中段部分入场、sustain 续飞、seed 重排、sep 权重转向、follow:false 不同、自定义颜色、鸟群不出面板、帧纯函数。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.138（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 18.4 秒。站点演示卡无头 Chrome 验证：hover 重播后采样 17 个不同状态、最多 60 只 agent、控制台 0 报错。',
  },
  {
    id: 'pendulum-wave',
    title: 'Pendulum Wave — Order Out of Phase',
    blurb: '15 pendulums of graded length released together in phase drift into travelling waves and braids, each completing base+i swings per cycle; a smaller 9-bob amber/blue rig bottom-right runs a faster cycle.',
    video: 'videos/pendulum-wave.mp4',
    tags: ['pendulumWave', 'pendulum-wave', 'phase', '16:9', '5s'],
    rounds: '复现 prompt · shipped in v0.120',
    prompt:
`用 motion-primitives 做一条 5 秒的 pendulumWave 摆波展示片，composition 名 pendulum-wave，核心只用一个新原语 M.pendulumWave。

规格：1280×720，30fps，150 帧，无声，全程硬切。深底 #141118、奶油字 #FBF6EC；画面上方一行小字「pendulumWave」（56px，800 字重，奶油色，居中，top 48）全程静止；右侧大字「PHASE」（66px，800 字重，字距 8px，left 880、top 190、宽 340 居中）全程静止；hero 摆波横杆中心 x 480、y 185、杆宽 620，15 个摆（最长摆长 360、摆角 22°、base 36、cycle 420、第 10 帧同相释放），第 i 个摆长按物理 L_i=360×(36/(36+i))² 递减、每周期完成 36+i 次摆动，摆球颜色自左向右粉→琥珀→青→蓝→紫渐变，带淡淡摆弧轨迹，10–46 帧 'in'（dur 36）自左向右错峰弹出（摆波已在运行），118–138 帧 'out'（dur 20）摆球缩小消失；右下小图横杆中心 x 1050、y 430、杆宽 300、9 个摆、最长摆长 170、摆球半径 11、base 24、cycle 300、第 55 帧释放、琥珀/蓝双色，55–85 帧入场、122–138 帧消失；首尾两帧只有标题、大字与代码行；左下角一行等宽小字「M.pendulumWave(frame, { n: 15 })」（22px，奶油 55% 透明）全程静止。

纪律：摆波必须是真周期比（第 i 个摆每 cycle 完成 base+i 次、摆长 ∝ (base/(base+i))²），不许用正弦相位偏移冒充；整周期末必须严格回到同相；入场摆自左向右错峰弹出，不许整图淡入；除标题、大字、左下角代码行外不许加别的元素；不许渐变背景、相机运动、颗粒噪点、音效。
`,
    notes: '回填条目：成片随 v0.120.0 发布（pendulumWave 原语首发配套 composition），本 prompt 按已上线源码逐段转写，标注「复现 prompt」。静帧审查（0 帧只有标题与 PHASE / 40 帧摆列编织中 / 80 帧 hero 波形 + 右下琥珀/蓝小摆列 / 110 帧摆线交叉成辫 / 149 帧与 0 帧字节一致）通过；首版静帧摆长递减过陡（base 18 最短摆仅最长 0.32 倍、左端摆球出画），composition 改 base 36 / cycle 420 / amp 22 后复验。node 实测：at 前为空、out 后消失、n 0 不画、默认 15 摆、自定义 n、in 中段部分入场、整周期末摆球位置与释放帧严格一致、中段已漂移、sustain 续摆、amp 0 静止、decay 缩幅、自定义颜色、帧纯函数。成片 mp4 抽帧（80 帧）与静帧像素比对均值通道差 1.227（H.264 压缩噪声级），ffprobe 150 帧 = durationInFrames，整片渲染 20.9 秒。站点演示卡无头 Chrome 验证见当轮报告。',
  },
];
