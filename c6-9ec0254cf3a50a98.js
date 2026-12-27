Object.assign(stories,{"19":{"name":"重伤战士唐占云与宣威乡亲的生死情谊","body":["虎头山战斗当中，红军战士唐占云左肩、左腿被子弹击穿，身受重伤无法跟着大部队长途行军。红军首长一开始打算用团长的马驮着他转移，走到田坝红石岩陡坡时，因山路陡峭马匹无法通行。部队反复商议之后，决定把生命垂危的唐占云留在崔家村休养，红军收容队拿出六块大洋托付村民崔朝臣照料他。","崔朝臣冒着被国民党乡保武装抓捕杀头的风险，偷偷把唐占云藏在家中疗伤，乡亲们也轮流给他送草药、送粮食。","唐占云伤愈之后，留在宣威生活，一辈子都把崔家村乡亲当作自己的亲人，这段红军和当地百姓患难与共的往事，一代代在田坝当地流传下来。"],"notes":[["原文出处","今日头条转载自《掌上曲靖》，王光云《红军重伤员唐占云的“宣威弟兄”》"]]},"20":{"name":"群众冒险救助掉队负伤红军战士","body":["大部队匆匆离开东村后，有两名红军战士因长途行军负伤、体力透支，无法跟上大部队主力，被迫留在东村附近的山林中。国民党追兵紧随红军之后进入嵩明，四处搜捕掉队红军。东村几位贫苦村民冒着被杀头的风险，偷偷给山林里的伤员送去粗粮、草药，把伤员藏在山洞和废弃窝棚中。","敌人多次进村盘查，村民都一口咬定没有见过红军。但后来敌人搜查不断加剧，两名战士最终不幸被抓捕杀害。当地百姓悄悄掩埋了烈士遗骸，默默记住红军的恩情，不敢公开悼念。"],"notes":[["原文出处","东村社区红色记忆收藏馆"]]},"21":{"name":"红军过楼，青石板街上短暂的军民相逢","body":["村子里的过街楼后来被当地人命名为“红军过楼”，这条穿过门楼的老街就是今天的红军街。当年大部队行军途经门楼，长长的队伍沿着青石板街道有序行进，红军战士没有随意闯入百姓宅院，全部在街边空地上短暂歇脚。","据当年亲历的村民回忆，红军路过时秋毫无犯，休息时就席地坐在街边，不踩庄稼、不乱拿村民家中物品，还有部分战士向悄悄观望的村民宣讲抗日救国、打富济贫的道理。","这条街巷被完整保留下来，如今已经成为研学参观的核心地点，门楼之上“红军过楼”的题字，静静地记录下当年红军队伍过境的难忘场景。"],"notes":[["原文出处","曲靖市麒麟区红军长征过曲靖纪念馆"]]}})
register(5,"<section id=\"strategy\" aria-label=\"军民鱼水\" hidden>\n  <div id=\"stage\" aria-hidden=\"true\">\n    <canvas id=\"view\"></canvas>\n    <div id=\"shade\"></div>\n    <div id=\"inscription\"></div>\n  </div>\n  <div id=\"scene-ui\">\n    <header>\n      <button id=\"contents\" aria-label=\"故事目录\" aria-expanded=\"false\" aria-controls=\"toc\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 10h20 M4 18h15\"/></svg></button>\n      <span id=\"position\"></span>\n      <button id=\"foley\" aria-label=\"开启旁白、配乐和环境音效\" aria-pressed=\"false\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 11h5l6-5v16l-6-5H4z\"/><path class=\"on\" d=\"M19 10q4 4 0 8m3-11q7 7 0 14\"/><path class=\"off\" d=\"m19 11 6 6m0-6-6 6\"/></svg></button>\n    </header>\n    <div id=\"dateline\"></div>\n    <div id=\"caption\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n    <button id=\"cue\" hidden></button>\n    <button id=\"skipRead\" hidden>跳过互动</button>\n    <div id=\"seekBar\" tabindex=\"0\" role=\"slider\" aria-label=\"按句选读\" aria-valuemin=\"1\" aria-orientation=\"horizontal\">\n      <div class=\"seekInfo\"><span id=\"guide\"></span><span id=\"ordinal\"></span></div>\n      <div id=\"timeline\"><i></i><span id=\"ticks\"></span><b></b></div>\n    </div>\n    <div id=\"transport\">\n      <button id=\"pauseStory\" aria-label=\"暂停\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\" stroke-width=\"2.8\"/></svg></button>\n      <button id=\"openNote\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6C10 4 6 4 2 4v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v14\"/></svg>查看原文</button>\n      <div id=\"steps\">\n        <button id=\"prevLine\" aria-label=\"上一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 9l7 7 7-7\"/></svg></button>\n        <button id=\"nextLine\" aria-label=\"下一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 15l7-7 7 7\"/></svg></button>\n      </div>\n      <button id=\"goNext\" hidden><span></span><svg viewBox=\"0 0 24 24\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></button>\n    </div>\n    <div id=\"problem\" role=\"status\" hidden><span></span><button>重新加载</button></div>\n  </div>\n<div id=\"veil\" hidden></div>\n  <nav id=\"toc\"  role=\"dialog\" aria-label=\"故事目录\" aria-modal=\"true\" hidden>\n    <header><strong>军民鱼水</strong><button id=\"quitToc\" aria-label=\"关闭目录\">×</button></header>\n    <div id=\"choices\"></div>\n    <small>演绎插画 · 互动审阅</small>\n    <footer>\n      <button id=\"toBook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0 0 4h12M5 5v15M9 3v15m3-11h4m-4 4h3\"/></svg>篇章封面</button>\n      <button id=\"toMap\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 17 9 6l4 6 3-4 6 9M5 20h14M7 10l2 1 2-1\"/><circle cx=\"16\" cy=\"4\" r=\"1.6\"/></svg>山河长卷</button>\n    </footer>\n  </nav>\n  <section id=\"journal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"历史手记\" hidden>\n    <header><strong>历史手记</strong><div><button id=\"minus\" aria-label=\"缩小字号\">字−</button><button id=\"plus\" aria-label=\"放大字号\">字＋</button><button id=\"quitNote\" aria-label=\"关闭手记\">×</button></div></header>\n    <article id=\"text\" tabindex=\"0\"></article>\n    <div id=\"paperProgress\"></div>\n  </section>\n</section>\n\n<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;pointer-events:none\">\n  <defs>\n    <!-- 仅作用于按钮底纸，文字和按区保持平直。 -->\n    <filter id=\"deckle\" x=\"-6%\" y=\"-15%\" width=\"112%\" height=\"130%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".23 .34\" numOctaves=\"3\" seed=\"27\" result=\"grain\"/>\n      <feDisplacementMap in=\"SourceGraphic\" in2=\"grain\" scale=\"5\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"paperEdge\"/>\n      <feColorMatrix in=\"grain\" type=\"saturate\" values=\"0\" result=\"mono\"/>\n      <feComposite in=\"mono\" in2=\"paperEdge\" operator=\"arithmetic\" k2=\".16\" k3=\"1\" k4=\"-.076\" result=\"tooth\"/>\n      <feComposite in=\"tooth\" in2=\"paperEdge\" operator=\"in\"/>\n    </filter>\n  </defs>\n</svg>\n\n","\n*{box-sizing:border-box} [hidden]{display:none!important}\n:root{--paper:url(\"media/a7a6de4bc3af642f9a45b4eb.webp\");--gold:#f0cb8a;--ivory:#fff4db;--sans:\"Noto Sans SC\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;--serif:\"Noto Serif SC\",\"Songti SC\",serif}\nhtml,body{margin:0;height:100%;background:#080c0b;color:var(--ivory);font-family:var(--sans);overscroll-behavior:none}\nbody{display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#414033,#0d1514 48%,#060908)}\nbutton{appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border:none;background:none;font:inherit;display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;cursor:pointer;color:inherit;padding:0;transition:transform .19s ease,filter .2s ease}\nbutton:active,.pressed{transform:translateY(1px) scale(.95);filter:brightness(.79);transition-duration:.085s}\nbutton:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media(hover:hover){button:hover{filter:brightness(1.17)}}\nsvg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n#app{width:min(100vw,max(320px,53vh));height:100vh;height:100dvh;min-height:0;position:relative;isolation:isolate;overflow:hidden;container-type:size;touch-action:pinch-zoom;box-shadow:0 0 75px #0007;background:#0d100e}\n@media(max-aspect-ratio:7/10){#app{width:100vw}}\n@media(min-width:660px){#app{width:min(100vw,46.16dvh);min-width:min(330px,100vw)}}\n@media(max-height:490px) and (orientation:landscape){#app{width:46.16dvh;min-width:0}}\n.scene,.layer,#scene,#front,#navArt,.shot{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n#scene{background:linear-gradient(#0b1315,#222923 39%,#10100c 52%,#110f0b)}\n.fallback{position:absolute;inset:0;background:linear-gradient(13deg,#100f0b 52%,#8d6d3b 52.13%,#36362a 52.4%,transparent 65%);opacity:.64}\n/* 完整合成图按原比例居中，所有图层共用同一画幅。 */\n#app{--cw:min(100cqw,46.153846cqh);--ch:min(100cqh,216.666667cqw)}\n#front{isolation:isolate;pointer-events:auto;inset:0;margin:auto;width:var(--cw);height:var(--ch)}\n#scene{overflow:hidden}\n.edges{position:absolute;inset:0;margin:auto;width:100cqw;height:100cqh;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);pointer-events:none}\n#front>.edges{z-index:-1}\n#art{position:absolute;inset:0}\n.vista{position:absolute;left:50%;top:var(--mid,40%);width:100cqw;height:auto;transform:translate(-50%,-40%);pointer-events:none;mask-image:linear-gradient(transparent var(--a),black var(--b) var(--c),transparent var(--d))}\n#empty{width:114%;height:auto;left:-7%;mask-image:linear-gradient(transparent,black 5% 74%,transparent 85%)}\n#people{clip-path:polygon(0 7%,100% 7%,100% 51%,70% 47%,0 45%);mask-image:linear-gradient(102deg,black var(--at,-22%),transparent calc(var(--at,-22%) + 18%)),linear-gradient(transparent 7%,black 12%),linear-gradient(192deg,black 44.8%,transparent 46.5%);mask-composite:intersect}\n#people,#letter,#ink2{opacity:0}\n/* 硬裁切先排除画内图标和 1394px 以下的印字。遮罩只负责柔边和显现。 */\n#letter,#ink2{clip-path:polygon(0 46%,100% 46%,100% 75%,0 75%);mask-image:linear-gradient(transparent 46%,black 48.1% 74.15%,transparent 75%),linear-gradient(105deg,#000 var(--flow,-30%),transparent calc(var(--flow,-30%) + 20%));mask-composite:intersect}\n#letter{clip-path:polygon(0 46%,77% 46%,68% 57%,58% 60%,42% 61.5%,0 65%)}\n#ink2{clip-path:polygon(0 65%,42% 61.5%,58% 60%,68% 57%,77% 46%,100% 46%,100% 75%,0 75%)}\n#art.ready #letter{clip-path:inset(46% 0 25%)}\n#art.ready #ink2{visibility:hidden}\n#app.finished #haze{visibility:hidden}\n#night{background:linear-gradient(#040d10cc,#08131699 22%,#050f0f50 37%,#060b0b3d 42%,#090d0de6 60%,#0e0f0cee 95%);opacity:1}\n#sun{background:radial-gradient(ellipse 26% 10% at 35% 21%,#ffc47366,transparent);mix-blend-mode:screen;opacity:0}\n#haze{position:absolute;left:0;top:20%;width:100%;height:27%;opacity:.45;pointer-events:none}\n#gate,#wait,#error{position:absolute;inset:51% 0 auto;display:flex;align-items:center;flex-direction:column;text-align:center}\n#gate{inset:53.2% 0 auto;animation:enter .48s ease-out both}\n@keyframes enter{from{opacity:0}to{opacity:1}}\n.kicker{font:600 clamp(16px,4.8cqw,26px) var(--serif);letter-spacing:.25em;display:flex;gap:3.7cqw;align-items:center;justify-content:center;padding-left:.25em;color:#ebd1a6}\n.kicker:before,.kicker:after{content:\"\";height:1px;width:11cqw;background:linear-gradient(90deg,transparent,#d6b176)}\n.kicker:after{transform:scaleX(-1)}\n#go{margin-top:5.4cqh;height:clamp(52px,7.1cqh,82px);width:55cqw;font-size:clamp(18px,5.4cqw,30px);font-weight:600;gap:3cqw;letter-spacing:.16em;padding-left:.15em}\n.paper{position:relative;isolation:isolate;color:#fff7e3;text-shadow:0 1px 2px #35200c88;filter:drop-shadow(0 2px 3px #0006)}\n.paper:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(#89725a,#6f533b),var(--paper) center/100% 100%;background-blend-mode:multiply;mask:var(--paper) center/100% 100%;box-shadow:inset 0 -2px 4px #170f0855}\n#go svg{width:1.25em;height:1.25em}\n#silent{margin-top:1.85cqh;gap:9px;letter-spacing:.12em;color:#ebdeca;font-size:clamp(14px,4cqw,23px);min-width:40cqw}\n#silent svg{width:1.18em;height:1.18em}\n#wait{inset:59% 0 auto;gap:22px;font:500 clamp(14px,4.2cqw,21px) var(--serif);color:#ead5ad;letter-spacing:.23em}\n#wait:before{content:\"\";width:36%;height:2px;background:linear-gradient(90deg,transparent,#dfaf5e,transparent);animation:breathe 1.5s ease-in-out infinite alternate}\n@keyframes breathe{from{opacity:.55}to{opacity:1}}\n#error{gap:20px}#retry{width:165px}\n#gate .foot{position:absolute;top:36.6cqh;font-size:clamp(11.5px,3.32cqw,17px);letter-spacing:.17em;color:#c7ab82;white-space:nowrap}\n#gate .foot em{font-style:normal;margin:0 .5em}\n#controls{position:absolute;top:max(1.1cqh,env(safe-area-inset-top));left:1.7%;right:1.7%;z-index:4;display:flex;justify-content:space-between;align-items:center}\n#controls button{width:max(12cqw,44px);height:max(12cqw,44px)}\n#controls button:active{transform:none;filter:brightness(.75)}\n#controls button:active svg{transform:scale(.95)}\n#controls svg{width:clamp(20px,6cqw,30px);height:auto;filter:drop-shadow(0 1px 2px #090b0b)}\n#controls .off,#controls .on{display:none}\n#sound[aria-pressed=true] .on,#sound[aria-pressed=false] .off{display:block}\n#mast{opacity:0}\n#advance{position:absolute;left:17%;width:66%;bottom:0;height:8%}\n#resume{position:absolute;bottom:0;width:100%;display:flex;gap:4cqw;justify-content:center;font-size:clamp(14px,4cqw,22px);background:linear-gradient(transparent,#100f0c 18%);padding-bottom:clamp(0px,calc(var(--ch)*.08 - 44px),8px)}\n/* 定格使用原画图标，保留触摸与键盘按钮。静音另加斜线。 */\n#app.finished #controls:not(.back){width:var(--cw);left:50%;right:auto;transform:translateX(-50%);top:calc(50% - var(--ch)*.451);height:0}\n#app.finished #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153));position:relative}\n#app.finished #controls:not(.back) svg{visibility:hidden}\n#app.finished #controls:not(.back) #sound[aria-pressed=false]:after{content:\"\";width:calc(var(--cw)*.075);height:2px;background:#fff4db;transform:rotate(45deg);position:absolute;box-shadow:0 1px 2px #111}\n#resume button{width:36cqw;letter-spacing:.09em;height:calc(var(--ch)*.06)}#resume .muted:before{background:linear-gradient(#4f493d,#39362c),var(--paper) center/cover;background-blend-mode:multiply}\n#pages,.folio{position:absolute;inset:0;overflow:hidden;background:#0c0e0c}\n#pages{animation:enter .32s both}\n/* 按区随原画缩放。江谷晨光 941×1672，篇章保留独立画幅。 */\n#app{--safe-top:env(safe-area-inset-top,0px);--safe-bottom:env(safe-area-inset-bottom,0px)}\n.frame,#controls.back{\n --pad:max(0px,calc(var(--safe-top) - 2cqh));\n --foot:max(0px,calc(var(--safe-bottom) - 3cqh));\n --available:calc(100cqh - var(--pad) - var(--foot));\n --h:min(var(--available),216.666667cqw);--w:calc(var(--h)*.46153846);\n --shift:calc((var(--pad) - var(--foot))*.5)\n}\n.catalog .frame,#app.inCatalog #controls.back{--shift:0px;--w:min(106cqw,56.2799cqh);--h:min(188.3443cqw,100cqh)}\n.frame{position:absolute;left:calc((100% - var(--w))/2);top:calc((100% - var(--h))/2 + var(--shift));width:var(--w);height:var(--h)}\n#controls.back{width:100%;left:50%;right:auto;transform:translateX(-50%);height:0;top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.4583 + var(--shift)))}\n#controls.back button:not(#chapterName){width:max(44px,15cqw)}\n.painting{position:absolute;inset:0;pointer-events:none}\n.catalog{background:linear-gradient(#1b1c19,#141411)}\n.catalog .painting:before,.catalog .painting:after{content:\"\";position:absolute;left:0;width:100%;height:100%;transform:scaleY(-1);background:var(--landscape) center/100% 100%;pointer-events:none}\n.catalog .painting:before{bottom:calc(100% - 2px);mask-image:linear-gradient(black,transparent 4.1%)}\n.catalog .painting:after{top:calc(100% - 2px);mask-image:linear-gradient(transparent 94.6%,black)}\n\n\n.bleed{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}\n.folio{isolation:isolate}\n.directory{position:absolute;left:50%;top:0;width:100cqw;height:100%;transform:translateX(-50%);pointer-events:none}\n#app.inCatalog #controls.back{top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.448))}\n#controls.back svg{stroke-width:1.15}\n#controls.back #sound svg{width:clamp(20px,6.3cqw,32px)}\n.incoming{pointer-events:none;will-change:transform,opacity}\n.incoming .frame{will-change:transform}\n#hotspots{position:absolute;inset:0}\n#hotspots button{position:absolute;transform:translate(-50%,-50%);border-radius:6px}\n#hotspots button:active{background:radial-gradient(ellipse,#f6d77f36,transparent 72%)}\n@media(hover:hover){#hotspots button:hover{background:radial-gradient(ellipse,#f6d77f22,transparent 72%)}}\n#hotspots .chapter{width:39%;height:7%;min-height:min(44px,7.8%);border-radius:0}\n#hotspots .chapter:active,#hotspots .row:active{background:linear-gradient(90deg,transparent,#e7b56326 25%,#e7b56314 76%,transparent)}\n#hotspots button:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n#hotspots .begin{width:38%;height:6%}\n#hotspots .row{width:min(84cqw,100%);min-height:0}\n#hotspots .next{width:40%;height:min(9%,max(44px,6%));min-height:0}\n#controls .home{display:none}#controls.back .home{display:block}#controls.back .menu{display:none}\n#chapterName{font-size:clamp(13px,3.8cqw,20px);letter-spacing:.1em;color:var(--gold)}\n#chapterName:empty{display:none}\n#article{background:#f7edd8;color:#30271e;position:absolute;inset:1.5% 1%;z-index:6;display:flex;flex-direction:column;box-shadow:0 0 40px #0008;animation:enter .22s ease-out}\n#article header{padding:5px 14px 4px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ab8b5d}\n#article strong{font:700 17px var(--serif);letter-spacing:1px}\n#article strong:before{content:\"\";border-left:6px solid #962f21;margin-right:10px}\n#article button{color:#86321c}\n#reading{overflow:auto;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;flex:1;padding:18px 20px 32px;line-break:strict}\n#reading h1{font:800 24px/1.48 var(--serif);text-align:center;margin:10px 0 22px;text-wrap:balance}\n#reading small{display:block;text-align:center;font-size:14px;color:#893022;letter-spacing:2px}\n#reading p{font-size:18px;line-height:1.85;text-indent:2em;margin:0 0 .55em;text-align:justify}\n#reading aside{font-size:14px;line-height:1.65;margin-top:18px;color:#554535}#reading b{color:#8f3823;display:block;margin-bottom:4px}\n#reading button{margin:24px auto 0}\n@media(max-height:690px){#gate .foot{top:38.5cqh}#go{margin-top:3.6cqh}}\n@media(max-height:490px) and (orientation:landscape){#gate .foot{display:none}#go{font-size:14px;height:38px;width:75cqw}#silent{font-size:12px;margin:0}#resume button{width:42%;font-size:12px}.kicker{font-size:12px}#controls{top:0}#controls button{height:33px;min-height:33px}#controls svg{width:16px}#controls #chapterName{font-size:10px}#hotspots button{min-height:22px}#reading{padding:12px}#reading p{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n.expanded .shot{mask-image:linear-gradient(90deg,transparent,#000 7% 93%,transparent),linear-gradient(#000 20%,transparent 27% 54%,#000 61%);mask-composite:intersect}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5){\n #front{width:100%;height:100%}\n #art{top:auto;height:216.666667cqw}\n #app.finished #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.finished #controls:not(.back) svg{visibility:visible}\n #app.finished #controls:not(.back) #sound:after{display:none}\n #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)}\n #app.finished #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)!important}\n}\n/* 两端仍使用 v02 原入口与原定格。中途保留顶栏真实点击区。 */\n#dawn {pointer-events:none; opacity:0}\n#gate[inert]{pointer-events:none;animation:none}\n#app.dawning #controls:not(.back) {\n  width:var(--cw);left:50%;right:auto;transform:translateX(-50%);\n  top:calc(50% - var(--ch)*.451);height:0;color:#fff4db\n}\n#app.dawning #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153))}\n#app.dawning #controls:not(.back) svg{stroke-width:1.18;width:calc(var(--cw)*.064)}\n#app.dawning #controls:not(.back) #menu svg{width:calc(var(--cw)*.061)}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5) {\n #app.dawning #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.dawning #controls:not(.back) svg,#app.dawning #controls:not(.back) #menu svg{width:clamp(20px,6cqw,30px);stroke-width:1.65}\n}\n#battleIntro{position:absolute;inset:0;z-index:3;overflow:hidden;background:#130d09;color:#f3ebdd;text-align:center}\n#battleIntro .land{position:absolute;inset:0;background-size:cover;background-position:center}\n#battleIntro h1{position:absolute;top:19%;width:100%;font:700 12cqw var(--serif);letter-spacing:.1em;text-shadow:0 4px 18px #120904}\n#battleIntro small{display:block;margin-top:1em;font:400 4.4cqw var(--serif);color:#f0ca8e}\n#battleIntro p{position:absolute;bottom:13%;padding:12px 7%;width:100%;font:400 clamp(17px,4.8cqw,19px)/1.8 var(--sans);background:#0b0907;box-shadow:0 0 26px 24px #0b0907}\n#battleIntro p:empty{display:none}\n#battleIntro button{position:absolute;right:5%;bottom:max(4%,env(safe-area-inset-bottom));color:#ecd0a1;min-height:44px;font:15px var(--sans);padding:0 12px}\n#battleIntro h1{top:12%;padding:12px 0;background:#160f0b;box-shadow:0 0 28px 20px #160f0b;margin:0}\n#battleIntro small{margin-top:.5em}\n\n#battleIntro h1{background:transparent;box-shadow:none;isolation:isolate}\n#battleIntro h1:before{content:\"\";position:absolute;inset:-30px -15%;background:linear-gradient(transparent,#130e09 18% 82%,transparent);z-index:-1;mask-image:radial-gradient(ellipse at center,black 61%,transparent 91%)}\n@keyframes scoreTurn{to{transform:rotate(360deg)}}\n@media(prefers-reduced-motion:no-preference){\n #sound svg{animation:scoreTurn 18s linear infinite paused}\n #app.music-playing #sound svg{animation-play-state:running}\n}\n\n\n\n\n\n#strategy {\n  --ink:#0b0907;--iv:#f3ebdd;--ochre:#e3bd85;--red:#982d21;\n  --bottom:max(6px,var(--safe-bottom));--top:max(10px,var(--safe-top));\n  --pad:clamp(20px,5.8cqw,24px);\n  position:absolute;inset:0;z-index:8;isolation:isolate;overflow:hidden;color:var(--iv);\n  font:400 16px/1.6 \"Source Han Sans SC\",\"思源黑体\",var(--sans);touch-action:pinch-zoom;\n}\n#strategy button{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}\n#strategy button:disabled{opacity:.5;cursor:default}\n#strategy svg{stroke-width:1.4}\n#stage,#view,#shade,#scene-ui,#veil{position:absolute;inset:0;width:100%;height:100%}\n#stage{pointer-events:none}\n#scene-ui{isolation:isolate}\n#shade{\n  background:linear-gradient(to bottom,var(--ink) 0,rgba(11,9,7,.93) calc(var(--top) + 36px),transparent 21%,transparent 68%,var(--ink) 89%);\n}\n#strategy header,#transport,#toc footer,#journal header div{display:flex;justify-content:space-between;align-items:center}\n#scene-ui>header{position:absolute;z-index:1;top:var(--top);left:3%;right:3%;text-align:center}\n#dateline,#inscription{pointer-events:none}\n#contents svg,#foley svg{width:25px;height:25px}\n#position{font:600 clamp(16px,4.55cqw,20px)/1.4 var(--serif);letter-spacing:.08em}\n#position b,#choices b{color:var(--ochre);font:500 .92em var(--sans);border-right:1px solid #c8a06aa8;padding-right:.7em;margin-right:.7em}\n#foley[aria-pressed=false] .on,#foley[aria-pressed=true] .off{display:none}\n#dateline,#inscription{position:absolute;left:0;right:0;text-align:center;color:#f4d4a1;letter-spacing:.12em;font-size:clamp(14px,3.95cqw,18px)}\n#dateline{top:calc(var(--top) + 49px)}\n#dateline:not(:empty),#inscription:not(:empty){isolation:isolate;padding:4px 0}\n#dateline:not(:empty):before,#inscription:not(:empty):before{\n  content:\"\";position:absolute;inset:-18px -12% -37px;z-index:-1;\n  background:linear-gradient(var(--ink) 0 57%,#0b0907bb 68%,transparent);\n  mask-image:radial-gradient(ellipse 66% 98% at 50% 10%,black 60%,transparent);\n}\n#inscription{top:calc(var(--top) + 55px);font-family:var(--serif);display:flex;justify-content:center;gap:4cqw;letter-spacing:.07em}\n#inscription span{transition:opacity .48s}\n#caption{\n  position:absolute;inset:auto 0 calc(var(--bottom) + clamp(94px,12cqh,118px));min-height:3.55em;\n  padding:0 var(--pad);display:flex;align-items:center;line-height:1.76;letter-spacing:.035em;\n  font-size:clamp(17px,4.8cqw,19px);line-break:strict;overflow-wrap:anywhere;text-wrap:pretty;\n  text-indent:2em;background:var(--ink);box-shadow:0 36px var(--ink),0 -12px var(--ink),0 -19px 19px 6px var(--ink);\n}\n#caption.continuation{text-indent:0}\n#caption>span{width:100%;text-wrap:balance}\n#caption .together{white-space:nowrap}\n#transport{position:absolute;bottom:var(--bottom);left:var(--pad);right:var(--pad);height:50px;color:var(--ochre)}\n#transport button{font-size:15px;letter-spacing:.04em;gap:3px}\n#openNote svg{width:19px}\n#pauseStory svg{width:19px}\n#steps{display:flex;position:relative}\n#steps:after{content:\"\";position:absolute;left:50%;top:14px;bottom:14px;width:1px;background:#fbe0ae80}\n#steps svg{width:20px}\n#steps button:disabled{opacity:.32}\n#goNext svg{width:17px;stroke-width:1.8}\n#seekBar{position:absolute;left:var(--pad);right:var(--pad);bottom:calc(var(--bottom) + 50px);height:44px;color:#cfb48b;\n  cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\n#seekBar:focus-visible{outline:1px solid var(--ochre);outline-offset:3px}\n.seekInfo{display:flex;justify-content:space-between;align-items:center;line-height:22px;letter-spacing:.04em;font-size:14px}\n#ordinal{font-variant-numeric:tabular-nums;color:#cfbfa9;white-space:nowrap}\n#timeline{position:relative;height:2px;top:8px;background:#c8a06a55}\n#timeline i,#paperProgress{display:block;height:100%;background:#c8a06a;transform-origin:left}\n#timeline b,#ticks em{position:absolute;left:var(--x);top:50%;background:#c8a06a;transform:translate(-50%,-50%) rotate(45deg)}\n#ticks em{width:4px;height:4px}\n#timeline b{width:8px;height:8px;background:#f9dca5;box-shadow:0 0 0 2px var(--ink),0 0 9px #e1aa5c80;transition:width .15s,height .15s}\n.selecting #timeline b{width:12px;height:12px}\n.selecting #ordinal,.atEnd #guide{color:#ffdb9e}\n.selecting #inscription span{transition:none}\n#cue{\n  position:absolute;top:52%;width:118px;height:84px;left:73%;margin:-42px 0 0 -59px;touch-action:none!important;\n  user-select:none;-webkit-user-select:none;color:#ffe0a2;font-size:14px;letter-spacing:.05em;\n}\n#cue:before,#cue:after{content:\"\";position:absolute;box-shadow:0 0 7px #513716;border:1px solid currentColor}\n#cue:before{width:9px;height:9px;transform:rotate(45deg);background:#ffebb7}\n#cue:after{width:30px;height:30px;border-radius:50%;animation:waterRing 2.6s ease-out infinite}\n@keyframes waterRing{0%{opacity:.15;transform:scale(.45)}28%{opacity:1}100%{opacity:0;transform:scale(1.68)}}\n#cue span{\n  position:absolute;top:calc(50% + 34px);right:5%;white-space:nowrap;background:#0b0907;\n  padding:3px 9px;box-shadow:0 0 17px 11px #0b0907;line-height:1.45\n}\n#cue.dragging{opacity:0}\n#cue.hold{left:50%;top:45%;width:78%;height:31%;margin:-15.5cqh 0 0 -39%}\n#cue.hold span{right:auto;top:auto;bottom:0}\n#cue.hold:before{background:none;width:6px;height:15px;border-width:0 2px;transform:none}\n#cue.hold:after{animation:none;width:39px;height:39px}\n#cue.paperEdge{width:122px;height:94px;top:49%;left:76%;margin:-47px 0 0 -61px;cursor:ew-resize}\n#cue.paperEdge:before{background:none;transform:rotate(45deg);border-width:0 0 2px 2px;width:12px;height:12px}\n#cue.paperEdge:after{animation:none;width:38px;height:38px;background:#33230f91;z-index:-1}\n#cue.paperEdge{isolation:isolate}\n#cue:active{transform:none;filter:none}\n#problem{position:absolute;top:36%;left:0;right:0;text-align:center;background:var(--ink);padding:15px;box-shadow:0 0 21px 15px var(--ink)}\n#problem button{margin:10px auto 0;color:var(--ochre)}\n#veil{background:#05040296}\n#toc,#journal{position:absolute;border-radius:3px;box-shadow:0 12px 48px #000a}\n#toc{\n  top:var(--top);left:3%;right:3%;max-height:calc(100% - var(--top) - var(--bottom));overflow:auto;\n  background:linear-gradient(#1f211e,#100e0b);padding:5px 5% 10px;outline:1px solid #b899645e;outline-offset:-6px\n}\n#toc header{border-bottom:1px solid #b899643d;padding:7px 0}\n#toc strong{font:600 22px var(--serif);letter-spacing:.16em}\n#toc footer{border-top:1px solid #b899643d;color:var(--ochre);font-size:clamp(15px,4cqw,17px);padding:16px 0 10px;gap:12px}\n#toc footer button{flex:1;min-height:48px;letter-spacing:.08em}\n#toc footer svg{display:none}\n#toc footer button:focus-visible{outline-offset:2px}\n#toc small{display:block;text-align:center;font-size:13px;color:#d7be98;margin:4px auto}\n#choices{padding:10px 0}\n#choices button{width:100%;justify-content:flex-start;font-size:clamp(16px,4.55cqw,20px);height:clamp(44px,7cqh,60px)}\n#choices button[aria-current=true]{color:#ffdb9e}\n#choices button.done:after{content:\"已读\";color:#e0b98b;font-size:13px;margin-left:auto}\n#quitToc,#quitNote{font-size:28px;font-weight:300}\n#journal{inset:max(1%,var(--top)) 1.6% var(--bottom);color:#2f2116;background:var(--iv);display:flex;flex-direction:column;overflow:hidden}\n#journal:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:var(--paper) center/100% 100%;opacity:.76;mask-image:linear-gradient(to right,#000,transparent 5% 95%,#000),linear-gradient(#000,transparent 4% 96%,#000)}\n#journal header{padding:6px 8px 2px var(--pad);border-bottom:1px solid #b49b7c7a}\n#journal header strong{font:700 18px var(--serif);padding-left:10px;border-left:5px solid var(--red)}\n#journal button{color:var(--red)}\n#text{overflow:auto;flex:1;min-height:0;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;padding:0 var(--pad) 22px;line-break:strict;overflow-wrap:anywhere}\n#text figure{margin:0 calc(-1 * var(--pad));height:20cqh;background-size:cover;background-position:center 48%;mask-image:linear-gradient(black 74%,transparent)}\n#text small,#text aside b{display:block;color:#822a20;letter-spacing:.1em;font-size:14px}\n#text h1{font:700 clamp(23px,6.2cqw,27px)/1.42 var(--serif);margin:10px 0 22px;text-wrap:balance}\n#text p{margin:0 0 .55em;text-align:justify;line-height:1.85;font-size:var(--size,18px);text-indent:2em}\n#text aside{font-size:14px;line-height:1.65;margin:16px 0;color:#503923}\n#text button{margin:16px auto 0}\n#paperProgress{height:3px;background:var(--red)}\n#text .together{white-space:nowrap}\n@container (max-width:350px){\n  #toc footer{gap:9px}\n  #toc footer button{letter-spacing:.03em}\n}\n@media(max-height:675px){\n  #dateline,#inscription{top:calc(var(--top) + 42px)}\n  #transport button{font-size:14px;letter-spacing:0;gap:4px}\n  #caption{line-height:1.7;letter-spacing:0}\n  #cue span{top:calc(50% + 25px)}\n  #cue.hold span{top:auto}\n  #cue.hold{height:23%;margin-top:-11.5cqh}\n  #cue.hold{top:43%}\n  #cue.paperEdge{top:47%}\n}\n\n/* 复用启卷网页内嵌的纸纤维。总览「从头读」保留批准稿的完整原样。 */\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button){\n  position:relative;isolation:isolate;color:#faf2db;border:0;background:none;\n  font-family:var(--serif);font-weight:700;text-shadow:0 1px 1px #42220ec4;\n  filter:drop-shadow(0 2px 2px #160d0680);\n  transition:transform .19s cubic-bezier(.25,1.65,.52,1),filter .18s ease;\n}\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button)::before{\n  content:\"\";position:absolute;inset:var(--paper-pad,3px) 1px;z-index:-1;pointer-events:none;\n  background:radial-gradient(ellipse at 50% 50%,#a78562 0%,#ad8c64 37%,#ba9b71 74%,#ac865d),var(--paper) center/100% 100%;\n  background-blend-mode:multiply;\n  -webkit-mask:var(--paper) center/100% 100%;\n  mask:var(--paper) center/100% 100%;\n  box-shadow:inset 0 0 5px 1px #44250942;\n  filter:url(#deckle);\n}\n#app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):active,\n#steps:has(button:enabled:active){\n  transform:translateY(1px) scale(.95);filter:brightness(.84);transition-duration:.09s\n}\n#hotspots .begin:active{background:#1d10072e;clip-path:inset(12% 4%);border-radius:0}\n@media(hover:hover){\n  #app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):hover:not(:active){filter:brightness(1.12)}\n}\n#toc footer button{font-size:clamp(17px,4.7cqw,20px);--paper-pad:4px}\n#text button,#reading button,#problem button{width:clamp(134px,40cqw,190px);height:49px;letter-spacing:.09em;font-size:17px}\n#transport{gap:clamp(7px,2.2cqw,13px);--paper-pad:5px}\n#transport #pauseStory{flex:.85}\n#transport #openNote{flex:1.17}\n#transport #goNext,#steps{flex:1;min-width:88px}\n#steps button{flex:1}\n#steps button:disabled{opacity:.5}\n#transport svg{width:17px;flex-shrink:0}\n#transport #goNext svg{width:15px}\n@container (max-width:350px){\n  #transport{gap:6px}\n  #transport button{letter-spacing:0;gap:1px;font-size:14px}\n  #transport #openNote svg{width:15px}\n}\n@media(prefers-reduced-motion:reduce){\n  #app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button):active{transform:none}\n}\n/* 印面用同一套透明原稿，等比贴在题签右侧。短屏也按原画坐标对齐。 */\n.bookSeal,.catalogSeal{\n  position:absolute;display:block;pointer-events:none;user-select:none;\n  transform:translate(-50%,-50%) rotate(-3deg);\n  height:auto;aspect-ratio:1\n}\n.bookSeal{width:clamp(35px,10.5%,52px);left:16%;top:95%}\n.catalogSeal{width:clamp(30px,8.6%,47px);left:45.4%}\n.catalogSeal.waiting{visibility:hidden}\n#hotspots .chapter.stamped::after{\n  content:\"\";position:absolute;left:90%;width:31%;height:calc(var(--h)*.0708);\n  top:calc(50% + var(--row-offset)*max(0px,min(44px,var(--h)*.078) - var(--h)*.0708) - var(--h)*.0354)\n}\n@media(prefers-reduced-motion:no-preference){\n  .catalogSeal.impress{animation:stampIntoScroll .44s cubic-bezier(.2,.72,.27,1) both}\n  @keyframes stampIntoScroll{\n    0%{opacity:0;transform:translate(-50%,-58%) rotate(-8deg) scale(1.32)}\n    62%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(.96)}\n    100%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(1)}\n  }\n}\n\n/* 与篇章大印同色。小记号只占题名和箭头间的留白，不改变原画和热区。 */\n#hotspots .storyRead{\n  position:absolute;pointer-events:none;user-select:none;\n  top:50%;left:calc(50% + var(--read-offset));transform:translate(-50%,-50%);\n  display:grid;place-items:center;width:clamp(29px,var(--read-width),42px);\n  height:clamp(19px,calc(var(--read-width)*.59),24px);\n  font:600 clamp(12px,calc(var(--read-width)*.41),15px)/1 var(--serif);\n  letter-spacing:.04em;padding-left:.04em;white-space:nowrap;\n  color:#fff0ce;background:#a02a1c;border-radius:2px;\n  box-shadow:inset 0 0 0 1px #e39966,0 1px 3px #11060282;\n}\n#strategy [hidden]{display:none!important}\n#strategy{--spot:82%;--base:calc(var(--bottom) + clamp(94px,12cqh,118px));--slideY:48%}\n#strategy #caption{user-select:text;-webkit-user-select:text;background:var(--ink);box-shadow:0 52px var(--ink),0 -13px var(--ink),0 -24px 24px 5px var(--ink)}\n#strategy .together{white-space:nowrap}\n#strategy #dateline:not(:empty):before{mask-image:none;background:linear-gradient(#0b0907 63%,transparent)}\n#strategy #position{letter-spacing:.035em}\n#strategy #shade{background:linear-gradient(#0b0907 0,rgba(11,9,7,.93) calc(var(--top) + 31px),transparent 21%,transparent 56%,#0b0907 87%)}\n#battleIntro .land{will-change:transform,opacity}\n#battleIntro button{background:#0b0907;box-shadow:0 0 18px 10px #0b0907}\n\n#strategy #cue{margin:0;position:absolute;display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);height:48px;font-size:15px;line-height:1.4;color:#ffe3b1;isolation:isolate}\n#strategy #cue:after,#strategy #cue:before{display:none}\n#strategy #cue svg{width:26px;height:24px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round}\n#strategy #cue.turn{left:21%;top:26%;width:112px;gap:5px;background:radial-gradient(ellipse,#100d09 48%,#100d09df 61%,transparent 73%);text-shadow:0 1px 4px #000}\n#strategy #cue.turn:before{display:block;inset:5px -2px;width:auto;height:auto;transform:none;z-index:-1;border:0;border-top:1px solid #c8a06a90;border-bottom:1px solid #c8a06a90;background:#130e09;box-shadow:0 0 14px #000a;mask-image:linear-gradient(90deg,transparent,black 10% 90%,transparent)}\n#strategy #cue.trace{left:var(--spot);top:38.5%;width:54px;height:54px;cursor:ew-resize}\n/* 短屏握点放在门柱前，高屏落在脚下石板上，避开三人的手、脸和支撑腿。 */\n@media (max-aspect-ratio:10/21) and (min-height:720px){#strategy #cue.trace{top:min(67%,calc(100% - var(--base) - 113px))}}\n#strategy #cue.trace:before{display:block;inset:5px;transform:none;width:auto;height:auto;border-radius:50%;background:#261a0ded;border:1px solid #ffdda7;box-shadow:0 0 5px 3px #39230abd,0 0 0 4px #f9d18865;z-index:-1}\n#strategy #skipRead{position:absolute;top:calc(var(--top) + 42px);right:3%;height:44px;padding:0 6px;color:#efcd98;font-size:14px}\n#strategy #text figure{background-position:center 39%}\n#strategy[data-story=\"22\"] #text figure{background-position:center 33%}\n#strategy #caption{transition:none}\n#strategy[data-act=\"trace\"] #caption{text-indent:0;text-align:center}\n#strategy #caption span{line-break:strict}\n@media(max-height:680px){\n #strategy #guide{font-size:12px}\n #strategy #caption{letter-spacing:0;line-height:1.7}\n #strategy #cue.turn{top:24%}\n #strategy #skipRead{top:calc(var(--top) + 34px)}\n}\n@container (max-width:355px){\n #strategy #dateline{letter-spacing:.03em}\n #strategy #cue.turn{left:21%;width:102px}\n}\n\n",function(listen){
const musicBed=.39, musicOpen=.69
function storyLevel(lines,t){
  // 东村的空林与安葬沿用第二篇的低声处理，遇害后的间隙不抬起合唱。
  if(lines[0].story==='21'&&t>=lines[6].at){
    const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
    const hush=musicBed-.18*smooth((t-lines[6].at)/1.65)
    return hush+(musicOpen-hush)*smooth((t-lines.at(-1).end-.21)/1.95)
  }
  const next=lines.findIndex(line=>line.end>t)
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const lift=x=>musicBed+(musicOpen-musicBed)*x
  if(next<0)return lift(ease((t-lines.at(-1).end-.10)/.95))
  const until=lines[next].onset-t
  if(until<=0)return musicBed
  if(next===0)return lift(ease((until-.125)/.48))
  const elapsed=t-lines[next-1].end
  const gap=elapsed+until
  const depth=ease((gap-.70)/.90)
  return lift(depth*ease((elapsed-.10)/.78)*ease((until-.125)/.46))
}
// 由 Web Audio 时钟执行。只排入有变化的目标，恢复或跳句后从当下增益接续。
function scheduleBed(param,lines,origin,now,duration){
  const start=Math.max(0,now-origin)
  param.cancelScheduledValues(now)
  let previous
  for(let n=0;n*.035<=duration-start;n++){
    const value=storyLevel(lines,start+n*.035)
    if(previous!==value)param.setTargetAtTime(value,now+n*.035,n===0&&value>musicBed?.16:.055)
    previous=value
  }
}


 // 同一首曲贯穿所有章节。只改变一条音轨的增益，保留音头、余响和播放位置。

const reels=[{"id":"20","title":"重伤战士唐占云与宣威乡亲的生死情谊","name":"崔家村·唐占云","num":"壹","ch":5,"duration":36.5,"folio":"30","tags":[[0,7.649,"宣威 · 唐占云"],[7.67,13.941,"田坝 · 红石岩"],[13.95,19.655,"崔家村"]],"effects":[[7.864,"hoof",0.6],[8.42,"hoof",0.6],[9.035,"hoof",0.75],[9.784,"hoof",0.68],[10.819,"hoof",0.5],[14.325,"sheet",0.42],[19.744,"wood",0.31],[23.022,"leaf",0.47],[25.67,"wood",0.28],[27.549,"hinge",0.45]],"shots":[{"start":0,"end":7.67,"art":["R5","20A"],"lines":["虎头山战斗中，唐占云左肩、左腿负了重伤，","没法再跟着队伍长途行军。"],"cut":4.8},{"start":7.67,"end":13.95,"art":["20B"],"lines":["大家想用团长的马驮他走。","可红石岩的坡太陡，马也过不去。"],"cut":10.45},{"start":13.95,"end":19.69,"art":["20C","20D","20E"],"lines":["收容队拿出六块大洋，","把唐占云托付给崔家村的崔朝臣。"],"cut":16.199},{"start":19.69,"end":27.44,"art":["20E","20F"],"lines":["崔朝臣冒着生命危险，把他藏在家里。","乡亲们轮流来，送草药，也送粮食。"],"cut":23.4},{"start":27.44,"end":36.5,"art":["20G","20E"],"lines":["伤好后，唐占云留在了宣威。","一辈子，他都把崔家村的乡亲当作自己的亲人。"],"cut":30.79}],"cues":[{"at":0,"end":4.8,"text":"虎头山战斗中，唐占云左肩、左腿负了重伤，","shot":0},{"at":4.8,"end":7.67,"text":"没法再跟着队伍长途行军。","shot":0},{"at":7.67,"end":10.45,"text":"大家想用团长的马驮他走。","shot":1},{"at":10.45,"end":13.95,"text":"可红石岩的坡太陡，马也过不去。","shot":1},{"at":13.95,"end":16.199,"text":"收容队拿出六块大洋，","shot":2},{"at":16.199,"end":19.69,"text":"把唐占云托付给崔家村的崔朝臣。","shot":2},{"at":19.69,"end":23.4,"text":"崔朝臣冒着生命危险，把他藏在家里。","shot":3},{"at":23.4,"end":27.44,"text":"乡亲们轮流来，送草药，也送粮食。","shot":3},{"at":27.44,"end":30.79,"text":"伤好后，唐占云留在了宣威。","shot":4},{"at":30.79,"end":36.5,"text":"一辈子，他都把崔家村的乡亲当作自己的亲人。","shot":4}],"keys":[[0,0],[4.22,4.8],[7,7.67],[10.3,10.45],[14,13.95],[17,16.199],[22,19.69],[26.12,23.4],[31,27.44],[34.68,30.79],[40,36.5]],"grain":25.95,"voice":{"lines":[{"text":"虎头山战斗中，唐占云左肩、左腿负了重伤，","story":"20","shot":0,"source":[8.76,12.75],"at":0,"onset":0.59,"end":4.58},{"text":"没法再跟着队伍长途行军。","story":"20","shot":0,"source":[13.14,15.17],"at":4.8,"onset":5.04,"end":7.07},{"text":"大家想用团长的马驮他走。","story":"20","shot":1,"source":[15.87,17.79],"at":7.67,"onset":8.05,"end":9.97},{"text":"可红石岩的坡太陡，马也过不去。","story":"20","shot":1,"source":[18.46,21.05],"at":10.45,"onset":10.69,"end":13.28},{"text":"收容队拿出六块大洋，","story":"20","shot":2,"source":[21.82,23.51],"at":13.95,"onset":14.33,"end":16.02},{"text":"把唐占云托付给崔家村的崔朝臣。","story":"20","shot":2,"source":[23.75,26.39],"at":16.199,"onset":16.41,"end":19.05},{"text":"崔朝臣冒着生命危险，把他藏在家里。","story":"20","shot":3,"source":[27.08,29.97],"at":19.69,"onset":20.07,"end":22.96},{"text":"乡亲们轮流来，送草药，也送粮食。","story":"20","shot":3,"source":[30.55,33.7],"at":23.4,"onset":23.64,"end":26.79},{"text":"伤好后，唐占云留在了宣威。","story":"20","shot":4,"source":[34.46,36.89],"at":27.44,"onset":27.82,"end":30.25},{"text":"一辈子，他都把崔家村的乡亲当作自己的亲人。","story":"20","shot":4,"source":[37.53,41.19],"at":30.79,"onset":31.03,"end":34.69}],"delay":0,"bundled":true}},{"id":"21","title":"群众冒险救助掉队负伤红军战士","name":"东村·救助伤员","num":"贰","ch":5,"duration":28.5,"folio":"31","tags":[[0,5.825,"嵩明 · 东村"]],"effects":[[1.148,"leaf",0.39],[6.202,"leaf",0.51],[8.842,"leaf",0.29],[10.974,"leaf",0.22],[12.653,"wood",0.18]],"shots":[{"start":0,"end":5.86,"art":["21A","21F"],"lines":["在嵩明东村，另有两名受伤的战士，","体力不支，掉了队。"],"cut":3.623},{"start":5.86,"end":12.49,"art":["21B","21C","21D"],"lines":["几位村民冒险送来粗粮、草药，","把伤员藏在山洞和废弃的窝棚里。"],"cut":9.038},{"start":12.49,"end":18.22,"art":["21E"],"lines":["追兵一次次进村盘查，","村民们始终说，没见过红军。"],"cut":15.05},{"start":18.22,"end":23.87,"art":["21F"],"lines":["搜查越来越紧。","两名战士最终还是被捕、遇害。"],"cut":20.22},{"start":23.87,"end":28.5,"art":["21F"],"lines":["乡亲们悄悄安葬了他们。"],"cut":28.5}],"cues":[{"at":0,"end":3.623,"text":"在嵩明东村，另有两名受伤的战士，","shot":0},{"at":3.623,"end":5.86,"text":"体力不支，掉了队。","shot":0},{"at":5.86,"end":9.038,"text":"几位村民冒险送来粗粮、草药，","shot":1},{"at":9.038,"end":12.49,"text":"把伤员藏在山洞和废弃的窝棚里。","shot":1},{"at":12.49,"end":15.05,"text":"追兵一次次进村盘查，","shot":2},{"at":15.05,"end":18.22,"text":"村民们始终说，没见过红军。","shot":2},{"at":18.22,"end":20.22,"text":"搜查越来越紧。","shot":3},{"at":20.22,"end":23.87,"text":"两名战士最终还是被捕、遇害。","shot":3},{"at":23.87,"end":28.5,"text":"乡亲们悄悄安葬了他们。","shot":4}],"keys":[[0,0],[4.42,3.623],[7,5.86],[10.9,9.038],[15,12.49],[18.3,15.05],[22,18.22],[23.86,20.22],[28,23.87],[32,28.5]],"voice":{"lines":[{"text":"在嵩明东村，另有两名受伤的战士，","story":"21","shot":0,"source":[42,44.8],"at":0,"onset":0.63,"end":3.43},{"text":"体力不支，掉了队。","story":"21","shot":0,"source":[45.02,46.42],"at":3.623,"onset":3.85,"end":5.25},{"text":"几位村民冒险送来粗粮、草药，","story":"21","shot":1,"source":[47.1,49.7],"at":5.86,"onset":6.24,"end":8.84},{"text":"把伤员藏在山洞和废弃的窝棚里。","story":"21","shot":1,"source":[49.99,52.53],"at":9.038,"onset":9.27,"end":11.81},{"text":"追兵一次次进村盘查，","story":"21","shot":2,"source":[53.34,55.29],"at":12.49,"onset":12.87,"end":14.82},{"text":"村民们始终说，没见过红军。","story":"21","shot":2,"source":[55.6,57.86],"at":15.05,"onset":15.29,"end":17.55},{"text":"搜查越来越紧。","story":"21","shot":3,"source":[58.58,59.83],"at":18.22,"onset":18.6,"end":19.85},{"text":"两名战士最终还是被捕、遇害。","story":"21","shot":3,"source":[60.32,62.99],"at":20.22,"onset":20.46,"end":23.13},{"text":"乡亲们悄悄安葬了他们。","story":"21","shot":4,"source":[63.58,65.58],"at":23.87,"onset":24.25,"end":26.25}],"delay":0,"bundled":true}},{"id":"22","title":"红军过楼，青石板街上短暂的军民相逢","name":"青石板街·红军过楼","num":"叁","ch":5,"duration":27.5,"folio":"32","tags":[[0,6.549,"曲靖 · 青石板街"],[17.71,27.5,"双幅插画演绎"]],"effects":[[0.358,"step",0.26],[1.293,"step",0.41],[2.112,"step",0.57],[2.943,"step",0.69],[3.711,"step",0.9],[4.472,"step",0.69],[4.606,"step",0.19],[5.243,"step",0.64],[5.408,"step",0.14],[6.046,"step",0.49],[6.906,"step",0.35],[7.86,"step",0.19],[12.891,"sheet",0.37]],"shots":[{"start":0,"end":6.57,"art":["R4","22A"],"lines":["一条青石板街，从门楼底下穿过。","当年，红军从这里走过。"],"cut":3.67},{"start":6.57,"end":12.69,"art":["22B"],"lines":["村民记得，战士们歇脚，","就坐在街边的空地上，没有随意进院。"],"cut":9.082},{"start":12.69,"end":17.71,"art":["22C"],"lines":["有的战士还给乡亲们讲抗日救国、打富济贫的道理。"],"cut":17.71},{"start":17.71,"end":27.5,"art":["22B","22D","22C"],"lines":["后来，人们把这座门楼叫作“红军过楼”。","这条街，也有了名字，红军街。"],"cut":22.2}],"cues":[{"at":0,"end":3.67,"text":"一条青石板街，从门楼底下穿过。","shot":0},{"at":3.67,"end":6.57,"text":"当年，红军从这里走过。","shot":0},{"at":6.57,"end":9.082,"text":"村民记得，战士们歇脚，","shot":1},{"at":9.082,"end":12.69,"text":"就坐在街边的空地上，没有随意进院。","shot":1},{"at":12.69,"end":17.71,"text":"有的战士还给乡亲们讲抗日救国、打富济贫的道理。","shot":2},{"at":17.71,"end":22.2,"text":"后来，人们把这座门楼叫作“红军过楼”。","shot":3},{"at":22.2,"end":27.5,"text":"这条街，也有了名字，红军街。","shot":3}],"keys":[[0,0],[3.18,3.67],[6,6.57],[8.92,9.082],[13,12.69],[19,17.71],[22.64,22.2],[26,27.5]],"voice":{"lines":[{"text":"一条青石板街，从门楼底下穿过。","story":"22","shot":0,"source":[66.41,69.07],"at":0,"onset":0.56,"end":3.22},{"text":"当年，红军从这里走过。","story":"22","shot":0,"source":[69.71,71.74],"at":3.67,"onset":3.91,"end":5.94},{"text":"村民记得，战士们歇脚，","story":"22","shot":1,"source":[72.49,74.47],"at":6.57,"onset":6.95,"end":8.93},{"text":"就坐在街边的空地上，没有随意进院。","story":"22","shot":1,"source":[74.57,77.3],"at":9.082,"onset":9.26,"end":11.99},{"text":"有的战士还给乡亲们讲抗日救国、打富济贫的道理。","story":"22","shot":2,"source":[78.08,82.02],"at":12.69,"onset":13.07,"end":17.01},{"text":"后来，人们把这座门楼叫作“红军过楼”。","story":"22","shot":3,"source":[82.77,86.26],"at":17.71,"onset":18.09,"end":21.58},{"text":"这条街，也有了名字，红军街。","story":"22","shot":3,"source":[86.98,89.8],"at":22.2,"onset":22.44,"end":25.26}],"delay":0,"bundled":true}}],urls={"20A":"media/ddb35c2e194cb6f8063c4400.webp","20B":"media/4237f3e57186841dab123ba0.webp","20C":"media/855f5f52497a27453308db62.webp","20D":"media/824383279d8d908745b09026.webp","20E":"media/01ff438a662af0277bcbaa3e.webp","20F":"media/2956c6a9c879329820dd117d.webp","20G":"media/302fe496b3ab657daef47821.webp","21A":"media/718e4331ff51fbeba3992bef.webp","21B":"media/a8e238886f92cc83717d6b39.webp","21C":"media/f00672f3862454306b552a29.webp","21D":"media/098f7a8a104b354fcba8b851.webp","21E":"media/5a03b21c52819eedd93f0057.webp","21F":"media/d931bcfc4af48e55b24bff9c.webp","22A":"media/e88f6fa57eca207acb124f9f.webp","22B":"media/19839a82b8c7c10ca1ff05b5.webp","22C":"media/50a325b54d02b70e574ecc0f.webp","22D":"media/e36e582f0569aafdaad3747d.webp","R1":"media/b2d537264db7640b74b712c7.webp","R2":"media/917adbc3244d1ad96fed47a3.webp","R3":"media/817f4508c0e6a03dd9dcc21e.webp","R4":"media/6b9ccad9467af3c3bb9f5c9d.webp","R5":"media/513f93122777250f1f020748.webp"};
const seals={"革命火种":{"word":"星火燎原","src":"media/cf88d8adf750a87ebf217db4.webp"},"纪律如铁":{"word":"秋毫无犯","src":"media/8d8b84c9d1f8aaaee8b0fbb2.webp"},"战略运筹":{"word":"运筹帷幄","src":"media/8ad060ba13618471b1409342.webp"},"本土英烈":{"word":"英魂长存","src":"media/fb13c6274f23f4199fde256e.webp"},"民族团结":{"word":"同心相与","src":"media/97c8dc1f6d844892896aaf98.webp"},"浴血奋战":{"word":"浴血山河","src":"media/89cec9a5ca34019f8875373e.webp"},"军民鱼水":{"word":"鱼水情深","src":"media/90e7111cfdc2bb91241176ce.webp"}},embeddedVoice={"20":"media/7f1e42b62e2bd9ad7684d1f4.bin","21":"media/71021e9fbdd4facc7f2cb2d4.bin","22":"media/769d28fa403ae01a3e9deee4.bin","intro":"media/d68e7b2bdd2ba1564ff0a462.bin"},openingDuration=13,openingLines=[{"text":"行军的脚步","story":"intro","shot":0,"source":[0.04,1.21],"at":1.86,"onset":2.24,"end":3.41},{"text":"有时停在陡坡前，","story":"intro","shot":1,"source":[1.21,2.49],"at":3.25,"onset":3.41,"end":4.69},{"text":"有时停在一户人家门口。","story":"intro","shot":2,"source":[2.89,4.76],"at":5.09,"onset":5.33,"end":7.2},{"text":"那些留下来的人，","story":"intro","shot":3,"source":[5.61,6.79],"at":7.89,"onset":8.13,"end":9.31},{"text":"后来怎么样了？","story":"intro","shot":4,"source":[6.96,7.94],"at":9.48,"onset":9.68,"end":10.66}];
// 一次性章内序幕，暖启动、进度恢复和直接选句均可随时中断。
const prelude=(()=>{
  const box=document.createElement('section')
  box.id='battleIntro';box.hidden=true
  box.innerHTML='<div class="land"></div>'.repeat(5)+'<h1>军民鱼水<small>患难相护，血脉相连</small></h1><p></p><button>跳过序幕　›</button>'
  root.append(box)
  const images=[...box.querySelectorAll('.land')],copy=box.querySelector('p')
  const cuts=[0,...openingLines.slice(1).map(l=>l.at),openingDuration]
  let running=false,seen=false,t=0,frame,lastTick,job=0,player=null,buffer
  let introRequest
  function silence(){
    introRequest?.abort();introRequest=null
    ++job
    if(!player)return
    const {node,vol}=player;player=null
    vol.gain.setTargetAtTime(0,ctx.currentTime,.016)
    node.stop(ctx.currentTime+.085)
  }
  async function sound(){
    silence()
    if(!running||quiet||!ctx||document.hidden)return
    const token=job
    try{
      if(!buffer){
        introRequest=new AbortController()
        const data=await narration.bytesFor({id:'intro',voice:{}},introRequest.signal)
        if(token!==job)return
        const decoded=await ctx.decodeAudioData(data)
        if(token!==job)return
        buffer=decoded
      }
      if(token!==job||!running||t>=openingDuration)return
      const node=ctx.createBufferSource(),vol=ctx.createGain()
      node.buffer=buffer;node.connect(vol).connect(ctx.destination)
      const origin=ctx.currentTime-t;node.start(0,t);player={node,vol,origin}
      node.onended=()=>{node.disconnect();vol.disconnect()}
    }catch{if(token===job&&running)box.querySelector('small').textContent='患难相护，血脉相连 · 静读'}
  }
  function stop(){
    if(!running)return
    running=false;cancelAnimationFrame(frame);silence();buffer=null
    for(const el of images)el.style.backgroundImage=''
    box.hidden=true;root.classList.remove('introducing');score.sync()
    spots.inert=false;
  }
  function render(now){
    if(!running)return
    if(page!=='book'||last!==5)return stop()
    if(!document.hidden)t=player?Math.max(t,ctx.currentTime-player.origin):t+Math.min(.12,Math.max(0,now-lastTick)/1000)
    lastTick=Math.max(lastTick,now)
    if(t>=openingDuration)return stop()
    const fade=reduce.matches?.14:.7
    images.forEach((el,i)=>{
      const p=ramp(t,cuts[i],cuts[i+1]+.37)
      el.style.opacity=i===0?1:ramp(t,cuts[i]-.28,cuts[i]-.28+fade)
      el.style.transformOrigin=['22% 48%','55% 37%','45% 41%','74% 32%','22% 50%'][i]
      el.style.transform=reduce.matches?'none':'scale('+(1.02+(.08*[p,1-p,p,p,1-p][i]))+')'
    })
    box.style.opacity=1-ramp(t,openingDuration-1.52,openingDuration-1.52+fade)
    headline.style.opacity=ramp(t,0,.65)*(1-ramp(t,openingLines[0].at-.36,openingLines[0].onset))
    const i=cuts.findIndex(v=>v>t)-1
    const line=t>=openingLines[i].at&&t<openingLines[i].end+.2?openingLines[i]:null
    if(copy.textContent!==(line?.text||''))copy.textContent=line?.text||''
    copy.style.opacity=line?ramp(t,line.at,line.at+.14)*(1-ramp(t,Math.min(line.end+.05,cuts[i+1]-.13),Math.min(line.end+.2,cuts[i+1]))):0
    if(t>openingDuration-1.01){box.style.pointerEvents='none';spots.inert=false}
    frame=requestAnimationFrame(render)
  }
  function start(){
    if(seen)return
    seen=running=true;t=0;lastTick=performance.now()
    images.forEach((im,i)=>im.style.backgroundImage='url("'+urls[['R1','R2','R3','R4','R1'][i]]+'")')
    box.hidden=false;spots.inert=true;root.classList.add('introducing');score.sync()
    ;sound();render(lastTick)
  }
  const headline=box.querySelector('h1')
  box.querySelector('button').onclick=stop
  listen(document,'visibilitychange',()=>{if(running){lastTick=performance.now();sound()}})
  return {start,stop,sound,get running(){return running}}
})()

// 画面坐标归一化到原画。每镜保留整幅底图，仅在无人物交界处合回近景。
const canvas=$('view'),c=canvas.getContext('2d',{alpha:false})
const cache=new Map()
let W,H,density,near=new WeakMap(),previousFrame=null
const clamp=v=>Math.min(1,Math.max(0,v))
const mix=(a,b,p)=>a+(b-a)*p
const ease=p=>ramp(p,0,1)
function fit(){
  W=root.clientWidth;H=root.clientHeight;density=Math.min(2,devicePixelRatio||1)
  canvas.width=Math.round(W*density);canvas.height=Math.round(H*density)
  c.setTransform(density,0,0,density,0,0)
}
function prepare(name,priority="high"){
  if(!cache.has(name)){
    const img=new Image(),item={img,ok:false}
    setPicture(img,urls[name],priority)
    item.promise=img.decode().then(()=>item.ok=true,()=>false)
    cache.set(name,item)
  }
  return cache.get(name)
}
function still(){
  const result=document.createElement('canvas')
  result.width=canvas.width;result.height=canvas.height
  result.getContext('2d').drawImage(canvas,0,0)
  return result
}
function glow(x,y,rx,ry,rgb,alpha){
  c.save()
  c.translate(x,y);c.scale(rx,ry)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,'rgba('+rgb+','+alpha+')')
  g.addColorStop(1,'rgba('+rgb+',0)')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function required(r,i){return r.shots[i]?.art||[]}
function warm(r,i){
 const keep=new Set([i-1,i,i+1].flatMap(j=>required(r,j)))
 for(const k of cache.keys())if(!keep.has(k))cache.delete(k)
 for(const k of keep)prepare(k,"low")
}
const photo=k=>cache.get(k).img
// 以画幅中间为锚点，宽高同比缩放。宽幅原图的上下边缘由纸面暗部接住。
function place(k,z=1,x=.5,y=.43,focus=.46){
 const img=photo(k),w=W*z,h=w*img.naturalHeight/img.naturalWidth
 return [(W-w)*x,H*y-h*focus,w,h]
}
function imageAt(k,rect,amount=1){
 if(amount<=0)return
 c.save();c.globalAlpha=amount;c.drawImage(photo(k),...rect);c.restore()
}
function shade(x,y,x2,y2,stops,rect){
 const g=c.createLinearGradient(x,y,x2,y2)
 for(const [p,color] of stops)g.addColorStop(p,color)
 c.fillStyle=g;c.fillRect(...rect)
}
function edges(rect){
 const [,top,,h]=rect
 if(top>0)shade(0,top-1,0,top+H*.09,[[0,'#0b0907'],[1,'#0b090700']],[0,top-1,W,H*.1])
 if(top+h<H)shade(0,top+h-H*.12,0,top+h+1,[[0,'#0b090700'],[1,'#0b0907']],[0,top+h-H*.12,W,H*.13])
}
function aim(k,z,x,y,focus){
 const a=place(k,z,x,y,focus);imageAt(k,a);edges(a);return a
}

// 以原画等宽 415 的坐标标注遮挡边缘，不缩放人体的横纵比例。
// 仅在已有景物的内侧覆盖，确保运动时不会露出原轮廓或未绘制的底。
// 在原画坐标内只为所需边缘建一次局部软遮罩。外侧多留余量，避免裁出矩形边。
function masked(k,points,feather,opening){
 const img=photo(k)
 let store=near.get(img)
 if(!store){store=new Map();near.set(img,store)}
 const key=points.join(',')
 if(store.has(key))return store.get(key)
 const xs=points.filter((_,i)=>i%2===0),ys=points.filter((_,i)=>i%2)
 const x=Math.max(0,Math.floor(Math.min(...xs)-feather*4)),y=Math.max(0,Math.floor(Math.min(...ys)-feather*4))
 const w=Math.min(415,Math.ceil(Math.max(...xs)+feather*4))-x,h=Math.min(960,Math.ceil(Math.max(...ys)+feather*4))-y
 const stamp=document.createElement('canvas'),mask=document.createElement('canvas')
 const ratio=Math.min(2,Math.ceil(density))
 stamp.width=w*ratio;stamp.height=h*ratio
 mask.width=w;mask.height=h
 const g=mask.getContext('2d'),b=stamp.getContext('2d')
 // 小画布分辨率低于主体，羽化只作用于透明通道。
 if('filter' in g)g.filter='blur('+feather+'px)'
 g.beginPath()
 for(let j=0;j<points.length;j+=2){
   const u=points[j],v=points[j+1]
   g.lineTo((u===0?-60:u===415?475:u)-x,(v===0?-60:v>940?1040:v)-y)
 }
 g.closePath();g.fill()
 const render=(px=0,py=0,z=1,dx=0,dy=0)=>{
   b.save();b.scale(ratio,ratio);b.translate(-x,-y)
   b.globalCompositeOperation='copy'
   b.translate(px+dx,py+dy);b.scale(z,z);b.translate(-px,-py)
   b.drawImage(img,0,0,415,415*img.height/img.width);b.restore()
   b.globalCompositeOperation='destination-in';b.drawImage(mask,0,0,stamp.width,stamp.height)
 }
 const entry={x,y,w,h,stamp,render}
 if(!opening)render()
 store.set(key,entry);return entry
}
function layer(k,rect,points,dx,dy=0,z=1,ox=0,oy=0){
 if(reduce.matches||Math.abs(dx)+Math.abs(dy)<.02)return
 const [x,y,w]=rect,f=w/415
 const feather=({ '20B':15,'20G':4.8,'20D':6,'21C':7,'21E':3,'21D':4,'R4':6,'22A':5 })[k]||2.5
 const m=masked(k,points,feather,false)
 // 移动近树和门框时，以图内木纹延展到画幅边缘，避免出现第二条边线。
 if(points[0]===0&&dx>0&&m.x===0&&['21A','21F','21D','21E','20E','20F'].includes(k)){
  const im=photo(k)
  c.drawImage(im,0,0,7,im.height,x-1,y,dx+2,rect[3])
 }
 c.save();c.translate(x+dx,y+dy);c.scale(f,f);c.translate(ox,oy);c.scale(z,z);c.translate(-ox,-oy)
 c.drawImage(m.stamp,m.x,m.y,m.w,m.h);c.restore()
}
function aperture(k,[x,y,w],points,px,py,z,dx=0,dy=0){
 if(reduce.matches)return
 const f=w/415,m=masked(k,points,k==='22B'||k==='20C'?1.3:14,true)
 m.render(px,py,z,dx,dy)
 c.drawImage(m.stamp,x+f*m.x,y+f*m.y,f*m.w,f*m.h)
}
function lightAt([x,y,w],px,py,rx,ry,a){
 const s=w/415;glow(x+s*px,y+s*py,s*rx,s*ry,'255,188,87',a)
}
function clipBefore(x){
 c.beginPath();c.rect(0,0,x,H);c.clip()
}
function timber(x,span){
 // 门框取自 20E 左边连续木纹，焦外暗缘先于梁柱扫过。
 const key=reel.id==='21'?'21E':reel.id==='22'?'22C':'20E'
 const im=photo(key),w=span*W
 shade(x-w*1.4,0,x+w*1.4,0,[[0,'#0e080300'],[.44,'#0e0803e8'],[.56,'#0e0803e8'],[1,'#10090400']],[x-1.4*w,0,2.8*w,H])
 c.drawImage(im,key==='22C'?758:2,55,key==='20E'?98:65,im.height-100,x-w*.5,0,w,H)
 shade(x-w*.5,0,x+w*.5,0,[[0,'#120c07cd'],[.72,'#170f0788'],[1,'#29130948']],[x-w*.5,0,w,H])
}
// 按机位曲线扫过，不对两个人脸做透明度混合。
function pass(p,render,wide=.23){
 if(p<=0)return
 if(p>=1)return render()
 const x=W*(-.34+1.68*p)
 c.save()
 if(reduce.matches)c.globalAlpha=p
 else clipBefore(Math.max(0,x))
 render();c.restore()
 if(!reduce.matches)timber(x,wide)
}
function change(frame,p){
 if(frame.kind==='post'){
   const x=W*(1.35-(painted==='20G'?1.306:1.7)*p)
   c.save();clipBefore(Math.max(0,x));c.drawImage(frame.image,0,0,W,H);c.restore()
   timber(x,painted==='20G'?.315:.24)
 }else if(frame.kind==='through'){
   // 故事间先把旧景收到暗部，再让新景浮出，保留独立片头。
   c.save()
   if(p<.5)c.drawImage(frame.image,0,0,W,H)
   c.fillStyle='rgba(11,9,7,'+(.95*Math.sin(Math.PI*p))+')';c.fillRect(0,0,W,H);c.restore()
 }else{
   c.save();c.globalAlpha=1-p
   const z=frame.kind==='push'?1+.065*p:1
   c.drawImage(frame.image,W*(1-z)*.5,H*(1-z)*.42,W*z,H*z);c.restore()
 }
}
function draw(){
 if(!ready||!reel||index<0)return
 const s=reel.shots[index],id=reel.id,reduced=reduce.matches
 const p=reduced?.5:ramp(time,s.start,s.end)
 let k=s.art[0]
 if(k==='R5'&&cameraTime()>=1.4)k='20A'
 if(k==='21B'&&cameraTime()>=10.48)k=cameraTime()>=12.85?'21D':'21C'
 if(k==='R4'&&cameraTime()>=3.13)k='22A'
 if(index===3&&id==='22')k='street'
 if(k!==painted){
   if(painted&&!seeking&&time>=instantUntil&&!paused){
     const post=['20E','20G','22C','street','21E'].includes(k)
     const kind=reduced?'fade':post?'post':['20B','20C','21B','21F'].includes(k)?'through':'push'
     previousFrame={image:still(),at:ambient,duration:reduced?.14:post?.58:kind==='through'?.54:.48,kind}
   }
   painted=k
 }
 c.fillStyle='#0b0907';c.fillRect(0,0,W,H)
 if(id==='20')village(k,p)
 if(id==='21')forest(k,p)
 if(id==='22')street(k,p)
 if(previousFrame){
   const a=ramp(ambient,previousFrame.at,previousFrame.at+previousFrame.duration)
   if(a>=1)previousFrame=null
   else change(previousFrame,a)
 }
}

// 连续插值回台本时间，仅用于原画的运镜关键点。交互仍使用实际时钟。
function cameraTime(){
 const keys=reel.keys
 const i=keys.findIndex(([,b])=>b>=time)
 if(i<=0)return i===0?0:keys.at(-1)[0]
 const [a,b]=keys[i-1],[c,d]=keys[i]
 return a+(time-b)*(c-a)/(d-b)
}
// 每则独立取景。字幕上方保留手、肩、门槛和脚落地的位置。
const shortView=()=>clamp((2.14-H/W)/.42)
const stillMove=(a,b)=>reduce.matches?.5:ramp(cameraTime(),a,b)
function village(k,p){
 const short=shortView(),motion=reduce.matches?0:1
 if(k==='R5'){
  const q=stillMove(0,2)
  aim(k,1.09+.14*q,.73,.38,.43)
 }else if(k==='20A'){
  const q=stillMove(1.4,6.9)
  const r=aim(k,1.19-.18*q,.74,.388-.002*short,.405-.015*short)
  // 以真实山口和风帽之间的天光作背景，镜头退时让云比近山慢半拍。
  aperture(k,r,[0,0,415,0,415,192,368,189,327,224,233,221,190,239,60,214,0,194],205,158,1.1+.045*(1-q),motion*6*(1-q))
  lightAt(r,210,225,123,75,.09+.06*q)
 }else if(k==='20B'){
  const q=stillMove(7,13.35),r=aim(k,1.105-.098*q,.32+.38*q,.413,.469-.046*q-.035*short)
  // 前坡压到视野右下，脚下山石和马匹保持同一透视。
  layer(k,r,[415,442,365,480,342,527,255,527,205,555,135,603,64,708,0,761,0,960,415,960],-W*.022*(1-q),-H*.009*(1-q),1.07-.07*q,415,950)
  lightAt(r,106,232,132,96,.07)
 }else if(k==='20C'){
  const q=reduce.matches?Number(cameraTime()>=17):ramp(cameraTime(),14.45,17.43),turn=action.turn==null?0:ramp(time,action.turn,action.turn+.97)
  const z=mix(1.39,1.005,q)
  const r=aim(k,z,.51+turn*.42,.418+.022*short*q,.568-(.144+.045*short)*q)
  aperture(k,r,[62,137,150,161,150,339,121,378,63,378],110,244,1.19,6*(1-q)-7*turn)
  const pulse=motion*(.035*Math.sin(ambient*5.4)+.018*Math.sin(ambient*8))
  lightAt(r,45,431,107,125,.19+pulse)
  lightAt(r,157,561,133,43,.11*(1-q))
  pass(turn,()=>{
   const a=stillMove(17,22)
   const d=aim('20D',1.02+.095*a,.41,.399,.337-.012*short)
   // 近侧衣肩随镜头横掠，人物本身保持静止。
   layer('20D',d,[415,535,387,558,359,588,334,617,279,671,237,709,204,751,170,816,145,882,137,960,415,960],-W*.047*(1-a),0,1.05-.05*a,415,948)
   lightAt(d,338,317,124,225,.048)
  })
 }else if(k==='20E'){
  const a=stillMove(22,31),b=reduce.matches?Number(time>=reel.grain):ramp(time,reel.grain-.34,reel.grain+.34)
  function door(key){
    const r=aim(key,1.025+.05*a,.55,.382-.025*short,.478+.024*a)
    // 门外远山与门缝走不同距离。手、腕、物体始终作为一个整体。
    aperture(key,r,[123,0,415,0,415,212,337,235,252,260,153,258,123,220],249,148,1.09,11*(a-.5))
    layer(key,r,[0,0,50,0,50,950,0,950],W*.032*(1-a))
    lightAt(r,63,384,103,216,.09)
  }
  door('20E');pass(b,()=>door('20F'),.32)
 }else{
  const a=stillMove(31.8,36.7),q=stillMove(31,39.91)
  const r=aim('20G',1.14-.13*q,.41,.402,.407-.017*q)
  // 离开门框，先见屋脊，近墙随后让出土路。
  const d=1-q
  layer(k,r,[415,297,375,311,325,323,300,317,278,354,233,381,162,408,182,413,182,469,415,469],-W*.013*d,-H*.006*d,1+.016*d,415,461)
  layer(k,r,[415,451,352,451,296,463,274,457,248,460,159,460,151,477,144,518,113,554,89,610,0,676,0,952,415,952],-W*.062*d,-H*.009*d,1+.04*d,415,943)
  lightAt(r,377,405,57,55,.13+motion*.032*Math.sin(ambient*2.2))
  lightAt(r,139,249,124,71,.12)
  if(!reduce.matches&&a<1)timber(W*(.044-.32*a),.315)
 }
}
// 从树冠空隙投下的日光，光束和着地点共用同一移动量，最后只留土色。
function shafts(strength,drift){
 if(reduce.matches||strength<=0)return
 c.save();c.globalCompositeOperation='screen'
 for(const [start,width,gain] of [[.47,.052,.09],[.59,.2,.115],[.85,.073,.066]]){
  c.save();c.translate(W*(start+drift),0);c.transform(1,0,-.32,1,0,0)
  // 纵向椭圆光斑沿同一斜线错位，边沿与叶影柔合。
  glow(.33*width*W,H*.29,width*W,H*.34,'255,226,169',strength*gain*1.18)
  c.restore()
 }
 c.restore()
}
function forest(k,p){
 const short=shortView()
 if(k==='21A'||k==='21F'){
   const empty=k==='21F',q=empty?stillMove(22,25.4):stillMove(.4,6.8)
   const shift=empty?(reduce.matches?Number(index===4):ramp(cameraTime(),27.42,31.8)):0
   const z=1.006+.054*(1-q)+.76*shift
   const r=aim(k,z,.5,.377-.02*short,.417+.262*shift)
   const d=1-q
   // 暗树在两边打开，树后的山谷由同幅林隙单独取景。
   aperture(k,r,[60,195,176,174,266,193,302,232,285,324,189,366,114,357,49,340],180,269,1.09,-7*d)
   const shadeOff=empty?(reduce.matches?Number(cameraTime()>=24):ramp(cameraTime(),22.32,26.87)):0
   shafts(.83*(1-shadeOff),.2*shadeOff-.09*d)
   layer(k,r,[0,0,96,0,78,29,47,78,35,123,25,202,17,307,24,404,25,501,29,605,49,672,70,697,0,740],W*.029*d,0,1+.067*d,0,480)
   layer(k,r,[415,0,377,0,386,103,384,205,388,335,399,456,415,505],-W*.019*d,0,1+.043*d,415,448)
   if(!empty){
    const cover=reduce.matches||paused||seeking?0:1-ramp(cameraTime(),.47,1.7)
    if(cover>0){imageAt('21F',r,cover);c.fillStyle='rgba(9,16,14,'+cover*.65+')';c.fillRect(0,0,W,H)}
   }else{
    c.fillStyle='rgba(10,17,13,'+(.13+.37*shadeOff)+')';c.fillRect(0,0,W,H)
    lightAt(r,208+128*shadeOff,507,151,48,.16*(1-shadeOff))
   }
 }else if(k==='21B'){
   const a=stillMove(7,10.68)
   const r=aim(k,1.03+.16*a,.51,.365,.421)
   lightAt(r,201,353,175,97,.078)
 }else if(k==='21C'){
   const a=stillMove(10.48,13.32),r=aim(k,1.16-.115*a,.24+.4*a,.404,.443)
   layer(k,r,[0,125,65,140,171,181,232,221,276,253,323,299,302,330,259,359,224,383,161,372,120,381,77,403,37,426,0,496],.041*W*(1-a),-H*.008*(1-a),1.076-.076*a,0,150)
 }else if(k==='21D'){
   const a=stillMove(12.85,15.37)
   const r=aim(k,1.14-.118*a,.68,.387,.456)
   layer(k,r,[0,0,54,0,24,114,13,256,13,479,44,515,50,547,0,652],W*.034*(1-a))
 }else{
   const r=aim(k,1.04+.174*p,.61,.39,.418)
   layer(k,r,[0,0,54,0,54,430,77,671,12,868,0,900],.04*W*p)
   shade(0,H*.22,0,H*.67,[[0,'#0a100e00'],[1,'rgba(7,12,10,'+(.18+.37*p)+')']],[0,0,W,H])
 }
}

// 门楼同机位合成。两幅保持等比。保留当年屋顶和横板，用今天的空街接在下梁阴影里。
function today(rect,amount,letters,edge=W){
 const [x,y,w]=rect,f=w/415,im=photo('22D')
 if(!near.has(im)){
   const layer=document.createElement('canvas')
   layer.width=im.naturalWidth;layer.height=im.naturalHeight
   const g=layer.getContext('2d')
   g.drawImage(im,0,0);g.globalCompositeOperation='destination-in'
   const fade=g.createLinearGradient(0,298*im.width/415,0,356*im.width/415)
   fade.addColorStop(0,'transparent');fade.addColorStop(1,'black')
   g.fillStyle=fade;g.fillRect(0,0,layer.width,layer.height)
   near.set(im,layer)
 }
 c.save()
 c.globalAlpha=amount
 const width=w*1.012
 c.drawImage(near.get(im),x-2*f,y+19*f,width,width*im.height/im.width)
 if(letters>0){
  clipBefore(edge)
  c.globalAlpha=letters
  c.translate(x+212*f,y+291*f);c.scale(f,f)
  c.textAlign='center';c.textBaseline='middle'
  c.font='bold 21px KaiTi,STKaiti,"Songti SC",serif'
  c.shadowColor='#150b03';c.shadowOffsetY=1;c.shadowBlur=1
  c.fillStyle='#f1d29a'
  Array.from('红军过楼').forEach((ch,i)=>c.fillText(ch,(i-1.5)*22,0))
 }
 c.restore()
}
function street(k,p){
 const short=shortView()
 if(k==='R4'||k==='22A'){
  const u=stillMove(0,5.92)
  const r=aim(k,1.42-.39*u,.88,.397,.541-.113*u)
  const shift=.056*(1-u)
  layer(k,r,[0,0,67,0,68,350,83,490,81,600,0,610],W*shift)
 }else if(k==='22B'){
  const u=stillMove(6,12.7)
  const r=aim(k,1.071-.064*u,.14,.417-.006*short,.457-.076*u)
  aperture(k,r,[166,384,262,384,262,469,166,469],216,431,1.24-.18*u,4*(1-u))
  lightAt(r,217,508,42,113,.084)
 }else if(k==='22C'){
  const u=stillMove(13,18.79)
  const r=aim(k,1.008+.109*u,.42+.25*u,.385+.007*short,.453-.09*u-.015*short*(1-u))
  layer(k,r,[415,0,375,0,374,405,374,620,371,800,368,958,415,958],-W*.038*u)
 }else{
   const leave=stillMove(23.7,26),z=1.018+.073*leave
   const r=aim('22B',z,.51,.384+.026*short,.385-.022*leave)
   const fade=action.auto?.fade
   const line=held()?action.p:1
   if(fade)today(r,line,0)
   else if(reduce.matches)today(r,Number(line>=1),Number(line>=1))
   else{
    // 让完整坐姿与接触阴影同时退出。按地面上最远的鞋尖留余量，反拖复用同一条曲线。
    // 屋上四字仍在真实分界处裁切，空街轻量混合仅限旧街左侧。
    const groupEnd=(r[0]+r[2]*.496)/W
    c.save();clipBefore(W*Math.max(line,groupEnd))
    today(r,ramp(line,.11,.32),held()||action.revealed?1:ramp(cameraTime(),19,19.41),W*line)
    c.restore()
    if(held()&&line>0&&line<1){
     const x=W*line
     shade(x-8,0,x+8,0,[[0,'#f7be6000'],[.46,'#efb35c36'],[.5,'#ffdc9d'],[.53,'#ecb96242'],[1,'#efb96800']],[x-8,0,16,H])
     shade(0,H*.17,0,H*.66,[[0,'#fff3c100'],[.45,'#ffe3ac'],[1,'#fae7ac00']],[x-.5,0,1,H])
    }
   }
   lightAt(r,219,518,41,126,reduce.matches?.075:.074+.025*Math.sin(ambient*1.4))
 }
}

// 声画时钟只在门楼比较时等候。桌边反打不占用额外时长。
let action={p:0},lastHint=''
const held=()=>!!action.wait
const crossing=()=>reel.id==='22'&&time===reel.shots[3].start
function resetAction(){
 const wait=crossing()
 action={p:reel.id==='22'&&time>reel.shots[3].start?1:0,wait,delay:0,auto:null,turn:null}
 lastHint=''
}
function restoreAction(pos){
 resetAction()
 if(action.wait){
   if(pos.reading)action.p=clamp(pos.fraction||0)
   else if(pos.fraction===1){action.p=1;action.wait=false;action.revealed=true}
 }
 if(pos.turned&&reel.id==='20'&&time===reel.shots[2].cut)action.turn=time-1
}
function refreshHint(){
 const active=ready&&!seeking
 const turn=reel.id==='20'&&index===2&&time>=reel.shots[2].cut&&action.turn==null
 const kind=active?(turn?'turn':held()?'trace':''):''
 const key=kind+(action.auto?'auto':'')
 if(lastHint!==key||!kind&&!cue.hidden){
  lastHint=key;panel.dataset.act=kind;cue.hidden=!kind;$('skipRead').hidden=kind!=='trace'
  if(kind){
    cue.className=kind
    const label=turn?'看另一边':action.auto?'看今天':'向右滑动或轻点看今天'
    cue.setAttribute('aria-label',label)
    cue.innerHTML=turn?'<svg viewBox="0 0 30 24"><path d="M4 12h22m-6-6 6 6-6 6M10 6l-6 6 6 6"/></svg>看另一边':'<svg viewBox="0 0 30 24"><path d="M5 12h20m-7-7 7 7-7 7"/></svg>'
  }
 }
 if(kind==='trace'){
  cue.style.setProperty('--spot',(15+70*action.p)+'%')
  cue.dataset.fraction=action.p.toFixed(4)
 }
}
function finishStreet(){
 if(!held()||modal||seeking)return
 Object.assign(action,{revealed:!action.auto?.fade,done:true,p:1,wait:false,auto:null})
 instantUntil=time+.3;record();titles();draw();run()
}
$('skipRead').onclick=finishStreet
function sweep(fade=false){
 if(paused||reduce.matches||action.p>.99)return finishStreet()
 action.auto={from:action.p,elapsed:0,duration:fade?1.55:Math.max(.42,(1-action.p)*1.65),fade}
 hint();run()
}
function advanceAction(dt){
 if(held()){
  if(gesture?.moveArt)return false
  if(!action.auto){
   action.delay+=dt
   if(action.delay>3.25){sweep(true);return true}
  }else{
   const a=action.auto
   a.elapsed+=dt;action.p=mix(a.from,1,ease(clamp(a.elapsed/a.duration)))
   if(a.elapsed>=a.duration){finishStreet();return true}
  }
 }else if(reel.id==='22'&&index===2&&time>=reel.shots[3].start){
   time=reel.shots[3].start;resetAction()
 }else if(reel.id==='20'&&index===2&&action.turn==null&&time>=reel.shots[2].end-1.24){
   action.turn=reel.shots[2].end-1.24
 }
 return false
}
function startArt(g){
 g.moveArt=true;g.snapshot={...action}
 if(!action.auto?.fade)action.auto=null
}
function moveArt(g,dx){
 if(action.auto?.fade)return
 action.p=clamp(g.snapshot.p+dx/(canvas.getBoundingClientRect().width*.70))
 hint();draw()
}
function releaseArt(g,cancel){
 if(cancel||(!g.axis&&g.max>=10))action=g.snapshot
 else if(held()){
   if(action.auto?.fade||paused||action.p>=.977||reduce.matches){finishStreet();return}
   sweep();return
 }
 if(ready&&page==='story'){record();titles();draw();run()}
}
function activate(){
 if(!ready||modal||cue.hidden)return
 if(held())return action.auto?finishStreet():sweep()
 if(reel.id==='20'&&index===2&&action.turn==null){
  action.turn=time-(paused||reduce.matches?1.1:0)
  record();hint();draw()
 }
}
$('cue').onkeydown=e=>{
 if(!action.wait||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.stopPropagation();e.preventDefault()
 if(action.auto?.fade)return finishStreet()
 action.auto=null;action.delay=0
 action.p=clamp(action.p+(e.key==='ArrowLeft'?-.125:.125))
 if(action.p>.999)finishStreet()
 else {hint();draw();record()}
}

// 每则一条旁白，声音开启时用 Web Audio 的采样时钟驱动画面。
// 解码、画面加载各自有失效机制，离开后不允许旧音轨接管下一则。
const narration=(()=>{
  let target=null,buffer=null,job=null,playing=null,failed=false,waiting=false
  function bytesFor(story,signal,onData){return mediaBytes(embeddedVoice[story.id],signal,onData)}
  function stop(){
    if(!playing)return
    const {source,level}=playing
    playing=null
    const now=ctx.currentTime
    level.gain.cancelScheduledValues(now)
    level.gain.setTargetAtTime(0,now,.005)
    source.stop(now+.026)
  }
  function cancel(){
    stop()
    if(job){clearTimeout(job.timer);job.abort();job=null}
    buffer=target=null
    waiting=failed=false
  }
  function position(fallback){
    return playing?Math.max(time,ctx.currentTime-playing.origin):fallback
  }
  function sync(){
    if(!reel||page!=='story'||quiet||!ctx||ctx.state!=='running'||frozen()||held()||ended()){
      stop();return
    }
    if(!buffer||target!==reel||playing)return
    const source=ctx.createBufferSource(),level=ctx.createGain(),now=ctx.currentTime
    source.buffer=buffer
    source.connect(level).connect(ctx.destination)
    level.gain.setValueAtTime(0,now)
    level.gain.linearRampToValueAtTime(1,now+.015)
    playing={source,level,origin:now-time,lines:reel.voice.lines,duration:reel.duration}
    source.onended=()=>{source.disconnect();level.disconnect()}
    // 在音频线程先约束今昔对照的边界，主线程掉帧时也不会越过等候点。
    const limit=reel.id==='22'&&time<reel.shots[3].start?reel.shots[3].start:reel.duration
    source.start(now,time+reel.voice.delay,Math.max(0,limit-time))
  }
  async function prepare(){
    if(!ctx||quiet||!reel||page!=='story'||ended()||job||buffer)return
    target=reel
    failed=false
    const request=job=new AbortController()
    // 首次进故事给解码留一小段时间，慢网、损坏文件均不阻断无声阅读。
    waiting=true
    const received=watchVoice(request,()=>time===0&&!quiet&&waiting,()=>{
      if(job!==request)return
      waiting=false;run()
    })
    try{
      const data=await bytesFor(target,request.signal,received)
      if(job!==request)return
      const decoded=await ctx.decodeAudioData(data)
      if(job!==request)return
      if(Math.abs(decoded.duration-target.duration)>.2)throw Error('旁白时长不符')
      const mix=decoded
      if(job!==request)return
      buffer=mix
    }catch{
      if(job!==request)return
      failed=true
    }finally{
      clearTimeout(request.timer)
      if(job===request){
        job=null;waiting=false
        if(ready)titles()
        run()
      }
    }
  }
  return {prepare,sync,cancel,position,bytesFor,get active(){return playing},get waiting(){return waiting&&!quiet},
    get failed(){return failed&&!quiet}}
})()






// 共用启卷时获得手势许可的 AudioContext。环境、拟音与配乐分别控制。
const sounds=(()=>{
  let buffer,actions,request=0,live=false,room=null
  const playbacks=new Set()
  const button=$('foley')
  function connect(){
    if(buffer||!ctx)return
    buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*6),ctx.sampleRate)
    const out=buffer.getChannelData(0)
    for(let i=0;i<out.length;i++)out[i]=Math.random()*2-1
    function track(){
      const n=ctx.createGain();n.gain.value=0;n.connect(ctx.destination);return n
    }
    actions=track()
    listen(ctx,'statechange',sync)
  }
  function source(track,hz,q,loop=false){
    const n=ctx.createBufferSource(),f=ctx.createBiquadFilter()
    n.buffer=buffer;n.loop=loop;f.frequency.value=hz;f.type='bandpass';f.Q.value=q
    n.connect(f).connect(track);n.start(0,Math.random()*2)
    return n
  }
  function fade(node,value,s=.045){
    const g=node.gain
    g.cancelScheduledValues(ctx.currentTime);g.setTargetAtTime(value,ctx.currentTime,s)
  }
  function stop(){
    stopRoom();for(const node of playbacks)node.stop(ctx.currentTime+.09)
    playbacks.clear()
  }
  function stopRoom(){
    if(!room)return

    if(room.source){
      fade(room.gain,0,.023)
      room.source.stop(ctx.currentTime+.14)
    }
    room=null
  }
  function environment(){
    if(room)return
    const g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination)
    const node=source(g,reel.id==='21'?720:reel.id==='20'?315:475,.84,true)
    room={source:node,gain:g}
    fade(g,.009,.15)
  }
  function sync(){
    const enabled=!!ctx&&!quiet&&ctx.state==='running'
    live=enabled&&page==='story'&&!frozen()
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',(enabled?'关闭':'开启')+'旁白、配乐和环境音效')
    narration.sync()
    score.scene(!!modal,ended(),narration.active,held()?.31:paused?.28:seeking?.36:musicOpen)
    if(!buffer)return
    if(live){
      environment()
      fade(actions,.36)
    }else{
      fade(actions,0,.019)
      stop();stopRoom()
    }
  }
  function effect(kind,amount=1){
    if(!live)return
    function burst(freq,q,peak,duration,attack=.006){
      const env=ctx.createGain(),t=ctx.currentTime
      env.connect(actions);env.gain.setValueAtTime(0,t)
      env.gain.linearRampToValueAtTime(peak*amount,t+attack)
      env.gain.exponentialRampToValueAtTime(.0001,t+duration)
      const n=source(env,freq,q)
      playbacks.add(n);n.stop(t+duration);n.onended=()=>playbacks.delete(n)
    }
    if(kind==='hoof'){burst(112,3,.77,.39);burst(460,1,.25,.21);burst(1260,1,.12,.15,.04)}
    if(kind==='leaf'){burst(1700,.7,.09,1.18,.28);burst(4010,2,.052,.82,.19)}
    if(kind==='hinge'){burst(330,12,.155,.6,.19);burst(185,4,.26,.72,.13)}
    if(kind==='wood'){burst(195,3,.82,.44);burst(554,1.3,.2,.17)}
    if(kind==='step'){burst(162,.8,.49,.31);burst(1210,.55,.07,.33,.025)}
    if(kind==='sheet')burst(2040,.7,.082,.58,.1)
  }
  button.onclick=async()=>{
    const token=++request
    mute(!quiet&&ctx?.state==='running')
    shown=''
    if(quiet){run();if(ready)titles();return}
    try{
      connect();narration.prepare();run()
      await ctx.resume()
    }catch{if(token===request)mute(true)}
    if(token===request&&page==='story'){run();if(ready)titles()}
  }
  function advance(a,b){
    if(!live)return
    if(room&&Math.floor(a*5)!==Math.floor(b*5))fade(room.gain,reel.id==='21'?(index<2?.012:index===2?.005:.002):reel.id==='20'&&index===2?.003:.01,.32)
    for(const [at,kind,level] of reel.effects)if(a<at&&b>=at)effect(kind,level)
  }
  return {connect,sync,effect,advance,stop}
})()

