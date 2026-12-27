Object.assign(stories,{"8":{"name":"西瓜地里留铜板，严守群众纪律的佳话","body":["1935年5月，元谋天气酷热，行军路上的红军战士口干舌燥。行走到腊甸村附近一片西瓜地时，当地百姓听信国民党的谣言，全都躲进山里不敢回家。战士们饥渴难耐，临时摘下地里的西瓜解渴。","但吃完西瓜后，没有一走了之，战士们把一百多枚铜板小心放进掏空的瓜壳当中，盖上瓜皮压在瓜藤下，悄悄留下了买瓜的钱款。瓜农李自民回到瓜地，看到瓜壳里的铜板十分震惊。","这件事很快在附近村寨传开，当地百姓第一次真切地认识到，红军是一支绝不拿百姓一针一线的队伍，打破了国民党长期以来的造谣污蔑。"],"notes":[["原文出处","云南省监察委员会《【镜头看党史】红军长征过元谋革命火种播热坝》"]]},"9":{"name":"十个兰花瓷碗，红军严守群众纪律","body":["1936年3月下旬，红二六军团途经宣威海岱冲田坝村休整，部分红军住进村民黄玉翠家中。红军借用他家的桌子搭建戏台开展群众宣传活动，用完后便完好无损送回。黄玉翠家祖传的十个兰花瓷碗被临时借到红军指挥部使用，没有当场送回，黄玉翠一家人十分焦急——这是代代相传的家传碗具，他们又不敢向红军讨要，只能悄悄在村子里四处打听。","等红军全部离开村子后，黄玉翠回到家中，惊喜地发现整套瓷碗整整齐齐摆放在自家灶台上。原来指挥部用完碗后，因行军匆忙来不及第一时间归还，临走前专门派人专程把碗送回了原处。这件事很快传遍了附近村寨，当地百姓亲眼看到红军守信守纪律，和旧时代的军队完全不一样。"],"notes":[["原文出处","云南网《【记者再走长征路】红军长征在宣威触摸那段血与火的历史》"]]},"10":{"name":"严守群众纪律，露宿山野不扰民","body":["红军到达东村时，当地老百姓受国民党谣言恐吓，大多躲进山林，村庄里多数房屋都空无一人。红军严格执行三大纪律和八项注意，没有擅自破门入户居住。","即便长途行军后极度疲惫，战士们也只是在龙王庙周边空地、山林边角就地露宿，烧火做饭只用野外枯枝，绝不擅动老百姓家中的粮食器物；如果取用村民存放在屋外的柴草，都会把银元留在显眼位置。","躲在山上的村民悄悄观察，看到这支军队秋毫无犯，慢慢放下了恐惧，部分村民悄悄下山，为红军指路、提供饮用水，军民之间也慢慢建立起信任。"],"notes":[["原文出处","云南省人民政府《昆明市嵩明县：推进绿美乡村建设铺就乡村发展美好画卷》"]]},"11":{"name":"八音钟的故事，严守群众纪律","body":["毛泽东当时居住在丹桂村乡绅杨家郎的宅院，深夜常常挑灯部署军务。警卫员看到宅院中有一座可以报时的八音钟，想着它可以提醒主席按时休息，便在随行军队伍出发时将八音钟带走了。","部队行至金沙江边后，毛泽东发现了这座钟，立刻严厉批评警卫员：红军绝不可以私自拿走群众财物。当时军情万分紧急，部队已经距离丹桂村一百多公里，无法立刻折返归还。","毛泽东便要求警卫员作出深刻检讨，之后专门安排人员返回丹桂村，将八音钟完整送回杨家，诚恳向主人致歉。","这件事成为红军严守三大纪律八项注意的典型事例，如今纪念馆内还陈列着这座八音钟的复制品，以此展示这段历史。"],"notes":[["原文出处","中国共产党新闻网吴义国《转战云南：丹桂香飘金沙江》"]]}})
register(2,"<section id=\"strategy\" aria-label=\"战略运筹\" hidden>\n  <div id=\"stage\" aria-hidden=\"true\">\n    <canvas id=\"view\"></canvas>\n    <div id=\"shade\"></div>\n    <div id=\"inscription\"></div>\n  </div>\n  <div id=\"scene-ui\">\n    <header>\n      <button id=\"contents\" aria-label=\"故事目录\" aria-expanded=\"false\" aria-controls=\"toc\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 10h20 M4 18h15\"/></svg></button>\n      <span id=\"position\"></span>\n      <button id=\"foley\" aria-label=\"开启环境声\" aria-pressed=\"false\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 11h5l6-5v16l-6-5H4z\"/><path class=\"on\" d=\"M19 10q4 4 0 8m3-11q7 7 0 14\"/><path class=\"off\" d=\"m19 11 6 6m0-6-6 6\"/></svg></button>\n    </header>\n    <div id=\"dateline\"></div>\n    <div id=\"caption\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n    <div id=\"coinArt\" hidden></div><div id=\"assist\" hidden><span>拖动铜板放进瓜壳</span><button id=\"action\">跳过互动</button></div><button id=\"cue\"></button>\n    <div id=\"seekBar\" tabindex=\"0\" role=\"slider\" aria-label=\"按句选读\" aria-valuemin=\"1\" aria-orientation=\"horizontal\">\n      <div class=\"seekInfo\"><span id=\"guide\"></span><span id=\"ordinal\"></span></div>\n      <div id=\"timeline\"><i></i><span id=\"ticks\"></span><b></b></div>\n    </div>\n    <div id=\"transport\">\n      <button id=\"pauseStory\" aria-label=\"暂停\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\" stroke-width=\"2.8\"/></svg></button>\n      <button id=\"openNote\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6C10 4 6 4 2 4v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v14\"/></svg>查看原文</button>\n      <div id=\"steps\">\n        <button id=\"prevLine\" aria-label=\"上一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 9l7 7 7-7\"/></svg></button>\n        <button id=\"nextLine\" aria-label=\"下一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 15l7-7 7 7\"/></svg></button>\n      </div>\n      <button id=\"goNext\" hidden><span></span><svg viewBox=\"0 0 24 24\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></button>\n    </div>\n    <div id=\"problem\" role=\"status\" hidden><span></span><button>重新加载</button></div>\n  </div>\n  <section id=\"exhibit\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"八音钟复制品\"><div id=\"glass\"></div><div><strong>八音钟　·　复制品</strong><small>历史情境演绎插画</small><p>今天，纪念馆里陈列着这座钟的复制品。</p><button id=\"closeGlass\">返回故事</button></div></section>\n<div id=\"veil\" hidden></div>\n  <nav id=\"toc\" role=\"dialog\" aria-label=\"故事目录\" aria-modal=\"true\" hidden>\n    <header><strong>战略运筹</strong><button id=\"quitToc\" aria-label=\"关闭目录\">×</button></header>\n    <div id=\"choices\"></div>\n    <small>互动审阅</small>\n    <footer>\n      <button id=\"toBook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0 0 4h12M5 5v15M9 3v15m3-11h4m-4 4h3\"/></svg>篇章封面</button>\n      <button id=\"toMap\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 17 9 6l4 6 3-4 6 9M5 20h14M7 10l2 1 2-1\"/><circle cx=\"16\" cy=\"4\" r=\"1.6\"/></svg>山河长卷</button>\n    </footer>\n  </nav>\n  <section id=\"journal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"历史手记\" hidden>\n    <header><strong>历史手记</strong><div><button id=\"minus\" aria-label=\"缩小字号\">字−</button><button id=\"plus\" aria-label=\"放大字号\">字＋</button><button id=\"quitNote\" aria-label=\"关闭手记\">×</button></div></header>\n    <article id=\"text\" tabindex=\"0\"></article>\n    <div id=\"paperProgress\"></div>\n  </section>\n</section>\n\n<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;pointer-events:none\">\n  <defs>\n    <!-- 仅作用于按钮底纸，文字和按区保持平直。 -->\n    <filter id=\"deckle\" x=\"-6%\" y=\"-15%\" width=\"112%\" height=\"130%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".23 .34\" numOctaves=\"3\" seed=\"27\" result=\"grain\"/>\n      <feDisplacementMap in=\"SourceGraphic\" in2=\"grain\" scale=\"5\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"paperEdge\"/>\n      <feColorMatrix in=\"grain\" type=\"saturate\" values=\"0\" result=\"mono\"/>\n      <feComposite in=\"mono\" in2=\"paperEdge\" operator=\"arithmetic\" k2=\".16\" k3=\"1\" k4=\"-.076\" result=\"tooth\"/>\n      <feComposite in=\"tooth\" in2=\"paperEdge\" operator=\"in\"/>\n    </filter>\n  </defs>\n</svg>\n\n","\n*{box-sizing:border-box} [hidden]{display:none!important}\n:root{--paper:url(\"media/a7a6de4bc3af642f9a45b4eb.webp\");--gold:#f0cb8a;--ivory:#fff4db;--sans:\"Noto Sans SC\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;--serif:\"Noto Serif SC\",\"Songti SC\",serif}\nhtml,body{margin:0;height:100%;background:#080c0b;color:var(--ivory);font-family:var(--sans);overscroll-behavior:none}\nbody{display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#414033,#0d1514 48%,#060908)}\nbutton{appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border:none;background:none;font:inherit;display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;cursor:pointer;color:inherit;padding:0;transition:transform .19s ease,filter .2s ease}\nbutton:active,.pressed{transform:translateY(1px) scale(.95);filter:brightness(.79);transition-duration:.085s}\nbutton:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media(hover:hover){button:hover{filter:brightness(1.17)}}\nsvg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n#app{width:min(100vw,max(320px,53vh));height:100vh;height:100dvh;min-height:0;position:relative;isolation:isolate;overflow:hidden;container-type:size;touch-action:pinch-zoom;box-shadow:0 0 75px #0007;background:#0d100e}\n@media(max-aspect-ratio:7/10){#app{width:100vw}}\n@media(min-width:660px){#app{width:min(100vw,46.16dvh);min-width:min(330px,100vw)}}\n@media(max-height:490px) and (orientation:landscape){#app{width:46.16dvh;min-width:0}}\n.scene,.layer,#scene,#front,#navArt,.shot{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n#scene{background:linear-gradient(#0b1315,#222923 39%,#10100c 52%,#110f0b)}\n.fallback{position:absolute;inset:0;background:linear-gradient(13deg,#100f0b 52%,#8d6d3b 52.13%,#36362a 52.4%,transparent 65%);opacity:.64}\n/* 完整合成图按原比例居中，所有图层共用同一画幅。 */\n#app{--cw:min(100cqw,46.153846cqh);--ch:min(100cqh,216.666667cqw)}\n#front{isolation:isolate;pointer-events:auto;inset:0;margin:auto;width:var(--cw);height:var(--ch)}\n#scene{overflow:hidden}\n.edges{position:absolute;inset:0;margin:auto;width:100cqw;height:100cqh;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);pointer-events:none}\n#front>.edges{z-index:-1}\n#art{position:absolute;inset:0}\n.vista{position:absolute;left:50%;top:var(--mid,40%);width:100cqw;height:auto;transform:translate(-50%,-40%);pointer-events:none;mask-image:linear-gradient(transparent var(--a),black var(--b) var(--c),transparent var(--d))}\n#empty{width:114%;height:auto;left:-7%;mask-image:linear-gradient(transparent,black 5% 74%,transparent 85%)}\n#people{clip-path:polygon(0 7%,100% 7%,100% 51%,70% 47%,0 45%);mask-image:linear-gradient(102deg,black var(--at,-22%),transparent calc(var(--at,-22%) + 18%)),linear-gradient(transparent 7%,black 12%),linear-gradient(192deg,black 44.8%,transparent 46.5%);mask-composite:intersect}\n#people,#letter,#ink2{opacity:0}\n/* 硬裁切先排除画内图标和 1394px 以下的印字。遮罩只负责柔边和显现。 */\n#letter,#ink2{clip-path:polygon(0 46%,100% 46%,100% 75%,0 75%);mask-image:linear-gradient(transparent 46%,black 48.1% 74.15%,transparent 75%),linear-gradient(105deg,#000 var(--flow,-30%),transparent calc(var(--flow,-30%) + 20%));mask-composite:intersect}\n#letter{clip-path:polygon(0 46%,77% 46%,68% 57%,58% 60%,42% 61.5%,0 65%)}\n#ink2{clip-path:polygon(0 65%,42% 61.5%,58% 60%,68% 57%,77% 46%,100% 46%,100% 75%,0 75%)}\n#art.ready #letter{clip-path:inset(46% 0 25%)}\n#art.ready #ink2{visibility:hidden}\n#app.finished #haze{visibility:hidden}\n#night{background:linear-gradient(#040d10cc,#08131699 22%,#050f0f50 37%,#060b0b3d 42%,#090d0de6 60%,#0e0f0cee 95%);opacity:1}\n#sun{background:radial-gradient(ellipse 26% 10% at 35% 21%,#ffc47366,transparent);mix-blend-mode:screen;opacity:0}\n#haze{position:absolute;left:0;top:20%;width:100%;height:27%;opacity:.45;pointer-events:none}\n#gate,#wait,#error{position:absolute;inset:51% 0 auto;display:flex;align-items:center;flex-direction:column;text-align:center}\n#gate{inset:53.2% 0 auto;animation:enter .48s ease-out both}\n@keyframes enter{from{opacity:0}to{opacity:1}}\n.kicker{font:600 clamp(16px,4.8cqw,26px) var(--serif);letter-spacing:.25em;display:flex;gap:3.7cqw;align-items:center;justify-content:center;padding-left:.25em;color:#ebd1a6}\n.kicker:before,.kicker:after{content:\"\";height:1px;width:11cqw;background:linear-gradient(90deg,transparent,#d6b176)}\n.kicker:after{transform:scaleX(-1)}\n#go{margin-top:5.4cqh;height:clamp(52px,7.1cqh,82px);width:55cqw;font-size:clamp(18px,5.4cqw,30px);font-weight:600;gap:3cqw;letter-spacing:.16em;padding-left:.15em}\n.paper{position:relative;isolation:isolate;color:#fff7e3;text-shadow:0 1px 2px #35200c88;filter:drop-shadow(0 2px 3px #0006)}\n.paper:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(#89725a,#6f533b),var(--paper) center/100% 100%;background-blend-mode:multiply;mask:var(--paper) center/100% 100%;box-shadow:inset 0 -2px 4px #170f0855}\n#go svg{width:1.25em;height:1.25em}\n#silent{margin-top:1.85cqh;gap:9px;letter-spacing:.12em;color:#ebdeca;font-size:clamp(14px,4cqw,23px);min-width:40cqw}\n#silent svg{width:1.18em;height:1.18em}\n#wait{inset:59% 0 auto;gap:22px;font:500 clamp(14px,4.2cqw,21px) var(--serif);color:#ead5ad;letter-spacing:.23em}\n#wait:before{content:\"\";width:36%;height:2px;background:linear-gradient(90deg,transparent,#dfaf5e,transparent);animation:breathe 1.5s ease-in-out infinite alternate}\n@keyframes breathe{from{opacity:.55}to{opacity:1}}\n#error{gap:20px}#retry{width:165px}\n#gate .foot{position:absolute;top:36.6cqh;font-size:clamp(11.5px,3.32cqw,17px);letter-spacing:.17em;color:#c7ab82;white-space:nowrap}\n#gate .foot em{font-style:normal;margin:0 .5em}\n#controls{position:absolute;top:max(1.1cqh,env(safe-area-inset-top));left:1.7%;right:1.7%;z-index:4;display:flex;justify-content:space-between;align-items:center}\n#controls button{width:max(12cqw,44px);height:max(12cqw,44px)}\n#controls button:active{transform:none;filter:brightness(.75)}\n#controls button:active svg{transform:scale(.95)}\n#controls svg{width:clamp(20px,6cqw,30px);height:auto;filter:drop-shadow(0 1px 2px #090b0b)}\n#controls .off,#controls .on{display:none}\n#sound[aria-pressed=true] .on,#sound[aria-pressed=false] .off{display:block}\n#mast{opacity:0}\n#advance{position:absolute;left:17%;width:66%;bottom:0;height:8%}\n#resume{position:absolute;bottom:0;width:100%;display:flex;gap:4cqw;justify-content:center;font-size:clamp(14px,4cqw,22px);background:linear-gradient(transparent,#100f0c 18%);padding-bottom:clamp(0px,calc(var(--ch)*.08 - 44px),8px)}\n/* 定格使用原画图标，保留触摸与键盘按钮。静音另加斜线。 */\n#app.finished #controls:not(.back){width:var(--cw);left:50%;right:auto;transform:translateX(-50%);top:calc(50% - var(--ch)*.451);height:0}\n#app.finished #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153));position:relative}\n#app.finished #controls:not(.back) svg{visibility:hidden}\n#app.finished #controls:not(.back) #sound[aria-pressed=false]:after{content:\"\";width:calc(var(--cw)*.075);height:2px;background:#fff4db;transform:rotate(45deg);position:absolute;box-shadow:0 1px 2px #111}\n#resume button{width:36cqw;letter-spacing:.09em;height:calc(var(--ch)*.06)}#resume .muted:before{background:linear-gradient(#4f493d,#39362c),var(--paper) center/cover;background-blend-mode:multiply}\n#pages,.folio{position:absolute;inset:0;overflow:hidden;background:#0c0e0c}\n#pages{animation:enter .32s both}\n/* 按区随原画缩放。江谷晨光 941×1672，篇章保留独立画幅。 */\n#app{--safe-top:env(safe-area-inset-top,0px);--safe-bottom:env(safe-area-inset-bottom,0px)}\n.frame,#controls.back{\n --pad:max(0px,calc(var(--safe-top) - 2cqh));\n --foot:max(0px,calc(var(--safe-bottom) - 3cqh));\n --available:calc(100cqh - var(--pad) - var(--foot));\n --h:min(var(--available),216.666667cqw);--w:calc(var(--h)*.46153846);\n --shift:calc((var(--pad) - var(--foot))*.5)\n}\n.catalog .frame,#app.inCatalog #controls.back{--shift:0px;--w:min(106cqw,56.2799cqh);--h:min(188.3443cqw,100cqh)}\n.frame{position:absolute;left:calc((100% - var(--w))/2);top:calc((100% - var(--h))/2 + var(--shift));width:var(--w);height:var(--h)}\n#controls.back{width:100%;left:50%;right:auto;transform:translateX(-50%);height:0;top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.4583 + var(--shift)))}\n#controls.back button:not(#chapterName){width:max(44px,15cqw)}\n.painting{position:absolute;inset:0;pointer-events:none}\n.catalog{background:linear-gradient(#1b1c19,#141411)}\n.catalog .painting:before,.catalog .painting:after{content:\"\";position:absolute;left:0;width:100%;height:100%;transform:scaleY(-1);background:var(--landscape) center/100% 100%;pointer-events:none}\n.catalog .painting:before{bottom:calc(100% - 2px);mask-image:linear-gradient(black,transparent 4.1%)}\n.catalog .painting:after{top:calc(100% - 2px);mask-image:linear-gradient(transparent 94.6%,black)}\n\n\n.bleed{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}\n.folio{isolation:isolate}\n.directory{position:absolute;left:50%;top:0;width:100cqw;height:100%;transform:translateX(-50%);pointer-events:none}\n#app.inCatalog #controls.back{top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.448))}\n#controls.back svg{stroke-width:1.15}\n#controls.back #sound svg{width:clamp(20px,6.3cqw,32px)}\n.incoming{pointer-events:none;will-change:transform,opacity}\n.incoming .frame{will-change:transform}\n#hotspots{position:absolute;inset:0}\n#hotspots button{position:absolute;transform:translate(-50%,-50%);border-radius:6px}\n#hotspots button:active{background:radial-gradient(ellipse,#f6d77f36,transparent 72%)}\n@media(hover:hover){#hotspots button:hover{background:radial-gradient(ellipse,#f6d77f22,transparent 72%)}}\n#hotspots .chapter{width:39%;height:7%;min-height:min(44px,7.8%);border-radius:0}\n#hotspots .chapter:active,#hotspots .row:active{background:linear-gradient(90deg,transparent,#e7b56326 25%,#e7b56314 76%,transparent)}\n#hotspots button:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n#hotspots .begin{width:38%;height:6%}\n#hotspots .row{width:min(84cqw,100%);min-height:0}\n#hotspots .next{width:40%;height:min(9%,max(44px,6%));min-height:0}\n#controls .home{display:none}#controls.back .home{display:block}#controls.back .menu{display:none}\n#chapterName{font-size:clamp(13px,3.8cqw,20px);letter-spacing:.1em;color:var(--gold)}\n#chapterName:empty{display:none}\n#article{background:#f7edd8;color:#30271e;position:absolute;inset:1.5% 1%;z-index:6;display:flex;flex-direction:column;box-shadow:0 0 40px #0008;animation:enter .22s ease-out}\n#article header{padding:5px 14px 4px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ab8b5d}\n#article strong{font:700 17px var(--serif);letter-spacing:1px}\n#article strong:before{content:\"\";border-left:6px solid #962f21;margin-right:10px}\n#article button{color:#86321c}\n#reading{overflow:auto;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;flex:1;padding:18px 20px 32px;line-break:strict}\n#reading h1{font:800 24px/1.48 var(--serif);text-align:center;margin:10px 0 22px;text-wrap:balance}\n#reading small{display:block;text-align:center;font-size:14px;color:#893022;letter-spacing:2px}\n#reading p{font-size:18px;line-height:1.85;text-indent:2em;margin:0 0 .55em;text-align:justify}\n#reading aside{font-size:14px;line-height:1.65;margin-top:18px;color:#554535}#reading b{color:#8f3823;display:block;margin-bottom:4px}\n#reading button{margin:24px auto 0}\n@media(max-height:690px){#gate .foot{top:38.5cqh}#go{margin-top:3.6cqh}}\n@media(max-height:490px) and (orientation:landscape){#gate .foot{display:none}#go{font-size:14px;height:38px;width:75cqw}#silent{font-size:12px;margin:0}#resume button{width:42%;font-size:12px}.kicker{font-size:12px}#controls{top:0}#controls button{height:33px;min-height:33px}#controls svg{width:16px}#controls #chapterName{font-size:10px}#hotspots button{min-height:22px}#reading{padding:12px}#reading p{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n.expanded .shot{mask-image:linear-gradient(90deg,transparent,#000 7% 93%,transparent),linear-gradient(#000 20%,transparent 27% 54%,#000 61%);mask-composite:intersect}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5){\n #front{width:100%;height:100%}\n #art{top:auto;height:216.666667cqw}\n #app.finished #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.finished #controls:not(.back) svg{visibility:visible}\n #app.finished #controls:not(.back) #sound:after{display:none}\n #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)}\n #app.finished #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)!important}\n}\n/* 两端仍使用 v02 原入口与原定格。中途保留顶栏真实点击区。 */\n#dawn {pointer-events:none; opacity:0}\n#gate[inert]{pointer-events:none;animation:none}\n#app.dawning #controls:not(.back) {\n  width:var(--cw);left:50%;right:auto;transform:translateX(-50%);\n  top:calc(50% - var(--ch)*.451);height:0;color:#fff4db\n}\n#app.dawning #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153))}\n#app.dawning #controls:not(.back) svg{stroke-width:1.18;width:calc(var(--cw)*.064)}\n#app.dawning #controls:not(.back) #menu svg{width:calc(var(--cw)*.061)}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5) {\n #app.dawning #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.dawning #controls:not(.back) svg,#app.dawning #controls:not(.back) #menu svg{width:clamp(20px,6cqw,30px);stroke-width:1.65}\n}\n#battleIntro{position:absolute;inset:0;z-index:3;overflow:hidden;background:#130d09;color:#f3ebdd;text-align:center}\n#battleIntro .land{position:absolute;inset:0;background-size:cover;background-position:center}\n#battleIntro h1{position:absolute;top:19%;width:100%;font:700 12cqw var(--serif);letter-spacing:.1em;text-shadow:0 4px 18px #120904}\n#battleIntro small{display:block;margin-top:1em;font:400 4.4cqw var(--serif);color:#f0ca8e}\n#battleIntro p{position:absolute;bottom:13%;padding:12px 7%;width:100%;font:400 clamp(17px,4.8cqw,19px)/1.8 var(--sans);background:#0b0907;box-shadow:0 0 26px 24px #0b0907}\n#battleIntro p:empty{display:none}\n#battleIntro button{position:absolute;right:5%;bottom:max(4%,env(safe-area-inset-bottom));color:#ecd0a1;min-height:44px;font:15px var(--sans);padding:0 12px}\n#battleIntro h1{top:12%;padding:12px 0;background:#160f0b;box-shadow:0 0 28px 20px #160f0b;margin:0}\n#battleIntro small{margin-top:.5em}\n\n#battleIntro h1{background:transparent;box-shadow:none;isolation:isolate}\n#battleIntro h1:before{content:\"\";position:absolute;inset:-30px -15%;background:linear-gradient(transparent,#130e09 18% 82%,transparent);z-index:-1;mask-image:radial-gradient(ellipse at center,black 61%,transparent 91%)}\n@keyframes scoreTurn{to{transform:rotate(360deg)}}\n@media(prefers-reduced-motion:no-preference){\n #sound svg{animation:scoreTurn 18s linear infinite paused}\n #app.music-playing #sound svg{animation-play-state:running}\n}\n\n\n\n\n\n#strategy {\n  --ink:#0b0907;--iv:#f3ebdd;--ochre:#e3bd85;--red:#982d21;\n  --bottom:max(6px,var(--safe-bottom));--top:max(10px,var(--safe-top));\n  --pad:clamp(20px,5.8cqw,24px);\n  position:absolute;inset:0;z-index:8;isolation:isolate;overflow:hidden;color:var(--iv);\n  font:400 16px/1.6 \"Source Han Sans SC\",\"思源黑体\",var(--sans);touch-action:pinch-zoom;\n}\n#strategy button{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}\n#strategy button:disabled{opacity:.5;cursor:default}\n#strategy svg{stroke-width:1.4}\n#stage,#view,#shade,#scene-ui,#veil{position:absolute;inset:0;width:100%;height:100%}\n#stage{pointer-events:none}\n#scene-ui{isolation:isolate}\n#shade{\n  background:linear-gradient(to bottom,var(--ink) 0,rgba(11,9,7,.93) calc(var(--top) + 36px),transparent 21%,transparent 68%,var(--ink) 89%);\n}\n#strategy header,#transport,#toc footer,#journal header div{display:flex;justify-content:space-between;align-items:center}\n#scene-ui>header{position:absolute;z-index:1;top:var(--top);left:3%;right:3%;text-align:center}\n#dateline,#inscription{pointer-events:none}\n#contents svg,#foley svg{width:25px;height:25px}\n#position{font:600 clamp(16px,4.55cqw,20px)/1.4 var(--serif);letter-spacing:.08em}\n#position b,#choices b{color:var(--ochre);font:500 .92em var(--sans);border-right:1px solid #c8a06aa8;padding-right:.7em;margin-right:.7em}\n#foley[aria-pressed=false] .on,#foley[aria-pressed=true] .off{display:none}\n#dateline,#inscription{position:absolute;left:0;right:0;text-align:center;color:#f4d4a1;letter-spacing:.12em;font-size:clamp(14px,3.95cqw,18px)}\n#dateline{top:calc(var(--top) + 49px)}\n#dateline:not(:empty),#inscription:not(:empty){isolation:isolate;padding:4px 0}\n#dateline:not(:empty):before,#inscription:not(:empty):before{\n  content:\"\";position:absolute;inset:-18px -12% -37px;z-index:-1;\n  background:linear-gradient(var(--ink) 0 57%,#0b0907bb 68%,transparent);\n  mask-image:radial-gradient(ellipse 66% 98% at 50% 10%,black 60%,transparent);\n}\n#inscription{top:calc(var(--top) + 55px);font-family:var(--serif);display:flex;justify-content:center;gap:4cqw;letter-spacing:.07em}\n#inscription span{transition:opacity .48s}\n#caption{\n  position:absolute;inset:auto 0 calc(var(--bottom) + clamp(94px,12cqh,118px));min-height:3.55em;\n  padding:0 var(--pad);display:flex;align-items:center;line-height:1.76;letter-spacing:.035em;\n  font-size:clamp(17px,4.8cqw,19px);line-break:strict;overflow-wrap:anywhere;text-wrap:pretty;\n  text-indent:2em;background:var(--ink);box-shadow:0 36px var(--ink),0 -12px var(--ink),0 -19px 19px 6px var(--ink);\n}\n#caption.continuation{text-indent:0}\n#caption>span{width:100%;text-wrap:balance}\n#caption .together{white-space:nowrap}\n#transport{position:absolute;bottom:var(--bottom);left:var(--pad);right:var(--pad);height:50px;color:var(--ochre)}\n#transport button{font-size:15px;letter-spacing:.04em;gap:3px}\n#openNote svg{width:19px}\n#pauseStory svg{width:19px}\n#steps{display:flex;position:relative}\n#steps:after{content:\"\";position:absolute;left:50%;top:14px;bottom:14px;width:1px;background:#fbe0ae80}\n#steps svg{width:20px}\n#steps button:disabled{opacity:.32}\n#goNext svg{width:17px;stroke-width:1.8}\n#seekBar{position:absolute;left:var(--pad);right:var(--pad);bottom:calc(var(--bottom) + 50px);height:44px;color:#cfb48b;\n  cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\n#seekBar:focus-visible{outline:1px solid var(--ochre);outline-offset:3px}\n.seekInfo{display:flex;justify-content:space-between;align-items:center;line-height:22px;letter-spacing:.04em;font-size:14px}\n#ordinal{font-variant-numeric:tabular-nums;color:#cfbfa9;white-space:nowrap}\n#timeline{position:relative;height:2px;top:8px;background:#c8a06a55}\n#timeline i,#paperProgress{display:block;height:100%;background:#c8a06a;transform-origin:left}\n#timeline b,#ticks em{position:absolute;left:var(--x);top:50%;background:#c8a06a;transform:translate(-50%,-50%) rotate(45deg)}\n#ticks em{width:4px;height:4px}\n#timeline b{width:8px;height:8px;background:#f9dca5;box-shadow:0 0 0 2px var(--ink),0 0 9px #e1aa5c80;transition:width .15s,height .15s}\n.selecting #timeline b{width:12px;height:12px}\n.selecting #ordinal,.atEnd #guide{color:#ffdb9e}\n.selecting #inscription span{transition:none}\n#cue{\n  position:absolute;top:52%;width:118px;height:84px;left:73%;margin:-42px 0 0 -59px;touch-action:none!important;\n  user-select:none;-webkit-user-select:none;color:#ffe0a2;font-size:14px;letter-spacing:.05em;\n}\n#cue:before,#cue:after{content:\"\";position:absolute;box-shadow:0 0 7px #513716;border:1px solid currentColor}\n#cue:before{width:9px;height:9px;transform:rotate(45deg);background:#ffebb7}\n#cue:after{width:30px;height:30px;border-radius:50%;animation:waterRing 2.6s ease-out infinite}\n@keyframes waterRing{0%{opacity:.15;transform:scale(.45)}28%{opacity:1}100%{opacity:0;transform:scale(1.68)}}\n#cue span{\n  position:absolute;top:calc(50% + 34px);right:5%;white-space:nowrap;background:#0b0907;\n  padding:3px 9px;box-shadow:0 0 17px 11px #0b0907;line-height:1.45\n}\n#cue.dragging{opacity:0}\n#cue.hold{left:50%;top:45%;width:78%;height:31%;margin:-15.5cqh 0 0 -39%}\n#cue.hold span{right:auto;top:auto;bottom:0}\n#cue.hold:before{background:none;width:6px;height:15px;border-width:0 2px;transform:none}\n#cue.hold:after{animation:none;width:39px;height:39px}\n#cue.paperEdge{width:122px;height:94px;top:49%;left:76%;margin:-47px 0 0 -61px;cursor:ew-resize}\n#cue.paperEdge:before{background:none;transform:rotate(45deg);border-width:0 0 2px 2px;width:12px;height:12px}\n#cue.paperEdge:after{animation:none;width:38px;height:38px;background:#33230f91;z-index:-1}\n#cue.paperEdge{isolation:isolate}\n#cue:active{transform:none;filter:none}\n#problem{position:absolute;top:36%;left:0;right:0;text-align:center;background:var(--ink);padding:15px;box-shadow:0 0 21px 15px var(--ink)}\n#problem button{margin:10px auto 0;color:var(--ochre)}\n#veil{background:#05040296}\n#toc,#journal{position:absolute;border-radius:3px;box-shadow:0 12px 48px #000a}\n#toc{\n  top:var(--top);left:3%;right:3%;max-height:calc(100% - var(--top) - var(--bottom));overflow:auto;\n  background:linear-gradient(#1f211e,#100e0b);padding:5px 5% 10px;outline:1px solid #b899645e;outline-offset:-6px\n}\n#toc header{border-bottom:1px solid #b899643d;padding:7px 0}\n#toc strong{font:600 22px var(--serif);letter-spacing:.16em}\n#toc footer{border-top:1px solid #b899643d;color:var(--ochre);font-size:clamp(15px,4cqw,17px);padding:16px 0 10px;gap:12px}\n#toc footer button{flex:1;min-height:48px;letter-spacing:.08em}\n#toc footer svg{display:none}\n#toc footer button:focus-visible{outline-offset:2px}\n#toc small{display:block;text-align:center;font-size:13px;color:#d7be98;margin:4px auto}\n#choices{padding:10px 0}\n#choices button{width:100%;justify-content:flex-start;font-size:clamp(16px,4.55cqw,20px);height:clamp(44px,7cqh,60px)}\n#choices button[aria-current=true]{color:#ffdb9e}\n#choices button.done:after{content:\"已读\";color:#e0b98b;font-size:13px;margin-left:auto}\n#quitToc,#quitNote{font-size:28px;font-weight:300}\n#journal{inset:max(1%,var(--top)) 1.6% var(--bottom);color:#2f2116;background:var(--iv);display:flex;flex-direction:column;overflow:hidden}\n#journal:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:var(--paper) center/100% 100%;opacity:.76;mask-image:linear-gradient(to right,#000,transparent 5% 95%,#000),linear-gradient(#000,transparent 4% 96%,#000)}\n#journal header{padding:6px 8px 2px var(--pad);border-bottom:1px solid #b49b7c7a}\n#journal header strong{font:700 18px var(--serif);padding-left:10px;border-left:5px solid var(--red)}\n#journal button{color:var(--red)}\n#text{overflow:auto;flex:1;min-height:0;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;padding:0 var(--pad) 22px;line-break:strict;overflow-wrap:anywhere}\n#text figure{margin:0 calc(-1 * var(--pad));height:20cqh;background-size:cover;background-position:center 48%;mask-image:linear-gradient(black 74%,transparent)}\n#text small,#text aside b{display:block;color:#822a20;letter-spacing:.1em;font-size:14px}\n#text h1{font:700 clamp(23px,6.2cqw,27px)/1.42 var(--serif);margin:10px 0 22px;text-wrap:balance}\n#text p{margin:0 0 .55em;text-align:justify;line-height:1.85;font-size:var(--size,18px);text-indent:2em}\n#text aside{font-size:14px;line-height:1.65;margin:16px 0;color:#503923}\n#text button{margin:16px auto 0}\n#paperProgress{height:3px;background:var(--red)}\n#text .together{white-space:nowrap}\n@container (max-width:350px){\n  #toc footer{gap:9px}\n  #toc footer button{letter-spacing:.03em}\n}\n@media(max-height:675px){\n  #dateline,#inscription{top:calc(var(--top) + 42px)}\n  #transport button{font-size:14px;letter-spacing:0;gap:4px}\n  #caption{line-height:1.7;letter-spacing:0}\n  #cue span{top:calc(50% + 25px)}\n  #cue.hold span{top:auto}\n  #cue.hold{height:23%;margin-top:-11.5cqh}\n  #cue.hold{top:43%}\n  #cue.paperEdge{top:47%}\n}\n\n/* 复用启卷网页内嵌的纸纤维。总览「从头读」保留批准稿的完整原样。 */\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button){\n  position:relative;isolation:isolate;color:#faf2db;border:0;background:none;\n  font-family:var(--serif);font-weight:700;text-shadow:0 1px 1px #42220ec4;\n  filter:drop-shadow(0 2px 2px #160d0680);\n  transition:transform .19s cubic-bezier(.25,1.65,.52,1),filter .18s ease;\n}\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button)::before{\n  content:\"\";position:absolute;inset:var(--paper-pad,3px) 1px;z-index:-1;pointer-events:none;\n  background:radial-gradient(ellipse at 50% 50%,#a78562 0%,#ad8c64 37%,#ba9b71 74%,#ac865d),var(--paper) center/100% 100%;\n  background-blend-mode:multiply;\n  -webkit-mask:var(--paper) center/100% 100%;\n  mask:var(--paper) center/100% 100%;\n  box-shadow:inset 0 0 5px 1px #44250942;\n  filter:url(#deckle);\n}\n#app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):active,\n#steps:has(button:enabled:active){\n  transform:translateY(1px) scale(.95);filter:brightness(.84);transition-duration:.09s\n}\n#hotspots .begin:active{background:#1d10072e;clip-path:inset(12% 4%);border-radius:0}\n@media(hover:hover){\n  #app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):hover:not(:active){filter:brightness(1.12)}\n}\n#toc footer button{font-size:clamp(17px,4.7cqw,20px);--paper-pad:4px}\n#text button,#reading button,#problem button{width:clamp(134px,40cqw,190px);height:49px;letter-spacing:.09em;font-size:17px}\n#transport{gap:clamp(7px,2.2cqw,13px);--paper-pad:5px}\n#transport #pauseStory{flex:.85}\n#transport #openNote{flex:1.17}\n#transport #goNext,#steps{flex:1;min-width:88px}\n#steps button{flex:1}\n#steps button:disabled{opacity:.5}\n#transport svg{width:17px;flex-shrink:0}\n#transport #goNext svg{width:15px}\n@container (max-width:350px){\n  #transport{gap:6px}\n  #transport button{letter-spacing:0;gap:1px;font-size:14px}\n  #transport #openNote svg{width:15px}\n}\n@media(prefers-reduced-motion:reduce){\n  #app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button):active{transform:none}\n}\n/* 印面用同一套透明原稿，等比贴在题签右侧。短屏也按原画坐标对齐。 */\n.bookSeal,.catalogSeal{\n  position:absolute;display:block;pointer-events:none;user-select:none;\n  transform:translate(-50%,-50%) rotate(-3deg);\n  height:auto;aspect-ratio:1\n}\n.bookSeal{width:clamp(35px,10.5%,52px);left:16%;top:95%}\n.catalogSeal{width:clamp(30px,8.6%,47px);left:45.4%}\n.catalogSeal.waiting{visibility:hidden}\n#hotspots .chapter.stamped::after{\n  content:\"\";position:absolute;left:90%;width:31%;height:calc(var(--h)*.0708);\n  top:calc(50% + var(--row-offset)*max(0px,min(44px,var(--h)*.078) - var(--h)*.0708) - var(--h)*.0354)\n}\n@media(prefers-reduced-motion:no-preference){\n  .catalogSeal.impress{animation:stampIntoScroll .44s cubic-bezier(.2,.72,.27,1) both}\n  @keyframes stampIntoScroll{\n    0%{opacity:0;transform:translate(-50%,-58%) rotate(-8deg) scale(1.32)}\n    62%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(.96)}\n    100%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(1)}\n  }\n}\n\n/* 与篇章大印同色。小记号只占题名和箭头间的留白，不改变原画和热区。 */\n#hotspots .storyRead{\n  position:absolute;pointer-events:none;user-select:none;\n  top:50%;left:calc(50% + var(--read-offset));transform:translate(-50%,-50%);\n  display:grid;place-items:center;width:clamp(29px,var(--read-width),42px);\n  height:clamp(19px,calc(var(--read-width)*.59),24px);\n  font:600 clamp(12px,calc(var(--read-width)*.41),15px)/1 var(--serif);\n  letter-spacing:.04em;padding-left:.04em;white-space:nowrap;\n  color:#fff0ce;background:#a02a1c;border-radius:2px;\n  box-shadow:inset 0 0 0 1px #e39966,0 1px 3px #11060282;\n}\n#coinArt,#coinArt .plane,#coinArt .layer,#coinArt .layer img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none;-webkit-user-drag:none}\n.plane{margin:auto;transform-origin:50% 55%}\n#coin{position:absolute;pointer-events:auto;touch-action:none;width:20.0214%;height:10.5701%;padding:0;translate:-50% -50%;cursor:grab;transform-origin:50% 65%;filter:drop-shadow(1px 2px 1px #2c1009a6);-webkit-touch-callout:none}\n#coin svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none}\n#coin.held{cursor:grabbing;filter:drop-shadow(2px 11px 5px #24100691) drop-shadow(1px 3px 2px #28120442) brightness(1.065);scale:1.055}\n#coin.over{filter:drop-shadow(1px 7px 3px #682d158c) brightness(1.09);scale:1.025}\n#coin[aria-disabled=true]{pointer-events:none}\n#target{position:absolute;left:49.87%;top:46.4%;width:42.66%;height:14.5%;border-radius:50%;border:1.5px solid #ffe0a6;box-shadow:0 0 10px #ffcb69,inset 0 0 9px #ffcb69;opacity:0}\n#target.hit{border-color:#fff0c8;box-shadow:0 0 14px #ffcb69,inset 0 0 13px #ffd577}\n\n#coinArt{overflow:hidden;mask-image:linear-gradient(transparent 8%,#000 31% 76%,transparent 88%)}\n#strategy.upper #caption{top:calc(var(--top) + 56px);bottom:auto;box-shadow:0 -16px var(--ink),0 14px var(--ink),0 23px 22px 8px var(--ink)}\n#strategy.upper #shade{background:linear-gradient(var(--ink) 0 17%,transparent 36% 66%,var(--ink) 84%)}\n#assist{position:absolute;display:flex;align-items:center;justify-content:space-evenly;bottom:calc(var(--bottom) + 94px);width:100%;background:var(--ink);color:#efcf95;box-shadow:0 4px var(--ink),0 -7px 15px 6px var(--ink);font-size:clamp(14px,4cqw,17px)}\n#assist button{height:44px;border-bottom:1px solid #bf945a;font-size:inherit}\n#strategy [hidden]{display:none!important}\n#strategy #cue{margin:0;display:flex;align-items:center;justify-content:center}\n#strategy #cue.peek{left:6%;top:22%;width:86%;height:39%}\n#strategy #cue.peek:before{width:12px;height:12px;transform:rotate(45deg);background:none;border-width:0 0 2px 2px}\n#strategy #cue.leaf{left:3%;width:48%;height:32%;top:24%}\n#strategy #cue.leaf:before{width:6px;height:12px;border-width:0 2px;background:none;transform:none}\n#strategy #cue.clock{left:14%;width:72%;height:37%;top:24%}\n#strategy #cue.clock:before,#strategy #cue.clock:after{display:none}\n#strategy #cue span{right:auto;left:50%;transform:translateX(-50%);top:calc(50% + 31px);font-size:14px}\n#strategy #cue.clock span{top:93%}\n#strategy #cue.leaf span{top:82%}\n#dateline:not(:empty):before{mask-image:none;background:linear-gradient(#0b0907 65%,transparent)}\n#exhibit{position:absolute;inset:0;z-index:5;background:#0b0907;text-align:center;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:2vh}\n#glass{height:57%;width:100%;background-size:120% auto;background-position:50% 45%;mask-image:linear-gradient(transparent,#000 10% 90%,transparent)}\n#glass:after{content:\"\";display:block;height:100%;background:linear-gradient(112deg,transparent 23%,#f3ede023 36%,transparent 39%);animation:glass .75s both}\n@keyframes glass{from{transform:translateX(53%)}to{transform:translateX(-18%)}}\n#exhibit strong{font:600 22px var(--serif);letter-spacing:.1em}\n#exhibit small{display:block;color:#e1bd84;margin:5px auto}\n#exhibit p{margin:12px 24px;font-size:17px;line-height:1.8;text-align:left;text-indent:2em}\n#exhibit button{margin:0 auto;color:#edcb95;min-width:118px;border:1px solid #ab8c56}\n#view{transition:transform .46s ease;transform-origin:left 26%}\n\n@media(max-height:650px){#strategy #cue.clock span{top:85%}#strategy #cue.leaf span{top:76%}#glass{height:49%}#strategy #guide{font-size:12px}#strategy #caption{letter-spacing:0;line-height:1.7}}\n@media(prefers-reduced-motion:reduce){#glass:after,#cue:after{animation:none}#view{transition:none}.resting #view{transform:none}}\n\n#strategy.upper #caption{z-index:1}\n#strategy.upper #assist{box-shadow:0 9px 0 1px var(--ink),0 -8px 17px 6px var(--ink)}\n#strategy.upper #seekBar{background:var(--ink);box-shadow:0 27px 25px 35px var(--ink)}\n#strategy.upper #assist{z-index:1}\n#strategy.upper #coinArt{mask-image:linear-gradient(transparent 16%,#000 33% 71%,transparent 84%)}\n#strategy #cue.clock span{top:87%}\n#strategy #cue.leaf{top:21%;height:31%}\n#strategy #cue.leaf span{top:81%}\n#strategy #cue.peek:before{transform:rotate(45deg)}\n#strategy #cue.peek:after{width:37px;height:37px}\n#strategy #cue.peek span{background:#1c110a;box-shadow:0 0 17px 12px #1c110a}\n\n#strategy.upper #assist{box-shadow:0 -9px 18px 4px var(--ink)}\n#strategy #cue.leaf{width:43%;left:2%}\n#strategy #cue.clock span{top:90%}\n#strategy.upper #seekBar{z-index:1;box-shadow:0 16px 0 5px var(--ink)}\n#strategy.upper #transport{z-index:2}\n#strategy.upper #caption{box-shadow:0 -16px var(--ink),0 12px var(--ink),0 20px 18px 5px var(--ink)}\n#strategy #cue.leaf:after{animation:none}\n\n",function(listen){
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

const reels=[{"id":"09","title":"西瓜地里留铜板，严守群众纪律的佳话","name":"西瓜地里留铜板","num":"壹","ch":2,"duration":48,"folio":"16","tags":[],"action":{"shot":4,"kind":"coins"},"effects":[[4,"sheet"],[6,"step"],[7,"step"],[8.2,"step"],[18,"wood",0.36],[33,"sheet"],[36,"sheet"]],"shots":[{"start":0,"end":5,"art":["M1"],"lines":["1935 年五月，元谋已经热得厉害。"],"change":1},{"start":5,"end":11,"art":["M2"],"lines":["一路走到腊甸村附近，","战士们个个口干舌燥。"],"change":0.47505},{"start":11,"end":17,"art":["M3"],"lines":["乡亲们听信了谣言，躲进山里。","瓜地里，找不到主人。"],"change":0.5639833333333334},{"start":17,"end":23,"art":["M4"],"lines":["战士们摘了西瓜解渴。","吃完了，手里还留着瓜壳。"],"change":0.4669166666666668},{"start":23,"end":29,"art":["M5","M6"],"lines":["临走前，他们把买瓜的钱，","小心放进了瓜壳里。"],"change":0.48166666666666674},{"start":29,"end":35,"art":["M7","M8"],"lines":["一共一百多枚铜板。","盖上瓜皮，再压在瓜藤下。"],"change":0.44223333333333353},{"start":35,"end":41,"art":["M9"],"lines":["瓜农李自民回来了。","看到瓜壳里的铜板，他吃了一惊。"],"change":0.4176833333333339},{"start":41,"end":48,"art":["M10"],"lines":["消息传遍了村寨。","乡亲们懂了，红军连一个瓜也不会白拿。"],"change":0.36677142857142847}],"voice":{"lines":[{"text":"1935 年五月，元谋已经热得厉害。","story":"09","source":[10.554,13.966],"at":0,"onset":0.4609,"end":3.9294},{"text":"一路走到腊甸村附近，","story":"09","source":[14.574,16.316],"at":5,"onset":5.59,"end":7.3217},{"text":"战士们个个口干舌燥。","story":"09","source":[16.554,18.616],"at":7.8503,"onset":8.0353,"end":10.0998},{"text":"乡亲们听信了谣言，躲进山里。","story":"09","source":[19.114,21.766],"at":11,"onset":11.4125,"end":14.0906},{"text":"瓜地里，找不到主人。","story":"09","source":[22.374,24.256],"at":14.3839,"onset":14.5689,"end":16.4462},{"text":"战士们摘了西瓜解渴。","story":"09","source":[24.814,26.726],"at":17,"onset":17.503,"end":19.4115},{"text":"吃完了，手里还留着瓜壳。","story":"09","source":[27.154,29.476],"at":19.8015,"onset":19.9865,"end":22.3214},{"text":"临走前，他们把买瓜的钱，","story":"09","source":[30.084,32.346],"at":23,"onset":23.135,"end":25.4075},{"text":"小心放进了瓜壳里。","story":"09","source":[32.364,34.046],"at":25.89,"onset":26.075,"end":27.7443},{"text":"一共一百多枚铜板。","story":"09","source":[34.454,36.016],"at":29,"onset":29.59,"end":31.1345},{"text":"盖上瓜皮，再压在瓜藤下。","story":"09","source":[36.664,38.936],"at":31.6534,"onset":31.8384,"end":34.1213},{"text":"瓜农李自民回来了。","story":"09","source":[39.564,41.096],"at":35,"onset":35.5513,"end":37.0646},{"text":"看到瓜壳里的铜板，他吃了一惊。","story":"09","source":[41.464,44.006],"at":37.5061,"onset":37.6911,"end":40.2548},{"text":"消息传遍了村寨。","story":"09","source":[44.594,46.166],"at":41,"onset":41.5608,"end":43.1157},{"text":"乡亲们懂了，红军连一个瓜也不会白拿。","story":"09","source":[46.554,49.986],"at":43.5674,"onset":43.7524,"end":47.2417}],"delay":0}},{"id":"10","title":"十个兰花瓷碗，红军严守群众纪律","name":"十个兰花瓷碗","num":"贰","ch":2,"duration":34,"folio":"17","tags":[[0,6.96,"1936 年 3 月下旬 · 宣威冲田坝村"]],"action":{"shot":3,"kind":"peek","label":"轻触门框，向里看"},"effects":[[2,"wood"],[20.55,"step",0.48]],"shots":[{"start":0,"end":7,"art":["10A"],"lines":["红二、六军团在村里休整。","借黄玉翠家的桌子搭了戏台，用完就送回来。"],"change":0.3935142857142857},{"start":7,"end":14,"art":["R1","10D"],"lines":["可指挥部借去的十个兰花瓷碗，","迟迟没有送回来。"],"change":0.5263857142857142},{"start":14,"end":20,"art":["10B"],"lines":["那是祖上传下来的碗。","一家人着急，又不敢讨，只好四处打听。"],"change":0.34176666666666655},{"start":20,"end":27,"art":["10C","10E"],"lines":["等红军走后，黄玉翠回到家里。","灶台上，十个碗，整整齐齐。"],"change":0.4942428571428574},{"start":27,"end":34,"art":["10C"],"lines":["原来，临出发前，","指挥部特地派人把碗送回了原处。"],"change":0.39432857142857153}],"voice":{"lines":[{"text":"红二、六军团在村里休整。","story":"10","source":[50.734,53.086],"at":0,"onset":0.2592,"end":2.6253},{"text":"借黄玉翠家的桌子搭了戏台，用完就送回来。","story":"10","source":[53.534,57.186],"at":2.7546,"onset":2.9396,"end":6.6577},{"text":"可指挥部借去的十个兰花瓷碗，","story":"10","source":[57.764,60.206],"at":7,"onset":7.59,"end":10.0497},{"text":"迟迟没有送回来。","story":"10","source":[60.264,61.626],"at":10.6847,"onset":10.8697,"end":12.2062},{"text":"那是祖上传下来的碗。","story":"10","source":[62.154,63.806],"at":14,"onset":14.2708,"end":15.9089},{"text":"一家人着急，又不敢讨，只好四处打听。","story":"10","source":[64.404,67.756],"at":16.0506,"onset":16.2356,"end":19.6417},{"text":"等红军走后，黄玉翠回到家里。","story":"10","source":[68.364,70.956],"at":20,"onset":20.4794,"end":23.095},{"text":"灶台上，十个碗，整整齐齐。","story":"10","source":[71.324,74.006],"at":23.4597,"onset":23.6447,"end":26.354},{"text":"原来，临出发前，","story":"10","source":[74.584,76.146],"at":27,"onset":27.59,"end":29.1345},{"text":"指挥部特地派人把碗送回了原处。","story":"10","source":[76.194,79.096],"at":29.7603,"onset":29.9453,"end":32.8834}],"delay":0}},{"id":"11","title":"严守群众纪律，露宿山野不扰民","name":"露宿山野不扰民","num":"叁","ch":2,"duration":29,"folio":"18","tags":[],"action":{"shot":1,"kind":"leaf","label":"按住树叶停看"},"effects":[[2,"sheet"],[4,"step",0.3],[14.9,"snap"],[26,"pool"]],"shots":[{"start":0,"end":7,"art":["R2","11B"],"lines":["红军到了东村。","乡亲们大多躲进山林，村里许多屋子都空着。"],"change":0.31061428571428573},{"start":7,"end":14,"art":["11A","11B"],"lines":["战士们走得再累，也没有擅自进屋。","他们就在庙边、林边露宿。"],"change":0.5406000000000001},{"start":14,"end":22,"art":["11C","11D"],"lines":["做饭就捡野外的枯枝。","若用了村民屋外的柴草，就把银元留在显眼处。"],"change":0.3833500000000001},{"start":22,"end":29,"art":["11E","11F"],"lines":["山上的乡亲们看在眼里。","渐渐有人下山，给战士送水、指路。"],"change":0.4059999999999998}],"voice":{"lines":[{"text":"红军到了东村。","story":"11","source":[79.874,81.236],"at":0,"onset":0.4763,"end":1.8128},{"text":"乡亲们大多躲进山林，村里许多屋子都空着。","story":"11","source":[81.594,85.516],"at":2.1743,"onset":2.3593,"end":6.3581},{"text":"战士们走得再累，也没有擅自进屋。","story":"11","source":[86.064,88.806],"at":7,"onset":7.5608,"end":10.3325},{"text":"他们就在庙边、林边露宿。","story":"11","source":[89.284,91.546],"at":10.7842,"onset":10.9692,"end":13.2417},{"text":"做饭就捡野外的枯枝。","story":"11","source":[91.954,93.866],"at":14,"onset":14.59,"end":16.4985},{"text":"若用了村民屋外的柴草，就把银元留在显眼处。","story":"11","source":[94.394,98.086],"at":17.0668,"onset":17.2518,"end":21.0114},{"text":"山上的乡亲们看在眼里。","story":"11","source":[98.594,100.526],"at":22,"onset":22.5125,"end":24.4418},{"text":"渐渐有人下山，给战士送水、指路。","story":"11","source":[100.914,104.146],"at":24.842,"onset":25.027,"end":28.3083}],"delay":0}},{"id":"12","title":"八音钟的故事，严守群众纪律","name":"八音钟的故事","num":"肆","ch":2,"duration":34,"folio":"19","tags":[[14,21.95,"距丹桂村一百多公里"],[29,34,"复制品　·　演绎插画"]],"action":{"shot":4,"kind":"clock","label":"轻触查看复制品"},"effects":[[25.4,"wood",0.45]],"shots":[{"start":0,"end":7,"art":["R3"],"lines":["在丹桂村杨家郎的宅院里，","毛泽东常常挑灯工作到深夜。"],"change":0.48574285714285714},{"start":7,"end":14,"art":["R3","12A"],"lines":["警卫员想用八音钟提醒他按时休息，","出发时就把钟带走了。"],"change":0.5825714285714285},{"start":14,"end":22,"art":["12B"],"lines":["到了金沙江边，毛泽东发现这件事，","严厉批评了警卫员，要求他作检讨。"],"change":0.4867625000000002},{"start":22,"end":29,"art":["12A","R3"],"lines":["虽然已走出一百多公里，","后来仍派人把钟送回杨家，向主人致歉。"],"change":0.4107142857142857},{"start":29,"end":34,"art":["R3"],"lines":["今天，纪念馆里陈列着这座钟的复制品。"],"change":1}],"voice":{"lines":[{"text":"在丹桂村杨家郎的宅院里，","story":"12","source":[104.914,107.206],"at":0,"onset":0.59,"end":2.8937},{"text":"毛泽东常常挑灯工作到深夜。","story":"12","source":[107.384,109.926],"at":3.4002,"onset":3.5852,"end":6.1489},{"text":"警卫员想用八音钟提醒他按时休息，","story":"12","source":[110.484,113.406],"at":7,"onset":7.59,"end":10.5489},{"text":"出发时就把钟带走了。","story":"12","source":[113.634,115.476],"at":11.078,"onset":11.263,"end":13.0986},{"text":"到了金沙江边，毛泽东发现这件事，","story":"12","source":[116.054,118.746],"at":14,"onset":14.59,"end":17.3097},{"text":"严厉批评了警卫员，要求他作检讨。","story":"12","source":[118.814,121.676],"at":17.8941,"onset":18.0791,"end":20.9755},{"text":"虽然已走出一百多公里，","story":"12","source":[122.234,124.136],"at":22,"onset":22.3,"end":24.1981},{"text":"后来仍派人把钟送回杨家，向主人致歉。","story":"12","source":[124.254,127.736],"at":24.875,"onset":25.06,"end":28.6013},{"text":"今天，纪念馆里陈列着这座钟的复制品。","story":"12","source":[128.284,131.536],"at":29,"onset":29.5092,"end":32.8113}],"delay":0}}],urls={"10A":"media/039b6f6a895b1409b4475084.webp","10B":"media/412ca31f63aab445b8f1094a.webp","10C":"media/5088d427a0a4e0203abb1970.webp","10D":"media/5feec3a6cc4b08d8abe49e4f.webp","10E":"media/aaaf1f1a2ed8e5f324fcae35.webp","11A":"media/99643a0548207758886731c9.webp","11B":"media/7ba9d821abd0b955cf41f1ba.webp","11C":"media/d35b50ab69c5bb25ad442f93.webp","11D":"media/468b3f91f10614d4e9e8db81.webp","11E":"media/55db3f92eb355875904b5509.webp","11F":"media/f283434905f0ff72e9a2dd45.webp","12A":"media/babaf1125062c8442ae537b8.webp","12B":"media/dff47d2c6f40bd0631ae4c1f.webp","R1":"media/defff44eb9813eadf6304589.webp","R2":"media/1e2cccf3aa161bbb1c81f2ff.webp","R3":"media/821b899143dc511cf300e307.webp","R4":"media/ef91f18ff5228c590a3fdb28.webp","R6":"media/cc54faa40322d42c2e42fa63.webp","M1":"media/df5c7ec2e5a294c2d205c213.webp","M2":"media/3600200ed5b8cf2346ae6fac.webp","M3":"media/516948d259d6911d7fb7924a.webp","M4":"media/5f47376116c52551df2f6b3d.webp","M5":"media/7721412ec2f7622aadd79987.webp","M6":"media/b575501fe1ee379b8e7b7ff4.webp","M7":"media/59278fc2eee38400a1f27e72.webp","M8":"media/b9c95304c4237101b619d98e.webp","M9":"media/7935a2f5dd45653758cd8df6.webp","M10":"media/e242c9f426201d209ec45261.webp"};
const seals={"革命火种":{"word":"星火燎原","src":"media/cf88d8adf750a87ebf217db4.webp"},"纪律如铁":{"word":"秋毫无犯","src":"media/8d8b84c9d1f8aaaee8b0fbb2.webp"},"战略运筹":{"word":"运筹帷幄","src":"media/8ad060ba13618471b1409342.webp"},"本土英烈":{"word":"英魂长存","src":"media/fb13c6274f23f4199fde256e.webp"},"民族团结":{"word":"同心相与","src":"media/97c8dc1f6d844892896aaf98.webp"},"浴血奋战":{"word":"浴血山河","src":"media/89cec9a5ca34019f8875373e.webp"},"军民鱼水":{"word":"鱼水情深","src":"media/90e7111cfdc2bb91241176ce.webp"}},embeddedVoice={"10":"media/32e745713ca11ebd8b7f519f.bin","11":"media/78792ae696078cf4523bdd94.bin","12":"media/5b8d3cc39516906476f8f3f7.bin","09":"media/8d229f4f0c334b3e68f3f8cf.bin","intro":"media/48efd19c6724a05b412a78d5.bin"},openingLines=[{"text":"一只瓜壳，一摞瓷碗，一座钟。","story":"intro","source":[0,3.256],"at":2.87,"onset":2.94,"end":6.2462},{"text":"队伍走远了，乡亲们还记得，","story":"intro","source":[3.934,6.436],"at":7.34,"onset":7.41,"end":9.9321},{"text":"当年这些东西，最后留在了哪里。","story":"intro","source":[6.974,9.696],"at":10.37,"onset":10.44,"end":13.1909}];
// 一次性章内序幕，暖启动、进度恢复和直接选句均可随时中断。
const prelude=(()=>{
  const box=document.createElement('section')
  box.id='battleIntro';box.hidden=true
  box.innerHTML='<div class="land"></div><div class="land"></div><div class="land"></div><div class="land"></div><div class="land"></div><div class="land"></div><h1>纪律如铁<small>秋毫无犯，信义昭昭</small></h1><p></p><button>跳过序幕　›</button>'
  root.append(box)
  const images=[...box.querySelectorAll('.land')],copy=box.querySelector('p')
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
      if(token!==job||!running||t>=14.95)return
      const node=ctx.createBufferSource(),vol=ctx.createGain()
      node.buffer=buffer;node.connect(vol).connect(ctx.destination)
      node.start(0,t);player={node,vol}
      node.onended=()=>{node.disconnect();vol.disconnect()}
    }catch{if(token===job&&running)box.querySelector('small').textContent='秋毫无犯，信义昭昭 · 静读'}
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
    if(page!=='book'||last!==2)return stop()
    if(!document.hidden)t+=Math.min(.12,Math.max(0,now-lastTick)/1000)
    lastTick=Math.max(lastTick,now)
    if(t>=14.95)return stop()
    const a=reduce.matches?.14:.52
    images.forEach((el,i)=>{
      el.style.opacity=i===0?1:ramp(t,[0,2.8,4.3,5.8,7.3,10.4][i],[0,2.8,4.3,5.8,7.3,10.4][i]+a)
      if(!reduce.matches){const local=clamp((t-[0,2.8,4.3,5.8,7.3,10.4][i])/2.1);el.style.transformOrigin=['50% 46%','32% 36%','22% 32%','30% 36%','60% 43%','50% 45%'][i];el.style.transform='scale('+(1.01+.068*local)+')'}
    })
    box.style.opacity=1-ramp(t,12.75,12.75+a)
    headline.style.opacity=ramp(t,0,.65)*(1-ramp(t,2.62,3.62))
    const line=openingLines.find(l=>t>=l.onset-.1&&t<l.end+.07)
    if(copy.textContent!==(line?.text||''))copy.textContent=line?.text||''
    if(t>13.65){box.style.pointerEvents='none';spots.inert=false}
    frame=requestAnimationFrame(render)
  }
  function start(){
    if(seen)return
    seen=running=true;t=0;lastTick=performance.now()
    images.forEach((im,i)=>im.style.backgroundImage='url("'+urls[['R4','R6','R1','R3','R2','R4'][i]]+'")')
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
let leafShift=0
function leaves(t,amount){
 const size=W*(1.012-.31*amount),h=size*photo('11B').naturalHeight/photo('11B').naturalWidth
 c.save()
 c.translate(-W*.025,H*.126);c.rotate(-.085*amount)
 // 两级分枝绕各自的叶柄转动，枝根固定。
 const pieces=[[0,0,1,.33,.166,.247,0],[0,.33,1,.67,.128,.312,.55]]
 for(const [x,y,w,b,ax,ay,delay] of pieces){
  c.save()
  const sway=reduce.matches?0:.017*Math.sin(t*1.21-delay)+.008*Math.sin(t*.83-delay)
  c.translate(size*ax,h*ay);c.rotate(sway);c.translate(-size*ax,-h*ay)
  const im=photo('11B')
  c.drawImage(im,0,im.height*y,im.width,im.height*b,0,h*y,size,h*b)
  c.restore()
 }
 c.restore()
}
function tableScene(open){
 // 窗、灶沿和近框分别移动。十个碗永远在同一底画上。
 const q=1-open,rect=place('10C',1+.052*q,1,.425,.46)
 rect[0]-=W*.057*q*q*q
 imageAt('10C',rect)
 const [x,y,w,h]=rect
 c.save();c.beginPath();c.rect(0,0,W,y+h*.241);c.clip()
 imageAt('10C',[x*.24,y,w,h]);c.restore()
 edges(rect)
 const fw=Math.max(1.35*W,.75*H),fh=fw*photo('10E').height/photo('10E').width
 const rim=W*(.966-.95*open)
 shade(rim-14,0,rim+W*(.48-.29*open),0,[[0,'#120903bd'],[1,'#12090300']],[rim-14,0,W*.6,H])
 imageAt('10E',[rim-fw*.745,(H-fh)*.53,fw,fh])
}
function clockScene(p){
 const r=place('R3',1.002,.5,.407,.46),[x,y,w,h]=r
 const still=reduce.matches
 if(index===4){
  const a=still?1:ramp(time,29,30.35)
  shade(0,0,W,H,[[0,'#3d423e'],[.6,'#131915'],[1,'#0b0907']],[0,0,W,H])
  imageAt('R3',r,1-a)
  // 取原画中提手、钟身和底座的实轮廓。展示层保留器物本身。
  c.save();c.translate(x,y);c.scale(w/193,h/443)
  const shape=new Path2D('M52 110L53 100L143 100L143 110L172 110L171 118L162 130L162 257L171 277L182 284L182 309L9 309L9 285L21 277L29 258L29 129L20 117L20 110Z')
  c.clip(shape);c.drawImage(photo('R3'),0,0,193,443);c.restore()
  const at=still?W*.2:mix(-W*.3,W*1.23,ramp(time,29.1,32))
  shade(at,H*.38,at+W*.36,H*.46,[[0,'#f0fffe00'],[.55,'#f0fffe28'],[.58,'#f0fffe08'],[1,'#f0fffe00']],[0,0,W,H])
  return
 }
 const gone=index===1?ramp(time,10.83,11.24):index===3?1-ramp(time,24.96,25.42):0
 // 空桌两侧带暗边，先按灯芯及桌面标定。保留原画灯芯一侧的窄条。
 imageAt('R3',r)
 if(gone>0){
  const bg=photo('12A')
  c.save();c.globalAlpha=gone
  c.drawImage(bg,bg.width*.065,0,bg.width*.87,bg.height,x,y,w,h)
  // 钟左沿以外的灯焰与灯罩留在原位，两幅切换时不跳。
  c.globalAlpha=1
  const lamp=photo('R3')
  c.drawImage(lamp,0,0,lamp.width*.122,lamp.height*.56,x,y,w*.122,h*.56)
  c.restore()
 }
 glow(.048*W,y+h*.42,72,74,'253,157,46',still?.12:.14+.03*Math.sin(ambient*4.5))
 edges(r)
}
function draw(){
 if(!reel||!ready)return
 const s=reel.shots[index], u=ramp(time,s.start,s.end), reduced=reduce.matches
 const p=reduced?.5:u, t=reduced?0:ambient
 const alt=time>=mix(s.start,s.end,s.change)
 const key=s.art[+(s.art.length>1&&alt&&(['10D','11D','11F'].includes(s.art[1])||s.art[1]==='M8'&&time>=32))]
 const id=reel.id+'-'+index+'-'+key
 panel.classList.toggle('upper',reel.id==='09'&&[3,4,5].includes(index))
 if(id!==painted){
  if(painted)previousFrame={image:still(),at:ambient,duration:reduced?.12:.72,wipe:!reduced&&['M4','M8','M9','11A','11F','10C','11D'].includes(key)}
  painted=id
 }
 c.fillStyle='#0b0907';c.fillRect(0,0,W,H)
 if(reel.id==='09'){
  const above=index>=3&&index<=5
  const z=index===7?1.22-.22*p:1.01+.082*p
  const rect=aim(index===4&&coins?.phase==='after'?'M6':key,z,.24+.58*p,above?.405:.422,index===6?.45:.46)
  if(index===4)$('coinArt').style.opacity=reduced||time>=23.5?1:ramp(time,23,23.5)
  if([0,1,2,7].includes(index)){
   // 贴近地面的近景层，与山脊的运动量不同。交界羽化以保留叶缘。
   const [x,y,w,h]=rect,im=photo(key)
   const bias=(p-.5)*.038+(reduced||index===7?0:.002*Math.sin(ambient*1.1))
   for(let n=0;n<28;n++){
    const v=.56+n*.011,b=ramp(v,.56,.77)
    c.drawImage(im,0,im.height*v,im.width,im.height*.011,x-w*.033*b+w*b*bias,y+h*v,w*(1+.066*b),h*.011+1)
   }

   glow(.28*W,.29*H,W*.4,H*.33,'254,185,86',.06+.03*Math.sin(t*.8))
  }
 }else if(reel.id==='10'){
  if(index===3){
   const open=Math.max(early==null?0:ramp(ambient,early,early+(reduced?.13:1.12)),ramp(time,22.38,reduced?22.53:23.55))
   tableScene(open)
  }else if(index===4){
   const zoom=reduced?0:ramp(time,31.28,34)
   aim(key,1+zoom*1.56,.52,.425,.46)
  }else if(key==='10D')aim(key,1,.5,.425,.46)
  else aim(key,1.04+p*.095,.24+.52*p,.426,key==='10A'?.45:.44)
 }else if(reel.id==='11'){
  const r=aim(key,key==='11F'?1.055-.05*p:1.02+.078*p,.12+.76*p,.416,key==='11A'?.47:key==='11F'?.46:.44)
  if(index<=1)leaves(t,(index===0?.14*p:.14+.65*p)+leafShift)
  if(key==='11C')glow(W*.71,H*.364,W*.22,W*.24,'250,103,19',.17+.075*Math.sin(t*6))
  if(key==='11F')glow(r[0]+r[2]*.46,r[1]+r[3]*.544,W*.09,4,'244,219,151',.19+.09*Math.sin(t*2))
 }else if(index===2){
  aim('12B',1.18-.16*p,.22,.412,.46)
  for(let i=0;i<21;i++){
   const k=(i*.137+t*.086)%1
   glow((.16+.27*k+.068*Math.sin(7*i))*W,H*(.33+.19*k),W*.032,1.4,'255,226,159',.38*Math.sin(k*Math.PI))
  }
 }else clockScene(p)
 if(previousFrame){
  const a=ramp(ambient,previousFrame.at,previousFrame.at+previousFrame.duration)
  if(a>=1)previousFrame=null
  else dissolve(previousFrame,a)
 }
}

let leafAnimation=0
function moveLeaf(goal){
 cancelAnimationFrame(leafAnimation)
 if(reduce.matches||reel?.id!=='11'||index!==1){leafShift=0;return}
 const start=performance.now(),from=leafShift
 function tickLeaf(now){
  if(page!=='story'||reel?.id!=='11'||index!==1||modal){leafShift=0;return}
  leafShift=mix(from,goal*.48,ramp(now,start,start+410));draw()
  if(now<start+410)leafAnimation=requestAnimationFrame(tickLeaf)
 }
 leafAnimation=requestAnimationFrame(tickLeaf)
}

function layer(parent,url,mask){
  const el=document.createElement('div'),img=new Image()
  el.className='layer'
  img.alt=''
  img.draggable=false
  img.src=url
  el.append(img)
  if(mask)el.style.webkitMaskImage=el.style.maskImage=mask
  parent.append(el)
  return el
}
// 由 prototypes/dual-sample/melon.js 第二轮代码接入，保留触点、遮罩、判定、动效与归位。
function mountCoins(art){
let t=23
const empty=urls.M5, full=urls.M6,main=panel
function action(label){$('assist').hidden=!label}
const plane=document.createElement('div')
plane.className='plane'
art.append(plane)
const far=layer(plane,full)
const middle=layer(plane,full,'linear-gradient(transparent 23%,black 43%)')
// 06 提供空手及最终形态，05 的壳内补片覆盖落币和接触阴影。
const shell=layer(plane,empty,'radial-gradient(ellipse 17% 6.5% at 71% 56.9%,black 81%,transparent)')
const near=layer(plane,full,'linear-gradient(transparent 70%,black 86%)')
const hand=layer(plane,full,'radial-gradient(ellipse 34% 31% at 10% 77%,black 87%,transparent)')
const palm=layer(plane,empty,'radial-gradient(ellipse 13% 6.7% at 22% 66.8%,black 79%,transparent)')
// 934 × 1684 原画坐标。前沿与壳内壁共用基准，屏幕变化时等比映射。
plane.insertAdjacentHTML('beforeend',`<div id="target"></div>
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
<defs><clipPath id="lip" clipPathUnits="objectBoundingBox">
<path id="rim" transform="scale(${1/934} ${1/1684})"
 d="M0 0H934V1684H888V886 C883 921 865 950 842 972
 C791 1022 715 1047 635 1046 C551 1043 461 1007 444 916 V1684H0Z"/>
</clipPath></defs></svg>
<div class="layer" id="carrier"><div id="coin" role="img" aria-label="铜板，拖入瓜壳或选择跳过互动">
<svg viewBox="0 0 187 178" aria-hidden="true"><defs>
<clipPath id="edge"><path transform="translate(2 7) scale(.45455)" d="M166 68 C181 15 279 46 337 98 Q407 176 373 207 Q363 223 337 229 Q325 249 297 252 Q283 274 252 279 Q235 298 224 296 C203 348 71 341 45 267 Q26 238 48 205 Q36 146 82 132 Q95 101 126 96 Q138 72 166 68Z"/></clipPath></defs>
<image href="${empty}" width="934" height="1684" x="-118" y="-1033" clip-path="url(#edge)"/></svg>
</div></div>`)
const coin=$('coin'), target=$('target'), carrier=$('carrier')
let drag, phase, movement, pos, wait, elapsed
const home=[211.5*375/934,1122*375/934], mouth=[267,363]
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
const needsMotion=()=>phase!=='wait'||(!drag&&!reduce.matches&&wait<5)
function fit(){
  const w=Math.min(main.clientWidth,main.clientHeight*.615)
  const h=w*1684/934
  plane.style.width=w+'px'
  plane.style.height=h+'px'
  plane.style.top=Math.min(-.05*main.clientHeight,$('caption').offsetTop-26-h*.73)+'px'
}
const layout=new ResizeObserver(fit)
layout.observe(main)
function put(x,y){
  pos=[x,y]
  coin.style.left=x/375*100+'%'
  coin.style.top=y/(375*1684/934)*100+'%'
}
function inside([x,y]){
  return ((x-mouth[0])/80)**2+((y-mouth[1])/49)**2<=1
}
function enableCoin(enabled){
  coin.setAttribute('aria-disabled',String(!enabled))
}
function rest(){
  put(...home)
  coin.className=''
  carrier.style.clipPath='none'
  carrier.style.opacity=0
  palm.style.opacity=1
  target.style.opacity=0
  target.className=''
}
function restart(){
  drag=movement=null
  t=23
  wait=elapsed=0
  phase='intro'
  enableCoin(false)
  shell.style.opacity=1
  rest()
  $('action').className=''
  action()
  fit()
  update(0)
}

function lift(){
  palm.style.opacity=0
  carrier.style.opacity=1
  coin.className='held'
}
function moveTo(ok,skip=false){
  drag=null
  coin.className=''
  enableCoin(false)
  target.style.opacity=0
  phase=ok?'drop':'return'
  movement={from:pos,to:ok?[267,398]:home,duration:reduce.matches?.09:ok?(skip?.75:.56):.36,skip}
  elapsed=0
  if(ok){
    action()
    $('action').className=''
  }
  run()
}
function cancelDrag(){
  if(!drag)return
  if(drag.moved)moveTo(false)
  else{drag=null;rest();run()}
}
function animateCoins(dt){
  elapsed+=dt
  const u=Math.min(1,elapsed/movement.duration)
  const {from,to,skip}=movement
  const dropping=phase==='drop'
  const f=smooth(dropping?u/.83:u)
  const arc=reduce.matches?0:dropping?(skip?82:Math.min(20,Math.hypot(to[0]-from[0],to[1]-from[1])*.32)):8
  put(from[0]+(to[0]-from[0])*f,from[1]+(to[1]-from[1])*f-4*arc*f*(1-f))
  if(dropping){
    // 指尖离开后再让铜板越过前沿。落底时先压低阴影，再显露 06 的散币。
    if(f>.48)carrier.style.clipPath='url(#lip)'
    const settle=smooth((u-.61)/.39)
    shell.style.opacity=1-settle
    carrier.style.opacity=1-smooth((u-.70)/.30)
  }
  if(u<1)return
  if(dropping){
    phase='after'
    sounds.effect('coin');sounds.sync()
  }else{
    phase='wait'
    rest()
    enableCoin(true)
  }
}
function update(dt){
  if(phase==='intro'){
    t=Math.min(25,time-.55)
    if(t===25){
      phase='wait'
      enableCoin(true)
      $('action').className='skip'
      action('跳过互动','拖动铜板放进瓜壳')
    }
  }else if(phase==='wait'){
    if(!drag)wait=Math.min(5,wait+dt)
  }else if(phase==='return'||phase==='drop'){
    animateCoins(dt)
  }else if(phase==='after'){
    t=Math.min(29,time)
    if(t===29){
      phase='end'
      action()
    }
  }
  const k=reduce.matches?0:(t-23+2.5*smooth(wait/5))/8.5
  plane.style.transform='scale('+(1+.022*k)+')'
  far.style.transform='scale('+(1.014-.012*k)+')'
  near.style.transform='scale('+(1+.018*k)+')'
}
coin.onpointerdown=e=>{
  if(phase!=='wait'||modal||paused||drag||e.button!==0||!e.isPrimary)return
  e.preventDefault()
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
  coin.setPointerCapture(e.pointerId)
  run()
}
function track(e){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  const distance=Math.hypot(dx,dy)
  if(!drag.moved){
    if(distance<=7)return
    drag.moved=true
    lift()
  }
  const scale=375/plane.getBoundingClientRect().width
  put(home[0]+dx*scale,home[1]+dy*scale-12*smooth(distance/30))
  const hit=inside(pos)
  coin.classList.toggle('over',hit)
  target.classList.toggle('hit',hit)
  target.style.opacity=hit?.95:.27
}
coin.onpointermove=e=>{if(drag?.id===e.pointerId)track(e)}
coin.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  track(e)
  if(drag.moved&&inside(pos))moveTo(true)
  else cancelDrag()
}
coin.onpointercancel=coin.onlostpointercapture=e=>{if(drag?.id===e.pointerId)cancelDrag()}
$('action').onclick=()=>{
  if(phase==='wait'&&!drag&&!paused){
    lift()
    moveTo(true,true)
  }
}
restart()
if(time>=25.89){phase='after';palm.style.opacity=shell.style.opacity=0}
update(0)
return {update,cancelDrag,needsMotion,get phase(){return phase},get dragging(){return !!drag},
  dispose(){layout.disconnect();$('action').onclick=null;action();$('action').className=''}}
}

let coins=null
function coinBlocked(){return coins&&['wait','drop','return'].includes(coins.phase)}
function dropPlane(){
 if(!coins)return
 coins.dispose();coins=null
 $('coinArt').replaceChildren();$('coinArt').hidden=true
}
function planeForShot(){
 if(reel.id!=='09'||index!==4){dropPlane();return}
 if(!coins){$('coinArt').hidden=false;coins=mountCoins($('coinArt'))}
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
    if(!reel||page!=='story'||quiet||!ctx||ctx.state!=='running'||coinBlocked()||frozen()||ended()){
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
    source.start(now,time+reel.voice.delay);if(reel.id==='09'&&time<25.55)source.stop(now+25.55-time)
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
    const node=source(g,reel.id==='12'?330:495,.84,true)
    room={source:node,gain:g}
    fade(g,reel.id==='10'?.007:.015,.15)
  }
  function sync(){
    const enabled=!!ctx&&!quiet&&ctx.state==='running'
    live=enabled&&page==='story'&&!frozen()
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',(enabled?'关闭':'开启')+'旁白、配乐和环境音效')
    narration.sync()
    score.scene(!!modal,!!reel&&ended(),narration.active,coinBlocked()?.42:holding?.34:paused?.29:seeking?.39:musicOpen)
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
    if(kind==='coin'){burst(2850,16,.36,.28);burst(4120,21,.31,.35,.07);burst(1780,13,.27,.26,.12)}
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
    if(reel.id==='12'&&b<11&&Math.floor(a)!==Math.floor(b))effect('tick')
    if(room)fade(room.gain,reel.id==='12'?(index===2?.046:.005):reel.id==='10'?.008:.018,.32)
    for(const [at,kind,level] of reel.effects)if(a<at&&b>=at)effect(kind,level)
  }
  return {connect,sync,effect,advance,stop}
})()






const panel=$('strategy'),cue=$('cue'),cap=$('caption'),text=$('text'),toggle=$('pauseStory')
const memory=key+':reels'
const book=progressBook
let reel=null,index=-1,ready=false,time=0,ambient=0,painted='',paused=false,early=null
let paper,gesture=null,holding=false,modal='',frame=0,tickAt=0,serial=0,pending=0,depth=0
let savedLine='',lastCue='',words='',lastMode='',scroll=0
const save=()=>{try{localStorage.setItem(memory,JSON.stringify(book))}catch{}}
function record(){
  if(!reel||seeking)return
  const state=book[reel.id]??={}
  state.time=coins?.phase==='after'&&time<25.89?25.89:time;state.early=early!=null;state.paper=paper.done;state.scroll=scroll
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
  const visible=act.kind!=='coins'&&!(act.kind==='peek'&&time>=22.38)&&!(reel.id==='07'&&time>=12.7)&&!!act&&ready&&index===act.shot&&(!paused||act.kind==='clock')&&!seeking&&early==null&&!paper.done
  cue.hidden=!visible
  if(!visible)return
  const label=holding?'松开继续':act.label
  if(lastCue!==label){
    cue.className=act.kind==='paper'?'paperEdge':act.kind
    cue.innerHTML='<span>'+label+'</span>';lastCue=label
    cue.setAttribute('aria-label',label)
  }
}
function typeset(el,copy){
  // 让地名、姓名和职务整体折行，保留逐字一致的可选文本。
  const groups=/(李自民|黄玉翠|腊甸村|八音钟|龙王庙|指战员|白酒坡|虎头山|钟子廷|华竹河|大弯箐口|罗炳辉|徐文烈|龙街渡口|龙街渡|皎平渡|红一军团|石花滩|战士们|金沙江|丹桂村|竹箐口|三元宫|柯渡街|何本恩|毛泽东|周恩来|朱德|刘伯承|董必武|林伯渠|徐特立|谢觉哉|渡江先遣司令|云南白药|四月三十日|1935年4月\d+日)/g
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
  const instant=reduce.matches||ended()||paused||seeking||time<instantUntil
  cap.firstChild.style.opacity=instant?1:Math.min(ramp(time,start,start+.28),finish===reel.duration?1:1-ramp(time,finish-.17,finish))
  const tag=reel.tags.find(([a,b])=>a<=time&&time<=b)
  if($('dateline').textContent!==(tag?.[2]||''))$('dateline').textContent=tag?.[2]||''
  if(tag)$('dateline').style.opacity=instant?1:Math.min(ramp(time,tag[0],tag[0]+.3),tag[1]===reel.duration?1:1-ramp(time,tag[1]-.3,tag[1]))
  const labels=reel.labels?.[0],n=labels?Math.floor(labels.length/2):0
  const showNames=labels&&time>=labels[0]&&time<labels[n]
  const names=showNames?labels.slice(n+1).join(' '):''
  if(words!==names){
    words=names
    $('inscription').replaceChildren(...(names?names.split(' '):[]).map(str=>{
      const item=document.createElement('span');item.textContent=str;return item
    }))
  }
  if(reel.id==='06')$('inscription').style.opacity=showNames&&!instant?ramp(time,22,22.55)*(1-ramp(time,30.4,31)):1
  else $('inscription').style.removeProperty('opacity')
  if(showNames)Array.from($('inscription').children).forEach((el,i)=>el.style.opacity=Number(time>=labels[i]))
  cap.classList.toggle('call',reel.id==='07'&&index===2)
  progressUI()
  if(narration.failed&&!ended()&&!seeking)$('guide').textContent='旁白未载入，可重新开声'
  hint();buttons()
}
function resetPaper(){
  paper={value:0,from:0,goal:0,since:0,side:-1,done:false}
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
  if(coins){
    if(coins.phase!=='after')time=Math.min(25.55,time)
    const blocked=coinBlocked()
    coins.update(dt)
    if(!blocked&&coinBlocked())sounds.sync()
  }
  sounds.advance(before,time)
  if(!atEnd&&ended()){sounds.sync();record();complete()}
  if(!ended()&&time>=reel.shots[index].end){
    cancelGesture()
    load(reel.shots.findIndex(s=>time<s.end));return
  }

  if(!atEnd)titles()
  draw()
  if(coins?.phase==='wait'&&!coins.needsMotion())return
  if(!ended()||!reduce.matches)frame=requestAnimationFrame(tick)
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
  if(!warmFirst)warm(reel,i);planeForShot()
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
  if(active){cancelGesture();record();dropPlane();closePanel(true);sounds.stop();narration.cancel()}
  else{
    for(const anim of panel.getAnimations())anim.cancel()
    page='story';show('strategy',true);pages.inert=true;$('controls').inert=true
    show('stage',false);fit();depth=0
  }
  if(!restoring&&!replay)depth++
  reel=next;panel.dataset.story=reel.id;panel.setAttribute('aria-label',chapters[reel.ch]);$('toc').querySelector('strong').textContent=chapters[reel.ch];$('toc').querySelector('small').textContent='演绎插画 · Jason Chen 旁白';paused=false;holding=false;ready=false;ambient=0;previousFrame=null
  const pos=book[reel.id]||{}
  time=replay?0:Math.max(0,Math.min(Number(pos.time)||0,reel.duration))
  scroll=pos.scroll||0;early=!replay&&pos.early?-2:null;resetPaper()
  if(!replay&&pos.paper){paper.value=paper.goal=1;paper.done=true}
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
  cancelGesture();record();dropPlane();closePanel(true)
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
  if(!ready||(paused&&reel.action.kind!=='clock')||modal||cue.hidden)return
  switch(reel.action.kind){
    case 'peek': early=ambient;break
    case 'clock':openPanel('exhibit');break
    case 'leaf':holding=!holding;run();break
  }
  hint()
}
function cancelGesture(){
  coins?.cancelDrag();clearTimeout(gesture?.timer);panel.classList.remove('resting');moveLeaf(0)
  gesture=null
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
    shot,copy,at:i===0?s.start:mix(s.start,s.end,s.change)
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
  seeking={time:coins?.phase==='after'&&time<25.89?25.89:time,early,paper:{...paper},instantUntil,current:-1}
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
  if(coins)dropPlane()
  time=goal
  // 回到互动句之前时恢复触点，可再次体验。取消滑动则原样恢复。
  const reset=!origin&&time<seeking.time&&shot<=reel.action?.shot
  early=reset?null:seeking.early
  if(reset)resetPaper()
  else paper={...seeking.paper}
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
  if(e.target.closest('#coin')||coins?.dragging)return
  if(modal||!e.isPrimary){cancelGesture();return}
  if(e.button!==0||!ready||returning||e.target.closest('#problem'))return
  const action=cue.contains(e.target)
  if(!action&&e.target.closest('button'))return
  const kind=bar.contains(e.target)?'track':action?reel.action.kind:'stage'
  gesture={pointer:e.pointerId,x:e.clientX,y:e.clientY,kind,downAt:performance.now(),max:0,start:lineAt(time),wasEnd:ended()}
  // 始终由舞台持有指针。选句过程中旧触点可能会隐藏。
  panel.setPointerCapture(e.pointerId)
  if(kind==='leaf'){
    const g=gesture
    g.timer=setTimeout(()=>{if(gesture===g&&g.max<10){holding=true;panel.classList.add('resting');run();moveLeaf(1)}},180)
  }
})
function moveGesture(g,e){
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  g.max=Math.max(g.max,Math.hypot(dx,dy))
  if(!g.axis&&g.max>=10){
    if(Math.abs(dy)>Math.abs(dx)*1.22)g.axis='y'
    else if(Math.abs(dx)>Math.abs(dy)*1.22)g.axis='x'
  }
  if(holding&&g.kind==='leaf')return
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
  clearTimeout(g.timer);gesture=null
  if(g.kind==='track'&&g.max<10){
    beginSeek();previewLine(onTrack(e.clientX))
  }
  if(seeking){finishSeek(false);return}
  if(g.kind==='leaf'){holding=false;panel.classList.remove('resting');moveLeaf(0);run()}
  if(['peek','clock'].includes(g.kind)&&g.max<10)activate()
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
const annotations={'09':['配图说明','原汇编 1934 年档案图并非此次事件现场。'],'10':['配图说明','原图为 1935 年乌江，非冲田坝村事件现场。两排摆放为演绎构图。'],'11':['配图说明','原图为 2021 年新址照片。'],'12':['器物说明','画面据复制品演绎，表盘不能用于辨认时间或款识。']}
const hero={'09':'M1','10':'10C','11':'11A','12':'R3'}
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
  const isNote=id==='journal',source=isNote?$('openNote'):id==='exhibit'?cue:$('contents'),box=$(id)
  origin=source
  if(!back)push()
  show('veil',true);show(id,true)
  $('scene-ui').inert=true;$('contents').setAttribute('aria-expanded',String(!isNote))
  if(isNote)note();else if(id==='exhibit')$('glass').style.backgroundImage='url("'+urls.R3+'")';else choices()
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
  $(isNote?'quitNote':id==='exhibit'?'closeGlass':'quitToc').focus({preventScroll:true})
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
for(const id of ['quitToc','quitNote','veil','closeGlass'])$(id).onclick=()=>{if(modal)history.back()}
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