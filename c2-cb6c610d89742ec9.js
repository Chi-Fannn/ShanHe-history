Object.assign(stories,{"4":{"name":"白酒坡阻击战，以少阻敌的断后之战","body":["1935年5月3日，红一军团二师六团三营留守白酒坡高地执行阻击任务。白酒坡地势居高临下，是通往元谋县城的交通要道。红军仅有一个营的兵力，依靠山坡险要地形，死死拖住尾随而来的滇军，战斗持续六个多小时，打退敌军多次冲锋。","此战毙伤敌军十余人，红军2名战士壮烈牺牲、4人负伤。完成阻滞追兵的任务后，部队才连夜撤出阵地，追赶大部队。这场短暂而激烈的阻击战，为主力部队转移渡江争取了极为关键的时间。"],"notes":[["原文出处","元谋县人民政府《元谋县文化和旅游局对县十八届人大三次会议第15号建议的答复》《老城乡村一日游：始祖圣地、古韵老城欢迎您！》"]]},"5":{"name":"虎头山大战——红二六军团入滇规模最大一战","body":["这是红军长征在云南境内投入兵力最多的一场战斗，贺龙、任弼时、萧克、王震亲自在大坡山前沿阵地指挥。红二、六军团一共17000余人，计划先歼灭出城的滇军刘正富旅，顺势攻占宣威县城休整。3月23日清晨战斗打响，红军先是击溃敌军先头部队，一度冲到敌旅指挥所，旅长刘正富慌忙弃阵逃命。","就在战局向好发展之时，滇军孙渡纵队另外两个旅紧急赶来增援，国民党郭汝栋纵队也从后方逼近，敌军总兵力达到三万。战斗中，敌我兵力悬殊。红军顽强鏖战一整天，毙伤俘虏敌军近千人，缴获枪支400余支。300多名红军指战员壮烈牺牲，红二军团十二团钟子廷等指挥员血洒虎头山。","当夜，红军趁着夜色主动撤出战场，向东转移。此战狠狠打击了滇军的嚣张气焰，打乱了国民党的围堵计划，为后续抢渡金沙江争取了战略主动权。"],"notes":[["原文出处","中国共产党新闻网赵晓阳《红二、六军团来宾铺激战却敌》"]]},"6":{"name":"华竹河畔——两名宁死不屈的掉队红军战士","body":["大部队连夜撤离元谋的时候，两名红军战士因为迷路掉队，走到华竹帕地村田坝，不幸被当地保长的武装抓捕。敌人对二人严刑拷打，用皮鞭反复抽打，逼迫他们交代红军行军路线与机密情报。两名战士始终咬紧牙关，没有吐露半句军情，一路高喊“打倒国民党”“红军万岁”的口号，最后被杀害于华竹河大弯箐口河滩。","直到牺牲，他们都没有向敌人屈服。当地百姓悄悄记住了这两位无名战士的事迹，代代相传，铭记红军战士坚贞不屈的信仰力量。"],"notes":[["原文出处","元谋县人民政府《元谋县文化和旅游局对县政协十届一次会议第130号提案的答复》"]]},"7":{"name":"红九军团智取宣威城，分火腿接济穷苦百姓","body":["被周恩来称为“战略骑兵”的红九军团，承担着掩护中央红军主力巧渡金沙江的任务。1935年4月27日，罗炳辉率领红九军团不费一枪一弹开进宣威县城，守城民团听闻红军到来，连夜弃城逃走。","进城之后，红军打开监狱释放了被关押的贫苦百姓，没收了城里官僚资本家囤积的粮食与宣威火腿，沿街分发给食不果腹的群众。","当时百姓长期受国民党的造谣蛊惑，不敢靠近红军，红军战士便走上街头敲锣宣讲政策，告诉老百姓红军不拉夫、不抢东西，是打富济贫的队伍。","当地青年徐文烈（后来成为开国少将）主动找到红军，介绍宣威当地情况，还带动三百多名宣威青年报名参加红军，跟着队伍踏上了长征路。"],"notes":[["原文出处","央广网《长征经典战例：巧渡金沙江》"]]}})
register(1,"<section id=\"strategy\" aria-label=\"战略运筹\" hidden>\n  <div id=\"stage\" aria-hidden=\"true\">\n    <canvas id=\"view\"></canvas>\n    <div id=\"shade\"></div>\n    <div id=\"inscription\"></div>\n  </div>\n  <div id=\"scene-ui\">\n    <header>\n      <button id=\"contents\" aria-label=\"故事目录\" aria-expanded=\"false\" aria-controls=\"toc\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 10h20 M4 18h15\"/></svg></button>\n      <span id=\"position\"></span>\n      <button id=\"foley\" aria-label=\"开启旁白、配乐和环境音效\" aria-pressed=\"false\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 11h5l6-5v16l-6-5H4z\"/><path class=\"on\" d=\"M19 10q4 4 0 8m3-11q7 7 0 14\"/><path class=\"off\" d=\"m19 11 6 6m0-6-6 6\"/></svg></button>\n    </header>\n    <div id=\"dateline\"></div>\n    <div id=\"caption\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n    <button id=\"cue\"></button>\n    <div id=\"seekBar\" tabindex=\"0\" role=\"slider\" aria-label=\"按句选读\" aria-valuemin=\"1\" aria-orientation=\"horizontal\">\n      <div class=\"seekInfo\"><span id=\"guide\"></span><span id=\"ordinal\"></span></div>\n      <div id=\"timeline\"><i></i><span id=\"ticks\"></span><b></b></div>\n    </div>\n    <div id=\"transport\">\n      <button id=\"pauseStory\" aria-label=\"暂停\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\" stroke-width=\"2.8\"/></svg></button>\n      <button id=\"openNote\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6C10 4 6 4 2 4v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v14\"/></svg>查看原文</button>\n      <div id=\"steps\">\n        <button id=\"prevLine\" aria-label=\"上一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 9l7 7 7-7\"/></svg></button>\n        <button id=\"nextLine\" aria-label=\"下一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 15l7-7 7 7\"/></svg></button>\n      </div>\n      <button id=\"goNext\" hidden><span></span><svg viewBox=\"0 0 24 24\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></button>\n    </div>\n    <div id=\"problem\" role=\"status\" hidden><span></span><button>重新加载</button></div>\n  </div>\n  <div id=\"veil\" hidden></div>\n  <nav id=\"toc\" role=\"dialog\" aria-label=\"故事目录\" aria-modal=\"true\" hidden>\n    <header><strong>战略运筹</strong><button id=\"quitToc\" aria-label=\"关闭目录\">×</button></header>\n    <div id=\"choices\"></div>\n    <small>互动审阅</small>\n    <footer>\n      <button id=\"toBook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0 0 4h12M5 5v15M9 3v15m3-11h4m-4 4h3\"/></svg>篇章封面</button>\n      <button id=\"toMap\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 17 9 6l4 6 3-4 6 9M5 20h14M7 10l2 1 2-1\"/><circle cx=\"16\" cy=\"4\" r=\"1.6\"/></svg>山河长卷</button>\n    </footer>\n  </nav>\n  <section id=\"journal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"历史手记\" hidden>\n    <header><strong>历史手记</strong><div><button id=\"minus\" aria-label=\"缩小字号\">字−</button><button id=\"plus\" aria-label=\"放大字号\">字＋</button><button id=\"quitNote\" aria-label=\"关闭手记\">×</button></div></header>\n    <article id=\"text\" tabindex=\"0\"></article>\n    <div id=\"paperProgress\"></div>\n  </section>\n</section>\n\n<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;pointer-events:none\">\n  <defs>\n    <!-- 仅作用于按钮底纸，文字和按区保持平直。 -->\n    <filter id=\"deckle\" x=\"-6%\" y=\"-15%\" width=\"112%\" height=\"130%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".23 .34\" numOctaves=\"3\" seed=\"27\" result=\"grain\"/>\n      <feDisplacementMap in=\"SourceGraphic\" in2=\"grain\" scale=\"5\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"paperEdge\"/>\n      <feColorMatrix in=\"grain\" type=\"saturate\" values=\"0\" result=\"mono\"/>\n      <feComposite in=\"mono\" in2=\"paperEdge\" operator=\"arithmetic\" k2=\".16\" k3=\"1\" k4=\"-.076\" result=\"tooth\"/>\n      <feComposite in=\"tooth\" in2=\"paperEdge\" operator=\"in\"/>\n    </filter>\n  </defs>\n</svg>\n\n","\n*{box-sizing:border-box} [hidden]{display:none!important}\n:root{--paper:url(\"media/a7a6de4bc3af642f9a45b4eb.webp\");--gold:#f0cb8a;--ivory:#fff4db;--sans:\"Noto Sans SC\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;--serif:\"Noto Serif SC\",\"Songti SC\",serif}\nhtml,body{margin:0;height:100%;background:#080c0b;color:var(--ivory);font-family:var(--sans);overscroll-behavior:none}\nbody{display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#414033,#0d1514 48%,#060908)}\nbutton{appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border:none;background:none;font:inherit;display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;cursor:pointer;color:inherit;padding:0;transition:transform .19s ease,filter .2s ease}\nbutton:active,.pressed{transform:translateY(1px) scale(.95);filter:brightness(.79);transition-duration:.085s}\nbutton:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media(hover:hover){button:hover{filter:brightness(1.17)}}\nsvg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n#app{width:min(100vw,max(320px,53vh));height:100vh;height:100dvh;min-height:0;position:relative;isolation:isolate;overflow:hidden;container-type:size;touch-action:pinch-zoom;box-shadow:0 0 75px #0007;background:#0d100e}\n@media(max-aspect-ratio:7/10){#app{width:100vw}}\n@media(min-width:660px){#app{width:min(100vw,46.16dvh);min-width:min(330px,100vw)}}\n@media(max-height:490px) and (orientation:landscape){#app{width:46.16dvh;min-width:0}}\n.scene,.layer,#scene,#front,#navArt,.shot{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n#scene{background:linear-gradient(#0b1315,#222923 39%,#10100c 52%,#110f0b)}\n.fallback{position:absolute;inset:0;background:linear-gradient(13deg,#100f0b 52%,#8d6d3b 52.13%,#36362a 52.4%,transparent 65%);opacity:.64}\n/* 完整合成图按原比例居中，所有图层共用同一画幅。 */\n#app{--cw:min(100cqw,46.153846cqh);--ch:min(100cqh,216.666667cqw)}\n#front{isolation:isolate;pointer-events:auto;inset:0;margin:auto;width:var(--cw);height:var(--ch)}\n#scene{overflow:hidden}\n.edges{position:absolute;inset:0;margin:auto;width:100cqw;height:100cqh;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);pointer-events:none}\n#front>.edges{z-index:-1}\n#art{position:absolute;inset:0}\n.vista{position:absolute;left:50%;top:var(--mid,40%);width:100cqw;height:auto;transform:translate(-50%,-40%);pointer-events:none;mask-image:linear-gradient(transparent var(--a),black var(--b) var(--c),transparent var(--d))}\n#empty{width:114%;height:auto;left:-7%;mask-image:linear-gradient(transparent,black 5% 74%,transparent 85%)}\n#people{clip-path:polygon(0 7%,100% 7%,100% 51%,70% 47%,0 45%);mask-image:linear-gradient(102deg,black var(--at,-22%),transparent calc(var(--at,-22%) + 18%)),linear-gradient(transparent 7%,black 12%),linear-gradient(192deg,black 44.8%,transparent 46.5%);mask-composite:intersect}\n#people,#letter,#ink2{opacity:0}\n/* 硬裁切先排除画内图标和 1394px 以下的印字。遮罩只负责柔边和显现。 */\n#letter,#ink2{clip-path:polygon(0 46%,100% 46%,100% 75%,0 75%);mask-image:linear-gradient(transparent 46%,black 48.1% 74.15%,transparent 75%),linear-gradient(105deg,#000 var(--flow,-30%),transparent calc(var(--flow,-30%) + 20%));mask-composite:intersect}\n#letter{clip-path:polygon(0 46%,77% 46%,68% 57%,58% 60%,42% 61.5%,0 65%)}\n#ink2{clip-path:polygon(0 65%,42% 61.5%,58% 60%,68% 57%,77% 46%,100% 46%,100% 75%,0 75%)}\n#art.ready #letter{clip-path:inset(46% 0 25%)}\n#art.ready #ink2{visibility:hidden}\n#app.finished #haze{visibility:hidden}\n#night{background:linear-gradient(#040d10cc,#08131699 22%,#050f0f50 37%,#060b0b3d 42%,#090d0de6 60%,#0e0f0cee 95%);opacity:1}\n#sun{background:radial-gradient(ellipse 26% 10% at 35% 21%,#ffc47366,transparent);mix-blend-mode:screen;opacity:0}\n#haze{position:absolute;left:0;top:20%;width:100%;height:27%;opacity:.45;pointer-events:none}\n#gate,#wait,#error{position:absolute;inset:51% 0 auto;display:flex;align-items:center;flex-direction:column;text-align:center}\n#gate{inset:53.2% 0 auto;animation:enter .48s ease-out both}\n@keyframes enter{from{opacity:0}to{opacity:1}}\n.kicker{font:600 clamp(16px,4.8cqw,26px) var(--serif);letter-spacing:.25em;display:flex;gap:3.7cqw;align-items:center;justify-content:center;padding-left:.25em;color:#ebd1a6}\n.kicker:before,.kicker:after{content:\"\";height:1px;width:11cqw;background:linear-gradient(90deg,transparent,#d6b176)}\n.kicker:after{transform:scaleX(-1)}\n#go{margin-top:5.4cqh;height:clamp(52px,7.1cqh,82px);width:55cqw;font-size:clamp(18px,5.4cqw,30px);font-weight:600;gap:3cqw;letter-spacing:.16em;padding-left:.15em}\n.paper{position:relative;isolation:isolate;color:#fff7e3;text-shadow:0 1px 2px #35200c88;filter:drop-shadow(0 2px 3px #0006)}\n.paper:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(#89725a,#6f533b),var(--paper) center/100% 100%;background-blend-mode:multiply;mask:var(--paper) center/100% 100%;box-shadow:inset 0 -2px 4px #170f0855}\n#go svg{width:1.25em;height:1.25em}\n#silent{margin-top:1.85cqh;gap:9px;letter-spacing:.12em;color:#ebdeca;font-size:clamp(14px,4cqw,23px);min-width:40cqw}\n#silent svg{width:1.18em;height:1.18em}\n#wait{inset:59% 0 auto;gap:22px;font:500 clamp(14px,4.2cqw,21px) var(--serif);color:#ead5ad;letter-spacing:.23em}\n#wait:before{content:\"\";width:36%;height:2px;background:linear-gradient(90deg,transparent,#dfaf5e,transparent);animation:breathe 1.5s ease-in-out infinite alternate}\n@keyframes breathe{from{opacity:.55}to{opacity:1}}\n#error{gap:20px}#retry{width:165px}\n#gate .foot{position:absolute;top:36.6cqh;font-size:clamp(11.5px,3.32cqw,17px);letter-spacing:.17em;color:#c7ab82;white-space:nowrap}\n#gate .foot em{font-style:normal;margin:0 .5em}\n#controls{position:absolute;top:max(1.1cqh,env(safe-area-inset-top));left:1.7%;right:1.7%;z-index:4;display:flex;justify-content:space-between;align-items:center}\n#controls button{width:max(12cqw,44px);height:max(12cqw,44px)}\n#controls button:active{transform:none;filter:brightness(.75)}\n#controls button:active svg{transform:scale(.95)}\n#controls svg{width:clamp(20px,6cqw,30px);height:auto;filter:drop-shadow(0 1px 2px #090b0b)}\n#controls .off,#controls .on{display:none}\n#sound[aria-pressed=true] .on,#sound[aria-pressed=false] .off{display:block}\n#mast{opacity:0}\n#advance{position:absolute;left:17%;width:66%;bottom:0;height:8%}\n#resume{position:absolute;bottom:0;width:100%;display:flex;gap:4cqw;justify-content:center;font-size:clamp(14px,4cqw,22px);background:linear-gradient(transparent,#100f0c 18%);padding-bottom:clamp(0px,calc(var(--ch)*.08 - 44px),8px)}\n/* 定格使用原画图标，保留触摸与键盘按钮。静音另加斜线。 */\n#app.finished #controls:not(.back){width:var(--cw);left:50%;right:auto;transform:translateX(-50%);top:calc(50% - var(--ch)*.451);height:0}\n#app.finished #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153));position:relative}\n#app.finished #controls:not(.back) svg{visibility:hidden}\n#app.finished #controls:not(.back) #sound[aria-pressed=false]:after{content:\"\";width:calc(var(--cw)*.075);height:2px;background:#fff4db;transform:rotate(45deg);position:absolute;box-shadow:0 1px 2px #111}\n#resume button{width:36cqw;letter-spacing:.09em;height:calc(var(--ch)*.06)}#resume .muted:before{background:linear-gradient(#4f493d,#39362c),var(--paper) center/cover;background-blend-mode:multiply}\n#pages,.folio{position:absolute;inset:0;overflow:hidden;background:#0c0e0c}\n#pages{animation:enter .32s both}\n/* 按区随原画缩放。江谷晨光 941×1672，篇章保留独立画幅。 */\n#app{--safe-top:env(safe-area-inset-top,0px);--safe-bottom:env(safe-area-inset-bottom,0px)}\n.frame,#controls.back{\n --pad:max(0px,calc(var(--safe-top) - 2cqh));\n --foot:max(0px,calc(var(--safe-bottom) - 3cqh));\n --available:calc(100cqh - var(--pad) - var(--foot));\n --h:min(var(--available),216.666667cqw);--w:calc(var(--h)*.46153846);\n --shift:calc((var(--pad) - var(--foot))*.5)\n}\n.catalog .frame,#app.inCatalog #controls.back{--shift:0px;--w:min(106cqw,56.2799cqh);--h:min(188.3443cqw,100cqh)}\n.frame{position:absolute;left:calc((100% - var(--w))/2);top:calc((100% - var(--h))/2 + var(--shift));width:var(--w);height:var(--h)}\n#controls.back{width:100%;left:50%;right:auto;transform:translateX(-50%);height:0;top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.4583 + var(--shift)))}\n#controls.back button:not(#chapterName){width:max(44px,15cqw)}\n.painting{position:absolute;inset:0;pointer-events:none}\n.catalog{background:linear-gradient(#1b1c19,#141411)}\n.catalog .painting:before,.catalog .painting:after{content:\"\";position:absolute;left:0;width:100%;height:100%;transform:scaleY(-1);background:var(--landscape) center/100% 100%;pointer-events:none}\n.catalog .painting:before{bottom:calc(100% - 2px);mask-image:linear-gradient(black,transparent 4.1%)}\n.catalog .painting:after{top:calc(100% - 2px);mask-image:linear-gradient(transparent 94.6%,black)}\n\n\n.bleed{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}\n.folio{isolation:isolate}\n.directory{position:absolute;left:50%;top:0;width:100cqw;height:100%;transform:translateX(-50%);pointer-events:none}\n#app.inCatalog #controls.back{top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.448))}\n#controls.back svg{stroke-width:1.15}\n#controls.back #sound svg{width:clamp(20px,6.3cqw,32px)}\n.incoming{pointer-events:none;will-change:transform,opacity}\n.incoming .frame{will-change:transform}\n#hotspots{position:absolute;inset:0}\n#hotspots button{position:absolute;transform:translate(-50%,-50%);border-radius:6px}\n#hotspots button:active{background:radial-gradient(ellipse,#f6d77f36,transparent 72%)}\n@media(hover:hover){#hotspots button:hover{background:radial-gradient(ellipse,#f6d77f22,transparent 72%)}}\n#hotspots .chapter{width:39%;height:7%;min-height:min(44px,7.8%);border-radius:0}\n#hotspots .chapter:active,#hotspots .row:active{background:linear-gradient(90deg,transparent,#e7b56326 25%,#e7b56314 76%,transparent)}\n#hotspots button:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n#hotspots .begin{width:38%;height:6%}\n#hotspots .row{width:min(84cqw,100%);min-height:0}\n#hotspots .next{width:40%;height:min(9%,max(44px,6%));min-height:0}\n#controls .home{display:none}#controls.back .home{display:block}#controls.back .menu{display:none}\n#chapterName{font-size:clamp(13px,3.8cqw,20px);letter-spacing:.1em;color:var(--gold)}\n#chapterName:empty{display:none}\n#article{background:#f7edd8;color:#30271e;position:absolute;inset:1.5% 1%;z-index:6;display:flex;flex-direction:column;box-shadow:0 0 40px #0008;animation:enter .22s ease-out}\n#article header{padding:5px 14px 4px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ab8b5d}\n#article strong{font:700 17px var(--serif);letter-spacing:1px}\n#article strong:before{content:\"\";border-left:6px solid #962f21;margin-right:10px}\n#article button{color:#86321c}\n#reading{overflow:auto;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;flex:1;padding:18px 20px 32px;line-break:strict}\n#reading h1{font:800 24px/1.48 var(--serif);text-align:center;margin:10px 0 22px;text-wrap:balance}\n#reading small{display:block;text-align:center;font-size:14px;color:#893022;letter-spacing:2px}\n#reading p{font-size:18px;line-height:1.85;text-indent:2em;margin:0 0 .55em;text-align:justify}\n#reading aside{font-size:14px;line-height:1.65;margin-top:18px;color:#554535}#reading b{color:#8f3823;display:block;margin-bottom:4px}\n#reading button{margin:24px auto 0}\n@media(max-height:690px){#gate .foot{top:38.5cqh}#go{margin-top:3.6cqh}}\n@media(max-height:490px) and (orientation:landscape){#gate .foot{display:none}#go{font-size:14px;height:38px;width:75cqw}#silent{font-size:12px;margin:0}#resume button{width:42%;font-size:12px}.kicker{font-size:12px}#controls{top:0}#controls button{height:33px;min-height:33px}#controls svg{width:16px}#controls #chapterName{font-size:10px}#hotspots button{min-height:22px}#reading{padding:12px}#reading p{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n.expanded .shot{mask-image:linear-gradient(90deg,transparent,#000 7% 93%,transparent),linear-gradient(#000 20%,transparent 27% 54%,#000 61%);mask-composite:intersect}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5){\n #front{width:100%;height:100%}\n #art{top:auto;height:216.666667cqw}\n #app.finished #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.finished #controls:not(.back) svg{visibility:visible}\n #app.finished #controls:not(.back) #sound:after{display:none}\n #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)}\n #app.finished #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)!important}\n}\n/* 两端仍使用 v02 原入口与原定格。中途保留顶栏真实点击区。 */\n#dawn {pointer-events:none; opacity:0}\n#gate[inert]{pointer-events:none;animation:none}\n#app.dawning #controls:not(.back) {\n  width:var(--cw);left:50%;right:auto;transform:translateX(-50%);\n  top:calc(50% - var(--ch)*.451);height:0;color:#fff4db\n}\n#app.dawning #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153))}\n#app.dawning #controls:not(.back) svg{stroke-width:1.18;width:calc(var(--cw)*.064)}\n#app.dawning #controls:not(.back) #menu svg{width:calc(var(--cw)*.061)}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5) {\n #app.dawning #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.dawning #controls:not(.back) svg,#app.dawning #controls:not(.back) #menu svg{width:clamp(20px,6cqw,30px);stroke-width:1.65}\n}\n#strategy[data-story] #cue.look,#strategy[data-story] #cue.closer,#strategy[data-story] #cue.honor,#strategy[data-story] #cue.door{\n left:50%;top:43%;margin:0;transform:translate(-50%,-50%);width:68%;height:26%;isolation:isolate\n}\n#strategy[data-story] #cue.look{left:65%;width:63%;top:45%}\n#strategy[data-story] #cue.door{left:70%;width:58%;height:38%;top:40%;cursor:ew-resize}\n#strategy[data-story] #cue.honor{height:32%;width:90%;top:34%}\n#strategy #cue:is(.look,.closer,.honor,.door) span{right:auto;left:50%;top:calc(50% + 26px);transform:translateX(-50%);font-size:clamp(13px,3.5cqw,16px);letter-spacing:.03em}\n#strategy #cue.door span{left:44%}\n#strategy #cue.door:before{width:12px;height:12px;border-width:2px 2px 0 0;background:none;animation:none}\n#strategy #cue.door:after,#strategy #cue.honor:after{animation:none;width:39px;height:39px;background:#1c0e078c;z-index:-1}\n#strategy #cue.honor:before{width:6px;height:14px;border-width:0 2px;background:none;transform:none}\n#strategy[data-story=\"06\"] #inscription{top:20%;font-size:clamp(16px,4.8cqw,22px);letter-spacing:.04em}\n#strategy #caption.call{text-indent:0;text-align:center;font-family:var(--serif);font-size:clamp(19px,5.6cqw,24px);letter-spacing:.12em}\n@media(max-height:640px){#strategy[data-story] #cue.look,#strategy[data-story] #cue.closer{top:39%}}\n#battleIntro{position:absolute;inset:0;z-index:3;overflow:hidden;background:#130d09;color:#f3ebdd;text-align:center}\n#battleIntro .land{position:absolute;inset:0;background-size:cover;background-position:center}\n#battleIntro h1{position:absolute;top:19%;width:100%;font:700 12cqw var(--serif);letter-spacing:.1em;text-shadow:0 4px 18px #120904}\n#battleIntro small{display:block;margin-top:1em;font:400 4.4cqw var(--serif);color:#f0ca8e}\n#battleIntro p{position:absolute;bottom:13%;padding:12px 7%;width:100%;font:400 clamp(17px,4.8cqw,19px)/1.8 var(--sans);background:#0b0907;box-shadow:0 0 26px 24px #0b0907}\n#battleIntro p:empty{display:none}\n#battleIntro button{position:absolute;right:5%;bottom:max(4%,env(safe-area-inset-bottom));color:#ecd0a1;min-height:44px;font:15px var(--sans);padding:0 12px}\n#battleIntro h1{top:12%;padding:12px 0;background:#160f0b;box-shadow:0 0 28px 20px #160f0b;margin:0}\n#battleIntro small{margin-top:.5em}\n#strategy[data-story=\"06\"] #cue.honor:after{animation:none}\n#strategy[data-story=\"06\"] #inscription:not(:empty):before{\n inset:-40px -12% -40px;\n background:linear-gradient(transparent,#0b0907b0 16%,#0b0907 28% 72%,#0b0907b0 84%,transparent);\n mask-image:radial-gradient(ellipse 68% 85% at 50% 50%,black 64%,transparent)\n}\n#strategy[data-story=\"06\"] #inscription{transition:opacity .3s}\n#battleIntro h1{background:transparent;box-shadow:none;isolation:isolate}\n#battleIntro h1:before{content:\"\";position:absolute;inset:-37px -15%;background:linear-gradient(transparent,#130e09 18% 82%,transparent);z-index:-1;mask-image:radial-gradient(ellipse at center,black 58%,transparent 90%)}\n@keyframes scoreTurn{to{transform:rotate(360deg)}}\n@media(prefers-reduced-motion:no-preference){\n #sound svg{animation:scoreTurn 18s linear infinite paused}\n #app.music-playing #sound svg{animation-play-state:running}\n}\n\n\n\n\n\n#strategy {\n  --ink:#0b0907;--iv:#f3ebdd;--ochre:#e3bd85;--red:#982d21;\n  --bottom:max(6px,var(--safe-bottom));--top:max(10px,var(--safe-top));\n  --pad:clamp(20px,5.8cqw,24px);\n  position:absolute;inset:0;z-index:8;isolation:isolate;overflow:hidden;color:var(--iv);\n  font:400 16px/1.6 \"Source Han Sans SC\",\"思源黑体\",var(--sans);touch-action:pinch-zoom;\n}\n#strategy button{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}\n#strategy button:disabled{opacity:.5;cursor:default}\n#strategy svg{stroke-width:1.4}\n#stage,#view,#shade,#scene-ui,#veil{position:absolute;inset:0;width:100%;height:100%}\n#stage{pointer-events:none}\n#scene-ui{isolation:isolate}\n#shade{\n  background:linear-gradient(to bottom,var(--ink) 0,rgba(11,9,7,.93) calc(var(--top) + 36px),transparent 21%,transparent 68%,var(--ink) 89%);\n}\n#strategy header,#transport,#toc footer,#journal header div{display:flex;justify-content:space-between;align-items:center}\n#scene-ui>header{position:absolute;z-index:1;top:var(--top);left:3%;right:3%;text-align:center}\n#dateline,#inscription{pointer-events:none}\n#contents svg,#foley svg{width:25px;height:25px}\n#position{font:600 clamp(16px,4.55cqw,20px)/1.4 var(--serif);letter-spacing:.08em}\n#position b,#choices b{color:var(--ochre);font:500 .92em var(--sans);border-right:1px solid #c8a06aa8;padding-right:.7em;margin-right:.7em}\n#foley[aria-pressed=false] .on,#foley[aria-pressed=true] .off{display:none}\n#dateline,#inscription{position:absolute;left:0;right:0;text-align:center;color:#f4d4a1;letter-spacing:.12em;font-size:clamp(14px,3.95cqw,18px)}\n#dateline{top:calc(var(--top) + 49px)}\n#dateline:not(:empty),#inscription:not(:empty){isolation:isolate;padding:4px 0}\n#dateline:not(:empty):before,#inscription:not(:empty):before{\n  content:\"\";position:absolute;inset:-18px -12% -37px;z-index:-1;\n  background:linear-gradient(var(--ink) 0 57%,#0b0907bb 68%,transparent);\n  mask-image:radial-gradient(ellipse 66% 98% at 50% 10%,black 60%,transparent);\n}\n#inscription{top:calc(var(--top) + 55px);font-family:var(--serif);display:flex;justify-content:center;gap:4cqw;letter-spacing:.07em}\n#inscription span{transition:opacity .48s}\n#caption{\n  position:absolute;inset:auto 0 calc(var(--bottom) + clamp(94px,12cqh,118px));min-height:3.55em;\n  padding:0 var(--pad);display:flex;align-items:center;line-height:1.76;letter-spacing:.035em;\n  font-size:clamp(17px,4.8cqw,19px);line-break:strict;overflow-wrap:anywhere;text-wrap:pretty;\n  text-indent:2em;background:var(--ink);box-shadow:0 36px var(--ink),0 -12px var(--ink),0 -19px 19px 6px var(--ink);\n}\n#caption.continuation{text-indent:0}\n#caption>span{width:100%;text-wrap:balance}\n#caption .together{white-space:nowrap}\n#transport{position:absolute;bottom:var(--bottom);left:var(--pad);right:var(--pad);height:50px;color:var(--ochre)}\n#transport button{font-size:15px;letter-spacing:.04em;gap:3px}\n#openNote svg{width:19px}\n#pauseStory svg{width:19px}\n#steps{display:flex;position:relative}\n#steps:after{content:\"\";position:absolute;left:50%;top:14px;bottom:14px;width:1px;background:#fbe0ae80}\n#steps svg{width:20px}\n#steps button:disabled{opacity:.32}\n#goNext svg{width:17px;stroke-width:1.8}\n#seekBar{position:absolute;left:var(--pad);right:var(--pad);bottom:calc(var(--bottom) + 50px);height:44px;color:#cfb48b;\n  cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\n#seekBar:focus-visible{outline:1px solid var(--ochre);outline-offset:3px}\n.seekInfo{display:flex;justify-content:space-between;align-items:center;line-height:22px;letter-spacing:.04em;font-size:14px}\n#ordinal{font-variant-numeric:tabular-nums;color:#cfbfa9;white-space:nowrap}\n#timeline{position:relative;height:2px;top:8px;background:#c8a06a55}\n#timeline i,#paperProgress{display:block;height:100%;background:#c8a06a;transform-origin:left}\n#timeline b,#ticks em{position:absolute;left:var(--x);top:50%;background:#c8a06a;transform:translate(-50%,-50%) rotate(45deg)}\n#ticks em{width:4px;height:4px}\n#timeline b{width:8px;height:8px;background:#f9dca5;box-shadow:0 0 0 2px var(--ink),0 0 9px #e1aa5c80;transition:width .15s,height .15s}\n.selecting #timeline b{width:12px;height:12px}\n.selecting #ordinal,.atEnd #guide{color:#ffdb9e}\n.selecting #inscription span{transition:none}\n#cue{\n  position:absolute;top:52%;width:118px;height:84px;left:73%;margin:-42px 0 0 -59px;touch-action:none!important;\n  user-select:none;-webkit-user-select:none;color:#ffe0a2;font-size:14px;letter-spacing:.05em;\n}\n#cue:before,#cue:after{content:\"\";position:absolute;box-shadow:0 0 7px #513716;border:1px solid currentColor}\n#cue:before{width:9px;height:9px;transform:rotate(45deg);background:#ffebb7}\n#cue:after{width:30px;height:30px;border-radius:50%;animation:waterRing 2.6s ease-out infinite}\n@keyframes waterRing{0%{opacity:.15;transform:scale(.45)}28%{opacity:1}100%{opacity:0;transform:scale(1.68)}}\n#cue span{\n  position:absolute;top:calc(50% + 34px);right:5%;white-space:nowrap;background:#0b0907;\n  padding:3px 9px;box-shadow:0 0 17px 11px #0b0907;line-height:1.45\n}\n#cue.dragging{opacity:0}\n#cue.hold{left:50%;top:45%;width:78%;height:31%;margin:-15.5cqh 0 0 -39%}\n#cue.hold span{right:auto;top:auto;bottom:0}\n#cue.hold:before{background:none;width:6px;height:15px;border-width:0 2px;transform:none}\n#cue.hold:after{animation:none;width:39px;height:39px}\n#cue.paperEdge{width:122px;height:94px;top:49%;left:76%;margin:-47px 0 0 -61px;cursor:ew-resize}\n#cue.paperEdge:before{background:none;transform:rotate(45deg);border-width:0 0 2px 2px;width:12px;height:12px}\n#cue.paperEdge:after{animation:none;width:38px;height:38px;background:#33230f91;z-index:-1}\n#cue.paperEdge{isolation:isolate}\n#cue:active{transform:none;filter:none}\n#problem{position:absolute;top:36%;left:0;right:0;text-align:center;background:var(--ink);padding:15px;box-shadow:0 0 21px 15px var(--ink)}\n#problem button{margin:10px auto 0;color:var(--ochre)}\n#veil{background:#05040296}\n#toc,#journal{position:absolute;border-radius:3px;box-shadow:0 12px 48px #000a}\n#toc{\n  top:var(--top);left:3%;right:3%;max-height:calc(100% - var(--top) - var(--bottom));overflow:auto;\n  background:linear-gradient(#1f211e,#100e0b);padding:5px 5% 10px;outline:1px solid #b899645e;outline-offset:-6px\n}\n#toc header{border-bottom:1px solid #b899643d;padding:7px 0}\n#toc strong{font:600 22px var(--serif);letter-spacing:.16em}\n#toc footer{border-top:1px solid #b899643d;color:var(--ochre);font-size:clamp(15px,4cqw,17px);padding:16px 0 10px;gap:12px}\n#toc footer button{flex:1;min-height:48px;letter-spacing:.08em}\n#toc footer svg{display:none}\n#toc footer button:focus-visible{outline-offset:2px}\n#toc small{display:block;text-align:center;font-size:13px;color:#d7be98;margin:4px auto}\n#choices{padding:10px 0}\n#choices button{width:100%;justify-content:flex-start;font-size:clamp(16px,4.55cqw,20px);height:clamp(44px,7cqh,60px)}\n#choices button[aria-current=true]{color:#ffdb9e}\n#choices button.done:after{content:\"已读\";color:#e0b98b;font-size:13px;margin-left:auto}\n#quitToc,#quitNote{font-size:28px;font-weight:300}\n#journal{inset:max(1%,var(--top)) 1.6% var(--bottom);color:#2f2116;background:var(--iv);display:flex;flex-direction:column;overflow:hidden}\n#journal:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:var(--paper) center/100% 100%;opacity:.76;mask-image:linear-gradient(to right,#000,transparent 5% 95%,#000),linear-gradient(#000,transparent 4% 96%,#000)}\n#journal header{padding:6px 8px 2px var(--pad);border-bottom:1px solid #b49b7c7a}\n#journal header strong{font:700 18px var(--serif);padding-left:10px;border-left:5px solid var(--red)}\n#journal button{color:var(--red)}\n#text{overflow:auto;flex:1;min-height:0;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;padding:0 var(--pad) 22px;line-break:strict;overflow-wrap:anywhere}\n#text figure{margin:0 calc(-1 * var(--pad));height:20cqh;background-size:cover;background-position:center 48%;mask-image:linear-gradient(black 74%,transparent)}\n#text small,#text aside b{display:block;color:#822a20;letter-spacing:.1em;font-size:14px}\n#text h1{font:700 clamp(23px,6.2cqw,27px)/1.42 var(--serif);margin:10px 0 22px;text-wrap:balance}\n#text p{margin:0 0 .55em;text-align:justify;line-height:1.85;font-size:var(--size,18px);text-indent:2em}\n#text aside{font-size:14px;line-height:1.65;margin:16px 0;color:#503923}\n#text button{margin:16px auto 0}\n#paperProgress{height:3px;background:var(--red)}\n#text .together{white-space:nowrap}\n@container (max-width:350px){\n  #toc footer{gap:9px}\n  #toc footer button{letter-spacing:.03em}\n}\n@media(max-height:675px){\n  #dateline,#inscription{top:calc(var(--top) + 42px)}\n  #transport button{font-size:14px;letter-spacing:0;gap:4px}\n  #caption{line-height:1.7;letter-spacing:0}\n  #cue span{top:calc(50% + 25px)}\n  #cue.hold span{top:auto}\n  #cue.hold{height:23%;margin-top:-11.5cqh}\n  #cue.hold{top:43%}\n  #cue.paperEdge{top:47%}\n}\n\n/* 复用启卷网页内嵌的纸纤维。总览「从头读」保留批准稿的完整原样。 */\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button){\n  position:relative;isolation:isolate;color:#faf2db;border:0;background:none;\n  font-family:var(--serif);font-weight:700;text-shadow:0 1px 1px #42220ec4;\n  filter:drop-shadow(0 2px 2px #160d0680);\n  transition:transform .19s cubic-bezier(.25,1.65,.52,1),filter .18s ease;\n}\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button)::before{\n  content:\"\";position:absolute;inset:var(--paper-pad,3px) 1px;z-index:-1;pointer-events:none;\n  background:radial-gradient(ellipse at 50% 50%,#a78562 0%,#ad8c64 37%,#ba9b71 74%,#ac865d),var(--paper) center/100% 100%;\n  background-blend-mode:multiply;\n  -webkit-mask:var(--paper) center/100% 100%;\n  mask:var(--paper) center/100% 100%;\n  box-shadow:inset 0 0 5px 1px #44250942;\n  filter:url(#deckle);\n}\n#app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):active,\n#steps:has(button:enabled:active){\n  transform:translateY(1px) scale(.95);filter:brightness(.84);transition-duration:.09s\n}\n#hotspots .begin:active{background:#1d10072e;clip-path:inset(12% 4%);border-radius:0}\n@media(hover:hover){\n  #app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):hover:not(:active){filter:brightness(1.12)}\n}\n#toc footer button{font-size:clamp(17px,4.7cqw,20px);--paper-pad:4px}\n#text button,#reading button,#problem button{width:clamp(134px,40cqw,190px);height:49px;letter-spacing:.09em;font-size:17px}\n#transport{gap:clamp(7px,2.2cqw,13px);--paper-pad:5px}\n#transport #pauseStory{flex:.85}\n#transport #openNote{flex:1.17}\n#transport #goNext,#steps{flex:1;min-width:88px}\n#steps button{flex:1}\n#steps button:disabled{opacity:.5}\n#transport svg{width:17px;flex-shrink:0}\n#transport #goNext svg{width:15px}\n@container (max-width:350px){\n  #transport{gap:6px}\n  #transport button{letter-spacing:0;gap:1px;font-size:14px}\n  #transport #openNote svg{width:15px}\n}\n@media(prefers-reduced-motion:reduce){\n  #app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button):active{transform:none}\n}\n/* 印面用同一套透明原稿，等比贴在题签右侧。短屏也按原画坐标对齐。 */\n.bookSeal,.catalogSeal{\n  position:absolute;display:block;pointer-events:none;user-select:none;\n  transform:translate(-50%,-50%) rotate(-3deg);\n  height:auto;aspect-ratio:1\n}\n.bookSeal{width:clamp(35px,10.5%,52px);left:16%;top:95%}\n.catalogSeal{width:clamp(30px,8.6%,47px);left:45.4%}\n.catalogSeal.waiting{visibility:hidden}\n#hotspots .chapter.stamped::after{\n  content:\"\";position:absolute;left:90%;width:31%;height:calc(var(--h)*.0708);\n  top:calc(50% + var(--row-offset)*max(0px,min(44px,var(--h)*.078) - var(--h)*.0708) - var(--h)*.0354)\n}\n@media(prefers-reduced-motion:no-preference){\n  .catalogSeal.impress{animation:stampIntoScroll .44s cubic-bezier(.2,.72,.27,1) both}\n  @keyframes stampIntoScroll{\n    0%{opacity:0;transform:translate(-50%,-58%) rotate(-8deg) scale(1.32)}\n    62%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(.96)}\n    100%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(1)}\n  }\n}\n\n/* 与篇章大印同色。小记号只占题名和箭头间的留白，不改变原画和热区。 */\n#hotspots .storyRead{\n  position:absolute;pointer-events:none;user-select:none;\n  top:50%;left:calc(50% + var(--read-offset));transform:translate(-50%,-50%);\n  display:grid;place-items:center;width:clamp(29px,var(--read-width),42px);\n  height:clamp(19px,calc(var(--read-width)*.59),24px);\n  font:600 clamp(12px,calc(var(--read-width)*.41),15px)/1 var(--serif);\n  letter-spacing:.04em;padding-left:.04em;white-space:nowrap;\n  color:#fff0ce;background:#a02a1c;border-radius:2px;\n  box-shadow:inset 0 0 0 1px #e39966,0 1px 3px #11060282;\n}\n\n",function(listen){
const musicBed=.39, musicOpen=.69
function storyLevel(lines,t){
  const id=lines[0].story
  if(id==='07'&&t>=12&&t<=26){
    const fade=Math.min(1,(t-12)/1.8,(26-t)/2)
    return musicBed*(1-.98*fade)
  }
  if(id==='06'&&t>=21&&t<=32)return musicBed-.21*Math.min(1,t-21,32-t)
  if(id==='05'&&t>=14&&t<=22)return musicBed*.82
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
async function masterVoice(input,voice){
  if(!voice.groups)return input
  const C=window.OfflineAudioContext||window.webkitOfflineAudioContext
  if(!C)return input
  const rate=input.sampleRate, offline=new C(1,input.length,rate)
  const bus=offline.createGain()
  let tail=bus
  for(const [type,f,q,db] of [['highpass',67,.72,0],['peaking',145,.95,3.6],['peaking',380,1,-1.6],['peaking',2550,.9,1.5]]){
    const eq=offline.createBiquadFilter()
    eq.type=type;eq.frequency.value=f;eq.Q.value=q;eq.gain.value=db
    tail.connect(eq);tail=eq
  }
  tail.connect(offline.destination)
  for(const g of voice.groups){
    const s=offline.createBufferSource(),fade=offline.createGain()
    const t=g.start+voice.delay,end=g.end+voice.delay
    s.buffer=input;s.playbackRate.value=1/1.04
    s.connect(fade).connect(bus)
    fade.gain.setValueAtTime(0,t)
    fade.gain.linearRampToValueAtTime(1,t+.009)
    fade.gain.setValueAtTime(1,end-.012)
    fade.gain.linearRampToValueAtTime(0,end)
    s.start(t,t+g.shift/1.04);s.stop(end)
  }
  for(const line of voice.lines.filter(l=>l.emphasis)){
    const a=voice.delay+line.onset,b=voice.delay+line.end
    bus.gain.setValueAtTime(1,a)
    bus.gain.linearRampToValueAtTime(1.18,a+.09)
    bus.gain.setValueAtTime(1.18,b-.09)
    bus.gain.linearRampToValueAtTime(1,b)
  }
  const result=await offline.startRendering(),x=result.getChannelData(0),orig=input.getChannelData(0)
  let ref=0,sum=0,env=0
  const coeff=1-Math.exp(-1/(rate*.055))
  for(let i=0;i<x.length;i++){
    env+=coeff*(x[i]*x[i]-env)
    x[i]*=Math.min(1.45,Math.pow(.011/(env+.00001),.155))
    sum+=x[i]*x[i];ref+=orig[i]*orig[i]
  }
  const k=1.24*Math.sqrt(ref/Math.max(sum,1e-9))
  for(let i=0;i<x.length;i++){
    const y=x[i]*k
    x[i]=Math.abs(y)<.54?y:Math.sign(y)*(.54+.16*Math.tanh((Math.abs(y)-.54)/.16))
  }
  return result
}





const reels=[{"ch":0,"id":"01","num":"壹","name":"龙街渡口佯渡金沙江","duration":32,"folio":"6","shots":[{"start":0,"end":6,"pic":"bend","zoom":[1,1.1],"focus":0.34,"change":0.52,"lines":["五月，红一军团来到金沙江边的龙街渡口。"]},{"start":6,"end":13,"pic":"carry","zoom":[1.17,1.03],"focus":0.29,"change":0.5205714285714286,"lines":["石花滩上，战士们公开搬运木料，","动手搭起了浮桥。"]},{"start":13,"end":19,"pic":"carry","zoom":[1.18,1],"focus":0.41,"change":0.3435666666666668,"lines":["他们要让对岸看见，","大队人马就要从这里渡江了。"]},{"start":19,"end":26,"pic":"bank","zoom":[1,1.16],"focus":0.13,"change":0.5858,"lines":["追兵赶到元谋时，红一军团已接到密令，","连夜撤离龙街渡。"]},{"start":26,"end":32,"pic":"river","zoom":[1.11,1],"focus":0.52,"change":0.3286666666666669,"lines":["他们赶往皎平渡，","掩护主力从那里渡过金沙江。"]}],"insert":{"at":10.05,"pic":"timber"},"tags":[[0,5.8,"1935 年 5 月 · 元谋"],[6,12.8,"石花滩"],[13,25.7,"龙街渡"],[26,32,"皎平渡"]],"action":{"kind":"water","label":"轻触倒影，提前入夜","shot":2},"effects":[[7.48,"wood"],[10.9,"wood",0.62],[20,"step"],[20.7,"step",0.72],[21.45,"step",0.46],[22.16,"step",0.28]],"voice":{"delay":0.04604166666666667,"groups":[{"start":0,"first":0.86,"end":6,"shift":0.10799999999999998},{"start":6,"first":6.62,"end":13,"shift":0.126},{"start":13,"first":13.62,"end":19,"shift":0.10799999999999998},{"start":19,"first":19.62,"end":26,"shift":0.126},{"start":26,"first":26.62,"end":32,"shift":0.10799999999999998}],"lines":[{"key":"01-01","text":"五月，红一军团来到金沙江边的龙街渡口。","at":0,"onset":0.7864,"end":4.7332,"emphasis":true},{"key":"01-02","text":"石花滩上，战士们公开搬运木料，","at":6,"onset":6.5188,"end":9.644,"emphasis":false},{"key":"01-03","text":"动手搭起了浮桥。","at":9.644,"onset":9.644,"end":11.3236,"emphasis":false},{"key":"01-04","text":"他们要让对岸看见，","at":13,"onset":13.5368,"end":15.0614,"emphasis":false},{"key":"01-05","text":"大队人马就要从这里渡江了。","at":15.0614,"onset":15.0614,"end":17.5065,"emphasis":true},{"key":"01-06","text":"追兵赶到元谋时，红一军团已接到密令，","at":19,"onset":19.5188,"end":23.1006,"emphasis":false},{"key":"01-07","text":"连夜撤离龙街渡。","at":23.1006,"onset":23.1006,"end":24.7479,"emphasis":true},{"key":"01-08","text":"他们赶往皎平渡，","at":26,"onset":26.5368,"end":27.972,"emphasis":false},{"key":"01-09","text":"掩护主力从那里渡过金沙江。","at":27.972,"onset":27.972,"end":30.6344,"emphasis":true}]},"bed":{"id":"river","voice":{"delay":0.04604166666666667}}},{"ch":0,"id":"02","num":"贰","name":"佯攻昆明","duration":29,"folio":"7","shots":[{"start":0,"end":7,"pic":"ridge","zoom":[1.23,1.02],"focus":0.94,"change":0.5826714285714286,"lines":["攻克嵩明县城后，红一军团接到命令，","要摆出进攻昆明的姿态。"]},{"start":7,"end":14,"pic":"ridge","zoom":[1.02,1.02],"focus":0.94,"change":0.4850571428571429,"lines":["白天，周边的山头布下警戒。","远远望去，大军正压向昆明。"]},{"start":14,"end":22,"pic":"march","zoom":[1.08,1],"focus":0.61,"change":0.6248499999999999,"lines":["夜里，右路队伍走过东村、西村、竹箐口，","进入寻甸，赶往丹桂村。"]},{"start":22,"end":29,"pic":"lane","zoom":[1.05,1.22],"focus":0.88,"change":0.4292000000000001,"lines":["滇军主力被牵在昆明周边。","赶往皎平渡的队伍，赢得了时间。"]}],"tags":[[0,6.8,"回到 4 月 30 日 · 东村"],[18.9988,21.9,"寻甸 · 丹桂村"]],"labels":[[16.785,17.325,18.165,18.9988,"东村","西村","竹箐口"]],"action":{"kind":"hold","label":"按住，停看白昼山景","shot":1},"effects":[[14.36,"step"],[15.03,"step"],[15.74,"step",0.8],[16.43,"step",0.63],[17.2,"step",0.42],[18.05,"step",0.3]],"voice":{"delay":0.04604166666666667,"groups":[{"start":0,"first":0.62,"end":7,"shift":0.126},{"start":7,"first":7.43,"end":14,"shift":0.126},{"start":14,"first":14.62,"end":22,"shift":0.144},{"start":22,"first":22.528,"end":29,"shift":0.126}],"lines":[{"key":"02-01","text":"攻克嵩明县城后，红一军团接到命令，","at":0,"onset":0.5188,"end":4.0787,"emphasis":false},{"key":"02-02","text":"要摆出进攻昆明的姿态。","at":4.0787,"onset":4.0787,"end":6.2669,"emphasis":true},{"key":"02-03","text":"白天，周边的山头布下警戒。","at":7,"onset":7.3212,"end":10.3954,"emphasis":false},{"key":"02-04","text":"远远望去，大军正压向昆明。","at":10.3954,"onset":10.3954,"end":13.6288,"emphasis":true},{"key":"02-05","text":"夜里，右路队伍走过东村、西村、竹箐口，","at":14,"onset":14.5008,"end":18.9988,"emphasis":false},{"key":"02-06","text":"进入寻甸，赶往丹桂村。","at":18.9988,"onset":18.9988,"end":21.4033,"emphasis":false},{"key":"02-07","text":"滇军主力被牵在昆明周边。","at":22,"onset":22.4231,"end":25.0044,"emphasis":false},{"key":"02-08","text":"赶往皎平渡的队伍，赢得了时间。","at":25.0044,"onset":25.0044,"end":27.9882,"emphasis":true}]},"bed":{"id":"wind","voice":{"delay":0.04604166666666667}}},{"ch":0,"id":"03","num":"叁","name":"丹桂村军委会议","duration":35,"folio":"8","shots":[{"start":0,"end":7,"pic":"yard","zoom":[1,1.15],"focus":0.5,"change":0.5421142857142857,"lines":["四月三十日，军委总部进驻丹桂村","何本恩家的四合院。"]},{"start":7,"end":14,"pic":"yard","zoom":[1.15,1.66],"focus":0.51,"change":0.6174428571428573,"lines":["当晚，毛泽东、周恩来、朱德、刘伯承，","在这里召开紧急会议。"]},{"start":14,"end":21,"pic":"table","zoom":[1.09,1],"focus":0.1,"change":0.5193857142857142,"lines":["会议任命刘伯承为渡江先遣司令，","明确皎平渡为核心渡江点。"]},{"start":21,"end":27,"pic":"lamp","zoom":[1.33,1],"focus":0.05,"change":0.4638666666666668,"lines":["会后，毛泽东提着马灯，","步行一公里，去了柯渡街。"]},{"start":27,"end":35,"pic":"lamp","zoom":[1,1.8],"focus":0.94,"change":0.39670000000000005,"lines":["他去看望四位老同志和伤病员，","叮嘱大家做好急行军渡江的准备。"]}],"tags":[[0,6.9,"1935 年 4 月 30 日"],[14,17.75,"渡江先遣司令 · 刘伯承"],[17.8,20.9,"皎平渡"],[25.4,35,"柯渡街"]],"labels":[[8.357,9.127,9.907,10.587,13.8,"毛泽东","周恩来","朱德","刘伯承"]],"effects":[[22.8,"insect"],[24.4,"insect"],[26.4,"step",0.55],[27.9,"insect",0.55]],"voice":{"delay":0.04604166666666667,"groups":[{"start":0,"first":0.62,"end":7,"shift":0.126},{"start":7,"first":7.62,"end":14,"shift":0.126},{"start":14,"first":14.62,"end":21,"shift":0.126},{"start":21,"first":21.62,"end":27,"shift":0.10799999999999998},{"start":27,"first":27.62,"end":35,"shift":0.144}],"lines":[{"key":"03-01","text":"四月三十日，军委总部进驻丹桂村","at":0,"onset":0.5188,"end":3.7948,"emphasis":false},{"key":"03-02","text":"何本恩家的四合院。","at":3.7948,"onset":3.7948,"end":5.4047,"emphasis":false},{"key":"03-03","text":"当晚，毛泽东、周恩来、朱德、刘伯承，","at":7,"onset":7.5188,"end":11.3221,"emphasis":false},{"key":"03-04","text":"在这里召开紧急会议。","at":11.3221,"onset":11.3221,"end":13.1525,"emphasis":true},{"key":"03-05","text":"会议任命刘伯承为渡江先遣司令，","at":14,"onset":14.5188,"end":17.6357,"emphasis":true},{"key":"03-06","text":"明确皎平渡为核心渡江点。","at":17.6357,"onset":17.6357,"end":20.3636,"emphasis":true},{"key":"03-07","text":"会后，毛泽东提着马灯，","at":21,"onset":21.5368,"end":23.7832,"emphasis":false},{"key":"03-08","text":"步行一公里，去了柯渡街。","at":23.7832,"onset":23.7832,"end":26.0067,"emphasis":false},{"key":"03-09","text":"他去看望四位老同志和伤病员，","at":27,"onset":27.5008,"end":30.1736,"emphasis":false},{"key":"03-10","text":"叮嘱大家做好急行军渡江的准备。","at":30.1736,"onset":30.1736,"end":33.2499,"emphasis":true}]},"bed":{"id":"night","voice":{"delay":0.04604166666666667}}},{"ch":0,"id":"04","num":"肆","name":"三元宫会议","duration":28,"folio":"9","shots":[{"start":0,"end":6,"pic":"paper","zoom":[1.32,1.05],"focus":0.18,"change":0.35431666666666667,"lines":["丹桂村会议前三天，","曲靖关下村，红军截获了一辆军车。"]},{"start":6,"end":12,"pic":"paper","zoom":[1.05,1],"focus":0.18,"change":0.5633666666666667,"lines":["车上有二十多份云南军事地图，","还有云南白药等物资。"]},{"start":12,"end":21,"pic":"wall","zoom":[1.07,1],"focus":0.6,"change":0.5593111111111111,"lines":["当晚，毛泽东、周恩来、朱德等人在三元宫开会，","决定西进北上，迅速抢渡金沙江。"]},{"start":21,"end":28,"pic":"palace","zoom":[1.055,1],"focus":0.54,"change":0.4540714285714285,"lines":["他们将向川西进发，建立苏区。","那一夜，三元宫的灯亮到天明。"]}],"tags":[[0,5.86,"再往前，4 月 27 日"],[12,20.85,"曲靖城西八公里"]],"action":{"kind":"paper","label":"横推纸边，或轻点展开","shot":1},"effects":[[0.35,"sheet"]],"voice":{"delay":0.04604166666666667,"groups":[{"start":0,"first":0.302,"end":6,"shift":0.10799999999999998},{"start":6,"first":6.62,"end":12,"shift":0.10799999999999998},{"start":12,"first":12.559,"end":21,"shift":0.16199999999999998},{"start":21,"first":21.171,"end":28,"shift":0.11099999999999938}],"lines":[{"key":"04-01","text":"丹桂村会议前三天，","at":0,"onset":0.2061,"end":2.1259,"emphasis":false},{"key":"04-02","text":"曲靖关下村，红军截获了一辆军车。","at":2.1259,"onset":2.1259,"end":5.7628,"emphasis":true},{"key":"04-03","text":"车上有二十多份云南军事地图，","at":6,"onset":6.5368,"end":9.3802,"emphasis":false},{"key":"04-04","text":"还有云南白药等物资。","at":9.3802,"onset":9.3802,"end":11.326,"emphasis":false},{"key":"04-05","text":"当晚，毛泽东、周恩来、朱德等人在三元宫开会，","at":12,"onset":12.4194,"end":17.0338,"emphasis":false},{"key":"04-06","text":"决定西进北上，迅速抢渡金沙江。","at":17.0338,"onset":17.0338,"end":20.5158,"emphasis":true},{"key":"04-07","text":"他们将向川西进发，建立苏区。","at":21,"onset":21.0668,"end":24.1785,"emphasis":true},{"key":"04-08","text":"那一夜，三元宫的灯亮到天明。","at":24.1785,"onset":24.1785,"end":27.7904,"emphasis":false}]},"bed":{"id":"night","voice":{"delay":0.04604166666666667}}},{"ch":1,"id":"05","num":"壹","name":"白酒坡阻击战","duration":30,"folio":"11","shots":[{"start":0,"end":7,"pic":"05A","zoom":[1.14,1],"focus":0.5,"change":0.3705671428571429,"lines":["通往元谋县城的路上，","红一军团二师六团三营留在了白酒坡。"]},{"start":7,"end":14,"pic":"05B","zoom":[1.03,1.04],"focus":0.65,"change":0.37480428571428576,"lines":["大部队在转移。","留在坡上的一个营，挡住了追来的滇军。"]},{"start":14,"end":22,"pic":"05A","zoom":[1.12,1.04],"focus":0.6,"change":0.3994062500000002,"lines":["战斗持续了六个多小时。","两名红军战士牺牲，四人负伤。"]},{"start":22,"end":30,"pic":"05C","zoom":[1.1,1],"focus":0.72,"change":0.4557712500000002,"lines":["直到完成任务，他们才连夜赶路，","去追赶正在转移渡江的大部队。"]}],"tags":[[0,6,"1935 年 5 月 3 日 · 元谋"]],"action":{"kind":"look","label":"轻触山路，望向远方","shot":1},"effects":[[9,"rumble"],[12,"rumble",0.6],[23,"step"],[23.7,"step",0.72],[24.5,"step",0.5],[25.4,"step",0.32]],"voice":{"delay":0,"lines":[{"text":"通往元谋县城的路上，","story":"05","at":0,"onset":0.47686,"end":2.1945,"source":[10.1,11.99],"role":"旁白"},{"text":"红一军团二师六团三营留在了白酒坡。","story":"05","at":2.59397,"onset":2.74598,"end":6.32783,"source":[12.07,15.77],"role":"旁白"},{"text":"大部队在转移。","story":"05","at":7,"onset":7.582,"end":8.95162,"source":[16.09,17.65],"role":"旁白"},{"text":"留在坡上的一个营，挡住了追来的滇军。","story":"05","at":9.62363,"onset":9.77562,"end":12.74371,"source":[18.16,21.28],"role":"旁白"},{"text":"战斗持续了六个多小时。","story":"05","at":14,"onset":14.582,"end":16.52325,"source":[21.68,23.82],"role":"旁白"},{"text":"两名红军战士牺牲，四人负伤。","story":"05","at":17.19525,"onset":17.34725,"end":20.08367,"source":[24.1,26.98],"role":"旁白"},{"text":"直到完成任务，他们才连夜赶路，","story":"05","at":22,"onset":22.582,"end":24.97417,"source":[27.35,29.86],"role":"旁白"},{"text":"去追赶正在转移渡江的大部队。","story":"05","at":25.64617,"onset":25.79817,"end":28.13679,"source":[29.88,32.36],"role":"旁白"}]},"bed":{"id":"wind","voice":{"delay":0.04604166666666667}}},{"ch":1,"id":"06","num":"贰","name":"虎头山大战","duration":40,"folio":"12","shots":[{"start":0,"end":7,"pic":"06A","zoom":[1.12,1],"focus":0.5,"change":0.4482942857142857,"lines":["宣威虎头山一带，天刚亮，","红二、六军团与滇军的战斗就打响了。"]},{"start":7,"end":15,"pic":"06B","zoom":[1.2,1],"focus":0.27,"change":0.4651687499999999,"lines":["红二、六军团共有一万七千余人。","交战之初，红军击溃了对方的先头部队。"]},{"start":15,"end":22,"pic":"06A","zoom":[1,1.09],"focus":0.5,"change":0.318522857142857,"lines":["随后，增援的队伍赶来。","对方的兵力增至三万人，战斗一直延续到天黑。"]},{"start":22,"end":31,"pic":"06A","zoom":[1.09,1],"focus":0.5,"change":0.44281555555555563,"lines":["三百多名红军指战员在这里牺牲。","红二军团十二团的钟子廷，也没能走下这座山。"]},{"start":31,"end":40,"pic":"06C","zoom":[1.08,1],"focus":0.73,"change":0.35940333333333363,"lines":["当夜，部队向东转移。","这场战斗，为后来抢渡金沙江争取了主动。"]}],"tags":[[0,6.9,"大坡山 · 3 月 23 日清晨"]],"labels":[[22,31,"钟子廷等三百多名红军指战员"]],"action":{"kind":"honor","shot":3,"label":"按住停看姓名"},"effects":[[1.6,"rumble"],[4.5,"rumble",0.7],[15.6,"rumble"],[16.9,"rumble",0.75],[19,"rumble",0.5],[32,"step",0.6],[32.8,"step",0.4],[33.6,"step",0.25]],"voice":{"delay":0,"lines":[{"text":"宣威虎头山一带，天刚亮，","story":"06","at":0,"onset":0.41252,"end":2.80908,"source":[32.91,35.48],"role":"旁白"},{"text":"红二、六军团与滇军的战斗就打响了。","story":"06","at":3.13806,"onset":3.29006,"end":6.42042,"source":[35.65,38.92],"role":"旁白"},{"text":"红二、六军团共有一万七千余人。","story":"06","at":7,"onset":7.582,"end":10.14883,"source":[39.34,42.07],"role":"旁白"},{"text":"交战之初，红军击溃了对方的先头部队。","story":"06","at":10.72135,"onset":10.87335,"end":14.04779,"source":[42.38,45.7],"role":"旁白"},{"text":"随后，增援的队伍赶来。","story":"06","at":15,"onset":15.21878,"end":17.10146,"source":[45.96,47.99],"role":"旁白"},{"text":"对方的兵力增至三万人，战斗一直延续到天黑。","story":"06","at":17.22966,"onset":17.37014,"end":21.69921,"source":[48.22,52.66],"role":"旁白"},{"text":"三百多名红军指战员在这里牺牲。","story":"06","at":22,"onset":22.582,"end":25.31829,"source":[53.05,55.96],"role":"旁白"},{"text":"红二军团十二团的钟子廷，也没能走下这座山。","story":"06","at":25.98534,"onset":26.13734,"end":29.83742,"source":[56.32,60.16],"role":"旁白"},{"text":"当夜，部队向东转移。","story":"06","at":31,"onset":31.582,"end":33.56263,"source":[60.64,62.79],"role":"旁白"},{"text":"这场战斗，为后来抢渡金沙江争取了主动。","story":"06","at":34.23463,"onset":34.38662,"end":37.95579,"source":[63.19,66.91],"role":"旁白"}]},"bed":{"id":"wind","voice":{"delay":0.04604166666666667}}},{"ch":1,"id":"07","num":"叁","name":"华竹河畔","duration":30,"folio":"13","shots":[{"start":0,"end":7,"pic":"07A","zoom":[1,1.08],"focus":0.5,"change":0.40292,"lines":["大部队连夜离开元谋。","两名战士迷了路，走到田坝时不幸被捕。"]},{"start":7,"end":14,"pic":"07B","zoom":[1,1.06],"focus":0.5,"change":0.4628542857142856,"lines":["敌人严刑逼问行军路线。","两个人始终没有吐露半句军情。"]},{"start":14,"end":18,"pic":"shore","zoom":[1.55,1.38],"focus":0.5,"change":0.37749999999999995,"lines":["“打倒国民党”","“红军万岁”"]},{"start":18,"end":24,"pic":"shore","zoom":[1.38,1],"focus":0.5,"change":0.52,"lines":["两名战士在华竹河大弯箐口的河滩上遇害。"]},{"start":24,"end":30,"pic":"shore","zoom":[1,1.08],"focus":0.5,"change":0.4976983333333334,"lines":["乡亲们记住了他们的事，","一代一代，讲到今天。"]}],"tags":[[0,6.6,"元谋 · 华竹帕地村"],[18,23.9,"大弯箐口"]],"action":{"kind":"closer","shot":1,"label":"轻触，走近两人"},"effects":[],"voice":{"delay":0,"lines":[{"text":"大部队连夜离开元谋。","story":"07","at":0,"onset":0.46919,"end":2.42937,"source":[67.38,69.51],"role":"旁白"},{"text":"两名战士迷了路，走到田坝时不幸被捕。","story":"07","at":2.82044,"onset":2.97244,"end":6.33887,"source":[69.74,73.21],"role":"旁白"},{"text":"敌人严刑逼问行军路线。","story":"07","at":7,"onset":7.582,"end":9.61692,"source":[73.58,75.79],"role":"旁白"},{"text":"两个人始终没有吐露半句军情。","story":"07","at":10.23998,"onset":10.39198,"end":12.93533,"source":[75.91,78.64],"role":"旁白"},{"text":"“打倒国民党”","story":"07","at":14,"onset":14.445,"end":15.42,"role":"两人同声","recording":"口号原件.mp3"},{"text":"“红军万岁”","story":"07","at":15.51,"onset":15.645,"end":16.86,"role":"两人同声","recording":"口号原件.mp3"},{"text":"两名战士在华竹河大弯箐口的河滩上遇害。","story":"07","at":18,"onset":18.512,"end":22.13312,"source":[80.92,84.64],"role":"旁白"},{"text":"乡亲们记住了他们的事，","story":"07","at":24,"onset":24.582,"end":26.44029,"source":[85,87.05],"role":"旁白"},{"text":"一代一代，讲到今天。","story":"07","at":26.98619,"onset":27.13819,"end":29.10708,"source":[87.19,89.31],"role":"旁白"}]},"bed":{"id":"river","voice":{"delay":0.04604166666666667}}},{"ch":1,"id":"08","num":"肆","name":"智取宣威城","duration":35,"folio":"14","shots":[{"start":0,"end":7,"pic":"gate","zoom":[1.03,1.14],"focus":0.5,"change":0.34028285714285716,"lines":["守城民团连夜弃城。","罗炳辉率领红九军团，没放一枪就进了宣威城。"]},{"start":7,"end":14,"pic":"08A-1","zoom":[1.58,1.32],"focus":0.05,"change":0.51389,"lines":["红军释放了被关押的贫苦百姓，","把囤积的粮食和火腿搬上街。"]},{"start":14,"end":21,"pic":"08A-1","zoom":[1.03,1.03],"focus":0.69,"change":0.3989899999999998,"lines":["起初，百姓不敢靠近。","战士们敲起锣，向街坊讲明红军的政策。"]},{"start":21,"end":27,"pic":"08C","zoom":[1.04,1.12],"focus":0.5,"change":0.46257666666666647,"lines":["粮食和宣威火腿，","分到了吃不饱饭的乡亲手里。"]},{"start":27,"end":35,"pic":"08D","zoom":[1.12,1],"focus":0.7,"change":0.4224312499999998,"lines":["当地青年徐文烈找到红军，","还带动三百多名宣威青年报名参加红军。"]}],"tags":[[0,6.7,"1935 年 4 月 27 日 · 宣威"]],"action":{"kind":"door","shot":2,"label":"向右推门，或轻点"},"effects":[[0.9,"step"],[1.6,"step",0.7],[2.3,"step",0.5],[8,"sheet"],[28,"step"],[28.7,"step",0.7],[29.4,"step",0.5]],"voice":{"delay":0,"lines":[{"text":"守城民团连夜弃城。","story":"08","at":0,"onset":0.27789,"end":2.20054,"source":[89.82,91.96],"role":"旁白"},{"text":"罗炳辉率领红九军团，没放一枪就进了宣威城。","story":"08","at":2.38198,"onset":2.53398,"end":6.61417,"source":[92.16,96.36],"role":"旁白"},{"text":"红军释放了被关押的贫苦百姓，","story":"08","at":7,"onset":7.582,"end":10.05383,"source":[96.74,99.31],"role":"旁白"},{"text":"把囤积的粮食和火腿搬上街。","story":"08","at":10.59723,"onset":10.74923,"end":13.11262,"source":[99.33,101.85],"role":"旁白"},{"text":"起初，百姓不敢靠近。","story":"08","at":14,"onset":14.52994,"end":16.33529,"source":[102.12,104.1],"role":"旁白"},{"text":"战士们敲起锣，向街坊讲明红军的政策。","story":"08","at":16.79293,"onset":16.94493,"end":20.25146,"source":[104.36,107.84],"role":"旁白"},{"text":"粮食和宣威火腿，","story":"08","at":21,"onset":21.582,"end":23.19637,"source":[108.15,109.9],"role":"旁白"},{"text":"分到了吃不饱饭的乡亲手里。","story":"08","at":23.77546,"onset":23.92746,"end":26.03321,"source":[109.92,112.09],"role":"旁白"},{"text":"当地青年徐文烈找到红军，","story":"08","at":27,"onset":27.582,"end":29.79567,"source":[112.47,114.82],"role":"旁白"},{"text":"还带动三百多名宣威青年报名参加红军。","story":"08","at":30.37945,"onset":30.53145,"end":34.02275,"source":[114.84,118.44],"role":"旁白"}]},"bed":{"id":"wind","voice":{"delay":0.04604166666666667}}}], urls={"bank":"media/50c8a8991f4cc3b18420db01.webp","bend":"media/8b9863a9d32b52e595247c23.webp","carry":"media/03d17f0df0880f8b87971e3a.webp","lamp":"media/fe0a5a8ecacab88dcdb12b29.webp","lane":"media/4f01337a1c52390cfdcc4f48.webp","march":"media/2922c3c815b9bf63d683b3b1.webp","palace":"media/2804625279818cda5261d155.webp","paper":"media/61f33c486fc824f40bddf299.webp","ridge":"media/c60a6a4263ae3ec9c0c58903.webp","river":"media/3633ad87e8350ce23d72ebed.webp","table":"media/fdaa5e0171fd91df44011a2a.webp","timber":"media/dab601b052b0cd7f16ff81e3.webp","wall":"media/66f27c7c0f62d0deb01c683b.webp","yard":"media/c1d140e618b747f385660428.webp","05A":"media/bf20b215e1474630886aa999.webp","05B":"media/587c9d072f446a1d745040d0.webp","05C":"media/c3a7bd685cb5b4fb3a9fd81c.webp","06A":"media/f5dbbf67d6c5b0a8c94ea36e.webp","06B":"media/4f49ad6b1387089bcaccc10a.webp","06C-1":"media/b54acd87673df9ce85aec94a.webp","06C":"media/919fd92ef622ee4acf0f2b7f.webp","07A":"media/c546421c7defe438d52f65ad.webp","07B":"media/ac27e3910d0785ea97fe727a.webp","08A-1":"media/df840fce227e250def08512a.webp","08B":"media/f51fa6f3651303577cd182b8.webp","08C":"media/51e00619f5b9b1642cbf9d4b.webp","08D":"media/c3557f151238ecdd3ba8e287.webp","gate":"media/09fd6cd425b26d34aaef4bf2.webp","shore":"media/2287d141dbc58a4afb36f4bc.webp","slope":"media/28a02ca53bf8e68fc2ca1c99.webp"};
const seals={"革命火种":{"word":"星火燎原","src":"media/cf88d8adf750a87ebf217db4.webp"},"纪律如铁":{"word":"秋毫无犯","src":"media/8d8b84c9d1f8aaaee8b0fbb2.webp"},"战略运筹":{"word":"运筹帷幄","src":"media/8ad060ba13618471b1409342.webp"},"本土英烈":{"word":"英魂长存","src":"media/fb13c6274f23f4199fde256e.webp"},"民族团结":{"word":"同心相与","src":"media/97c8dc1f6d844892896aaf98.webp"},"浴血奋战":{"word":"浴血山河","src":"media/89cec9a5ca34019f8875373e.webp"},"军民鱼水":{"word":"鱼水情深","src":"media/90e7111cfdc2bb91241176ce.webp"}};
const embeddedVoice={"intro":"media/20e03acd1a7a4c6f7b220f53.bin","wind":"media/011abb75d8c121a7d0a70e32.mp3","river":"media/f893a2b3fd3f9d4a7fa8702c.mp3","night":"media/44deef28547e0ae17698fb92.mp3","01":"media/f97d9418b54b4a1f1db0be27.mp3","02":"media/2ab8fd6883320bb73610b772.mp3","03":"media/e5da0ccc0c00c142d4bd8cf6.mp3","04":"media/2fd53d4d2ec45061f9ecf654.mp3","05":"media/1f4a0718d07c8ddc35a28240.bin","06":"media/08a64814b95e698db239d978.bin","07":"media/24b4c86eb70d5b2b47b6a424.bin","08":"media/1690dc884e9f8ab680d11497.bin"};
const openingLines=[{"text":"有人留下来，为大队人马争取时间。","story":"序幕","at":2.45,"onset":2.57997,"end":5.70979,"source":[0,3.16],"role":"旁白"},{"text":"有人没能走出这片山。","story":"序幕","at":5.95,"onset":6.20393,"end":7.87638,"source":[3.55,5.43],"role":"旁白"},{"text":"许多年后，乡亲们还记得他们经过的地方。","story":"序幕","at":8.38,"onset":8.6454,"end":12.12204,"source":[5.95,9.55],"role":"旁白"}];
// 一次性章内序幕，暖启动、进度恢复和直接选句均可随时中断。
const prelude=(()=>{
  const box=document.createElement('section')
  box.id='battleIntro';box.hidden=true
  box.innerHTML='<div class="land"></div><div class="land"></div><div class="land"></div><h1>浴血奋战<small>浴血山河，忠骨流芳</small></h1><p></p><button>跳过序幕　›</button>'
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
    }catch{if(token===job&&running)box.querySelector('small').textContent='浴血山河，忠骨流芳 · 静读'}
  }
  function stop(){
    if(!running)return
    running=false;cancelAnimationFrame(frame);silence();buffer=null
    for(const el of images)el.style.backgroundImage=''
    box.hidden=true;root.classList.remove('introducing')
    spots.inert=false;score.sync()
  }
  function render(now){
    if(!running)return
    if(page!=='book'||last!==1)return stop()
    if(!document.hidden)t+=Math.min(.12,Math.max(0,now-lastTick)/1000)
    lastTick=Math.max(lastTick,now)
    if(t>=14.95)return stop()
    const a=reduce.matches?.16:.82
    images.forEach((el,i)=>{
      el.style.opacity=i===0?1:ramp(t,[0,5.78,8.28][i],[0,5.78,8.28][i]+a)
      if(!reduce.matches)el.style.transform='scale('+(1.012+.004*t)+')'
    })
    box.style.opacity=1-ramp(t,12.75,12.75+a)
    headline.style.opacity=ramp(t,0,.65)*(1-ramp(t,2.62,3.62))
    const line=openingLines.find(l=>t>=l.onset-.1&&t<l.end+.07)
    if(copy.textContent!==(line?.text||''))copy.textContent=line?.text||''
    if(t>13.65){box.style.pointerEvents='none';spots.inert=false}
    frame=requestAnimationFrame(render)
  }
  function start(){
    if(seen||!embeddedVoice)return
    seen=running=true;t=0;lastTick=performance.now()
    images.forEach((im,i)=>im.style.backgroundImage='url("'+urls[['slope','shore','gate'][i]]+'")')
    box.hidden=false;spots.inert=true;root.classList.add('introducing')
    score.sync();sound();render(lastTick)
  }
  const headline=box.querySelector('h1')
  box.querySelector('button').onclick=stop
  listen(document,'visibilitychange',()=>{if(running){lastTick=performance.now();sound()}})
  return {start,stop,sound}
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
function required(reel,i){
  const set=new Set([reel.shots[i].pic])
  if(reel.insert&&reel.insert.at>=reel.shots[i].start&&reel.insert.at<reel.shots[i].end)set.add(reel.insert.pic)
  if(reel.action?.kind==='paper'&&reel.action.shot===i)set.add(reel.shots[i+1].pic)
  return [...set,...battleLayers(reel,i)]
}
function warm(reel,i){
  const names=reel.shots.slice(Math.max(0,i-1),i+2).map(s=>s.pic)
  if(reel.insert&&i<=2)names.push(reel.insert.pic)
  names.push(...battleLayers(reel,i),...battleLayers(reel,i+1))
  for(const k of cache.keys())if(!names.includes(k))cache.delete(k)
  for(const k of names)prepare(k,"low")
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
const bands={bend:.58,carry:.446,timber:.37,bank:.414,river:.61,ridge:.59,
  march:.31,lane:.51,yard:.67,table:.71,lamp:.71,paper:.68,palace:.60,wall:.73}
function foreground(img,key){
  if(near.has(img))return near.get(img)
  const split=bands[key],copy=document.createElement('canvas')
  copy.width=img.width;copy.height=img.height
  const b=copy.getContext('2d'),g=b.createLinearGradient(0,0,0,img.height)
  g.addColorStop(split-.045,'transparent');g.addColorStop(split,'black')
  b.drawImage(img,0,0);b.globalCompositeOperation='destination-in';b.fillStyle=g;b.fillRect(0,0,copy.width,copy.height)
  near.set(img,copy)
  return copy
}
const lights={
  lane:[[.84,.385]],yard:[[.49,.49],[.53,.62]],table:[[.19,.53],[.36,.64]],lamp:[[.15,.54],[.78,.43]],
  paper:[[.24,.235]],wall:[[.57,.398],[.85,.32]],palace:[[.36,.503],[.824,.51]]
}
// 水纹只沿河道前行。每束光到达岸边之前淡去，从另一端重新出现。
const stream={
  bend:[[.41,.45],[.68,.51],[.81,.59],[.48,.635]],carry:[[.49,.447],[.35,.46],[.79,.502],[.94,.535]],
  river:[[.49,.435],[.39,.47],[.77,.51],[.53,.586]],bank:[[.84,.46],[.55,.5],[.81,.54],[.92,.58]]
}
function water(path,clock,night){
  c.fillStyle=night?'#cbe5ff':'#ffe7a0'
  for(let k=0;k<115;k++){
    const f=(clock/(5.8+k%5)+k*.61803)%1
    const u=f*(path.length-1),j=Math.floor(u)
    const [a,b]=path[j],[x,y]=path[j+1]
    c.globalAlpha=(.28+.18*Math.sin(clock*3+k))*Math.sin(Math.PI*f)**2
    c.fillRect(mix(a,x,u-j)+.048*Math.sin(k*83),mix(b,y,u-j)+.006*Math.sin(k*23),.005+.023*f,.0007)
  }
  c.globalAlpha=1
}
function scenery(pic,scale,focus,yFocus,progress,clock,t){
  const img=cache.get(pic).img
  const w=Math.max(W,(H*.93)*img.width/img.height)*scale,h=w*img.height/img.width
  const x=(W-w)*focus,y=Math.min(0,H*.93-h)*yFocus
  c.save();c.translate(x,y);c.scale(w,h)
  const z=reduce.matches?0:.014*(progress-.5)
  c.drawImage(img,0,0,1,1)
  if(z){
    // 近景围绕地面接触区等比移动，人物与脚下石滩始终共用同一变换。
    c.drawImage(foreground(img,pic),-z*.5,-z*.55,1+z,1+z)
  }
  const night=pic==='bank'||pic==='river'
  if(!reduce.matches&&stream[pic])water(stream[pic],clock,night)
  if(lights[pic]){
    const pulse=reduce.matches?0:.043*Math.sin(clock*4.4)+.016*Math.sin(clock*7.3)
    for(const [lx,ly] of lights[pic])glow(lx,ly,.154,.104,'255,168,61',.16+pulse)
  }
  if(['bend','carry','bank','river','ridge','march','lane','palace'].includes(pic)&&!reduce.matches){
    for(let k=0;k<4;k++){
      const r=(clock/(23+k*4)+k*.27)%1
      glow(r*1.52-.26,.29+k*.027,.44,.025,'183,208,217',.083*Math.sin(Math.PI*r))
    }
  }
  if(pic==='bend')glow(.29,.51,.29,.12,'255,209,135',.23*progress)
  if(pic==='ridge'){
    const r=reduce.matches?.5:ramp(t,7,13.7)
    glow(.86-.53*r,.27+.25*r,.35,.16,'255,205,97',.27)
  }
  if(pic==='march'&&!reduce.matches)for(let k=0;k<12;k++){
    const f=(clock/2.4+k*.171)%1
    glow(.36+.16*Math.sin(k*9)+f*.08,.71-f*.074,.04,.016,'202,174,137',.095*Math.sin(f*Math.PI))
  }
  if(pic==='lamp'){
    const p=reduce.matches?1:ramp(t,21,27)
    glow(.3+.42*p,.69-.16*p,.21,.08,'255,172,81',.24)
  }
  if(pic==='palace'){
    const dawn=ramp(t,21.3,27.85),g=c.createLinearGradient(0,0,0,.5)
    g.addColorStop(0,'rgba(182,201,213,'+.59*dawn+')')
    g.addColorStop(.62,'rgba(228,218,194,'+.45*dawn+')')
    g.addColorStop(1,'transparent')
    c.fillStyle=g;c.fillRect(0,0,1,.5)
    glow(.64,.285,.56,.139,'255,224,170',.22*dawn)
  }
  c.restore()
}
function fold(progress,side){
  if(progress<=0)return
  const wall=reel.shots[reel.action.shot+1]
  if(reduce.matches){
    c.globalAlpha=progress;c.drawImage(cache.get(wall.pic).img,0,(H-W*1024/504)*.4,W,W*1024/504)
    c.globalAlpha=1;return
  }
  const lip=W*.123*Math.sin(Math.PI*progress),tilt=lip*.64
  const edge=W*(1-progress),left=side>0
  c.save()
  if(left){c.translate(W,0);c.scale(-1,1)}
  c.beginPath();c.moveTo(edge+tilt,0);c.lineTo(edge-tilt,H);c.lineTo(W,H);c.lineTo(W,0);c.closePath();c.clip()
  if(left){c.translate(W,0);c.scale(-1,1)}
  scenery(wall.pic,wall.zoom[0],wall.focus,.5,0,ambient,time)
  c.restore()
  if(lip<.1)return
  c.save()
  if(left){c.translate(W,0);c.scale(-1,1)}
  c.transform(1,0,-2*tilt/H,1,edge+tilt,0)
  const g=c.createLinearGradient(-lip,0,lip,0)
  for(const [p,col] of [[0,'#21190d00'],[.35,'#36231575'],[.36,'#91693f'],[.46,'#ffe1ad'],[.5,'#e0ba80'],[.51,'#1d120bc4'],[1,'#110e0800']])g.addColorStop(p,col)
  c.fillStyle=g;c.fillRect(-lip,0,lip*2,H);c.restore()
}
function draw(){
  if(!reel||!ready)return
  const s=reel.shots[index],p=ease((time-s.start)/(s.end-s.start))
  const insert=reel.insert&&s.start<reel.insert.at&&time>=reel.insert.at
  const pic=insert?reel.insert.pic:s.pic
  let scale=insert?mix(1.13,1,ramp(time,reel.insert.at,s.end)):mix(...s.zoom,p)
  if(reduce.matches)scale=pic==='lamp'&&index===4?1.68:1
  const identity=reel.ch?(reel.id==='06'&&index===3?'06A':s.pic+':'+index):pic
  if(painted!==identity){
    const wipe=!reduce.matches&&['carry','timber','march','bank'].includes(painted)
    if(painted)previousFrame={image:still(),at:ambient,duration:reduce.matches?.15:.75,wipe}
    painted=identity
  }
  c.fillStyle='#0b0907';c.fillRect(0,0,W,H)
  if(reel.ch)drawBattle(s,p)
  else scenery(pic,scale,insert?.35:s.focus,pic==='lamp'&&index===4?.42:.5,p,ambient,time)
  if(reel.action?.kind==='water'&&index===reel.action.shot){
    const dusk=Math.max(early==null?0:ramp(ambient,early,early+(reduce.matches?.15:1.25)),ramp(time,18.15,19))
    if(dusk>0){
      c.fillStyle='rgba(5,19,27,'+.67*dusk+')';c.fillRect(0,0,W,H)
      c.globalCompositeOperation='color';c.fillStyle='rgba(65,87,100,'+dusk+')';c.fillRect(0,0,W,H)
      c.globalCompositeOperation='source-over'
    }
  }
  if(reel.action?.kind==='paper'&&index===reel.action.shot)fold(paper.value,paper.side)
  if(previousFrame){
    const fade=ramp(ambient,previousFrame.at,previousFrame.at+previousFrame.duration)
    if(fade>=1)previousFrame=null
    else dissolve(previousFrame,fade)
  }
}

// 第二篇：每镜先准备会露出的背景，再绘制前景。人物始终是完整静帧。
function battleLayers(r,i){
  if(!r.ch)return []
  const extra={'05':{1:['05A']},'06':{4:['06C-1','06A']},'07':{1:['shore']},'08':{2:['08B'],3:['08A-1']}}
  return extra[r.id]?.[i]||[]
}
function battleStill(key,zoom=1,fx=.5,fy=.5,alpha=1){
  const img=cache.get(key).img
  const w=Math.max(W,H*.92*img.width/img.height)*zoom,h=w*img.height/img.width
  c.save();c.globalAlpha=alpha
  c.drawImage(img,(W-w)*fx,(H*.92-h)*fy,w,h)
  c.restore()
}
function mountainAir(p,opacity){
  if(reduce.matches)return
  for(let k=0;k<5;k++){
    const u=(ambient/21+k*.213)%1
    glow((u*1.8-.4)*W,(p+k*.019)*H,.51*W,.042*H,'197,196,186',opacity*Math.sin(Math.PI*u)**2)
  }
}
function doorLayer(open){
  const img=cache.get('08B').img
  const theta=open*1.41,span=W*.58,depth=Math.sin(theta)*.21
  const edge=W-span*Math.cos(theta)/(1-depth)
  const shade=c.createLinearGradient(edge-.17*W,0,edge,0)
  shade.addColorStop(0,'#10080400');shade.addColorStop(1,'#100804a8')
  c.fillStyle=shade;c.fillRect(edge-.17*W,0,.17*W,H)
  // 右侧铰链固定。逐列投影，门沿随透视变化，避免压扁街景。
  const cols=reduce.matches?1:64
  for(let k=0;k<cols;k++){
    const u=k/cols,v=(k+1)/cols
    const x=t=>W-span*Math.cos(theta)*t/(1-depth*t)
    const height=H/(1-depth*v)
    c.drawImage(img,70+img.width*.65*(1-v),0,img.width*.65/cols,img.height,x(v),.48*(H-height),x(u)-x(v)+.55,height)
  }
  glow(edge,H*.49,W*.045,H*.23,'243,172,74',.13*(1-open))
}
function drawBattle(s,p){
  const calm=reduce.matches,t=time,clock=ambient
  let z=calm?1:mix(...s.zoom,p)
  const tapped=early==null?0:ramp(clock,early,early+(calm?.13:.85))
  if(reel.id==='08'&&index===2)z=1.03
  if(reel.id==='07'&&index===1)z+=calm?0:.12*tapped
  if(reel.id==='07'&&index===2)z=calm?1.38:z
  battleStill(s.pic,z,s.focus,reel.id==='07'&&index===2?.58:.51)
  if(reel.id==='05'){
    if(index===1){
      const reveal=Math.max(tapped,ramp(t,10.3,13.8))
      battleStill('05A',1.05+(calm?0:.13*reveal),.76,.54,reveal)
      if(!calm){
        c.save();c.translate(-W*.15,H*(.59+.05*p));c.rotate(.09+.19*p)
        const g=c.createLinearGradient(0,-H*.07,0,H*.055)
        g.addColorStop(0,'#1f120900');g.addColorStop(.45,'#170d0759');g.addColorStop(1,'#1f120900')
        c.fillStyle=g;c.fillRect(0,-H*.07,W*1.35,H*.125);c.restore()
      }
      glow(W*(.35+.45*p),H*.53,W*.4,H*.21,'249,177,82',.12)
    }
    if(index<=2){
      c.fillStyle='rgba(22,22,42,'+(.47*ramp(t,12,21))+')';c.fillRect(0,0,W,H)
      mountainAir(.30,.05)
    }
  }
  if(reel.id==='06'){
    if(index===0)mountainAir(.33,.34*(1-p)+.06)
    if(index===2){
      c.fillStyle='rgba(51,32,26,'+(.48*p)+')';c.fillRect(0,0,W,H)
      mountainAir(.31,.32)
    }
    const dim=alpha=>{
      c.fillStyle='rgba(12,21,41,'+alpha+')';c.fillRect(0,0,W,H)
    }
    if(index===3)dim(.46+.21*p)
    if(index===4){
      battleStill('06C-1',z,s.focus,.51,ramp(t,33.2,34.7))
      const empty=ramp(t,37.8,39)
      battleStill('06A',z,s.focus,.51,empty);dim(.68*empty)
    }
  }
  if(reel.id==='07'){
    if(index===1)battleStill('shore',calm?1.38:1.55,.5,.58,ramp(t,12.7,13.96))
    if(index>=2){
      if(!calm){
        c.save();c.scale(W,H)
        water([[.62,.406],[.52,.47],[.48,.51],[.39,.56]],clock,false)
        c.restore()
      }
      glow(W*.51,H*.42,W*.64,H*.35,'246,183,100',.16*ramp(t,24,29))
    }
  }
  if(reel.id==='08'){
    if(index===2)doorLayer(calm?(paper.done?1:0):paper.value)
    if(index===3)battleStill('08A-1',1.13,.62,.4,ramp(t,25.3,26.7))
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
      const mix=await masterVoice(decoded,target.voice)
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
    for(const node of playbacks)node.stop(ctx.currentTime+.09)
    playbacks.clear()
  }
  function stopRoom(){
    if(!room)return
    room.controller.abort()
    if(room.source){
      fade(room.gain,0,.023)
      room.source.stop(ctx.currentTime+.14)
    }
    room=null
  }
  const decoded=new Map()
  async function environment(){
    const bed=reel.bed
    if(!bed||room?.bed===bed)return
    stopRoom()
    const state=room={bed,controller:new AbortController()}
    try{
      if(!decoded.has(bed.id)){
        const bytes=await narration.bytesFor(bed,state.controller.signal)
        if(room!==state)return
        const samples=await ctx.decodeAudioData(bytes)
        if(room!==state)return
        decoded.clear();decoded.set(bed.id,samples)
      }
      const node=state.source=ctx.createBufferSource(),g=state.gain=ctx.createGain()
      node.buffer=decoded.get(bed.id)
      node.loop=true;node.loopStart=bed.voice.delay;node.loopEnd=node.loopStart+30
      g.gain.value=0
      node.connect(g).connect(ctx.destination)
      node.onended=()=>{node.disconnect();g.disconnect()}
      node.start(0,node.loopStart+time%30)
      fade(g,.66,.14)
    }catch(e){if(room===state){room=null;console.warn('环境声暂不可用',bed.id)}}
  }
  function sync(){
    const enabled=!!ctx&&!quiet&&ctx.state==='running'
    live=enabled&&page==='story'&&!frozen()
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',(enabled?'关闭':'开启')+'旁白、配乐和环境音效')
    narration.sync()
    score.scene(modal==='journal'||((holding||paused)&&reel?.id==='06'&&index===3),reel&&ended(),narration.active)
    if(!buffer)return
    if(live){
      environment()
      fade(actions,.36)
    }else{
      fade(actions,0,.019)
      stop();stopRoom();if(page!=='story')decoded.clear()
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
    if(kind==='rumble'){burst(107,1.6,.44,1.3,.065);burst(61,2,.38,1.65,.09)}
    if(kind==='hinge'){burst(330,9,.105,.59,.11);burst(178,5,.13,.72,.08)}
    if(kind==='gong'){
      burst(855,1,.18,.15)
      for(const freq of [253,389,582,927,1298,1870]){
        const n=ctx.createOscillator(),e=ctx.createGain(),now=ctx.currentTime
        n.frequency.setValueAtTime(freq*1.026,now);n.frequency.exponentialRampToValueAtTime(freq,now+.21)
        e.gain.setValueAtTime(0,now);e.gain.linearRampToValueAtTime(.058/(1+freq/850),now+.009)
        e.gain.exponentialRampToValueAtTime(.0001,now+1.7)
        n.connect(e).connect(actions);playbacks.add(n);n.onended=()=>{playbacks.delete(n);n.disconnect();e.disconnect()}
        n.start();n.stop(now+1.75)
      }
    }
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
    if(reel.id==='08'&&index===2&&b>=reel.voice.lines[5].onset+.42&&paper.value>.69&&!paper.gong){
      paper.gong=true;effect('gong')
    }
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
  state.time=time;state.early=early!=null;state.paper=paper.done;state.scroll=scroll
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
  const visible=!(reel.id==='07'&&time>=12.7)&&!!act&&ready&&index===act.shot&&!paused&&!seeking&&early==null&&!paper.done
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
  const groups=/(指战员|白酒坡|虎头山|钟子廷|华竹河|大弯箐口|罗炳辉|徐文烈|龙街渡口|龙街渡|皎平渡|红一军团|石花滩|战士们|金沙江|丹桂村|竹箐口|三元宫|柯渡街|何本恩|毛泽东|周恩来|朱德|刘伯承|董必武|林伯渠|徐特立|谢觉哉|渡江先遣司令|云南白药|四月三十日|1935年4月\d+日)/g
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
function settle(value){
  cue.classList.remove('dragging')
  paper.since=ambient;paper.from=paper.value;paper.goal=value;paper.done=value===1
  if(value)sounds.effect(reel.action.kind==='door'?'hinge':'sheet')
  hint()
}
function updateFold(){
  if(reel.action?.kind==='door'&&index===reel.action.shot){
    if(gesture?.kind==='door')return
    if(time>=reel.voice.lines[5].onset-.4&&!paper.done)settle(1)
  }
  if(gesture?.kind==='paper'||paper.goal===paper.value)return
  const duration=reduce.matches?.14:paper.done?.78:.41
  paper.value=mix(paper.from,paper.goal,ramp(ambient,paper.since,paper.since+duration))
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
  sounds.advance(before,time)
  if(!atEnd&&ended()){narration.sync();score.scene(false,true);record();complete()}
  if(!ended()&&time>=reel.shots[index].end){
    cancelGesture()
    load(reel.shots.findIndex(s=>time<s.end));return
  }
  updateFold()
  if(!atEnd)titles()
  draw()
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
  reel=next;panel.dataset.story=reel.id;panel.setAttribute('aria-label',chapters[reel.ch]);$('toc').querySelector('strong').textContent=chapters[reel.ch];$('toc').querySelector('small').textContent=reel.ch?'Jason Chen · 旁白与口号':'ElevenLabs 试音 · 插画含占位场景';paused=false;holding=false;ready=false;ambient=0;previousFrame=null
  const pos=book[reel.id]||{}
  time=replay?0:Math.max(0,Math.min(Number(pos.time)||0,reel.duration))
  scroll=pos.scroll||0;early=!replay&&pos.early?-2:null;resetPaper()
  if(!replay&&pos.paper){paper.value=paper.goal=1;paper.done=true}
  if(!restoring&&!replay)push(replace)
  remember(id)
  // 直达版没有启卷按钮，第一次点故事即为开声手势。已选择静音或刷新恢复时不触发。
  if(!embeddedVoice&&!restoring&&!active&&!ctx)mute(false)
  score.scene(false,ended())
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
  if(!ready||paused||modal||cue.hidden)return
  switch(reel.action.kind){
    case 'look': case 'closer': early=ambient;break
    case 'door': settle(1);break
    case 'honor': paused=!paused;run();break
    case 'water': early=ambient;sounds.effect('pool');break
    case 'paper': settle(1);break
    case 'hold': holding=!holding;run();break
  }
  hint()
}
function cancelGesture(){
  if(gesture?.kind==='paper'||gesture?.kind==='door')settle(0)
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
    ended()?(last?'上滑进入《'+chapters[(reel.ch??0)+1]+'》':'上滑进入《'+reels[+reel.id].name+'》'):'上滑下一句 · 下滑上一句'
}
function beginSeek(){
  if(seeking)return
  seeking={time,early,paper:{...paper},instantUntil,current:-1}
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
  if(modal||!e.isPrimary){cancelGesture();return}
  if(e.button!==0||!ready||returning||e.target.closest('#problem'))return
  const action=cue.contains(e.target)
  if(!action&&e.target.closest('button'))return
  const kind=bar.contains(e.target)?'track':action?reel.action.kind:'stage'
  gesture={pointer:e.pointerId,x:e.clientX,y:e.clientY,kind,downAt:performance.now(),max:0,start:lineAt(time),wasEnd:ended()}
  // 始终由舞台持有指针。选句过程中旧触点可能会隐藏。
  panel.setPointerCapture(e.pointerId)
  if(kind==='hold'||kind==='honor'){holding=true;run()}
})
function moveGesture(g,e){
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  g.max=Math.max(g.max,Math.hypot(dx,dy))
  if(!g.axis&&g.max>=10){
    if(Math.abs(dy)>Math.abs(dx)*1.22)g.axis='y'
    else if(Math.abs(dx)>Math.abs(dy)*1.22)g.axis='x'
  }
  if(g.axis==='y'){
    vertical(g,-dy)
  }else if(g.axis==='x'&&g.kind==='track'){
    beginSeek();previewLine(onTrack(e.clientX))
  }else if(g.axis==='x'&&g.kind==='door'){
    cue.classList.add('dragging')
    paper.value=clamp(dx/(W*.45))
  }else if(g.axis==='x'&&g.kind==='paper'){
    cue.classList.add('dragging')
    paper.side=dx>0?1:-1
    paper.value=clamp(Math.abs(dx)/(W*.78))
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
  if(g.kind==='track'&&g.max<10){
    beginSeek();previewLine(onTrack(e.clientX))
  }
  if(seeking){finishSeek(false);return}
  if(g.kind==='honor'){
    holding=false
    if(g.max<10&&performance.now()-g.downAt<300)paused=true
    run()
  }
  if(g.kind==='door')settle(g.max<10||paper.value>=.355?1:0)
  if(['look','closer'].includes(g.kind)&&g.max<10)activate()
  if(g.kind==='hold'){holding=false;run()}
  if(g.kind==='water'&&g.max<10)activate()
  if(g.kind==='paper')settle(g.max<10||paper.value>=.84?1:0)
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
const annotations={
  '05':['配图说明','1937 年平型关照片并非白酒坡战斗现场。'],
  '07':['配图说明','1948 年图集不作事发现场。'],
  '08':['配图说明','原图摄于 1938 年，并非此次入城现场。'],
  '01':['配图说明','原图为通用资料。'],
  '02':['配图说明','原图标注贵州、1934 年底，并非东村现场。'],
  '04':['校注','首段疑句按底本保留，待核。原配图为 1937 年资料照，并非此次会议现场。']
}
const hero=['carry','ridge','yard','palace','05B','06A','shore','08C']
function note(){
  const data=stories[+reel.id-1]
  text.replaceChildren()
  function put(tag,str){
    const el=document.createElement(tag);el.textContent=str;text.append(el);return el
  }
  const pic=put('figure','')
  pic.style.backgroundImage='url("'+urls[hero[+reel.id-1]]+'")'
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
return {scheduleBed,prelude,wind:()=>narration.bytesFor(reels.find(r=>r.bed.id==="wind").bed,new AbortController().signal),enter,restore,exit,swipe,mark,decorate,readEnd}


});