const panel=$('strategy'),cue=$('cue'),cap=$('caption'),text=$('text'),toggle=$('pauseStory')
const memory=key+':reels'
const book=progressBook
let reel=null,index=-1,ready=false,time=0,ambient=0,painted='',paused=false
let gesture=null,modal='',frame=0,tickAt=0,serial=0,pending=0,depth=0
let savedLine='',lastMode='',scroll=0
const save=()=>{try{localStorage.setItem(memory,JSON.stringify(book))}catch{}}
function record(){
  if(!reel||seeking)return
  const state=book[reel.id]??={}
  state.time=ended()?time:lines[lineAt(time)]?.at??time;state.scroll=scroll
  state.reading=action.wait;state.fraction=action.p;state.turned=action.turn!=null
  save()
}
const ended=()=>time>=reel.duration
const frozen=()=>paused||!ready||!!modal||!!seeking||document.hidden||page!=='story'||narration.waiting
function buttons(){
  const mode=ended()?'重播':paused?'继续':'暂停'
  if(lastMode===mode)return
  lastMode=mode
  toggle.setAttribute('aria-label',mode)
  const d=ended()?'M4 9a8 8 0 1 1 1 8M4 3v6h6':paused?'M6 4v16l13-8z':'M8 5v14m8-14v14'
  toggle.innerHTML='<svg viewBox="0 0 24 24"><path stroke-width="2" d="'+d+'"/></svg>'+mode
}
function hint(){if(reel)refreshHint()}
function typeset(el,copy){
  // 让地名、姓名和职务整体折行，保留逐字一致的可选文本。
  const groups=/(虎头山|唐占云|红石岩|崔家村|崔朝臣|嵩明东村|另有两名|生命危险|空地上|乡亲们|抗日救国|打富济贫|红军过楼|短暂的军民相逢|红军街|青石板街|宣威)/g
  copy.split(groups).forEach((part,i)=>{
    if(i%2===0)el.append(part)
    else{
      const span=document.createElement('span')
      span.className='together';span.textContent=part;el.append(span)
    }
  })
}
function titles(){
  const s=reel.shots[index],split=s.cut
  const second=s.lines.length>1&&time>=split,line=second?1:0
  const value=action.wait?'向右滑过石板街，看今天的门楼。':s.lines[line]
  if(savedLine!==value){
    savedLine=value
    const piece=document.createElement('span')
    typeset(piece,savedLine)
    cap.replaceChildren(piece);cap.classList.toggle('continuation',second);record()
  }
  const start=second?split:s.start,finish=s.lines.length===2&&!second?split:s.end
  const instant=reduce.matches||ended()||paused||held()||seeking||time<instantUntil
  cap.firstChild.style.opacity=reel.id==='21'&&index===3&&second&&!instant?Math.min(ramp(time,start,start+.23),1-ramp(time,reel.voice.lines[7].end,reel.voice.lines[7].end+.16)):instant?1:Math.min(ramp(time,start,start+.22),finish===reel.duration?1:1-ramp(time,finish-.135,finish))
  let tag=reel.tags.find(([a,b])=>a<=time&&time<=b)
  if(reel.id==='22'&&index===3)tag=[s.start,s.end,(action.wait?(action.p>0?'今昔对照':'当年'):'今天')+' · 插画演绎']
  if($('dateline').textContent!==(tag?.[2]||''))$('dateline').textContent=tag?.[2]||''
  if(tag)$('dateline').style.opacity=instant?1:Math.min(ramp(time,tag[0],tag[0]+.3),tag[1]===reel.duration?1:1-ramp(time,tag[1]-.3,tag[1]))
  progressUI()
  hint();buttons()
}
let warmFirst=false
function run(){
  cancelAnimationFrame(frame);tickAt=0
  if(page!=='story')return
  if(ready&&!ended()&&!seeking&&!narration.failed)narration.prepare()
  if(ready&&warmFirst&&!narration.waiting){warmFirst=false;warm(reel,index)}
  buttons();hint();sounds.sync()
  if(narration.failed)$('guide').textContent='旁白未载入，可重新开声'
  if(!frozen())frame=requestAnimationFrame(tick)
}
function tick(now){
  if(frozen())return
  if(ended()&&tickAt&&now-tickAt<38){frame=requestAnimationFrame(tick);return}
  const dt=tickAt?Math.min(.18,Math.max(0,(now-tickAt)/1000)):0
  tickAt=now
  const before=time,atEnd=ended()
  ambient+=dt
  if(!held())time=Math.min(reel.duration,narration.position(time+dt))
  if(advanceAction(dt))return
  sounds.advance(before,time)
  if(!atEnd&&ended()){sounds.sync();record();complete()}
  if(!ended()&&time>=reel.shots[index].end){
    cancelGesture()
    load(reel.shots.findIndex(s=>time<s.end));return
  }

  if(!atEnd)titles()
  draw()
  if(!frozen()&&(!ended()||!reduce.matches))frame=requestAnimationFrame(tick)
}
async function load(i){
  const token=++serial,data=required(reel,i)
  const wait=data.some(n=>!prepare(n).ok)
  clearTimeout(pending);show('problem',false)
  if(wait){
    ready=false;run()
    pending=setTimeout(()=>{
      $('problem').firstElementChild.textContent='正在展开画面…'
      $('problem').lastElementChild.hidden=true;show('problem',true)
    },300)
    const success=await Promise.all(data.map(k=>prepare(k).promise))
    if(token!==serial)return
    clearTimeout(pending)
    if(success.includes(false)){
      $('problem').firstElementChild.textContent='画面暂未载入，演绎已暂停'
      const retry=$('problem').lastElementChild
      retry.hidden=false;retry.onclick=()=>{
        for(const k of data)if(!cache.get(k)?.ok)cache.delete(k)
        load(i)
      }
      show('problem',true);return
    }
  }
  index=i;ready=true;show('problem',false)
  warmFirst=i===0
  if(!warmFirst)warm(reel,i)
  titles();draw()
  if($('stage').hidden){
    show('stage',true)
    $('stage').animate([{opacity:0},{opacity:1}],{duration:reduce.matches?110:420})
  }
  run()
}
function push(replace=false){
  const state={scrollBook:1,screen:'story',ch:reel.ch,id:+reel.id,modal,depth}
  history[replace?'replaceState':'pushState'](state,'')
}
function enter(id,restoring=false,replay=false){
  prelude.stop()
  const next=reels.find(r=>+r.id===id)
  if(!next)return
  const active=page==='story',replace=!!modal
  const leaving=active&&ready&&!replay&&!reduce.matches?still():null
  if(active){cancelGesture();record();closePanel(true);sounds.stop();narration.cancel()}
  else{
    for(const anim of panel.getAnimations())anim.cancel()
    page='story';show('strategy',true);pages.inert=true;$('controls').inert=true
    show('stage',false);fit();depth=0
  }
  if(!restoring&&!replay)depth++
  reel=next;panel.dataset.story=reel.id;panel.setAttribute('aria-label',chapters[reel.ch]);$('toc').querySelector('strong').textContent=chapters[reel.ch];$('toc').querySelector('small').textContent='演绎插画 · 交互审阅';paused=false;ready=false;ambient=0;previousFrame=null
  if(leaving)previousFrame={image:leaving,at:0,duration:.83,kind:'through'}
  const pos=book[reel.id]||{}
  painted=''
  time=replay?0:Math.max(0,Math.min(Number(pos.time)||0,reel.duration))
  scroll=pos.scroll||0;restoreAction(replay?{}:pos)
  if(!restoring&&!replay)push(replace)
  remember(id)
  // 直达版没有启卷按钮，第一次点故事即为开声手势。已选择静音或刷新恢复时不触发。
  if(!restoring&&!active&&!ctx&&directPreview)mute(false)

  sounds.connect();narration.prepare()
  $('position').innerHTML='<b>'+reel.num+'</b>'+reel.name
  prepareLines()
  savedLine='';cap.replaceChildren();$('dateline').textContent='';$('inscription').replaceChildren()

  const i=reel.shots.findIndex(s=>time<s.end)
  load(i<0?reel.shots.length-1:i)
}
function exit(){
  if(page!=='story')return
  cancelGesture();record();closePanel(true)
  serial++;clearTimeout(pending);cancelAnimationFrame(frame);page='book'
  ready=false;narration.cancel();sounds.sync();cache.clear();near=new WeakMap()
  previousFrame=null;painted='';reel=null
  show('strategy',false);canvas.width=canvas.height=0;pages.inert=false;$('controls').inert=false
  fitEdges();mark(last)
}
function restore(state){
  if(page!=='story'||+reel.id!==state.id)enter(state.id,true)
  depth=state.depth
  if(!state.modal)closePanel()
  else if(state.modal!==modal)openPanel(state.modal,true)
}
function swipe(forward){
  if(modal||gesture||page!=='story'||!ready)return
  if(!ended()||!forward)return stepLine(forward?1:-1)
  if(+reel.id+1===bounds[reel.ch+1])return advanceChapter()
  enter(+reel.id+1)
}
function rewind(){
  cancelGesture()
  if(ended()){enter(+reel.id,false,true);return}
  paused=!paused
  if(ready){
    // 快速换则后立即暂停，不能把上一则的残帧和新句一起停住。
    if(paused)previousFrame=null
    titles();draw()
  }
  run()
}
$('goNext').onclick=()=>{if(ended())+reel.id+1===bounds[last+1]?returnToBook():swipe(true)}
toggle.onclick=rewind
function cancelGesture(){
 const g=gesture;gesture=null
 if(g?.moveArt)releaseArt(g,true)
 if(seeking)finishSeek(true)

}
for(const ev of ['pointercancel','lostpointercapture'])panel.addEventListener(ev,e=>{
  if(gesture?.pointer===e.pointerId)cancelGesture()
})
cue.onclick=e=>{if(e.detail===0)activate()}
// 浏览器可能吞掉快扫之后的第一下合成 click。触屏在原按钮内松开即确认，
// 复用启卷层对后续合成事件的去重，鼠标与键盘仍走原生 click。
let touchButton
panel.addEventListener('pointerdown',e=>{
  const el=e.target.closest('button')
  touchButton=e.isPrimary&&e.pointerType==='touch'&&el&&el!==cue?{el,x:e.clientX,y:e.clientY}:null
})
panel.addEventListener('pointercancel',()=>{touchButton=null})
panel.addEventListener('pointerup',e=>{
  if(!touchButton)return
  const {el,x,y}=touchButton
  touchButton=null;suppressTap=true
  if(Math.hypot(e.clientX-x,e.clientY-y)<10&&el.contains(document.elementFromPoint(e.clientX,e.clientY)))el.click()
})
panel.addEventListener('contextmenu',e=>{if(!modal)e.preventDefault()})
listen(document,'visibilitychange',()=>{
  if(page!=='story')return
  cancelGesture();record();run()
})
listen(window,'pagehide',record)
listen(window,'pageshow',()=>{if(page==='story')run()})
listen(window,'blur',cancelGesture)
listen(reduce,'change',()=>{if(page==='story'){draw();run()}})
new ResizeObserver(()=>{if(page==='story'&&ready&&panel.isConnected&&(W!==root.clientWidth||H!==root.clientHeight||density!==Math.min(2,devicePixelRatio||1))){fit();draw()}}).observe(root)

