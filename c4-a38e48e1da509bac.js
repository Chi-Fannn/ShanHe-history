Object.assign(stories,{"12":{"name":"朱德总司令登门清真寺赔礼，尊重回族风俗","body":["丹桂村聚居着回族群众，红军干部团驻扎在丹桂清真寺。一名年轻战士不熟悉当地的民族习俗，将打土豪没收的非清真食品带入清真寺，引起了回族群众的不满。群众表示，这件事不是银元赔偿就能解决的，它关乎民族风俗的尊严。","事情上报红军总部后，朱德总司令立刻放下手头军务，带着犯错的小战士亲自来到清真寺，向阿訇金光明郑重道歉，向回族群众宣讲红军的民族政策，严令全军必须尊重当地宗教与风俗习惯。","之后红军宣传员在清真寺墙壁写下标语“红军绝对保护回家（回民）工农群众利益”，至今旧址仍留存相关遗迹。这件事打动了当地回族百姓，乡亲们主动为红军送粮、缝制草鞋，支援红军北上。"],"notes":[["原文出处","光明日报张勇《弥足珍贵的标语和红布幛》"]]},"13":{"name":"丹桂清真寺标语：红军绝对不拉夫","body":["国民党军队经过地方，到处强抓壮丁、拉老百姓充当民夫，百姓苦不堪言。红军进驻丹桂村之后，坚决不抓壮丁、不强迫百姓干活，所有物资全部按价购买，借用物品用完一定归还。","陈赓、宋任穷率领的红军干部团驻扎丹桂清真寺，战士们在清真寺叫拜楼二层，用紫土写下标语“红军绝对不拉夫”。这句标语戳破了国民党对红军的造谣欺骗。当地百姓从门缝悄悄观察红军，看到战士宁愿露宿屋外，也不随意打扰老百姓生活，打消了内心的恐惧，主动接近红军，为红军当向导、传递消息。","标语实物遗存至今，是珍贵的长征文物。"],"notes":[["原文出处","中国新闻网《云南寻甸：丹桂清真寺九十年标语见证长征路上的民族团结》"]]},"14":{"name":"回族青年踊跃参加红军，组建回民班","body":["红军在丹桂村宣传革命主张，告诉穷苦各族百姓要反抗压迫，争取翻身解放。红军尊重回族群众宗教习俗、秋毫无犯的行动，深深感召了当地回族青年。丹桂、回辉一带十二名回族贫苦青年自愿报名参加红军，组建起回民班。","战士们跟着大部队踏上长征路途，行军途中，红军专门照顾他们的饮食习俗。当地老百姓主动给红军捐粮食、衣物，很多群众冒着风险掩护掉队的红军伤病员。","回民班的故事，见证了长征路上各民族同心同德、各族人民拥护红军的真实历史。"],"notes":[["原文出处","昆明市纪委监委、昆明市融媒体中心《清风之声·曲润廉心|纪念红军长征胜利90周年——朱德登门道歉》"]]}})
register(3,"<section id=\"strategy\" aria-label=\"民族团结\" hidden>\n  <div id=\"stage\" aria-hidden=\"true\">\n    <canvas id=\"view\"></canvas>\n    <div id=\"shade\"></div>\n    <div id=\"inscription\"></div>\n  </div>\n  <div id=\"scene-ui\">\n    <header>\n      <button id=\"contents\" aria-label=\"故事目录\" aria-expanded=\"false\" aria-controls=\"toc\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 10h20 M4 18h15\"/></svg></button>\n      <span id=\"position\"></span>\n      <button id=\"foley\" aria-label=\"开启环境声\" aria-pressed=\"false\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 11h5l6-5v16l-6-5H4z\"/><path class=\"on\" d=\"M19 10q4 4 0 8m3-11q7 7 0 14\"/><path class=\"off\" d=\"m19 11 6 6m0-6-6 6\"/></svg></button>\n    </header>\n    <div id=\"dateline\"></div>\n    <div id=\"caption\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n    <button id=\"cue\"></button>\n    <div id=\"seekBar\" tabindex=\"0\" role=\"slider\" aria-label=\"按句选读\" aria-valuemin=\"1\" aria-orientation=\"horizontal\">\n      <div class=\"seekInfo\"><span id=\"guide\"></span><span id=\"ordinal\"></span></div>\n      <div id=\"timeline\"><i></i><span id=\"ticks\"></span><b></b></div>\n    </div>\n    <div id=\"transport\">\n      <button id=\"pauseStory\" aria-label=\"暂停\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\" stroke-width=\"2.8\"/></svg></button>\n      <button id=\"openNote\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6C10 4 6 4 2 4v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v14\"/></svg>查看原文</button>\n      <div id=\"steps\">\n        <button id=\"prevLine\" aria-label=\"上一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 9l7 7 7-7\"/></svg></button>\n        <button id=\"nextLine\" aria-label=\"下一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 15l7-7 7 7\"/></svg></button>\n      </div>\n      <button id=\"goNext\" hidden><span></span><svg viewBox=\"0 0 24 24\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></button>\n    </div>\n    <div id=\"problem\" role=\"status\" hidden><span></span><button>重新加载</button></div>\n  </div>\n<div id=\"veil\" hidden></div>\n  <nav id=\"toc\" role=\"dialog\" aria-label=\"故事目录\" aria-modal=\"true\" hidden>\n    <header><strong>民族团结</strong><button id=\"quitToc\" aria-label=\"关闭目录\">×</button></header>\n    <div id=\"choices\"></div>\n    <small>有声审阅</small>\n    <footer>\n      <button id=\"toBook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0 0 4h12M5 5v15M9 3v15m3-11h4m-4 4h3\"/></svg>篇章封面</button>\n      <button id=\"toMap\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 17 9 6l4 6 3-4 6 9M5 20h14M7 10l2 1 2-1\"/><circle cx=\"16\" cy=\"4\" r=\"1.6\"/></svg>山河长卷</button>\n    </footer>\n  </nav>\n  <section id=\"journal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"历史手记\" hidden>\n    <header><strong>历史手记</strong><div><button id=\"minus\" aria-label=\"缩小字号\">字−</button><button id=\"plus\" aria-label=\"放大字号\">字＋</button><button id=\"quitNote\" aria-label=\"关闭手记\">×</button></div></header>\n    <article id=\"text\" tabindex=\"0\"></article>\n    <div id=\"paperProgress\"></div>\n  </section>\n</section>\n\n<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;pointer-events:none\">\n  <defs>\n    <!-- 仅作用于按钮底纸，文字和按区保持平直。 -->\n    <filter id=\"deckle\" x=\"-6%\" y=\"-15%\" width=\"112%\" height=\"130%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".23 .34\" numOctaves=\"3\" seed=\"27\" result=\"grain\"/>\n      <feDisplacementMap in=\"SourceGraphic\" in2=\"grain\" scale=\"5\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"paperEdge\"/>\n      <feColorMatrix in=\"grain\" type=\"saturate\" values=\"0\" result=\"mono\"/>\n      <feComposite in=\"mono\" in2=\"paperEdge\" operator=\"arithmetic\" k2=\".16\" k3=\"1\" k4=\"-.076\" result=\"tooth\"/>\n      <feComposite in=\"tooth\" in2=\"paperEdge\" operator=\"in\"/>\n    </filter>\n  </defs>\n</svg>\n\n","\n*{box-sizing:border-box} [hidden]{display:none!important}\n:root{--paper:url(\"media/a7a6de4bc3af642f9a45b4eb.webp\");--gold:#f0cb8a;--ivory:#fff4db;--sans:\"Noto Sans SC\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;--serif:\"Noto Serif SC\",\"Songti SC\",serif}\nhtml,body{margin:0;height:100%;background:#080c0b;color:var(--ivory);font-family:var(--sans);overscroll-behavior:none}\nbody{display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#414033,#0d1514 48%,#060908)}\nbutton{appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border:none;background:none;font:inherit;display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;cursor:pointer;color:inherit;padding:0;transition:transform .19s ease,filter .2s ease}\nbutton:active,.pressed{transform:translateY(1px) scale(.95);filter:brightness(.79);transition-duration:.085s}\nbutton:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media(hover:hover){button:hover{filter:brightness(1.17)}}\nsvg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n#app{width:min(100vw,max(320px,53vh));height:100vh;height:100dvh;min-height:0;position:relative;isolation:isolate;overflow:hidden;container-type:size;touch-action:pinch-zoom;box-shadow:0 0 75px #0007;background:#0d100e}\n@media(max-aspect-ratio:7/10){#app{width:100vw}}\n@media(min-width:660px){#app{width:min(100vw,46.16dvh);min-width:min(330px,100vw)}}\n@media(max-height:490px) and (orientation:landscape){#app{width:46.16dvh;min-width:0}}\n.scene,.layer,#scene,#front,#navArt,.shot{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n#scene{background:linear-gradient(#0b1315,#222923 39%,#10100c 52%,#110f0b)}\n.fallback{position:absolute;inset:0;background:linear-gradient(13deg,#100f0b 52%,#8d6d3b 52.13%,#36362a 52.4%,transparent 65%);opacity:.64}\n/* 完整合成图按原比例居中，所有图层共用同一画幅。 */\n#app{--cw:min(100cqw,46.153846cqh);--ch:min(100cqh,216.666667cqw)}\n#front{isolation:isolate;pointer-events:auto;inset:0;margin:auto;width:var(--cw);height:var(--ch)}\n#scene{overflow:hidden}\n.edges{position:absolute;inset:0;margin:auto;width:100cqw;height:100cqh;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);pointer-events:none}\n#front>.edges{z-index:-1}\n#art{position:absolute;inset:0}\n.vista{position:absolute;left:50%;top:var(--mid,40%);width:100cqw;height:auto;transform:translate(-50%,-40%);pointer-events:none;mask-image:linear-gradient(transparent var(--a),black var(--b) var(--c),transparent var(--d))}\n#empty{width:114%;height:auto;left:-7%;mask-image:linear-gradient(transparent,black 5% 74%,transparent 85%)}\n#people{clip-path:polygon(0 7%,100% 7%,100% 51%,70% 47%,0 45%);mask-image:linear-gradient(102deg,black var(--at,-22%),transparent calc(var(--at,-22%) + 18%)),linear-gradient(transparent 7%,black 12%),linear-gradient(192deg,black 44.8%,transparent 46.5%);mask-composite:intersect}\n#people,#letter,#ink2{opacity:0}\n/* 硬裁切先排除画内图标和 1394px 以下的印字。遮罩只负责柔边和显现。 */\n#letter,#ink2{clip-path:polygon(0 46%,100% 46%,100% 75%,0 75%);mask-image:linear-gradient(transparent 46%,black 48.1% 74.15%,transparent 75%),linear-gradient(105deg,#000 var(--flow,-30%),transparent calc(var(--flow,-30%) + 20%));mask-composite:intersect}\n#letter{clip-path:polygon(0 46%,77% 46%,68% 57%,58% 60%,42% 61.5%,0 65%)}\n#ink2{clip-path:polygon(0 65%,42% 61.5%,58% 60%,68% 57%,77% 46%,100% 46%,100% 75%,0 75%)}\n#art.ready #letter{clip-path:inset(46% 0 25%)}\n#art.ready #ink2{visibility:hidden}\n#app.finished #haze{visibility:hidden}\n#night{background:linear-gradient(#040d10cc,#08131699 22%,#050f0f50 37%,#060b0b3d 42%,#090d0de6 60%,#0e0f0cee 95%);opacity:1}\n#sun{background:radial-gradient(ellipse 26% 10% at 35% 21%,#ffc47366,transparent);mix-blend-mode:screen;opacity:0}\n#haze{position:absolute;left:0;top:20%;width:100%;height:27%;opacity:.45;pointer-events:none}\n#gate,#wait,#error{position:absolute;inset:51% 0 auto;display:flex;align-items:center;flex-direction:column;text-align:center}\n#gate{inset:53.2% 0 auto;animation:enter .48s ease-out both}\n@keyframes enter{from{opacity:0}to{opacity:1}}\n.kicker{font:600 clamp(16px,4.8cqw,26px) var(--serif);letter-spacing:.25em;display:flex;gap:3.7cqw;align-items:center;justify-content:center;padding-left:.25em;color:#ebd1a6}\n.kicker:before,.kicker:after{content:\"\";height:1px;width:11cqw;background:linear-gradient(90deg,transparent,#d6b176)}\n.kicker:after{transform:scaleX(-1)}\n#go{margin-top:5.4cqh;height:clamp(52px,7.1cqh,82px);width:55cqw;font-size:clamp(18px,5.4cqw,30px);font-weight:600;gap:3cqw;letter-spacing:.16em;padding-left:.15em}\n.paper{position:relative;isolation:isolate;color:#fff7e3;text-shadow:0 1px 2px #35200c88;filter:drop-shadow(0 2px 3px #0006)}\n.paper:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(#89725a,#6f533b),var(--paper) center/100% 100%;background-blend-mode:multiply;mask:var(--paper) center/100% 100%;box-shadow:inset 0 -2px 4px #170f0855}\n#go svg{width:1.25em;height:1.25em}\n#silent{margin-top:1.85cqh;gap:9px;letter-spacing:.12em;color:#ebdeca;font-size:clamp(14px,4cqw,23px);min-width:40cqw}\n#silent svg{width:1.18em;height:1.18em}\n#wait{inset:59% 0 auto;gap:22px;font:500 clamp(14px,4.2cqw,21px) var(--serif);color:#ead5ad;letter-spacing:.23em}\n#wait:before{content:\"\";width:36%;height:2px;background:linear-gradient(90deg,transparent,#dfaf5e,transparent);animation:breathe 1.5s ease-in-out infinite alternate}\n@keyframes breathe{from{opacity:.55}to{opacity:1}}\n#error{gap:20px}#retry{width:165px}\n#gate .foot{position:absolute;top:36.6cqh;font-size:clamp(11.5px,3.32cqw,17px);letter-spacing:.17em;color:#c7ab82;white-space:nowrap}\n#gate .foot em{font-style:normal;margin:0 .5em}\n#controls{position:absolute;top:max(1.1cqh,env(safe-area-inset-top));left:1.7%;right:1.7%;z-index:4;display:flex;justify-content:space-between;align-items:center}\n#controls button{width:max(12cqw,44px);height:max(12cqw,44px)}\n#controls button:active{transform:none;filter:brightness(.75)}\n#controls button:active svg{transform:scale(.95)}\n#controls svg{width:clamp(20px,6cqw,30px);height:auto;filter:drop-shadow(0 1px 2px #090b0b)}\n#controls .off,#controls .on{display:none}\n#sound[aria-pressed=true] .on,#sound[aria-pressed=false] .off{display:block}\n#mast{opacity:0}\n#advance{position:absolute;left:17%;width:66%;bottom:0;height:8%}\n#resume{position:absolute;bottom:0;width:100%;display:flex;gap:4cqw;justify-content:center;font-size:clamp(14px,4cqw,22px);background:linear-gradient(transparent,#100f0c 18%);padding-bottom:clamp(0px,calc(var(--ch)*.08 - 44px),8px)}\n/* 定格使用原画图标，保留触摸与键盘按钮。静音另加斜线。 */\n#app.finished #controls:not(.back){width:var(--cw);left:50%;right:auto;transform:translateX(-50%);top:calc(50% - var(--ch)*.451);height:0}\n#app.finished #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153));position:relative}\n#app.finished #controls:not(.back) svg{visibility:hidden}\n#app.finished #controls:not(.back) #sound[aria-pressed=false]:after{content:\"\";width:calc(var(--cw)*.075);height:2px;background:#fff4db;transform:rotate(45deg);position:absolute;box-shadow:0 1px 2px #111}\n#resume button{width:36cqw;letter-spacing:.09em;height:calc(var(--ch)*.06)}#resume .muted:before{background:linear-gradient(#4f493d,#39362c),var(--paper) center/cover;background-blend-mode:multiply}\n#pages,.folio{position:absolute;inset:0;overflow:hidden;background:#0c0e0c}\n#pages{animation:enter .32s both}\n/* 按区随原画缩放。江谷晨光 941×1672，篇章保留独立画幅。 */\n#app{--safe-top:env(safe-area-inset-top,0px);--safe-bottom:env(safe-area-inset-bottom,0px)}\n.frame,#controls.back{\n --pad:max(0px,calc(var(--safe-top) - 2cqh));\n --foot:max(0px,calc(var(--safe-bottom) - 3cqh));\n --available:calc(100cqh - var(--pad) - var(--foot));\n --h:min(var(--available),216.666667cqw);--w:calc(var(--h)*.46153846);\n --shift:calc((var(--pad) - var(--foot))*.5)\n}\n.catalog .frame,#app.inCatalog #controls.back{--shift:0px;--w:min(106cqw,56.2799cqh);--h:min(188.3443cqw,100cqh)}\n.frame{position:absolute;left:calc((100% - var(--w))/2);top:calc((100% - var(--h))/2 + var(--shift));width:var(--w);height:var(--h)}\n#controls.back{width:100%;left:50%;right:auto;transform:translateX(-50%);height:0;top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.4583 + var(--shift)))}\n#controls.back button:not(#chapterName){width:max(44px,15cqw)}\n.painting{position:absolute;inset:0;pointer-events:none}\n.catalog{background:linear-gradient(#1b1c19,#141411)}\n.catalog .painting:before,.catalog .painting:after{content:\"\";position:absolute;left:0;width:100%;height:100%;transform:scaleY(-1);background:var(--landscape) center/100% 100%;pointer-events:none}\n.catalog .painting:before{bottom:calc(100% - 2px);mask-image:linear-gradient(black,transparent 4.1%)}\n.catalog .painting:after{top:calc(100% - 2px);mask-image:linear-gradient(transparent 94.6%,black)}\n\n\n.bleed{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}\n.folio{isolation:isolate}\n.directory{position:absolute;left:50%;top:0;width:100cqw;height:100%;transform:translateX(-50%);pointer-events:none}\n#app.inCatalog #controls.back{top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.448))}\n#controls.back svg{stroke-width:1.15}\n#controls.back #sound svg{width:clamp(20px,6.3cqw,32px)}\n.incoming{pointer-events:none;will-change:transform,opacity}\n.incoming .frame{will-change:transform}\n#hotspots{position:absolute;inset:0}\n#hotspots button{position:absolute;transform:translate(-50%,-50%);border-radius:6px}\n#hotspots button:active{background:radial-gradient(ellipse,#f6d77f36,transparent 72%)}\n@media(hover:hover){#hotspots button:hover{background:radial-gradient(ellipse,#f6d77f22,transparent 72%)}}\n#hotspots .chapter{width:39%;height:7%;min-height:min(44px,7.8%);border-radius:0}\n#hotspots .chapter:active,#hotspots .row:active{background:linear-gradient(90deg,transparent,#e7b56326 25%,#e7b56314 76%,transparent)}\n#hotspots button:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n#hotspots .begin{width:38%;height:6%}\n#hotspots .row{width:min(84cqw,100%);min-height:0}\n#hotspots .next{width:40%;height:min(9%,max(44px,6%));min-height:0}\n#controls .home{display:none}#controls.back .home{display:block}#controls.back .menu{display:none}\n#chapterName{font-size:clamp(13px,3.8cqw,20px);letter-spacing:.1em;color:var(--gold)}\n#chapterName:empty{display:none}\n#article{background:#f7edd8;color:#30271e;position:absolute;inset:1.5% 1%;z-index:6;display:flex;flex-direction:column;box-shadow:0 0 40px #0008;animation:enter .22s ease-out}\n#article header{padding:5px 14px 4px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ab8b5d}\n#article strong{font:700 17px var(--serif);letter-spacing:1px}\n#article strong:before{content:\"\";border-left:6px solid #962f21;margin-right:10px}\n#article button{color:#86321c}\n#reading{overflow:auto;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;flex:1;padding:18px 20px 32px;line-break:strict}\n#reading h1{font:800 24px/1.48 var(--serif);text-align:center;margin:10px 0 22px;text-wrap:balance}\n#reading small{display:block;text-align:center;font-size:14px;color:#893022;letter-spacing:2px}\n#reading p{font-size:18px;line-height:1.85;text-indent:2em;margin:0 0 .55em;text-align:justify}\n#reading aside{font-size:14px;line-height:1.65;margin-top:18px;color:#554535}#reading b{color:#8f3823;display:block;margin-bottom:4px}\n#reading button{margin:24px auto 0}\n@media(max-height:690px){#gate .foot{top:38.5cqh}#go{margin-top:3.6cqh}}\n@media(max-height:490px) and (orientation:landscape){#gate .foot{display:none}#go{font-size:14px;height:38px;width:75cqw}#silent{font-size:12px;margin:0}#resume button{width:42%;font-size:12px}.kicker{font-size:12px}#controls{top:0}#controls button{height:33px;min-height:33px}#controls svg{width:16px}#controls #chapterName{font-size:10px}#hotspots button{min-height:22px}#reading{padding:12px}#reading p{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n.expanded .shot{mask-image:linear-gradient(90deg,transparent,#000 7% 93%,transparent),linear-gradient(#000 20%,transparent 27% 54%,#000 61%);mask-composite:intersect}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5){\n #front{width:100%;height:100%}\n #art{top:auto;height:216.666667cqw}\n #app.finished #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.finished #controls:not(.back) svg{visibility:visible}\n #app.finished #controls:not(.back) #sound:after{display:none}\n #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)}\n #app.finished #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)!important}\n}\n/* 两端仍使用 v02 原入口与原定格。中途保留顶栏真实点击区。 */\n#dawn {pointer-events:none; opacity:0}\n#gate[inert]{pointer-events:none;animation:none}\n#app.dawning #controls:not(.back) {\n  width:var(--cw);left:50%;right:auto;transform:translateX(-50%);\n  top:calc(50% - var(--ch)*.451);height:0;color:#fff4db\n}\n#app.dawning #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153))}\n#app.dawning #controls:not(.back) svg{stroke-width:1.18;width:calc(var(--cw)*.064)}\n#app.dawning #controls:not(.back) #menu svg{width:calc(var(--cw)*.061)}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5) {\n #app.dawning #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.dawning #controls:not(.back) svg,#app.dawning #controls:not(.back) #menu svg{width:clamp(20px,6cqw,30px);stroke-width:1.65}\n}\n#battleIntro{position:absolute;inset:0;z-index:3;overflow:hidden;background:#130d09;color:#f3ebdd;text-align:center}\n#battleIntro .land{position:absolute;inset:0;background-size:cover;background-position:center}\n#battleIntro h1{position:absolute;top:19%;width:100%;font:700 12cqw var(--serif);letter-spacing:.1em;text-shadow:0 4px 18px #120904}\n#battleIntro small{display:block;margin-top:1em;font:400 4.4cqw var(--serif);color:#f0ca8e}\n#battleIntro p{position:absolute;bottom:13%;padding:12px 7%;width:100%;font:400 clamp(17px,4.8cqw,19px)/1.8 var(--sans);background:#0b0907;box-shadow:0 0 26px 24px #0b0907}\n#battleIntro p:empty{display:none}\n#battleIntro button{position:absolute;right:5%;bottom:max(4%,env(safe-area-inset-bottom));color:#ecd0a1;min-height:44px;font:15px var(--sans);padding:0 12px}\n#battleIntro h1{top:12%;padding:12px 0;background:#160f0b;box-shadow:0 0 28px 20px #160f0b;margin:0}\n#battleIntro small{margin-top:.5em}\n\n#battleIntro h1{background:transparent;box-shadow:none;isolation:isolate}\n#battleIntro h1:before{content:\"\";position:absolute;inset:-30px -15%;background:linear-gradient(transparent,#130e09 18% 82%,transparent);z-index:-1;mask-image:radial-gradient(ellipse at center,black 61%,transparent 91%)}\n@keyframes scoreTurn{to{transform:rotate(360deg)}}\n@media(prefers-reduced-motion:no-preference){\n #sound svg{animation:scoreTurn 18s linear infinite paused}\n #app.music-playing #sound svg{animation-play-state:running}\n}\n\n\n\n\n\n#strategy {\n  --ink:#0b0907;--iv:#f3ebdd;--ochre:#e3bd85;--red:#982d21;\n  --bottom:max(6px,var(--safe-bottom));--top:max(10px,var(--safe-top));\n  --pad:clamp(20px,5.8cqw,24px);\n  position:absolute;inset:0;z-index:8;isolation:isolate;overflow:hidden;color:var(--iv);\n  font:400 16px/1.6 \"Source Han Sans SC\",\"思源黑体\",var(--sans);touch-action:pinch-zoom;\n}\n#strategy button{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}\n#strategy button:disabled{opacity:.5;cursor:default}\n#strategy svg{stroke-width:1.4}\n#stage,#view,#shade,#scene-ui,#veil{position:absolute;inset:0;width:100%;height:100%}\n#stage{pointer-events:none}\n#scene-ui{isolation:isolate}\n#shade{\n  background:linear-gradient(to bottom,var(--ink) 0,rgba(11,9,7,.93) calc(var(--top) + 36px),transparent 21%,transparent 68%,var(--ink) 89%);\n}\n#strategy header,#transport,#toc footer,#journal header div{display:flex;justify-content:space-between;align-items:center}\n#scene-ui>header{position:absolute;z-index:1;top:var(--top);left:3%;right:3%;text-align:center}\n#dateline,#inscription{pointer-events:none}\n#contents svg,#foley svg{width:25px;height:25px}\n#position{font:600 clamp(16px,4.55cqw,20px)/1.4 var(--serif);letter-spacing:.08em}\n#position b,#choices b{color:var(--ochre);font:500 .92em var(--sans);border-right:1px solid #c8a06aa8;padding-right:.7em;margin-right:.7em}\n#foley[aria-pressed=false] .on,#foley[aria-pressed=true] .off{display:none}\n#dateline,#inscription{position:absolute;left:0;right:0;text-align:center;color:#f4d4a1;letter-spacing:.12em;font-size:clamp(14px,3.95cqw,18px)}\n#dateline{top:calc(var(--top) + 49px)}\n#dateline:not(:empty),#inscription:not(:empty){isolation:isolate;padding:4px 0}\n#dateline:not(:empty):before,#inscription:not(:empty):before{\n  content:\"\";position:absolute;inset:-18px -12% -37px;z-index:-1;\n  background:linear-gradient(var(--ink) 0 57%,#0b0907bb 68%,transparent);\n  mask-image:radial-gradient(ellipse 66% 98% at 50% 10%,black 60%,transparent);\n}\n#inscription{top:calc(var(--top) + 55px);font-family:var(--serif);display:flex;justify-content:center;gap:4cqw;letter-spacing:.07em}\n#inscription span{transition:opacity .48s}\n#caption{\n  position:absolute;inset:auto 0 calc(var(--bottom) + clamp(94px,12cqh,118px));min-height:3.55em;\n  padding:0 var(--pad);display:flex;align-items:center;line-height:1.76;letter-spacing:.035em;\n  font-size:clamp(17px,4.8cqw,19px);line-break:strict;overflow-wrap:anywhere;text-wrap:pretty;\n  text-indent:2em;background:var(--ink);box-shadow:0 36px var(--ink),0 -12px var(--ink),0 -19px 19px 6px var(--ink);\n}\n#caption.continuation{text-indent:0}\n#caption>span{width:100%;text-wrap:balance}\n#caption .together{white-space:nowrap}\n#transport{position:absolute;bottom:var(--bottom);left:var(--pad);right:var(--pad);height:50px;color:var(--ochre)}\n#transport button{font-size:15px;letter-spacing:.04em;gap:3px}\n#openNote svg{width:19px}\n#pauseStory svg{width:19px}\n#steps{display:flex;position:relative}\n#steps:after{content:\"\";position:absolute;left:50%;top:14px;bottom:14px;width:1px;background:#fbe0ae80}\n#steps svg{width:20px}\n#steps button:disabled{opacity:.32}\n#goNext svg{width:17px;stroke-width:1.8}\n#seekBar{position:absolute;left:var(--pad);right:var(--pad);bottom:calc(var(--bottom) + 50px);height:44px;color:#cfb48b;\n  cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\n#seekBar:focus-visible{outline:1px solid var(--ochre);outline-offset:3px}\n.seekInfo{display:flex;justify-content:space-between;align-items:center;line-height:22px;letter-spacing:.04em;font-size:14px}\n#ordinal{font-variant-numeric:tabular-nums;color:#cfbfa9;white-space:nowrap}\n#timeline{position:relative;height:2px;top:8px;background:#c8a06a55}\n#timeline i,#paperProgress{display:block;height:100%;background:#c8a06a;transform-origin:left}\n#timeline b,#ticks em{position:absolute;left:var(--x);top:50%;background:#c8a06a;transform:translate(-50%,-50%) rotate(45deg)}\n#ticks em{width:4px;height:4px}\n#timeline b{width:8px;height:8px;background:#f9dca5;box-shadow:0 0 0 2px var(--ink),0 0 9px #e1aa5c80;transition:width .15s,height .15s}\n.selecting #timeline b{width:12px;height:12px}\n.selecting #ordinal,.atEnd #guide{color:#ffdb9e}\n.selecting #inscription span{transition:none}\n#cue{\n  position:absolute;top:52%;width:118px;height:84px;left:73%;margin:-42px 0 0 -59px;touch-action:none!important;\n  user-select:none;-webkit-user-select:none;color:#ffe0a2;font-size:14px;letter-spacing:.05em;\n}\n#cue:before,#cue:after{content:\"\";position:absolute;box-shadow:0 0 7px #513716;border:1px solid currentColor}\n#cue:before{width:9px;height:9px;transform:rotate(45deg);background:#ffebb7}\n#cue:after{width:30px;height:30px;border-radius:50%;animation:waterRing 2.6s ease-out infinite}\n@keyframes waterRing{0%{opacity:.15;transform:scale(.45)}28%{opacity:1}100%{opacity:0;transform:scale(1.68)}}\n#cue span{\n  position:absolute;top:calc(50% + 34px);right:5%;white-space:nowrap;background:#0b0907;\n  padding:3px 9px;box-shadow:0 0 17px 11px #0b0907;line-height:1.45\n}\n#cue.dragging{opacity:0}\n#cue.hold{left:50%;top:45%;width:78%;height:31%;margin:-15.5cqh 0 0 -39%}\n#cue.hold span{right:auto;top:auto;bottom:0}\n#cue.hold:before{background:none;width:6px;height:15px;border-width:0 2px;transform:none}\n#cue.hold:after{animation:none;width:39px;height:39px}\n#cue.paperEdge{width:122px;height:94px;top:49%;left:76%;margin:-47px 0 0 -61px;cursor:ew-resize}\n#cue.paperEdge:before{background:none;transform:rotate(45deg);border-width:0 0 2px 2px;width:12px;height:12px}\n#cue.paperEdge:after{animation:none;width:38px;height:38px;background:#33230f91;z-index:-1}\n#cue.paperEdge{isolation:isolate}\n#cue:active{transform:none;filter:none}\n#problem{position:absolute;top:36%;left:0;right:0;text-align:center;background:var(--ink);padding:15px;box-shadow:0 0 21px 15px var(--ink)}\n#problem button{margin:10px auto 0;color:var(--ochre)}\n#veil{background:#05040296}\n#toc,#journal{position:absolute;border-radius:3px;box-shadow:0 12px 48px #000a}\n#toc{\n  top:var(--top);left:3%;right:3%;max-height:calc(100% - var(--top) - var(--bottom));overflow:auto;\n  background:linear-gradient(#1f211e,#100e0b);padding:5px 5% 10px;outline:1px solid #b899645e;outline-offset:-6px\n}\n#toc header{border-bottom:1px solid #b899643d;padding:7px 0}\n#toc strong{font:600 22px var(--serif);letter-spacing:.16em}\n#toc footer{border-top:1px solid #b899643d;color:var(--ochre);font-size:clamp(15px,4cqw,17px);padding:16px 0 10px;gap:12px}\n#toc footer button{flex:1;min-height:48px;letter-spacing:.08em}\n#toc footer svg{display:none}\n#toc footer button:focus-visible{outline-offset:2px}\n#toc small{display:block;text-align:center;font-size:13px;color:#d7be98;margin:4px auto}\n#choices{padding:10px 0}\n#choices button{width:100%;justify-content:flex-start;font-size:clamp(16px,4.55cqw,20px);height:clamp(44px,7cqh,60px)}\n#choices button[aria-current=true]{color:#ffdb9e}\n#choices button.done:after{content:\"已读\";color:#e0b98b;font-size:13px;margin-left:auto}\n#quitToc,#quitNote{font-size:28px;font-weight:300}\n#journal{inset:max(1%,var(--top)) 1.6% var(--bottom);color:#2f2116;background:var(--iv);display:flex;flex-direction:column;overflow:hidden}\n#journal:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:var(--paper) center/100% 100%;opacity:.76;mask-image:linear-gradient(to right,#000,transparent 5% 95%,#000),linear-gradient(#000,transparent 4% 96%,#000)}\n#journal header{padding:6px 8px 2px var(--pad);border-bottom:1px solid #b49b7c7a}\n#journal header strong{font:700 18px var(--serif);padding-left:10px;border-left:5px solid var(--red)}\n#journal button{color:var(--red)}\n#text{overflow:auto;flex:1;min-height:0;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;padding:0 var(--pad) 22px;line-break:strict;overflow-wrap:anywhere}\n#text figure{margin:0 calc(-1 * var(--pad));height:20cqh;background-size:cover;background-position:center 48%;mask-image:linear-gradient(black 74%,transparent)}\n#text small,#text aside b{display:block;color:#822a20;letter-spacing:.1em;font-size:14px}\n#text h1{font:700 clamp(23px,6.2cqw,27px)/1.42 var(--serif);margin:10px 0 22px;text-wrap:balance}\n#text p{margin:0 0 .55em;text-align:justify;line-height:1.85;font-size:var(--size,18px);text-indent:2em}\n#text aside{font-size:14px;line-height:1.65;margin:16px 0;color:#503923}\n#text button{margin:16px auto 0}\n#paperProgress{height:3px;background:var(--red)}\n#text .together{white-space:nowrap}\n@container (max-width:350px){\n  #toc footer{gap:9px}\n  #toc footer button{letter-spacing:.03em}\n}\n@media(max-height:675px){\n  #dateline,#inscription{top:calc(var(--top) + 42px)}\n  #transport button{font-size:14px;letter-spacing:0;gap:4px}\n  #caption{line-height:1.7;letter-spacing:0}\n  #cue span{top:calc(50% + 25px)}\n  #cue.hold span{top:auto}\n  #cue.hold{height:23%;margin-top:-11.5cqh}\n  #cue.hold{top:43%}\n  #cue.paperEdge{top:47%}\n}\n\n/* 复用启卷网页内嵌的纸纤维。总览「从头读」保留批准稿的完整原样。 */\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button){\n  position:relative;isolation:isolate;color:#faf2db;border:0;background:none;\n  font-family:var(--serif);font-weight:700;text-shadow:0 1px 1px #42220ec4;\n  filter:drop-shadow(0 2px 2px #160d0680);\n  transition:transform .19s cubic-bezier(.25,1.65,.52,1),filter .18s ease;\n}\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button)::before{\n  content:\"\";position:absolute;inset:var(--paper-pad,3px) 1px;z-index:-1;pointer-events:none;\n  background:radial-gradient(ellipse at 50% 50%,#a78562 0%,#ad8c64 37%,#ba9b71 74%,#ac865d),var(--paper) center/100% 100%;\n  background-blend-mode:multiply;\n  -webkit-mask:var(--paper) center/100% 100%;\n  mask:var(--paper) center/100% 100%;\n  box-shadow:inset 0 0 5px 1px #44250942;\n  filter:url(#deckle);\n}\n#app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):active,\n#steps:has(button:enabled:active){\n  transform:translateY(1px) scale(.95);filter:brightness(.84);transition-duration:.09s\n}\n#hotspots .begin:active{background:#1d10072e;clip-path:inset(12% 4%);border-radius:0}\n@media(hover:hover){\n  #app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):hover:not(:active){filter:brightness(1.12)}\n}\n#toc footer button{font-size:clamp(17px,4.7cqw,20px);--paper-pad:4px}\n#text button,#reading button,#problem button{width:clamp(134px,40cqw,190px);height:49px;letter-spacing:.09em;font-size:17px}\n#transport{gap:clamp(7px,2.2cqw,13px);--paper-pad:5px}\n#transport #pauseStory{flex:.85}\n#transport #openNote{flex:1.17}\n#transport #goNext,#steps{flex:1;min-width:88px}\n#steps button{flex:1}\n#steps button:disabled{opacity:.5}\n#transport svg{width:17px;flex-shrink:0}\n#transport #goNext svg{width:15px}\n@container (max-width:350px){\n  #transport{gap:6px}\n  #transport button{letter-spacing:0;gap:1px;font-size:14px}\n  #transport #openNote svg{width:15px}\n}\n@media(prefers-reduced-motion:reduce){\n  #app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button):active{transform:none}\n}\n/* 印面用同一套透明原稿，等比贴在题签右侧。短屏也按原画坐标对齐。 */\n.bookSeal,.catalogSeal{\n  position:absolute;display:block;pointer-events:none;user-select:none;\n  transform:translate(-50%,-50%) rotate(-3deg);\n  height:auto;aspect-ratio:1\n}\n.bookSeal{width:clamp(35px,10.5%,52px);left:16%;top:95%}\n.catalogSeal{width:clamp(30px,8.6%,47px);left:45.4%}\n.catalogSeal.waiting{visibility:hidden}\n#hotspots .chapter.stamped::after{\n  content:\"\";position:absolute;left:90%;width:31%;height:calc(var(--h)*.0708);\n  top:calc(50% + var(--row-offset)*max(0px,min(44px,var(--h)*.078) - var(--h)*.0708) - var(--h)*.0354)\n}\n@media(prefers-reduced-motion:no-preference){\n  .catalogSeal.impress{animation:stampIntoScroll .44s cubic-bezier(.2,.72,.27,1) both}\n  @keyframes stampIntoScroll{\n    0%{opacity:0;transform:translate(-50%,-58%) rotate(-8deg) scale(1.32)}\n    62%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(.96)}\n    100%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(1)}\n  }\n}\n\n/* 与篇章大印同色。小记号只占题名和箭头间的留白，不改变原画和热区。 */\n#hotspots .storyRead{\n  position:absolute;pointer-events:none;user-select:none;\n  top:50%;left:calc(50% + var(--read-offset));transform:translate(-50%,-50%);\n  display:grid;place-items:center;width:clamp(29px,var(--read-width),42px);\n  height:clamp(19px,calc(var(--read-width)*.59),24px);\n  font:600 clamp(12px,calc(var(--read-width)*.41),15px)/1 var(--serif);\n  letter-spacing:.04em;padding-left:.04em;white-space:nowrap;\n  color:#fff0ce;background:#a02a1c;border-radius:2px;\n  box-shadow:inset 0 0 0 1px #e39966,0 1px 3px #11060282;\n}\n#strategy [hidden]{display:none!important}\n#strategy #cue{left:50%;top:auto;bottom:calc(var(--bottom) + clamp(94px,12cqh,118px) + 4.1em + 24px);margin:0;transform:translateX(-50%);height:46px;min-width:144px;width:max-content;padding:0 14px;display:flex;justify-content:center;align-items:center;gap:10px;color:#f7d9a5;isolation:isolate;font-size:15px;letter-spacing:.08em}\n#strategy #cue:before{width:auto;height:auto;inset:5px 0;z-index:-1;transform:none;background:#18130d;border:0;border-block:1px solid #a5824ba1;mask-image:linear-gradient(90deg,transparent,black 9% 91%,transparent);box-shadow:none}\n#strategy #cue:after{display:none}\n#strategy #cue span{position:static;white-space:nowrap;padding:0;background:none;box-shadow:none}\n#strategy #cue.peek span:before{content:'⟵';margin-right:.6em}\n#strategy #cue.peek{cursor:ew-resize;left:64%}\n#strategy #cue.group{height:62px;min-width:182px}\n#strategy #cue.group:before{inset:0}\n#strategy #cue.group small{display:block;font-size:13px;color:#f3ebdd;letter-spacing:.12em}\n#strategy #cue:active{color:#fff1cc}\n#strategy #caption{user-select:text;-webkit-user-select:text}\n#strategy #cue.peek.explored{opacity:0;pointer-events:none}\n#strategy[data-story=\"14\"] #stage{background:#0b0907}\n#strategy #cue.peek:focus-visible{opacity:1}\n#strategy .together{white-space:nowrap}\n#strategy #dateline:not(:empty):before{mask-image:none;background:linear-gradient(#0b0907 63%,transparent)}\n#strategy #position{letter-spacing:.04em}\n#strategy #shade{background:linear-gradient(#0b0907 0,rgba(11,9,7,.93) calc(var(--top) + 33px),transparent 22%,transparent 61%,#0b0907 87%)}\n#strategy #caption{box-shadow:0 50px var(--ink),0 -13px var(--ink),0 -25px 22px 5px var(--ink)}\n@media(max-height:680px){#strategy #guide{font-size:12px}#strategy #caption{letter-spacing:0;line-height:1.7}#strategy #cue{bottom:calc(var(--bottom) + 174px)}}\n@media(max-height:570px){#strategy #cue.group{height:54px}#strategy #cue.group small{font-size:12px}}\n#battleIntro .land{will-change:transform,opacity}\n#battleIntro button{background:#0b0907;box-shadow:0 0 18px 10px #0b0907}\n\n#strategy #cue.peek span:before{content:'←';font-family:var(--sans)}\n#strategy #cue.peek{left:65%}\n#strategy #cue.peek span:after{content:'向左滑动或轻点';display:block;font-size:12px;color:#eadcc7;letter-spacing:.08em}\n#strategy #cue.peek{height:58px}\n#strategy #cue.peek:before{inset:0}\n#strategy #cue.peek span{line-height:1.5}\n@media(max-height:610px){#strategy #cue.peek{height:50px}}\n\n",function(listen){
const musicBed=.39, musicOpen=.69
function storyLevel(lines,t){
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

const reels=[{"id":"13","title":"朱德总司令登门清真寺赔礼，尊重回族风俗","name":"朱德登门赔礼","num":"壹","ch":3,"duration":30.5,"folio":"21","tags":[[0,5.92,"丹桂村 · 红军干部团驻地"]],"action":{"shot":-1},"effects":[[12.26,"step",0.45],[12.92,"step",0.5],[24.41,"sheet",0.64],[27.2,"sheet"]],"shots":[{"start":0,"end":5.96,"art":["13A"],"lines":["一名年轻战士不熟悉当地习俗，","把非清真食品带进了清真寺。"],"change":0.5189597315436242},{"start":5.96,"end":12.74,"art":["13B"],"lines":["乡亲们很不满。","这件事关乎风俗的尊严，赔银元也解决不了。"],"change":0.31268436578171094},{"start":12.74,"end":19.11,"art":["13A"],"lines":["朱德总司令得知后，带着这名战士，","登门向阿訇金光明郑重道歉。"],"change":0.49591836734693867},{"start":19.11,"end":23.59,"art":["R1"],"lines":["他要求全军尊重当地的宗教和风俗习惯。"],"change":1},{"start":23.59,"end":30.5,"art":["13D","13C"],"lines":["后来，乡亲们给红军送粮食，","还为赶路的战士缝制草鞋。"],"byLine":true,"change":0.4413892908827787}],"voice":{"lines":[{"text":"一名年轻战士不熟悉当地习俗，","story":"13","shot":0,"source":[9.46,11.88],"at":0,"onset":0.48,"end":2.9},{"text":"把非清真食品带进了清真寺。","story":"13","shot":0,"source":[12.23,14.46],"at":3.093,"onset":3.32,"end":5.55},{"text":"乡亲们很不满。","story":"13","shot":1,"source":[14.98,16.18],"at":5.96,"onset":6.34,"end":7.54},{"text":"这件事关乎风俗的尊严，赔银元也解决不了。","story":"13","shot":1,"source":[16.96,20.67],"at":8.08,"onset":8.32,"end":12.03},{"text":"朱德总司令得知后，带着这名战士，","story":"13","shot":2,"source":[21.55,24.14],"at":12.74,"onset":13.12,"end":15.71},{"text":"登门向阿訇金光明郑重道歉。","story":"13","shot":2,"source":[24.38,26.88],"at":15.899,"onset":16.12,"end":18.62},{"text":"他要求全军尊重当地的宗教和风俗习惯。","story":"13","shot":3,"source":[27.51,30.77],"at":19.11,"onset":19.49,"end":22.75},{"text":"后来，乡亲们给红军送粮食，","story":"13","shot":4,"source":[31.58,33.97],"at":23.59,"onset":23.97,"end":26.36},{"text":"还为赶路的战士缝制草鞋。","story":"13","shot":4,"source":[34.28,36.38],"at":26.64,"onset":26.88,"end":28.98}],"delay":0}},{"id":"14","title":"丹桂清真寺标语：红军绝对不拉夫","name":"红军绝对不拉夫","num":"贰","ch":3,"duration":29.5,"folio":"22","tags":[],"action":{"shot":2,"kind":"peek","label":"看看门外"},"effects":[[2.93,"step",0.3],[4.19,"step",0.24],[22.07,"hinge"],[24.23,"step",0.38],[24.97,"step",0.53]],"shots":[{"start":0,"end":6.45,"art":["R2","R1"],"lines":["过去，常有百姓被强拉去做民夫。","村里人怕的，就是这件事。"],"change":0.5767441860465117},{"start":6.45,"end":13.61,"art":["14A"],"lines":["战士们在叫拜楼二层，用紫土写下一句话。","“红军绝对不拉夫”。"],"change":0.6270949720670391},{"start":13.61,"end":21.55,"art":["R2","14B","14C"],"lines":["从门缝看出去，战士们就睡在屋外。","买东西按价付，借来的东西用完就还。"],"change":0.47984886649874076},{"start":21.55,"end":29.5,"art":["R2","14B","14C","R1","14A"],"lines":["乡亲们渐渐不怕了。","有人主动给红军带路，有人帮着传递消息。"],"change":0.3295597484276731}],"voice":{"lines":[{"text":"过去，常有百姓被强拉去做民夫。","story":"14","shot":0,"source":[37.23,40.12],"at":0,"onset":0.48,"end":3.37},{"text":"村里人怕的，就是这件事。","story":"14","shot":0,"source":[40.66,42.61],"at":3.72,"onset":3.96,"end":5.91},{"text":"战士们在叫拜楼二层，用紫土写下一句话。","story":"14","shot":1,"source":[43.45,46.92],"at":6.45,"onset":6.83,"end":10.3},{"text":"“红军绝对不拉夫”。","story":"14","shot":1,"source":[47.49,49.16],"at":10.94,"onset":11.18,"end":12.85},{"text":"从门缝看出去，战士们就睡在屋外。","story":"14","shot":2,"source":[50.01,52.83],"at":13.61,"onset":13.99,"end":16.81},{"text":"买东西按价付，借来的东西用完就还。","story":"14","shot":2,"source":[53.58,56.81],"at":17.42,"onset":17.66,"end":20.89},{"text":"乡亲们渐渐不怕了。","story":"14","shot":3,"source":[57.54,59.11],"at":21.55,"onset":21.93,"end":23.5},{"text":"有人主动给红军带路，有人帮着传递消息。","story":"14","shot":3,"source":[59.94,63.23],"at":24.17,"onset":24.41,"end":27.7}],"delay":0}},{"id":"15","title":"回族青年踊跃参加红军，组建回民班","name":"回民班的故事","num":"叁","ch":3,"duration":24.5,"folio":"23","tags":[],"action":{"shot":1,"kind":"group","label":"丹桂、回辉一带"},"effects":[[12.46,"bowl"],[15.87,"sheet"],[18.18,"sheet",0.4]],"shots":[{"start":0,"end":5.77,"art":["15A"],"lines":["在丹桂村，青年们听红军讲道理，","也看着他们怎样待人。"],"change":0.5977469670710572},{"start":5.77,"end":11.62,"art":["15A"],"lines":["十二名回族青年自愿报名参加红军。","他们组成了回民班。"],"change":0.6170940170940173},{"start":11.62,"end":15.96,"art":["15B"],"lines":["走上长征路，队伍专门照顾他们的饮食习俗。"],"change":1},{"start":15.96,"end":24.5,"art":["15C","15D"],"lines":["留在家乡的人也行动起来，送粮、送衣，","有人还冒险掩护掉队的伤病员。"],"change":0.4578454332552694}],"voice":{"lines":[{"text":"在丹桂村，青年们听红军讲道理，","story":"15","shot":0,"source":[64.07,66.85],"at":0,"onset":0.49,"end":3.27},{"text":"也看着他们怎样待人。","story":"15","shot":0,"source":[67.14,68.69],"at":3.449,"onset":3.66,"end":5.21},{"text":"十二名回族青年自愿报名参加红军。","story":"15","shot":1,"source":[69.41,72.27],"at":5.77,"onset":6.15,"end":9.01},{"text":"他们组成了回民班。","story":"15","shot":1,"source":[72.68,74.01],"at":9.38,"onset":9.62,"end":10.95},{"text":"走上长征路，队伍专门照顾他们的饮食习俗。","story":"15","shot":2,"source":[74.75,78.15],"at":11.62,"onset":12,"end":15.4},{"text":"留在家乡的人也行动起来，送粮、送衣，","story":"15","shot":3,"source":[78.88,82.17],"at":15.96,"onset":16.34,"end":19.63},{"text":"有人还冒险掩护掉队的伤病员。","story":"15","shot":3,"source":[82.51,84.9],"at":19.87,"onset":20.11,"end":22.5}],"delay":0}}],urls={"13A":"media/4e97d237dd1d021bbd8da85c.webp","13B":"media/c35355cda602e908a8c66578.webp","13C":"media/7e140e2969996c921240dc20.webp","13D":"media/dc985790721a4c63e4773363.webp","14A":"media/fd1664be8b13a9b2436e7d68.webp","14B":"media/728466f5f74076405e263f86.webp","14C":"media/3ee48669e8340188179b14ce.webp","15A":"media/47822ab98d22738751c701e8.webp","15B":"media/f4ede76f9ac0b035e227c25f.webp","15C":"media/97679f349bf0fe436c38aaae.webp","15D":"media/502e3cd977405fed8b98fa0e.webp","R1":"media/305ee48252839683bb752279.webp","R2":"media/0f6bf09d8b9b771aecf343e0.webp","R3":"media/dafa691f740747612e4c97c4.webp"};
const seals={"革命火种":{"word":"星火燎原","src":"media/cf88d8adf750a87ebf217db4.webp"},"纪律如铁":{"word":"秋毫无犯","src":"media/8d8b84c9d1f8aaaee8b0fbb2.webp"},"战略运筹":{"word":"运筹帷幄","src":"media/8ad060ba13618471b1409342.webp"},"本土英烈":{"word":"英魂长存","src":"media/fb13c6274f23f4199fde256e.webp"},"民族团结":{"word":"同心相与","src":"media/97c8dc1f6d844892896aaf98.webp"},"浴血奋战":{"word":"浴血山河","src":"media/89cec9a5ca34019f8875373e.webp"},"军民鱼水":{"word":"鱼水情深","src":"media/90e7111cfdc2bb91241176ce.webp"}},embeddedVoice={"13":"media/82ac2169747c75a96770116f.bin","14":"media/9149194c8e13bbc7d54acbb9.bin","15":"media/28959a4abde709f38f0d50b0.bin","intro":"media/463c14061e1f0f7e266529d4.bin"},openingLines=[{"text":"有人登门致歉，有人从门缝向外看。","story":"intro","shot":0,"source":[0.07,3.4],"at":2.52,"onset":2.9,"end":6.23},{"text":"在丹桂村，人与人之间的距离，","story":"intro","shot":0,"source":[4.09,6.61],"at":6.68,"onset":6.92,"end":9.44},{"text":"就这样一点一点近了。","story":"intro","shot":0,"source":[6.91,8.73],"at":9.606,"onset":9.8,"end":11.62}],openingDuration=14;
// 一次性章内序幕，暖启动、进度恢复和直接选句均可随时中断。
const prelude=(()=>{
  const box=document.createElement('section')
  box.id='battleIntro';box.hidden=true
  box.innerHTML='<div class="land"></div><div class="land"></div><div class="land"></div><h1>民族团结<small>同心相与，共护山河</small></h1><p></p><button>跳过序幕　›</button>'
  root.append(box)
  const images=[...box.querySelectorAll('.land')],copy=box.querySelector('p')
  const cuts=[0,openingLines[0].onset+1.46,openingLines[1].at]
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
    }catch{if(token===job&&running)box.querySelector('small').textContent='同心相与，共护山河 · 静读'}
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
    if(page!=='book'||last!==3)return stop()
    if(!document.hidden)t=player?Math.max(t,ctx.currentTime-player.origin):t+Math.min(.12,Math.max(0,now-lastTick)/1000)
    lastTick=Math.max(lastTick,now)
    if(t>=openingDuration)return stop()
    const a=reduce.matches?.14:.52
    images.forEach((el,i)=>{
      el.style.opacity=i===0?1:ramp(t,cuts[i],cuts[i]+a)
      if(!reduce.matches){const local=clamp((t-cuts[i])/4.9);el.style.transformOrigin=['74% 45%','61% 43%','50% 44%'][i];el.style.transform='scale('+(1+(i===2?.021:.09)*local)+')'}
    })
    box.style.opacity=1-ramp(t,openingDuration-1.52,openingDuration-1.52+a)
    headline.style.opacity=ramp(t,0,.65)*(1-ramp(t,openingLines[0].at-.36,openingLines[0].onset))
    const line=openingLines.find(l=>t>=l.at&&t<l.end+.13)
    if(copy.textContent!==(line?.text||''))copy.textContent=line?.text||''
    if(t>openingDuration-1.01){box.style.pointerEvents='none';spots.inert=false}
    frame=requestAnimationFrame(render)
  }
  function start(){
    if(seen)return
    seen=running=true;t=0;lastTick=performance.now()
    images.forEach((im,i)=>im.style.backgroundImage='url("'+urls[['R1','R2','R3'][i]]+'")')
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
// 画面两侧有人物时，让有柔边的暗部掠过交界。人物与地面一起退场。
function dissolve(frame,t){
  if(!frame.wipe){
    c.globalAlpha=1-t;c.drawImage(frame.image,0,0,W,H);c.globalAlpha=1
    return
  }
  const pic=frame.image,b=pic.getContext('2d')
  const x=(pic.width+pic.height*.15+136)*t-68
  const g=b.createLinearGradient(x-34,0,x+34,10.2)
  g.addColorStop(0,'#000');g.addColorStop(1,'transparent')
  b.globalCompositeOperation='destination-out'
  b.fillStyle=g;b.fillRect(0,0,pic.width,pic.height)
  c.drawImage(pic,0,0,W,H)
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
// 木壁上独立排释文。以原图的横梁斜率定基线，不模拟实际文物字形。
function wall(p){
 const r=aim('14A',1.09-.045*p,.51,.414,.57-.12*p)
 const [x,y,w,h]=r
 const visibility=index===3?1:ramp(time,reel.voice.lines[2].onset+1.28,reel.voice.lines[3].at-.24)
 if(!visibility)return
 const line=reel.shots[1].lines[1].replace(/[“”。]/g,'')
 c.save();c.translate(x+w*.5,y+h*.485);c.transform(1,-.115,0,1,0,0)
 c.globalAlpha=visibility*.94;c.fillStyle='#563139';c.globalCompositeOperation='multiply'
 c.textAlign='center';c.textBaseline='middle'
 c.font='bold '+w*.102+'px "STKaiti","KaiTi","Kaiti SC","SimSun",serif'
 Array.from(line).forEach((ch,i)=>c.fillText(ch,(i-3)*w*.117,0))
 c.restore()
}
function yard(k,p){
 if(k==='13A'){
  const reveal=index===2?(reduce.matches?1:ramp(time,reel.voice.lines[4].onset+1.22,reel.voice.lines[5].end-.33)):0
  const stop=reduce.matches?1:ramp(time,reel.shots[2].start,reel.voice.lines[4].onset+1.19)
  const [x,y,w,h]=aim(k,index===2?1.19+.031*stop:1.01+.084*p,.51,index===2?.464:.487,.592)
  // 13A 本身已有日光。只在原画光斑内减光，沿土路斜率柔化至零。
  // 两片阴影依次退去，最后完整露出原画。门槛、柱脚和接触暗线不参与合成。
  if(reveal<1){
   c.save()
   c.translate(x+w*.348,y+h*.659)
   c.transform(w,.066*h,0,h,0,0)
   c.globalCompositeOperation='multiply'
   glow(0,-.002,.342,.0215,'55,45,33',.56*(1-ramp(reveal,0,.81)))
   glow(.063,.014,.291,.025,'67,56,44',.4*(1-ramp(reveal,.16,1)))
   c.restore()
  }
 }else if(k==='13B')aim(k,1.008+.023*p,.82,.419,.43)
 else if(k==='R1')aim(k,1.18-.133*p,.91-.63*p,.44,.445)
 // 送粮时从乡亲推到袋口，切到同一屏幕位置的草绳结，再带出鞋底。
 else if(k==='13D')aim(k,1.01+.11*p,.56,.441-.041*p,.478)
 else if(k==='13C')aim(k,1.10-.095*p,.55,.400-.037*p,.465)
}
function garments(p){
 aim('15C',1.075-.043*p,.36,.374+.018*p,.441)
 const img=photo('15D'),w=W*(1.24-.17*p),h=w*img.naturalHeight/img.naturalWidth
 const x=(W-w)*(.82-.56*p),y=H*(.286+.263*p)-.379*h
 // 轮廓点来自 15D 实画。只裁掉暖灰工作底，衣缘从山路前落下。
 c.save();c.translate(x,y);c.scale(w/475,h/1034)
 c.beginPath();c.moveTo(0,412);c.lineTo(21,409);c.lineTo(64,408);c.lineTo(161,401)
 c.lineTo(223,396);c.quadraticCurveTo(260,386,286,407);c.lineTo(305,416)
 c.lineTo(355,431);c.lineTo(404,442);c.lineTo(475,452)
 c.lineTo(475,1034);c.lineTo(0,1034);c.closePath();c.clip()
 c.drawImage(img,0,0,475,1034);c.restore()
}
function crowd(k,p){
 if(k==='15A'){
  const t=reduce.matches?Number(index===1):ramp(time,reel.shots[1].start-.42,reel.voice.lines[3].onset+.46)
  const zoom=reduce.matches?1:1+.076*(1-ramp(time,.2,reel.voice.lines[3].onset))
  const w=Math.max(W*1.58,H*.798)*zoom,h=w*photo(k).naturalHeight/photo(k).naturalWidth
  imageAt(k,[(W-w)*mix(.10,.497,t),H*.366-h*.369,w,h])
 }else if(k==='15B')aim(k,1.135-.103*p,.47,.408,.46)
 else garments(p)
}
function draw(){
 if(!ready||!reel||index<0)return
 const s=reel.shots[index],reduced=reduce.matches
 let p=reduced?.53:ramp(time,s.start,s.end)
 let k=s.art[0]
 if(s.byLine){
   const line=lineAt(time)
   const start=lines[line].at,end=lines[line+1]?.at??s.end
   k=lines[line].art
   p=reduced?.5:ramp(time,start,end)
 }
 if(reel.id==='14')k=index===0?'inside':index===1||time>=reel.voice.lines[7].end+.26?'wall':'slit'
 if(k!==painted){
   // 对位剪接和手动定位不保留旧帧，避免暂停在错误的物件上。
   if(s.byLine)previousFrame=null
   else if(painted&&!seeking&&time>=instantUntil)previousFrame={image:still(),at:ambient,duration:reduced?.13:k==='wall'&&index===3?.38:.73,wipe:!reduced&&['13B','slit','15B'].includes(k)}
   painted=k
 }
 c.fillStyle='#0b0907';c.fillRect(0,0,W,H)
 if(reel.id==='13')yard(k,p)
 if(reel.id==='14'){
  if(k==='wall')wall(index===3||reduced?1:ramp(time,s.start,reel.voice.lines[2].onset+2.18))
  else threshold()
 }
 if(reel.id==='15')crowd(k,p)
 if(!reduced&&k!=='slit'&&k!=='inside'){
   glow(W*.23,H*.264,W*.52,H*.295,'255,210,126',.042+.026*Math.sin(ambient*.86))
 }
 if(previousFrame){
  const a=ramp(ambient,previousFrame.at,previousFrame.at+previousFrame.duration)
  if(a>=1)previousFrame=null
  else dissolve(previousFrame,a)
 }
}

// 从门内侧身。受光的木边、槛、路和人有不同的视差，直到跨槛前两扇门的间距保持不变。
let slit
function revealAt(){
 return reel.voice.lines[4].onset+1.32
}
function resetSlit(){
  slit={value:0,to:null,from:0,elapsed:0,auto:reel.id==='14'?revealAt():Infinity,seen:false,waiting:false}
}
function settleSlit(to,duration){
  slit.from=slit.value;slit.to=to;slit.elapsed=0
  slit.duration=reduce.matches?.12:duration
  if(paused||holding){slit.value=to;slit.to=null}
  if(to===1)slit.seen=true
  if(!to)slit.auto=Math.max(revealAt(),time+.94)
}
function stepSlit(dt){
 if(reel.id!=='14'||index!==2||seeking)return
 const g=gesture
 if(g?.peek){
   // 只在句间的无声处等待，避免压住语音。
   const gap=reel.voice.lines[4].end+.14
   const exitGap=reel.voice.lines[5].end+.14
   if((g.initialTime<gap&&time>=gap)||time>=exitGap){
     time=g.initialTime<gap?gap:Math.max(g.initialTime,exitGap)
     holding=true;slit.waiting=true;sounds.sync()
   }
   return
 }
 if(slit.to==null&&slit.value<1&&time>=slit.auto)settleSlit(1,slit.seen?.63:1.17)
 if(slit.to!=null){
  slit.elapsed+=dt
  const u=clamp(slit.elapsed/slit.duration)
  slit.value=mix(slit.from,slit.to,reduce.matches?Number(u>=.5):ease(u))
  if(u===1)slit.to=null
 }
}
function slitTarget(e){
 if(reel.id!=='14'||index!==2||!ready)return false
 const box=canvas.getBoundingClientRect(),x=(e.clientX-box.left)/W,y=(e.clientY-box.top)/H
 const a=slitX(slit.value)
 return y>.16&&y<.66&&x>=a-.1&&x<=a+.43
}
function releaseSlit(g,cancel){
 if(!g?.peek)return
 slit.waiting=false;holding=false
 if(cancel){Object.assign(slit,g.snapshot);slit.auto=Math.max(time+.56,slit.auto)}
 else if(g.max<10)settleSlit(1,.85)
 else settleSlit(slit.value>=.5?1:0,.33)
 if(ready&&page==='story'){titles();draw();run()}
}
function slitX(p){return .651-.611*p}
// 14B 的脸、手、布卷和地面一起走。14C 只露出天空和右侧远路，交界留在树与路暗面。
function sleepingLayer(){
 const im=photo('14B')
 if(near.has(im))return near.get(im)
 const layer=document.createElement('canvas'),w=layer.width=im.naturalWidth,h=layer.height=im.naturalHeight
 const b=layer.getContext('2d')
 b.drawImage(im,0,0);b.globalCompositeOperation='destination-in'
 function fade(x,y,X,Y){
   const g=b.createLinearGradient(x*w,y*h,X*w,Y*h)
   g.addColorStop(0,'transparent');g.addColorStop(1,'black')
   b.fillStyle=g;b.fillRect(0,0,w,h)
 }
 fade(.46,.215,.44,.326);fade(.84,.39,.679,.4)
 near.set(im,layer)
 return layer
}
function outside(p){
 const img=photo('14B'),z=1.083+.023*p,w=W*z,h=w*img.naturalHeight/img.naturalWidth
 const x=W*(-.078-.027*p),y=.414*H-.506*h
 const far=photo('14C'),fw=W*1.077,fh=fw*far.naturalHeight/far.naturalWidth
 imageAt('14C',[W*(-.048-.008*p),y+.016*h,fw,fh])
 c.drawImage(sleepingLayer(),x,y,w,h)
 // 室内眼睛适应晨光，光斑只落在路上。
 if(!reduce.matches)glow(.76*W,.36*H,W*.39,H*.32,'255,197,100',.09+.026*Math.sin(ambient*.91))
}
function doors(p,open=0,dip=0,opening=false){
 const im=photo('R2'),iw=im.naturalWidth,ih=im.naturalHeight
 const a=opening?.46-.029*p:slitX(p)
 const L=(a-(a+.14)*open)*W,R=(a+(opening?.235:.33)+(1.09-a-(opening?.235:.33))*open)*W
 const base=H*(.668-.76*dip+.47*open),t=reduce.matches?0:ambient
 const top=-H*(.06+.29*dip),height=H*1.36
 c.save()
 // 门槛横纹沿近景滑移，亮部只留在门缝正下方。
 if(base<H){
   c.fillStyle='#160f09';c.fillRect(0,base-1,W,H+2)
   c.save();c.beginPath();c.rect(L,base-1,R-L,H);c.clip()
   const sw=iw*.267,sh=ih*.317
   // 保留槛上木节，随视点调整裁切。
   const stretch=W*(.58+open*.82+.58*dip)
   c.drawImage(im,iw*.481,ih*.683,sw,sh,Math.max(-.23*W,L-W*(.105+p*.085)),base-1,stretch,H*(.48+dip*.79))
   shade(0,base,0,base+H*(.145+.95*dip),[[0,'#160b0000'],[1,'#100c08']],[0,base,W,H+2])
   c.restore()
 }
 // 宽木面与内侧窄截面分别画，截面宽度随视角改变。采样避开 R2 原有路人。
 function board(left){
   const edge=left?L:R,sgn=left?-1:1
   if(left?edge<0:edge>W)return
   const lip=W*(left?.009+.023*p:.029-.018*p)
   c.save();c.translate(edge,0);c.scale(sgn,1)
   c.fillStyle='#100b08';c.fillRect(0,0,W,H)
   const bw=W*(left?.71:.47)
   if(left){
     c.save();c.scale(-1,1)
     c.drawImage(im,0,0,iw*.452,ih,-bw-lip,top,bw+.6,height);c.restore()
   }else c.drawImage(im,iw*.817,0,iw*.182,ih,lip-.6,top,bw,height)
   shade(0,0,bw,0,[[0,'#100b0800'],[.32,'#100b0830'],[1,'#100b08']],[0,0,bw+3,H])
   c.drawImage(im,iw*(left?.44:.801),0,iw*.015,ih*.69,0,top,lip+1,height*.69)
   shade(0,0,lip,0,[[0,'#ffc97880'],[.16,'#85552952'],[1,'#160e09ab']],[0,0,lip,H])
   const rim=c.createLinearGradient(0,.05*H,0,.72*H)
   rim.addColorStop(0,'#e3ad6400');rim.addColorStop(.39+.14*p,left?'#ffe3a38c':'#ffdfa9ec');rim.addColorStop(1,'#bd803500')
   c.fillStyle=rim;c.fillRect(0,0,Math.max(1,.0045*W),H)
   // 斜光只落在朝向缝隙的木板内侧。刨痕和光带锚在木板上。
   const lit=left?1-p:p
   glow(0,H*(.33+.085*lit)-dip*.25*H,W*.082,H*.285,'254,167,74',(.075+.13*lit)*(1-open))
   c.globalAlpha=.43;c.fillStyle=rim
   for(let i=0;i<24;i++){
     const y=top+height*((i*.381)%1)*.62
     c.fillRect(.5+lip*(.25+.56*Math.sin(i*37)**2),y,.4+Math.abs(Math.cos(i*8)),H*(.005+.048*(i%5)/5))
   }
   c.globalAlpha=1
   shade(0,0,-W*.029,0,[[0,'#190e09a6'],[1,'#120c0800']],[-.029*W,0,.029*W,H])
   c.restore()
 }
 board(true);board(false)
 if(!reduce.matches&&open<.99&&dip<.65){
   c.save();c.beginPath();c.rect(L,.12*H,R-L,Math.max(0,base-.12*H));c.clip()
   for(let i=0;i<24;i++){
     const u=(i*.618+t*.028)%1,y=(.59-.42*u)*H
     const x=W*((i*.383)%1-.17*p+.016*Math.sin(i+u*5))
     c.fillStyle='rgba(255,222,158,'+(.5*(1-open)*Math.sin(Math.PI*u)**2)+')'
     c.beginPath();c.arc(x,y,.38+(i%4)*.18,0,2*Math.PI);c.fill()
   }
   glow(R,.285*H,W*.085,H*.235,'255,209,120',.14*(1-open))
   c.restore()
 }
 c.restore()
}
function threshold(){
 const reduced=reduce.matches
 if(index===0){
   const p=reduced?0:ramp(time,0,reel.shots[0].end)
   aim('R1',1.05+.075*p,.62,.41,.45);doors(p,0,0,true);return
 }
 if(index===2){outside(slit.value);doors(slit.value);return}
 // 低头越过门槛，借贴近眼睛的暗木面切到下一刻的村路。
 const start=reel.shots[3].start, clear=reel.voice.lines[6].end+.29
 const u=reduced?1:ramp(time,start+.06,start+.78),v=reduced?1:ramp(time,start+.78,clear)
 if(u<1){c.save();c.translate(0,-.31*u*H);outside(1);c.restore();doors(1,0,u)}
 else{
   const p=reduced?0:ramp(time,clear-.28,reel.duration-1)
   aim('R1',1.17-.13*v+.05*p,.35,.408,.46+.092*(1-v))
   if(v<1)doors(1,v,1-v)
 }
 if(!reduced&&v<1){
   glow(.36*W,.34*H,W*.59,H*.51,'255,206,121',.25*Math.sin(Math.PI*v))
 }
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
    if(!reel||page!=='story'||quiet||!ctx||ctx.state!=='running'||frozen()||ended()){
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
    source.start(now,time+reel.voice.delay)
  }
  async function prepare(){
    if(!ctx||quiet||!reel||page!=='story'||ended()||job||buffer)return
    target=reel
    failed=false
    const request=job=new AbortController()
    // 首次进故事给解码留一小段时间，慢网、损坏文件均不阻断无声阅读。
    waiting=time===0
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






// 共用启卷时获得手势许可的 AudioContext。拟音与旁白各有独立声道。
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
    const node=source(g,reel.id==='14'?330:495,.84,true)
    room={source:node,gain:g}
    fade(g,.009,.15)
  }
  function sync(){
    const enabled=!!ctx&&!quiet&&ctx.state==='running'
    live=enabled&&page==='story'&&!frozen()
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',(enabled?'关闭':'开启')+'旁白、配乐和环境音效')
    narration.sync()
    score.scene(!!modal,!!reel&&ended(),narration.active,holding?.34:paused?.29:seeking?.39:musicOpen)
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
    if(kind==='hinge'){burst(330,12,.155,.6,.19);burst(185,4,.26,.72,.13)}
    if(kind==='bowl'){burst(1620,45,.22,.27);burst(2450,48,.15,.23);burst(420,2,.11,.14)}
    if(kind==='snap'){burst(1400,1.5,.25,.09);burst(350,2,.2,.2)}
    if(kind==='tick')burst(1780,4,.084,.078)
    if(kind==='wood'){burst(195,3,.82,.44);burst(554,1.3,.2,.17)}
    if(kind==='step'){burst(162,.8,.49,.31);burst(1210,.55,.07,.33,.025)}
    if(kind==='insect')burst(3940,28,.027,.26,.07)
    if(kind==='sheet')burst(2040,.7,.082,.58,.1)
    if(kind==='pool')burst(720,.83,.089,.87,.13)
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
    if(room&&Math.floor(a*5)!==Math.floor(b*5))fade(room.gain,reel.id==='14'&&index<3?.005:.014,.32)
    for(const [at,kind,level] of reel.effects)if(a<at&&b>=at)effect(kind,level)
  }
  return {connect,sync,effect,advance,stop}
})()






const panel=$('strategy'),cue=$('cue'),cap=$('caption'),text=$('text'),toggle=$('pauseStory')
const memory=key+':reels'
const book=progressBook
let reel=null,index=-1,ready=false,time=0,ambient=0,painted='',paused=false
let gesture=null,holding=false,modal='',frame=0,tickAt=0,serial=0,pending=0,depth=0
let savedLine='',lastCue='',words='',lastMode='',scroll=0
const save=()=>{try{localStorage.setItem(memory,JSON.stringify(book))}catch{}}
function record(){
  if(!reel||seeking)return
  const state=book[reel.id]??={}
  state.time=ended()?time:lines[lineAt(time)]?.at??time;state.scroll=scroll
  if(reel.id==='14')state.peek=slit.value
  save()
}
const ended=()=>time>=reel.duration
const frozen=()=>paused||!ready||!!modal||holding||!!seeking||document.hidden||page!=='story'||narration.waiting
function buttons(){
  const mode=ended()?'重播':paused?'继续':'暂停'
  if(lastMode===mode)return
  lastMode=mode
  toggle.setAttribute('aria-label',mode)
  const d=ended()?'M4 9a8 8 0 1 1 1 8M4 3v6h6':paused?'M6 4v16l13-8z':'M8 5v14m8-14v14'
  toggle.innerHTML='<svg viewBox="0 0 24 24"><path stroke-width="2" d="'+d+'"/></svg>'+mode
}
function hint(){
 const act=reel.action
 cue.hidden=!ready||index!==act.shot||!!seeking
 if(cue.hidden)return
 const label=act.kind==='group'?(holding?'松开继续':'按住停看'):act.label
 if(label!==lastCue){
   cue.className=act.kind
   if(act.kind==='group'){
    cue.innerHTML='<span>'+act.label+'<small>'+(holding?'十二名回族青年 · ':'')+label+'</small></span>'
    cue.setAttribute('aria-label',act.label+'，十二名回族青年，'+label)
   }else{cue.innerHTML='<span>'+label+'</span>';cue.setAttribute('aria-label',label)}
   lastCue=label
 }
 if(act.kind==='peek')cue.classList.toggle('explored',slit.value>.18||!!gesture?.peek)
}
function typeset(el,copy){
  // 让地名、姓名和职务整体折行，保留逐字一致的可选文本。
  const groups=/(丹桂村|金光明|阿訇|朱德总司令|回民班|回族青年|叫拜楼|清真寺|战士们|十二名|红军绝对不拉夫)/g
  copy.split(groups).forEach((part,i)=>{
    if(i%2===0)el.append(part)
    else{
      const span=document.createElement('span')
      span.className='together';span.textContent=part;el.append(span)
    }
  })
}
function titles(){
  const s=reel.shots[index],split=mix(s.start,s.end,s.change)
  const second=s.lines.length>1&&time>=split,line=second?1:0
  if(savedLine!==s.lines[line]){
    savedLine=s.lines[line]
    const piece=document.createElement('span')
    typeset(piece,savedLine)
    cap.replaceChildren(piece);cap.classList.toggle('continuation',second);record()
  }
  const start=second?split:s.start,finish=s.lines.length===2&&!second?split:s.end
  const instant=reduce.matches||ended()||paused||holding||seeking||time<instantUntil
  cap.firstChild.style.opacity=instant?1:Math.min(ramp(time,start,start+.22),finish===reel.duration?1:1-ramp(time,finish-.135,finish))
  const tag=reel.tags.find(([a,b])=>a<=time&&time<=b)
  if($('dateline').textContent!==(tag?.[2]||''))$('dateline').textContent=tag?.[2]||''
  if(tag)$('dateline').style.opacity=instant?1:Math.min(ramp(time,tag[0],tag[0]+.3),tag[1]===reel.duration?1:1-ramp(time,tag[1]-.3,tag[1]))
  progressUI()
  if(narration.failed&&!ended()&&!seeking)$('guide').textContent='旁白未载入，可重新开声'
  hint();buttons()
}
let warmFirst=false
function run(){
  cancelAnimationFrame(frame);tickAt=0
  if(page!=='story')return
  if(ready&&!ended()&&!seeking&&!narration.failed)narration.prepare()
  if(ready&&warmFirst&&!narration.waiting){warmFirst=false;warm(reel,index)}
  buttons();hint();sounds.sync()
  if(!frozen())frame=requestAnimationFrame(tick)
}
function tick(now){
  if(frozen())return
  if(ended()&&tickAt&&now-tickAt<38){frame=requestAnimationFrame(tick);return}
  const dt=tickAt?Math.min(.18,Math.max(0,(now-tickAt)/1000)):0
  tickAt=now
  const before=time,atEnd=ended()
  ambient+=dt
  time=Math.min(reel.duration,narration.position(time+dt))
  stepSlit(dt)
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
  if(active){cancelGesture();record();closePanel(true);sounds.stop();narration.cancel()}
  else{
    for(const anim of panel.getAnimations())anim.cancel()
    page='story';show('strategy',true);pages.inert=true;$('controls').inert=true
    show('stage',false);fit();depth=0
  }
  if(!restoring&&!replay)depth++
  reel=next;panel.dataset.story=reel.id;panel.setAttribute('aria-label',chapters[reel.ch]);$('toc').querySelector('strong').textContent=chapters[reel.ch];$('toc').querySelector('small').textContent='演绎插画 · 有声审阅';paused=false;holding=false;ready=false;ambient=0;previousFrame=null
  const pos=book[reel.id]||{}
  painted=''
  time=replay?0:Math.max(0,Math.min(Number(pos.time)||0,reel.duration))
  scroll=pos.scroll||0;resetSlit()
  if(!replay&&next.id==='14'&&time>=next.shots[next.action.shot].start){slit.value=pos.peek??1;slit.seen=slit.value===1}
  if(!restoring&&!replay)push(replace)
  remember(id)
  // 直达版没有启卷按钮，第一次点故事即为开声手势。已选择静音或刷新恢复时不触发。
  if(!restoring&&!active&&!ctx&&directPreview)mute(false)

  sounds.connect()
  $('position').innerHTML='<b>'+reel.num+'</b>'+reel.name
  prepareLines()
  savedLine='';cap.replaceChildren();$('dateline').textContent='';$('inscription').replaceChildren();words=''
  narration.prepare()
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
  paused=!paused;if(ready)titles();run()
}
$('goNext').onclick=()=>{if(ended())+reel.id+1===bounds[last+1]?returnToBook():swipe(true)}
toggle.onclick=rewind
function activate(){
  if(!ready||modal||cue.hidden)return
  if(reel.action.kind==='peek'){settleSlit(1,.87);draw()}
  else if(reel.action.kind==='group'){holding=!holding;run()}
  hint()
}
function cancelGesture(){
 const g=gesture;gesture=null
 if(g?.peek)releaseSlit(g,true)
 if(seeking)finishSeek(true)
 if(holding){holding=false;run()}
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
    shot,copy,art:s.byLine?s.art[i]:s.art[0],at:i===0?s.start:mix(s.start,s.end,s.change)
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
  seeking={time,slit:{...slit},instantUntil,current:-1}
  holding=false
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
  resetSlit()
  if(origin)slit=seeking.slit
  else if(reel.id==='14'&&i>=5){slit.seen=true;slit.value=1}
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
  if(ready)titles()
  progressUI();record();run()
}
function stepLine(delta){
  if(modal||gesture||!ready||seeking)return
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
  const kind=bar.contains(e.target)?'track':action?reel.action.kind:slitTarget(e)?'peek':'stage'
  gesture={pointer:e.pointerId,x:e.clientX,y:e.clientY,kind,downAt:performance.now(),max:0,start:lineAt(time),wasEnd:ended()}
  // 始终由舞台持有指针。选句过程中旧触点可能会隐藏。
  panel.setPointerCapture(e.pointerId)
  if(kind==='group'){holding=true;run()}
  if(kind==='peek')Object.assign(gesture,{peek:true,snapshot:{...slit},initialTime:time})
})
function moveGesture(g,e){
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  g.max=Math.max(g.max,Math.hypot(dx,dy))
  if(!g.axis&&g.max>=10){
    if(Math.abs(dy)>Math.abs(dx)*1.22)g.axis='y'
    else if(Math.abs(dx)>Math.abs(dy)*1.22)g.axis='x'
  }
  if(g.kind==='group')return
  if(g.peek){
    if(g.axis==='y'){g.peek=false;holding=false;slit.waiting=false}
    else if(g.axis==='x'){
     const v=clamp(g.snapshot.value-dx/(.38*W))
     slit.value=reduce.matches?Number(v>=.5):v;slit.to=null
     hint();draw();return
    }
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
  if(g.peek){releaseSlit(g,false);return}
  if(g.kind==='track'&&g.max<10){
    beginSeek();previewLine(onTrack(e.clientX))
  }
  if(seeking){finishSeek(false);return}
  if(g.kind==='group'){holding=false;run();return}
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

// 手记正文和出处仍由原启卷数据提供，另附台本明确列出的图注与校注。
const annotations={'13':['配图说明','原汇编所附延安时期肖像不作登门现场。'],'14':['画面说明','木壁标语按台本排出释文，不复原遗存字形。']}
const hero={'13':'13B','14':'14B','15':'15A'}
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
  items.push(['画面说明',reel.ch?'本篇采用演绎插画，原汇编资料照片未附。':'本篇采用演绎插画，含占位画面。原汇编资料照片未附。'])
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