// 页内和总览只读同一份按书内编号保存的完成记录。章首和章尾由启卷页的 bounds 划分。
const newlyFinished=newSeals
const storyKey=n=>String(n).padStart(2,'0')
function chapterComplete(ch){
  for(let n=bounds[ch];n<bounds[ch+1];n++){
    if(book[storyKey(n)]?.read!==true)return false
  }
  return true
}
function atEndOfNote(box,confirmed){
  if(!box.clientHeight)return false
  const max=box.scrollHeight-box.clientHeight
  // 短文末尾可能只剩纸面下边距。按到正文和出处之后的返回键也视为读毕。
  // 顶栏关闭按钮、打开手记或调整窗口本身都不能触发这条规则。
  if(confirmed&&box.lastElementChild?.tagName==='BUTTON'){
    const end=box.lastElementChild.getBoundingClientRect(),area=box.getBoundingClientRect()
    if(end.top<area.bottom&&end.bottom>area.top)return true
  }
  return max>0&&box.scrollTop>=max-2
}
function readEnd(confirmed){
  if(page==='read'&&atEndOfNote($('reading'),confirmed))complete(readId)
}
function complete(id=reel.id){
  const ch=bounds.findIndex((start,k)=>Number(id)>=start&&Number(id)<bounds[k+1])
  if(ch<0)return
  const entry=book[storyKey(id)]??={}
  if(entry.read===true)return
  entry.read=true
  save()
  if(chapterComplete(ch))newlyFinished.add(ch)
  if(last===ch)mark(ch)
}
function markStories(ch,layout){
  // 切篇会移除转场图层的样式，标识跟随重新绑定的目录按区定位。
  spots.style.setProperty('--read-offset',layout.readOffset+'px')
  spots.style.setProperty('--read-width',layout.readWidth+'px')
  // 标签由现有已读记录派生，仍由整行按钮负责点击、键盘聚焦与朗读。
  spots.querySelectorAll('.row').forEach((button,i)=>{
    const id=bounds[ch]+i
    if(book[storyKey(id)]?.read!==true||button.querySelector('.storyRead'))return
    const label=document.createElement('span')
    label.className='storyRead'
    label.textContent='已读'
    label.setAttribute('aria-hidden','true')
    button.append(label)
    button.setAttribute('aria-label',stories[id-1].name+'，已读')
  })
}
function stamp(ch,overview){
  const image=new Image()
  const {word,src}=seals[chapters[ch]]
  setPicture(image,src)
  image.draggable=false
  image.className=overview?'catalogSeal':'bookSeal'
  image.dataset.chapter=String(ch)
  image.alt=chapters[ch]+'已读完，'+word
  if(overview){
    // 绑定原画上的篇名基线，不随短屏放大的按钮热区上下偏移。
    image.style.top=labels[ch][1]+'%'
    if(newlyFinished.has(ch))image.classList.add('waiting')
  }else if(ch===0)image.id='strategySeal'
  return image
}
// 转场前准备常驻印章。只有新完成的章节在总览就位后落印一次。
function decorate(sheet,ch){
  const frame=sheet.querySelector('.frame')
  if(ch>=0){
    if(chapterComplete(ch)&&!frame.querySelector('.bookSeal'))frame.append(stamp(ch,false))
    return
  }
  for(let i=0;i<chapters.length;i++){
    if(!chapterComplete(i)||frame.querySelector('.catalogSeal[data-chapter="'+i+'"]'))continue
    frame.append(stamp(i,true))
  }
}
function mark(ch){
  const sheet=pages.firstElementChild
  if(!sheet||+sheet.dataset.chapter!==ch)return
  decorate(sheet,ch)
  if(ch>=0)return markStories(ch,sheet.layout)
  const buttons=spots.querySelectorAll('.chapter')
  for(const image of sheet.querySelectorAll('.catalogSeal')){
    const i=+image.dataset.chapter
    const button=buttons[i]
    button.classList.add('stamped')
    button.style.setProperty('--row-offset',String(3-i))
    button.setAttribute('aria-label',image.alt)
    image.setAttribute('aria-hidden','true')
    if(newlyFinished.delete(i)){
      image.classList.remove('waiting')
      if(!reduce.matches)image.classList.add('impress')
    }
  }
}

// 与播放共用台本的语义分句。所有定位只到句首，不直接设置完成状态。
const bar=$('seekBar'),rail=$('timeline'),moveMarker=watchMarker(rail)
let lines=[],seeking=null,instantUntil=0,shown=''
function prepareLines(){
  lines=reel.shots.flatMap((s,shot)=>s.lines.map((copy,i)=>({
    shot,copy,art:s.byLine?s.art[i]:s.art[0],at:i===0?s.start:s.cut
  })))
  instantUntil=time>0?time+.32:0
  shown=''
  $('ticks').replaceChildren(...lines.slice(1).map(line=>{
    const tick=document.createElement('em')
    tick.style.setProperty('--x',100*line.at/reel.duration+'%')
    return tick
  }))
  bar.setAttribute('aria-valuemax',lines.length)
  progressUI()
}
function lineAt(t){
  const next=lines.findIndex(line=>line.at>t)
  return next<0?lines.length-1:Math.max(0,next-1)
}
function progressUI(){
  const i=lineAt(time),p=time/reel.duration
  rail.firstElementChild.style.transform='scaleX('+p+')'
  moveMarker(p)
  const key=[i,!!seeking,ended(),paused].join('/')
  if(key===shown)return
  shown=key
  const last=+reel.id+1===bounds[reel.ch+1]
  const ordinal='第 '+(i+1)+' / '+lines.length+' 句'
  $('ordinal').textContent=ordinal
  bar.setAttribute('aria-valuenow',i+1)
  bar.setAttribute('aria-valuetext',ordinal+'，'+lines[i].copy)
  panel.classList.toggle('atEnd',ended())
  $('steps').hidden=ended()
  $('prevLine').disabled=i===0
  $('nextLine').disabled=i===lines.length-1
  $('goNext').hidden=!ended()
  $('goNext').firstElementChild.textContent=last?'返回封面':'下一则'
  $('guide').textContent=seeking?(paused?'松手停在此句':'松手从此句播放'):
    ended()?(last?'上滑进入《'+chapters[(reel.ch??0)+1]+'》':'上滑进入《'+reels.find(r=>+r.id===+reel.id+1).name+'》'):'上滑下一句 · 下滑上一句'
}
function beginSeek(){
  if(seeking)return
  seeking={time,action:{...action},instantUntil,current:-1}

  panel.classList.add('selecting')
  cue.classList.remove('dragging')
  run()
}
function previewLine(i){
  if(seeking.current===i)return
  seeking.current=i
  const origin=i<0
  const goal=origin?seeking.time:lines[i].at
  const shot=lines[lineAt(goal)].shot

  time=goal
  // 回到互动句之前时恢复触点，可再次体验。取消滑动则原样恢复。
  if(origin)action=seeking.action
  else {
    resetAction()

  }
  instantUntil=origin?seeking.instantUntil:time+.32
  // 定位时直接显示目标句画面，暂停时也不会停在叠化的旧帧。
  previousFrame=null;painted=''
  progressUI()
  load(shot)
}
function finishSeek(cancel){
  if(cancel)previewLine(-1)
  seeking=null
  panel.classList.remove('selecting')
  if(ready){titles();draw();record()}
  progressUI();run()
}
function stepLine(delta){
  // 连按时以最后请求的句子为准，旧图解码由 load 的序号作废。
  if(modal||gesture||!reel||!lines.length||seeking)return
  const i=lineAt(time)+delta
  if(i<0||i>=lines.length)return
  beginSeek();previewLine(i);finishSeek(false)
}
$('prevLine').onclick=()=>stepLine(-1)
$('nextLine').onclick=()=>stepLine(1)

function onTrack(x){
  const r=rail.getBoundingClientRect()
  const target=clamp((x-r.left)/r.width)*reel.duration
  // 对齐最近的菱形刻度，细小的触点偏差不应选到前一句。
  const i=lineAt(target)
  return i+1<lines.length&&target-lines[i].at>lines[i+1].at-target?i+1:i
}
// 手指向上移动时，前进距离为正。
function vertical(g,advance){
  const distance=Math.abs(advance)
  if(distance<28){if(seeking)previewLine(-1);return}
  if(g.wasEnd&&advance>0){
    if(seeking)previewLine(-1)
    return
  }
  beginSeek()
  const steps=1+Math.floor((distance-28)/Math.max(72,Math.min(H*.11,88)))
  const i=Math.max(0,Math.min(lines.length-1,g.start+Math.sign(advance)*steps))
  previewLine(i===g.start?-1:i)
}
panel.addEventListener('pointerdown',e=>{
  if(modal||!e.isPrimary){cancelGesture();return}
  if(e.button!==0||!ready||returning||e.target.closest('#problem'))return
  const action=cue.contains(e.target)
  if(!action&&e.target.closest('button'))return
  const kind=bar.contains(e.target)?'track':action?cue.className:'stage'
  gesture={pointer:e.pointerId,x:e.clientX,y:e.clientY,kind,downAt:performance.now(),max:0,start:lineAt(time),wasEnd:ended()}
  // 始终由舞台持有指针。选句过程中旧触点可能会隐藏。
  panel.setPointerCapture(e.pointerId)
  if(kind==='trace'){gesture.onKnob=action;startArt(gesture)}
})
function moveGesture(g,e){
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  g.max=Math.max(g.max,Math.hypot(dx,dy))
  if(!g.axis&&g.max>=10){
    if(Math.abs(dy)>Math.abs(dx)*1.22)g.axis='y'
    else if(Math.abs(dx)>Math.abs(dy)*1.22)g.axis='x'
  }
  if(g.kind==='turn'&&g.axis!=='y')return
  if(g.moveArt){
    if(g.axis==='y'){
      action=g.snapshot;g.moveArt=false
    }else if(g.axis==='x'){moveArt(g,dx);return}
  }
  if(g.axis==='y'){
    vertical(g,-dy)
  }else if(g.axis==='x'&&g.kind==='track'){
    beginSeek();previewLine(onTrack(e.clientX))
  }
}
panel.addEventListener('pointermove',e=>{
  if(gesture?.pointer===e.pointerId)moveGesture(gesture,e)
})
panel.addEventListener('pointerup',e=>{
  const g=gesture
  if(g?.pointer!==e.pointerId)return
  moveGesture(g,e)
  gesture=null
  if(g.moveArt){releaseArt(g,false);return}
  if(g.kind==='turn'&&!seeking){if(g.max<10){if(e.pointerType==='touch')suppressTap=true;activate()}return}
  if(g.kind==='track'&&g.max<10){
    beginSeek();previewLine(onTrack(e.clientX))
  }
  if(seeking){finishSeek(false);return}

  // 必须在按下时就已播完。最后一句中起手、播完后松手也不能翻页。
  if(g.wasEnd&&g.axis==='y'&&g.y-e.clientY>=48)swipe(true)
})
// 触控板的惯性事件属于同一次滚动，不能在最后一句尾部再次触发前进。
let wheelTime=-Infinity,amount=0,wheelUsed=false
panel.addEventListener('wheel',e=>{
  if(modal||e.ctrlKey||!e.deltaY)return
  e.preventDefault()
  const now=performance.now()
  if(now-wheelTime>210){amount=0;wheelUsed=false}
  wheelTime=now
  amount+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?H:1)
  if(!wheelUsed&&Math.abs(amount)>=25){
    wheelUsed=true;lastSlide=now;swipe(amount>0)
  }
},{passive:false})
listen(document,'keydown',e=>{
  if(page!=='story')return
  if(e.key==='Escape'){if(!e.repeat)gesture?cancelGesture():history.back();return}
  if(modal||gesture||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return
  if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)){
    e.preventDefault();swipe(e.key.endsWith('Down'))
  }else if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault()
    const i=lineAt(time)
    stepLine(e.key==='Home'?-i:e.key==='End'?lines.length-1-i:e.key==='ArrowLeft'?-1:1)
  }else if(e.code==='Space'&&!e.target.closest('button')){
    e.preventDefault();rewind()
  }
})

// 手记照录启卷版。题字排版和画面只作演绎。
const annotations={'22':['画面说明','今昔门楼及今日题字均为演绎，字形和位置未经实物核定。']}
const hero={'20':'20C','21':'21A','22':'22B'}
function note(){
  const data=stories[+reel.id-1]
  text.replaceChildren()
  function put(tag,str){
    const el=document.createElement(tag);el.textContent=str;text.append(el);return el
  }
  const pic=put('figure','')
  pic.style.backgroundImage='url("'+urls[hero[reel.id]]+'")'
  pic.setAttribute('aria-label','历史情境演绎插画')
  put('small',chapters[reel.ch]+'　｜　'+reel.num)
  const title=put('h1','')
  const cut=data.name.includes('，')?data.name.indexOf('，')+1:data.name.indexOf('——')
  const halves=cut>0?[data.name.slice(0,cut),data.name.slice(cut)]:[data.name]
  halves.forEach((part,i)=>{
    if(i)title.append(document.createElement('br'))
    typeset(title,part)
  })
  data.body.forEach(p=>typeset(put('p',''),p))
  const items=[...data.notes,['汇编页码','第 '+reel.folio+' 页']]
  if(annotations[reel.id])items.push(annotations[reel.id])
  else items.push(['画面说明','本篇采用演绎插画，原汇编资料照片未附。'])
  for(const [head,copy] of items){
    const el=put('aside',copy),label=document.createElement('b')
    label.textContent=head;el.prepend(label)
  }
  put('button','返回故事').onclick=()=>{
    if(atEndOfNote(text,true))complete()
    history.back()
  }
  font(0);text.scrollTop=scroll;progress()
}
function font(delta){
  const size=book.size=Math.max(16,Math.min(24,(book.size||18)+delta))
  const node=Array.from(text.children).find(el=>el.offsetTop+el.offsetHeight>text.scrollTop)
  const y=node?.offsetTop-text.scrollTop
  text.style.setProperty('--size',size+'px')
  if(node&&delta)text.scrollTop=node.offsetTop-y
  $('minus').disabled=size===16;$('plus').disabled=size===24
  if(delta){save();progress()}
}
let fraction=0
function readPosition(){
 if(modal!=='journal')return false
 scroll=text.scrollTop
 const height=text.clientHeight,max=text.scrollHeight-height
 fraction=max?clamp(scroll/max):1
 if(height&&max>0&&scroll>=max-2)complete()
 return true
}
function paintPosition(){
 if(modal==='journal')$('paperProgress').style.transform='scaleX('+fraction+')'
}
function progress(){if(readPosition())paintPosition()}
monitorJournal(text,readPosition,paintPosition)

$('minus').onclick=()=>font(-2)
$('plus').onclick=()=>font(2)
function choices(){
  $('choices').replaceChildren()
  for(const entry of reels.filter(r=>r.ch===reel.ch)){
    const b=document.createElement('button')
    b.innerHTML='<b>'+entry.num+'</b>'+entry.name
    b.classList.toggle('done',!!book[entry.id]?.read)
    b.setAttribute('aria-current',String(entry===reel))
    b.onclick=()=>entry===reel?history.back():enter(+entry.id)
    $('choices').append(b)
  }
}
let motion=null,shadeMotion=null,origin=null
function openPanel(id,back=false){
  if(modal)return
  cancelGesture();modal=id;run()
  const isNote=id==='journal',source=isNote?$('openNote'):$('contents'),box=$(id)
  origin=source
  if(!back)push()
  show('veil',true);show(id,true)
  $('scene-ui').inert=true;$('contents').setAttribute('aria-expanded',String(!isNote))
  if(isNote)note();else choices()
  if(motion?.effect.target===box&&motion.playbackRate<0){
    motion.onfinish=null;motion.reverse();shadeMotion.reverse()
  }else{
    const a=source.getBoundingClientRect(),b=box.getBoundingClientRect()
    const options={duration:reduce.matches?115:isNote?425:330,easing:'cubic-bezier(.28,.02,.22,1)',fill:'both'}
    const closed={opacity:0}
    if(!reduce.matches){
      closed.clipPath='inset('+(a.top-b.top)+'px '+(b.right-a.right)+'px '+(b.bottom-a.bottom)+'px '+(a.left-b.left)+'px round 22px)'
    }
    motion=box.animate([closed,{opacity:1,clipPath:'inset(0px 0px 0px 0px round 3px)'}],options)
    shadeMotion=$('veil').animate([{opacity:0},{opacity:1}],options)
  }
  $(isNote?'quitNote':'quitToc').focus({preventScroll:true})
}
function hidePanel(){
  if(!motion)return
  motion.onfinish=null;motion.effect.target.hidden=true
  motion.cancel();shadeMotion.cancel();motion=shadeMotion=null;show('veil',false)
}
function closePanel(immediate=false){
  if(!modal){if(immediate)hidePanel();return}
  record();modal='';$('scene-ui').inert=false
  $('contents').setAttribute('aria-expanded','false')
  if(immediate){hidePanel();return}
  motion.onfinish=hidePanel;motion.reverse();shadeMotion.reverse()
  origin.focus({preventScroll:true});run()
}
$('openNote').onclick=()=>openPanel('journal')
$('contents').onclick=()=>openPanel('toc')
for(const id of ['quitToc','quitNote','veil'])$(id).onclick=()=>{if(modal)history.back()}
// 弹层在历史栈中另占一层。末帧、篇内直达与连续顺读共用同一条归途。
let returning=false
function returnToBook(){
  if(returning||page!=='story')return
  returning=true
  record()
  history.go(-(depth+(modal?1:0)))
}
listen(window,'popstate',()=>{returning=false})
$('toBook').onclick=returnToBook
$('toMap').onclick=()=>{
  exit()
  history.replaceState({scrollBook:1,screen:'book',ch:last},'')
  route()
}
return {scheduleBed,prelude,enter,restore,exit,swipe,mark,decorate,readEnd}


});