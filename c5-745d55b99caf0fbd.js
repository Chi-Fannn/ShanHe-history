Object.assign(stories,{"15":{"name":"墙壁上不灭的红军标语，播撒革命火种","body":["红军途经元谋各村寨的时候，战士们拿起木炭、土颜料，在民居墙面、土墙上写下数十条宣传标语，“不当挨饿挨打的白军，大家当红军去！”“组织抗捐军，反对苛捐杂税！”“不替卖国贼军阀打仗，当红军打日本去！”等标语流传至今。","当时，红军停留时间很短，没有机会和百姓长时间宣讲道理，就用墙上的文字把抗日救国、反抗苛捐杂税的革命主张留在了元谋村寨。很多当地彝族、汉族百姓路过土墙，一遍遍读着标语，革命的火种悄悄埋在了元谋的土地上。","如今龙街、江边红军标语旧址已经作为省级文物保护单位被完整保护下来。"],"notes":[["原文出处","云南省文物考古研究所《“元谋红军长征革命遗迹”龙街村、江边村红军标语文物迁移保护工程》"]]},"16":{"name":"宣威街头墙壁上不灭的长征标语，播撒革命火种","body":["红九军团、红二六军团先后两次途经宣威，虽然停留时间短暂，但战士们走到哪里就把革命宣传做到哪里。战士们用木炭、锅底黑灰、土颜料，在民房土墙、庙墙之上写下大量标语：“打富济贫”“不交租，不还债”“欢迎各族群众参加红军”等标语。在落水灰硐、倘塘等地的墙面上，不少标语留存至今。","红军在街上向百姓讲演，向彝族、汉族穷苦群众宣传抗日救国的道理。最开始村民一见到队伍就往山里躲藏，看到墙上的标语、亲眼看见红军公平买卖、不拿群众财物之后，越来越多村民愿意走出家门听红军讲话。这些写在土墙上的文字，把革命的火种留在了宣威大地，让当地百姓第一次了解了共产党和红军的主张。"],"notes":[["原文出处","云南网孙寅翔（责任编辑），记者：张雯、谭雅竹、蒋琼波、夏方海《【记者再走长征路】红军长征在宣威触摸那段血与火的历史》"],["校注","PDF 正文题为“宣威街头上不灭的长征标语，播撒革命火种”，目录题名多“墙壁”二字。"]]},"17":{"name":"龙王庙书写土地革命标语，播撒革命火种","body":["1935年4月30日，红一军团一部从嵩明县城出发，行军途经东村龙王庙。战士们看到当地农民长期遭受地主压迫剥削，就在龙王庙厢房山墙上，从右至左写下楷书大字标语：农民起来实行土地革命。整幅标语长5.1米，宽0.7米，每个字约40宽50厘米。","红军没有留下落款，只用朴素的文字向山区百姓宣传打土豪、分田地的革命主张，随后部队便匆匆赶路，继续向寻甸方向前进。此后八十多年里，东村村民一代代自发守护这面墙壁，防止风雨侵蚀损毁，这条标语至今保存完好。"],"notes":[["原文出处","昆明市委党史研究室官网《嵩明县龙王庙红军标语》"]]},"18":{"name":"天主堂墙壁留下不朽红军标语，点亮山村信仰火种","body":["1936年4月26日中午，红六军团行至三百户营村，队伍在村内的法式天主教堂（今五联小学原址）短暂休整。战士们找来红土泥浆，把捆扎好的扫帚当作笔，在教堂外墙上写下两条革命标语：一条是“拥护共产党”，另一条是“反对蒋介石法西斯蒂的教育，学生团结起来，打到卖国贼蒋介石！”起初村民听信国民党的谣言，全都躲进山林不敢露面，后来悄悄回村看到墙上的大字，才第一次直观了解到红军的革命主张。","这条标语历经近90年风雨留存至今，被列为市级文保单位，一代代村民自发守护墙面，叮嘱孩童不得随意触碰，成为村子里最鲜活的长征印记。"],"notes":[["原文出处","人民网云南频道《行进中国|墙头红字，心头明灯》徐前、祝鸿伟"]]}})
register(4,"<section id=\"strategy\" aria-label=\"革命火种\" hidden>\n  <div id=\"stage\" aria-hidden=\"true\">\n    <canvas id=\"view\"></canvas>\n    <div id=\"shade\"></div>\n    <div id=\"inscription\"></div>\n  </div>\n  <div id=\"scene-ui\">\n    <header>\n      <button id=\"contents\" aria-label=\"故事目录\" aria-expanded=\"false\" aria-controls=\"toc\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 10h20 M4 18h15\"/></svg></button>\n      <span id=\"position\"></span>\n      <button id=\"foley\" aria-label=\"开启环境声\" aria-pressed=\"false\"><svg viewBox=\"0 0 28 28\"><path d=\"M4 11h5l6-5v16l-6-5H4z\"/><path class=\"on\" d=\"M19 10q4 4 0 8m3-11q7 7 0 14\"/><path class=\"off\" d=\"m19 11 6 6m0-6-6 6\"/></svg></button>\n    </header>\n    <div id=\"dateline\"></div>\n    <div id=\"caption\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n    <div id=\"verse\" hidden><small>释文</small><span></span></div>\n    <div id=\"measure\" hidden><span>长 5.1 米</span></div>\n    <div id=\"pathRail\" hidden><i></i></div>\n    <button id=\"cue\" hidden></button>\n    <div id=\"readingTools\" hidden><button id=\"autoRead\">自动看完</button><button id=\"skipRead\">跳过互动</button></div>\n    <div id=\"seekBar\" tabindex=\"0\" role=\"slider\" aria-label=\"按句选读\" aria-valuemin=\"1\" aria-orientation=\"horizontal\">\n      <div class=\"seekInfo\"><span id=\"guide\"></span><span id=\"ordinal\"></span></div>\n      <div id=\"timeline\"><i></i><span id=\"ticks\"></span><b></b></div>\n    </div>\n    <div id=\"transport\">\n      <button id=\"pauseStory\" aria-label=\"暂停\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\" stroke-width=\"2.8\"/></svg></button>\n      <button id=\"openNote\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6C10 4 6 4 2 4v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v14\"/></svg>查看原文</button>\n      <div id=\"steps\">\n        <button id=\"prevLine\" aria-label=\"上一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 9l7 7 7-7\"/></svg></button>\n        <button id=\"nextLine\" aria-label=\"下一句\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 15l7-7 7 7\"/></svg></button>\n      </div>\n      <button id=\"goNext\" hidden><span></span><svg viewBox=\"0 0 24 24\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></button>\n    </div>\n    <div id=\"problem\" role=\"status\" hidden><span></span><button>重新加载</button></div>\n  </div>\n<div id=\"veil\" hidden></div>\n  <section id=\"slip\" role=\"dialog\" aria-modal=\"true\" aria-label=\"宣威标语释文\" hidden>\n    <small>宣威　·　标语释文</small><p></p><p></p>\n    <button id=\"closeSlip\">收起</button>\n  </section>\n  <nav id=\"toc\"  role=\"dialog\" aria-label=\"故事目录\" aria-modal=\"true\" hidden>\n    <header><strong>革命火种</strong><button id=\"quitToc\" aria-label=\"关闭目录\">×</button></header>\n    <div id=\"choices\"></div>\n    <small>演绎插画 · 互动审阅</small>\n    <footer>\n      <button id=\"toBook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0 0 4h12M5 5v15M9 3v15m3-11h4m-4 4h3\"/></svg>篇章封面</button>\n      <button id=\"toMap\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 17 9 6l4 6 3-4 6 9M5 20h14M7 10l2 1 2-1\"/><circle cx=\"16\" cy=\"4\" r=\"1.6\"/></svg>山河长卷</button>\n    </footer>\n  </nav>\n  <section id=\"journal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"历史手记\" hidden>\n    <header><strong>历史手记</strong><div><button id=\"minus\" aria-label=\"缩小字号\">字−</button><button id=\"plus\" aria-label=\"放大字号\">字＋</button><button id=\"quitNote\" aria-label=\"关闭手记\">×</button></div></header>\n    <article id=\"text\" tabindex=\"0\"></article>\n    <div id=\"paperProgress\"></div>\n  </section>\n</section>\n\n<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;pointer-events:none\">\n  <defs>\n    <!-- 仅作用于按钮底纸，文字和按区保持平直。 -->\n    <filter id=\"deckle\" x=\"-6%\" y=\"-15%\" width=\"112%\" height=\"130%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".23 .34\" numOctaves=\"3\" seed=\"27\" result=\"grain\"/>\n      <feDisplacementMap in=\"SourceGraphic\" in2=\"grain\" scale=\"5\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"paperEdge\"/>\n      <feColorMatrix in=\"grain\" type=\"saturate\" values=\"0\" result=\"mono\"/>\n      <feComposite in=\"mono\" in2=\"paperEdge\" operator=\"arithmetic\" k2=\".16\" k3=\"1\" k4=\"-.076\" result=\"tooth\"/>\n      <feComposite in=\"tooth\" in2=\"paperEdge\" operator=\"in\"/>\n    </filter>\n  </defs>\n</svg>\n\n","\n*{box-sizing:border-box} [hidden]{display:none!important}\n:root{--paper:url(\"media/a7a6de4bc3af642f9a45b4eb.webp\");--gold:#f0cb8a;--ivory:#fff4db;--sans:\"Noto Sans SC\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;--serif:\"Noto Serif SC\",\"Songti SC\",serif}\nhtml,body{margin:0;height:100%;background:#080c0b;color:var(--ivory);font-family:var(--sans);overscroll-behavior:none}\nbody{display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#414033,#0d1514 48%,#060908)}\nbutton{appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border:none;background:none;font:inherit;display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;cursor:pointer;color:inherit;padding:0;transition:transform .19s ease,filter .2s ease}\nbutton:active,.pressed{transform:translateY(1px) scale(.95);filter:brightness(.79);transition-duration:.085s}\nbutton:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media(hover:hover){button:hover{filter:brightness(1.17)}}\nsvg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n#app{width:min(100vw,max(320px,53vh));height:100vh;height:100dvh;min-height:0;position:relative;isolation:isolate;overflow:hidden;container-type:size;touch-action:pinch-zoom;box-shadow:0 0 75px #0007;background:#0d100e}\n@media(max-aspect-ratio:7/10){#app{width:100vw}}\n@media(min-width:660px){#app{width:min(100vw,46.16dvh);min-width:min(330px,100vw)}}\n@media(max-height:490px) and (orientation:landscape){#app{width:46.16dvh;min-width:0}}\n.scene,.layer,#scene,#front,#navArt,.shot{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n#scene{background:linear-gradient(#0b1315,#222923 39%,#10100c 52%,#110f0b)}\n.fallback{position:absolute;inset:0;background:linear-gradient(13deg,#100f0b 52%,#8d6d3b 52.13%,#36362a 52.4%,transparent 65%);opacity:.64}\n/* 完整合成图按原比例居中，所有图层共用同一画幅。 */\n#app{--cw:min(100cqw,46.153846cqh);--ch:min(100cqh,216.666667cqw)}\n#front{isolation:isolate;pointer-events:auto;inset:0;margin:auto;width:var(--cw);height:var(--ch)}\n#scene{overflow:hidden}\n.edges{position:absolute;inset:0;margin:auto;width:100cqw;height:100cqh;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);pointer-events:none}\n#front>.edges{z-index:-1}\n#art{position:absolute;inset:0}\n.vista{position:absolute;left:50%;top:var(--mid,40%);width:100cqw;height:auto;transform:translate(-50%,-40%);pointer-events:none;mask-image:linear-gradient(transparent var(--a),black var(--b) var(--c),transparent var(--d))}\n#empty{width:114%;height:auto;left:-7%;mask-image:linear-gradient(transparent,black 5% 74%,transparent 85%)}\n#people{clip-path:polygon(0 7%,100% 7%,100% 51%,70% 47%,0 45%);mask-image:linear-gradient(102deg,black var(--at,-22%),transparent calc(var(--at,-22%) + 18%)),linear-gradient(transparent 7%,black 12%),linear-gradient(192deg,black 44.8%,transparent 46.5%);mask-composite:intersect}\n#people,#letter,#ink2{opacity:0}\n/* 硬裁切先排除画内图标和 1394px 以下的印字。遮罩只负责柔边和显现。 */\n#letter,#ink2{clip-path:polygon(0 46%,100% 46%,100% 75%,0 75%);mask-image:linear-gradient(transparent 46%,black 48.1% 74.15%,transparent 75%),linear-gradient(105deg,#000 var(--flow,-30%),transparent calc(var(--flow,-30%) + 20%));mask-composite:intersect}\n#letter{clip-path:polygon(0 46%,77% 46%,68% 57%,58% 60%,42% 61.5%,0 65%)}\n#ink2{clip-path:polygon(0 65%,42% 61.5%,58% 60%,68% 57%,77% 46%,100% 46%,100% 75%,0 75%)}\n#art.ready #letter{clip-path:inset(46% 0 25%)}\n#art.ready #ink2{visibility:hidden}\n#app.finished #haze{visibility:hidden}\n#night{background:linear-gradient(#040d10cc,#08131699 22%,#050f0f50 37%,#060b0b3d 42%,#090d0de6 60%,#0e0f0cee 95%);opacity:1}\n#sun{background:radial-gradient(ellipse 26% 10% at 35% 21%,#ffc47366,transparent);mix-blend-mode:screen;opacity:0}\n#haze{position:absolute;left:0;top:20%;width:100%;height:27%;opacity:.45;pointer-events:none}\n#gate,#wait,#error{position:absolute;inset:51% 0 auto;display:flex;align-items:center;flex-direction:column;text-align:center}\n#gate{inset:53.2% 0 auto;animation:enter .48s ease-out both}\n@keyframes enter{from{opacity:0}to{opacity:1}}\n.kicker{font:600 clamp(16px,4.8cqw,26px) var(--serif);letter-spacing:.25em;display:flex;gap:3.7cqw;align-items:center;justify-content:center;padding-left:.25em;color:#ebd1a6}\n.kicker:before,.kicker:after{content:\"\";height:1px;width:11cqw;background:linear-gradient(90deg,transparent,#d6b176)}\n.kicker:after{transform:scaleX(-1)}\n#go{margin-top:5.4cqh;height:clamp(52px,7.1cqh,82px);width:55cqw;font-size:clamp(18px,5.4cqw,30px);font-weight:600;gap:3cqw;letter-spacing:.16em;padding-left:.15em}\n.paper{position:relative;isolation:isolate;color:#fff7e3;text-shadow:0 1px 2px #35200c88;filter:drop-shadow(0 2px 3px #0006)}\n.paper:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(#89725a,#6f533b),var(--paper) center/100% 100%;background-blend-mode:multiply;mask:var(--paper) center/100% 100%;box-shadow:inset 0 -2px 4px #170f0855}\n#go svg{width:1.25em;height:1.25em}\n#silent{margin-top:1.85cqh;gap:9px;letter-spacing:.12em;color:#ebdeca;font-size:clamp(14px,4cqw,23px);min-width:40cqw}\n#silent svg{width:1.18em;height:1.18em}\n#wait{inset:59% 0 auto;gap:22px;font:500 clamp(14px,4.2cqw,21px) var(--serif);color:#ead5ad;letter-spacing:.23em}\n#wait:before{content:\"\";width:36%;height:2px;background:linear-gradient(90deg,transparent,#dfaf5e,transparent);animation:breathe 1.5s ease-in-out infinite alternate}\n@keyframes breathe{from{opacity:.55}to{opacity:1}}\n#error{gap:20px}#retry{width:165px}\n#gate .foot{position:absolute;top:36.6cqh;font-size:clamp(11.5px,3.32cqw,17px);letter-spacing:.17em;color:#c7ab82;white-space:nowrap}\n#gate .foot em{font-style:normal;margin:0 .5em}\n#controls{position:absolute;top:max(1.1cqh,env(safe-area-inset-top));left:1.7%;right:1.7%;z-index:4;display:flex;justify-content:space-between;align-items:center}\n#controls button{width:max(12cqw,44px);height:max(12cqw,44px)}\n#controls button:active{transform:none;filter:brightness(.75)}\n#controls button:active svg{transform:scale(.95)}\n#controls svg{width:clamp(20px,6cqw,30px);height:auto;filter:drop-shadow(0 1px 2px #090b0b)}\n#controls .off,#controls .on{display:none}\n#sound[aria-pressed=true] .on,#sound[aria-pressed=false] .off{display:block}\n#mast{opacity:0}\n#advance{position:absolute;left:17%;width:66%;bottom:0;height:8%}\n#resume{position:absolute;bottom:0;width:100%;display:flex;gap:4cqw;justify-content:center;font-size:clamp(14px,4cqw,22px);background:linear-gradient(transparent,#100f0c 18%);padding-bottom:clamp(0px,calc(var(--ch)*.08 - 44px),8px)}\n/* 定格使用原画图标，保留触摸与键盘按钮。静音另加斜线。 */\n#app.finished #controls:not(.back){width:var(--cw);left:50%;right:auto;transform:translateX(-50%);top:calc(50% - var(--ch)*.451);height:0}\n#app.finished #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153));position:relative}\n#app.finished #controls:not(.back) svg{visibility:hidden}\n#app.finished #controls:not(.back) #sound[aria-pressed=false]:after{content:\"\";width:calc(var(--cw)*.075);height:2px;background:#fff4db;transform:rotate(45deg);position:absolute;box-shadow:0 1px 2px #111}\n#resume button{width:36cqw;letter-spacing:.09em;height:calc(var(--ch)*.06)}#resume .muted:before{background:linear-gradient(#4f493d,#39362c),var(--paper) center/cover;background-blend-mode:multiply}\n#pages,.folio{position:absolute;inset:0;overflow:hidden;background:#0c0e0c}\n#pages{animation:enter .32s both}\n/* 按区随原画缩放。江谷晨光 941×1672，篇章保留独立画幅。 */\n#app{--safe-top:env(safe-area-inset-top,0px);--safe-bottom:env(safe-area-inset-bottom,0px)}\n.frame,#controls.back{\n --pad:max(0px,calc(var(--safe-top) - 2cqh));\n --foot:max(0px,calc(var(--safe-bottom) - 3cqh));\n --available:calc(100cqh - var(--pad) - var(--foot));\n --h:min(var(--available),216.666667cqw);--w:calc(var(--h)*.46153846);\n --shift:calc((var(--pad) - var(--foot))*.5)\n}\n.catalog .frame,#app.inCatalog #controls.back{--shift:0px;--w:min(106cqw,56.2799cqh);--h:min(188.3443cqw,100cqh)}\n.frame{position:absolute;left:calc((100% - var(--w))/2);top:calc((100% - var(--h))/2 + var(--shift));width:var(--w);height:var(--h)}\n#controls.back{width:100%;left:50%;right:auto;transform:translateX(-50%);height:0;top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.4583 + var(--shift)))}\n#controls.back button:not(#chapterName){width:max(44px,15cqw)}\n.painting{position:absolute;inset:0;pointer-events:none}\n.catalog{background:linear-gradient(#1b1c19,#141411)}\n.catalog .painting:before,.catalog .painting:after{content:\"\";position:absolute;left:0;width:100%;height:100%;transform:scaleY(-1);background:var(--landscape) center/100% 100%;pointer-events:none}\n.catalog .painting:before{bottom:calc(100% - 2px);mask-image:linear-gradient(black,transparent 4.1%)}\n.catalog .painting:after{top:calc(100% - 2px);mask-image:linear-gradient(transparent 94.6%,black)}\n\n\n.bleed{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}\n.folio{isolation:isolate}\n.directory{position:absolute;left:50%;top:0;width:100cqw;height:100%;transform:translateX(-50%);pointer-events:none}\n#app.inCatalog #controls.back{top:max(calc(var(--safe-top) + max(22px,6cqw)),calc(50% - var(--h)*.448))}\n#controls.back svg{stroke-width:1.15}\n#controls.back #sound svg{width:clamp(20px,6.3cqw,32px)}\n.incoming{pointer-events:none;will-change:transform,opacity}\n.incoming .frame{will-change:transform}\n#hotspots{position:absolute;inset:0}\n#hotspots button{position:absolute;transform:translate(-50%,-50%);border-radius:6px}\n#hotspots button:active{background:radial-gradient(ellipse,#f6d77f36,transparent 72%)}\n@media(hover:hover){#hotspots button:hover{background:radial-gradient(ellipse,#f6d77f22,transparent 72%)}}\n#hotspots .chapter{width:39%;height:7%;min-height:min(44px,7.8%);border-radius:0}\n#hotspots .chapter:active,#hotspots .row:active{background:linear-gradient(90deg,transparent,#e7b56326 25%,#e7b56314 76%,transparent)}\n#hotspots button:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n#hotspots .begin{width:38%;height:6%}\n#hotspots .row{width:min(84cqw,100%);min-height:0}\n#hotspots .next{width:40%;height:min(9%,max(44px,6%));min-height:0}\n#controls .home{display:none}#controls.back .home{display:block}#controls.back .menu{display:none}\n#chapterName{font-size:clamp(13px,3.8cqw,20px);letter-spacing:.1em;color:var(--gold)}\n#chapterName:empty{display:none}\n#article{background:#f7edd8;color:#30271e;position:absolute;inset:1.5% 1%;z-index:6;display:flex;flex-direction:column;box-shadow:0 0 40px #0008;animation:enter .22s ease-out}\n#article header{padding:5px 14px 4px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ab8b5d}\n#article strong{font:700 17px var(--serif);letter-spacing:1px}\n#article strong:before{content:\"\";border-left:6px solid #962f21;margin-right:10px}\n#article button{color:#86321c}\n#reading{overflow:auto;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;flex:1;padding:18px 20px 32px;line-break:strict}\n#reading h1{font:800 24px/1.48 var(--serif);text-align:center;margin:10px 0 22px;text-wrap:balance}\n#reading small{display:block;text-align:center;font-size:14px;color:#893022;letter-spacing:2px}\n#reading p{font-size:18px;line-height:1.85;text-indent:2em;margin:0 0 .55em;text-align:justify}\n#reading aside{font-size:14px;line-height:1.65;margin-top:18px;color:#554535}#reading b{color:#8f3823;display:block;margin-bottom:4px}\n#reading button{margin:24px auto 0}\n@media(max-height:690px){#gate .foot{top:38.5cqh}#go{margin-top:3.6cqh}}\n@media(max-height:490px) and (orientation:landscape){#gate .foot{display:none}#go{font-size:14px;height:38px;width:75cqw}#silent{font-size:12px;margin:0}#resume button{width:42%;font-size:12px}.kicker{font-size:12px}#controls{top:0}#controls button{height:33px;min-height:33px}#controls svg{width:16px}#controls #chapterName{font-size:10px}#hotspots button{min-height:22px}#reading{padding:12px}#reading p{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n.expanded .shot{mask-image:linear-gradient(90deg,transparent,#000 7% 93%,transparent),linear-gradient(#000 20%,transparent 27% 54%,#000 61%);mask-composite:intersect}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5){\n #front{width:100%;height:100%}\n #art{top:auto;height:216.666667cqw}\n #app.finished #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.finished #controls:not(.back) svg{visibility:visible}\n #app.finished #controls:not(.back) #sound:after{display:none}\n #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)}\n #app.finished #mast{mask-image:linear-gradient(transparent 6.8%,black 9.5%)!important}\n}\n/* 两端仍使用 v02 原入口与原定格。中途保留顶栏真实点击区。 */\n#dawn {pointer-events:none; opacity:0}\n#gate[inert]{pointer-events:none;animation:none}\n#app.dawning #controls:not(.back) {\n  width:var(--cw);left:50%;right:auto;transform:translateX(-50%);\n  top:calc(50% - var(--ch)*.451);height:0;color:#fff4db\n}\n#app.dawning #controls:not(.back) button:not(#chapterName){width:max(44px,calc(var(--cw)*.153))}\n#app.dawning #controls:not(.back) svg{stroke-width:1.18;width:calc(var(--cw)*.064)}\n#app.dawning #controls:not(.back) #menu svg{width:calc(var(--cw)*.061)}\n@container (min-aspect-ratio: 47/100) and (max-aspect-ratio: 3/5) {\n #app.dawning #controls:not(.back){width:96%;top:max(24px,calc(env(safe-area-inset-top) + 22px))}\n #app.dawning #controls:not(.back) svg,#app.dawning #controls:not(.back) #menu svg{width:clamp(20px,6cqw,30px);stroke-width:1.65}\n}\n#battleIntro{position:absolute;inset:0;z-index:3;overflow:hidden;background:#130d09;color:#f3ebdd;text-align:center}\n#battleIntro .land{position:absolute;inset:0;background-size:cover;background-position:center}\n#battleIntro h1{position:absolute;top:19%;width:100%;font:700 12cqw var(--serif);letter-spacing:.1em;text-shadow:0 4px 18px #120904}\n#battleIntro small{display:block;margin-top:1em;font:400 4.4cqw var(--serif);color:#f0ca8e}\n#battleIntro p{position:absolute;bottom:13%;padding:12px 7%;width:100%;font:400 clamp(17px,4.8cqw,19px)/1.8 var(--sans);background:#0b0907;box-shadow:0 0 26px 24px #0b0907}\n#battleIntro p:empty{display:none}\n#battleIntro button{position:absolute;right:5%;bottom:max(4%,env(safe-area-inset-bottom));color:#ecd0a1;min-height:44px;font:15px var(--sans);padding:0 12px}\n#battleIntro h1{top:12%;padding:12px 0;background:#160f0b;box-shadow:0 0 28px 20px #160f0b;margin:0}\n#battleIntro small{margin-top:.5em}\n\n#battleIntro h1{background:transparent;box-shadow:none;isolation:isolate}\n#battleIntro h1:before{content:\"\";position:absolute;inset:-30px -15%;background:linear-gradient(transparent,#130e09 18% 82%,transparent);z-index:-1;mask-image:radial-gradient(ellipse at center,black 61%,transparent 91%)}\n@keyframes scoreTurn{to{transform:rotate(360deg)}}\n@media(prefers-reduced-motion:no-preference){\n #sound svg{animation:scoreTurn 18s linear infinite paused}\n #app.music-playing #sound svg{animation-play-state:running}\n}\n\n\n\n\n\n#strategy {\n  --ink:#0b0907;--iv:#f3ebdd;--ochre:#e3bd85;--red:#982d21;\n  --bottom:max(6px,var(--safe-bottom));--top:max(10px,var(--safe-top));\n  --pad:clamp(20px,5.8cqw,24px);\n  position:absolute;inset:0;z-index:8;isolation:isolate;overflow:hidden;color:var(--iv);\n  font:400 16px/1.6 \"Source Han Sans SC\",\"思源黑体\",var(--sans);touch-action:pinch-zoom;\n}\n#strategy button{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}\n#strategy button:disabled{opacity:.5;cursor:default}\n#strategy svg{stroke-width:1.4}\n#stage,#view,#shade,#scene-ui,#veil{position:absolute;inset:0;width:100%;height:100%}\n#stage{pointer-events:none}\n#scene-ui{isolation:isolate}\n#shade{\n  background:linear-gradient(to bottom,var(--ink) 0,rgba(11,9,7,.93) calc(var(--top) + 36px),transparent 21%,transparent 68%,var(--ink) 89%);\n}\n#strategy header,#transport,#toc footer,#journal header div{display:flex;justify-content:space-between;align-items:center}\n#scene-ui>header{position:absolute;z-index:1;top:var(--top);left:3%;right:3%;text-align:center}\n#dateline,#inscription{pointer-events:none}\n#contents svg,#foley svg{width:25px;height:25px}\n#position{font:600 clamp(16px,4.55cqw,20px)/1.4 var(--serif);letter-spacing:.08em}\n#position b,#choices b{color:var(--ochre);font:500 .92em var(--sans);border-right:1px solid #c8a06aa8;padding-right:.7em;margin-right:.7em}\n#foley[aria-pressed=false] .on,#foley[aria-pressed=true] .off{display:none}\n#dateline,#inscription{position:absolute;left:0;right:0;text-align:center;color:#f4d4a1;letter-spacing:.12em;font-size:clamp(14px,3.95cqw,18px)}\n#dateline{top:calc(var(--top) + 49px)}\n#dateline:not(:empty),#inscription:not(:empty){isolation:isolate;padding:4px 0}\n#dateline:not(:empty):before,#inscription:not(:empty):before{\n  content:\"\";position:absolute;inset:-18px -12% -37px;z-index:-1;\n  background:linear-gradient(var(--ink) 0 57%,#0b0907bb 68%,transparent);\n  mask-image:radial-gradient(ellipse 66% 98% at 50% 10%,black 60%,transparent);\n}\n#inscription{top:calc(var(--top) + 55px);font-family:var(--serif);display:flex;justify-content:center;gap:4cqw;letter-spacing:.07em}\n#inscription span{transition:opacity .48s}\n#caption{\n  position:absolute;inset:auto 0 calc(var(--bottom) + clamp(94px,12cqh,118px));min-height:3.55em;\n  padding:0 var(--pad);display:flex;align-items:center;line-height:1.76;letter-spacing:.035em;\n  font-size:clamp(17px,4.8cqw,19px);line-break:strict;overflow-wrap:anywhere;text-wrap:pretty;\n  text-indent:2em;background:var(--ink);box-shadow:0 36px var(--ink),0 -12px var(--ink),0 -19px 19px 6px var(--ink);\n}\n#caption.continuation{text-indent:0}\n#caption>span{width:100%;text-wrap:balance}\n#caption .together{white-space:nowrap}\n#transport{position:absolute;bottom:var(--bottom);left:var(--pad);right:var(--pad);height:50px;color:var(--ochre)}\n#transport button{font-size:15px;letter-spacing:.04em;gap:3px}\n#openNote svg{width:19px}\n#pauseStory svg{width:19px}\n#steps{display:flex;position:relative}\n#steps:after{content:\"\";position:absolute;left:50%;top:14px;bottom:14px;width:1px;background:#fbe0ae80}\n#steps svg{width:20px}\n#steps button:disabled{opacity:.32}\n#goNext svg{width:17px;stroke-width:1.8}\n#seekBar{position:absolute;left:var(--pad);right:var(--pad);bottom:calc(var(--bottom) + 50px);height:44px;color:#cfb48b;\n  cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\n#seekBar:focus-visible{outline:1px solid var(--ochre);outline-offset:3px}\n.seekInfo{display:flex;justify-content:space-between;align-items:center;line-height:22px;letter-spacing:.04em;font-size:14px}\n#ordinal{font-variant-numeric:tabular-nums;color:#cfbfa9;white-space:nowrap}\n#timeline{position:relative;height:2px;top:8px;background:#c8a06a55}\n#timeline i,#paperProgress{display:block;height:100%;background:#c8a06a;transform-origin:left}\n#timeline b,#ticks em{position:absolute;left:var(--x);top:50%;background:#c8a06a;transform:translate(-50%,-50%) rotate(45deg)}\n#ticks em{width:4px;height:4px}\n#timeline b{width:8px;height:8px;background:#f9dca5;box-shadow:0 0 0 2px var(--ink),0 0 9px #e1aa5c80;transition:width .15s,height .15s}\n.selecting #timeline b{width:12px;height:12px}\n.selecting #ordinal,.atEnd #guide{color:#ffdb9e}\n.selecting #inscription span{transition:none}\n#cue{\n  position:absolute;top:52%;width:118px;height:84px;left:73%;margin:-42px 0 0 -59px;touch-action:none!important;\n  user-select:none;-webkit-user-select:none;color:#ffe0a2;font-size:14px;letter-spacing:.05em;\n}\n#cue:before,#cue:after{content:\"\";position:absolute;box-shadow:0 0 7px #513716;border:1px solid currentColor}\n#cue:before{width:9px;height:9px;transform:rotate(45deg);background:#ffebb7}\n#cue:after{width:30px;height:30px;border-radius:50%;animation:waterRing 2.6s ease-out infinite}\n@keyframes waterRing{0%{opacity:.15;transform:scale(.45)}28%{opacity:1}100%{opacity:0;transform:scale(1.68)}}\n#cue span{\n  position:absolute;top:calc(50% + 34px);right:5%;white-space:nowrap;background:#0b0907;\n  padding:3px 9px;box-shadow:0 0 17px 11px #0b0907;line-height:1.45\n}\n#cue.dragging{opacity:0}\n#cue.hold{left:50%;top:45%;width:78%;height:31%;margin:-15.5cqh 0 0 -39%}\n#cue.hold span{right:auto;top:auto;bottom:0}\n#cue.hold:before{background:none;width:6px;height:15px;border-width:0 2px;transform:none}\n#cue.hold:after{animation:none;width:39px;height:39px}\n#cue.paperEdge{width:122px;height:94px;top:49%;left:76%;margin:-47px 0 0 -61px;cursor:ew-resize}\n#cue.paperEdge:before{background:none;transform:rotate(45deg);border-width:0 0 2px 2px;width:12px;height:12px}\n#cue.paperEdge:after{animation:none;width:38px;height:38px;background:#33230f91;z-index:-1}\n#cue.paperEdge{isolation:isolate}\n#cue:active{transform:none;filter:none}\n#problem{position:absolute;top:36%;left:0;right:0;text-align:center;background:var(--ink);padding:15px;box-shadow:0 0 21px 15px var(--ink)}\n#problem button{margin:10px auto 0;color:var(--ochre)}\n#veil{background:#05040296}\n#toc,#journal{position:absolute;border-radius:3px;box-shadow:0 12px 48px #000a}\n#toc{\n  top:var(--top);left:3%;right:3%;max-height:calc(100% - var(--top) - var(--bottom));overflow:auto;\n  background:linear-gradient(#1f211e,#100e0b);padding:5px 5% 10px;outline:1px solid #b899645e;outline-offset:-6px\n}\n#toc header{border-bottom:1px solid #b899643d;padding:7px 0}\n#toc strong{font:600 22px var(--serif);letter-spacing:.16em}\n#toc footer{border-top:1px solid #b899643d;color:var(--ochre);font-size:clamp(15px,4cqw,17px);padding:16px 0 10px;gap:12px}\n#toc footer button{flex:1;min-height:48px;letter-spacing:.08em}\n#toc footer svg{display:none}\n#toc footer button:focus-visible{outline-offset:2px}\n#toc small{display:block;text-align:center;font-size:13px;color:#d7be98;margin:4px auto}\n#choices{padding:10px 0}\n#choices button{width:100%;justify-content:flex-start;font-size:clamp(16px,4.55cqw,20px);height:clamp(44px,7cqh,60px)}\n#choices button[aria-current=true]{color:#ffdb9e}\n#choices button.done:after{content:\"已读\";color:#e0b98b;font-size:13px;margin-left:auto}\n#quitToc,#quitNote{font-size:28px;font-weight:300}\n#journal{inset:max(1%,var(--top)) 1.6% var(--bottom);color:#2f2116;background:var(--iv);display:flex;flex-direction:column;overflow:hidden}\n#journal:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:var(--paper) center/100% 100%;opacity:.76;mask-image:linear-gradient(to right,#000,transparent 5% 95%,#000),linear-gradient(#000,transparent 4% 96%,#000)}\n#journal header{padding:6px 8px 2px var(--pad);border-bottom:1px solid #b49b7c7a}\n#journal header strong{font:700 18px var(--serif);padding-left:10px;border-left:5px solid var(--red)}\n#journal button{color:var(--red)}\n#text{overflow:auto;flex:1;min-height:0;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;padding:0 var(--pad) 22px;line-break:strict;overflow-wrap:anywhere}\n#text figure{margin:0 calc(-1 * var(--pad));height:20cqh;background-size:cover;background-position:center 48%;mask-image:linear-gradient(black 74%,transparent)}\n#text small,#text aside b{display:block;color:#822a20;letter-spacing:.1em;font-size:14px}\n#text h1{font:700 clamp(23px,6.2cqw,27px)/1.42 var(--serif);margin:10px 0 22px;text-wrap:balance}\n#text p{margin:0 0 .55em;text-align:justify;line-height:1.85;font-size:var(--size,18px);text-indent:2em}\n#text aside{font-size:14px;line-height:1.65;margin:16px 0;color:#503923}\n#text button{margin:16px auto 0}\n#paperProgress{height:3px;background:var(--red)}\n#text .together{white-space:nowrap}\n@container (max-width:350px){\n  #toc footer{gap:9px}\n  #toc footer button{letter-spacing:.03em}\n}\n@media(max-height:675px){\n  #dateline,#inscription{top:calc(var(--top) + 42px)}\n  #transport button{font-size:14px;letter-spacing:0;gap:4px}\n  #caption{line-height:1.7;letter-spacing:0}\n  #cue span{top:calc(50% + 25px)}\n  #cue.hold span{top:auto}\n  #cue.hold{height:23%;margin-top:-11.5cqh}\n  #cue.hold{top:43%}\n  #cue.paperEdge{top:47%}\n}\n\n/* 复用启卷网页内嵌的纸纤维。总览「从头读」保留批准稿的完整原样。 */\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button){\n  position:relative;isolation:isolate;color:#faf2db;border:0;background:none;\n  font-family:var(--serif);font-weight:700;text-shadow:0 1px 1px #42220ec4;\n  filter:drop-shadow(0 2px 2px #160d0680);\n  transition:transform .19s cubic-bezier(.25,1.65,.52,1),filter .18s ease;\n}\n#app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button)::before{\n  content:\"\";position:absolute;inset:var(--paper-pad,3px) 1px;z-index:-1;pointer-events:none;\n  background:radial-gradient(ellipse at 50% 50%,#a78562 0%,#ad8c64 37%,#ba9b71 74%,#ac865d),var(--paper) center/100% 100%;\n  background-blend-mode:multiply;\n  -webkit-mask:var(--paper) center/100% 100%;\n  mask:var(--paper) center/100% 100%;\n  box-shadow:inset 0 0 5px 1px #44250942;\n  filter:url(#deckle);\n}\n#app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):active,\n#steps:has(button:enabled:active){\n  transform:translateY(1px) scale(.95);filter:brightness(.84);transition-duration:.09s\n}\n#hotspots .begin:active{background:#1d10072e;clip-path:inset(12% 4%);border-radius:0}\n@media(hover:hover){\n  #app :is(.paper,#toc footer button,#transport>button,#problem button,#text button,#reading button):hover:not(:active){filter:brightness(1.12)}\n}\n#toc footer button{font-size:clamp(17px,4.7cqw,20px);--paper-pad:4px}\n#text button,#reading button,#problem button{width:clamp(134px,40cqw,190px);height:49px;letter-spacing:.09em;font-size:17px}\n#transport{gap:clamp(7px,2.2cqw,13px);--paper-pad:5px}\n#transport #pauseStory{flex:.85}\n#transport #openNote{flex:1.17}\n#transport #goNext,#steps{flex:1;min-width:88px}\n#steps button{flex:1}\n#steps button:disabled{opacity:.5}\n#transport svg{width:17px;flex-shrink:0}\n#transport #goNext svg{width:15px}\n@container (max-width:350px){\n  #transport{gap:6px}\n  #transport button{letter-spacing:0;gap:1px;font-size:14px}\n  #transport #openNote svg{width:15px}\n}\n@media(prefers-reduced-motion:reduce){\n  #app :is(.paper,#toc footer button,#transport>button,#steps,#problem button,#text button,#reading button):active{transform:none}\n}\n/* 印面用同一套透明原稿，等比贴在题签右侧。短屏也按原画坐标对齐。 */\n.bookSeal,.catalogSeal{\n  position:absolute;display:block;pointer-events:none;user-select:none;\n  transform:translate(-50%,-50%) rotate(-3deg);\n  height:auto;aspect-ratio:1\n}\n.bookSeal{width:clamp(35px,10.5%,52px);left:16%;top:95%}\n.catalogSeal{width:clamp(30px,8.6%,47px);left:45.4%}\n.catalogSeal.waiting{visibility:hidden}\n#hotspots .chapter.stamped::after{\n  content:\"\";position:absolute;left:90%;width:31%;height:calc(var(--h)*.0708);\n  top:calc(50% + var(--row-offset)*max(0px,min(44px,var(--h)*.078) - var(--h)*.0708) - var(--h)*.0354)\n}\n@media(prefers-reduced-motion:no-preference){\n  .catalogSeal.impress{animation:stampIntoScroll .44s cubic-bezier(.2,.72,.27,1) both}\n  @keyframes stampIntoScroll{\n    0%{opacity:0;transform:translate(-50%,-58%) rotate(-8deg) scale(1.32)}\n    62%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(.96)}\n    100%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(1)}\n  }\n}\n\n/* 与篇章大印同色。小记号只占题名和箭头间的留白，不改变原画和热区。 */\n#hotspots .storyRead{\n  position:absolute;pointer-events:none;user-select:none;\n  top:50%;left:calc(50% + var(--read-offset));transform:translate(-50%,-50%);\n  display:grid;place-items:center;width:clamp(29px,var(--read-width),42px);\n  height:clamp(19px,calc(var(--read-width)*.59),24px);\n  font:600 clamp(12px,calc(var(--read-width)*.41),15px)/1 var(--serif);\n  letter-spacing:.04em;padding-left:.04em;white-space:nowrap;\n  color:#fff0ce;background:#a02a1c;border-radius:2px;\n  box-shadow:inset 0 0 0 1px #e39966,0 1px 3px #11060282;\n}\n#strategy [hidden]{display:none!important}\n#strategy{--spot:82%;--base:calc(var(--bottom) + clamp(94px,12cqh,118px));--slideY:48%}\n#strategy #caption{user-select:text;-webkit-user-select:text;background:var(--ink);box-shadow:0 52px var(--ink),0 -13px var(--ink),0 -24px 24px 5px var(--ink)}\n#strategy .together{white-space:nowrap}\n#strategy #dateline:not(:empty):before{mask-image:none;background:linear-gradient(#0b0907 63%,transparent)}\n#strategy #position{letter-spacing:.035em}\n#strategy #shade{background:linear-gradient(#0b0907 0,rgba(11,9,7,.93) calc(var(--top) + 31px),transparent 21%,transparent 56%,#0b0907 87%)}\n#battleIntro .land{will-change:transform,opacity}\n#battleIntro button{background:#0b0907;box-shadow:0 0 18px 10px #0b0907}\n#verse,#measure,#pathRail,#cue,#readingTools{position:absolute}\n#verse{left:0;right:0;bottom:calc(var(--base) + 100px);color:#f4ddae;text-align:center;z-index:1;isolation:isolate;pointer-events:none;line-height:1.65}\n#verse:before,#readingTools:before,#cue.more:before{content:\"\";position:absolute;inset:-22px -4%;background:linear-gradient(transparent,#100d09 26% 76%,transparent);mask-image:radial-gradient(ellipse 68% 76% at 50% 50%,#000 50%,transparent 84%);z-index:-1}\n#verse small{font-size:13px;letter-spacing:.3em;color:#e2b777;display:flex;align-items:center;justify-content:center;gap:10px}\n#verse small:before,#verse small:after{content:\"\";width:30px;height:1px;background:#ac7745}\n#verse span{font:600 clamp(18px,5.3cqw,25px)/1.65 var(--serif);letter-spacing:.055em;display:block}\n#verse i{display:inline-block;font-style:normal;color:#f3ebdd;text-decoration:none;text-underline-offset:5px}\n#verse i.read{color:#f4bd6c;text-decoration:underline;text-decoration-color:#b65b37}\n#strategy #cue{margin:0;top:var(--slideY);left:var(--spot);width:56px;height:56px;transform:translate(-50%,-50%);color:#f8d8a0;cursor:ew-resize;border:0;display:grid;place-items:center;isolation:isolate}\n#strategy #cue:before{inset:6px;height:auto;width:auto;border-radius:50%;transform:none;z-index:-1;background:#231507ef;border:1px solid #f2d59c;box-shadow:0 0 16px #29180377}\n#strategy #cue:after{inset:2px;height:auto;width:auto;animation:none;border:1px solid #e4ba777f;box-shadow:none}\n#strategy #cue svg{width:34px;height:34px;stroke:#f6dbab;stroke-width:1.65;stroke-linecap:round;fill:none}\n#strategy #cue:active:before{background:#4a290d}\n#strategy #cue.more{top:auto;bottom:calc(var(--base) + 91px);left:50%;height:48px;width:144px;transform:translateX(-50%);cursor:pointer;letter-spacing:.15em}\n#strategy #cue.more:before{border-width:1px 0;inset:4px 0;border-radius:0;mask-image:linear-gradient(90deg,transparent,black 15% 85%,transparent);background:#110e09}\n#strategy #cue.more:after{display:none}\n#strategy #cue.more span{position:static;padding:0;background:none;box-shadow:none;font-size:16px}\n#strategy #cue.more span:after{content:\"＋\";margin-left:8px;font-size:14px}\n#strategy[data-act=more] #verse{bottom:calc(var(--base) + 162px)}\n#strategy[data-act=light]{--slideY:54%}\n#pathRail{pointer-events:none;top:var(--slideY);left:18%;width:64%;height:1px;background:#fce2b185;box-shadow:0 0 5px #100801}\n#pathRail:after{content:\"\";position:absolute;inset:0;transform-origin:right;transform:scaleX(var(--portion));background:#ffdb92}\n#pathRail i{display:block;width:max-content;margin:38px auto 0;font:14px/1.5 var(--sans);color:#fae5bc;letter-spacing:.13em}\n#pathRail i:not(:empty){background:#100d09;box-shadow:0 0 13px 10px #100d09}\n#measure{top:53%;left:9%;right:9%;display:flex;align-items:center;justify-content:center;gap:12px;color:#f4d6a1;font-size:15px;letter-spacing:.12em}\n#measure:before,#measure:after{content:\"\";height:6px;flex:1;background:linear-gradient(#c8a06a,#c8a06a) center/100% 1px no-repeat;border-left:1px solid #c8a06a}\n#measure:after{border-left:0;border-right:1px solid #c8a06a}\n#strategy[data-act=trace]{--slideY:48%}\n#strategy[data-act=trace] #verse{bottom:calc(var(--base) + 99px)}\n#strategy[data-act=trace] #caption{text-align:center;text-indent:0;font-size:16px;letter-spacing:.11em;min-height:52px}\n#readingTools{bottom:calc(var(--base) + 48px);left:10%;right:10%;display:flex;justify-content:center;gap:10px;isolation:isolate}\n#readingTools button{font-size:15px;min-height:44px;padding:0 12px;color:#edca94;letter-spacing:.07em}\n#readingTools #autoRead{color:#ffdfaa;font-weight:600}\n#readingTools #skipRead{color:#e3d5be}\n#readingTools:after{content:\"\";position:absolute;width:1px;height:14px;background:#917450;top:15px}\n#slip{position:absolute;inset:25% 6% auto;padding:28px 12px 18px;background:var(--paper) center/100% 100%,#f3ebdd;color:#322013;outline:1px solid #ab8054;outline-offset:-8px;text-align:center;box-shadow:0 12px 45px #0009;overscroll-behavior:contain;max-height:64%;overflow:auto;touch-action:pan-y}\n#slip small{font-size:14px;color:#85291b;letter-spacing:.2em}\n#slip p{font:600 clamp(18px,5.2cqw,24px)/1.55 var(--serif);letter-spacing:.035em;margin:22px 0}\n#slip button{margin:auto;color:#7b2619;border-top:1px solid #aa7b4b;width:60%;font-size:16px;min-height:44px}\n@media(max-height:680px){\n #strategy #guide{font-size:12px}\n #strategy #caption{letter-spacing:0;line-height:1.7}\n #strategy[data-act=trace]{--slideY:43%}\n #strategy[data-act=light]{--slideY:52%}\n #strategy[data-act=more] #verse{bottom:calc(var(--base) + 147px)}\n #strategy #cue.more{bottom:calc(var(--base) + 88px)}\n #verse span{font-size:18px}\n #measure{top:55%}\n}\n\n#verse:before{inset:-22px -7%;mask-image:linear-gradient(90deg,transparent,#000 12% 88%,transparent)}\n\n",function(listen){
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

const reels=[{"id":"16","title":"墙壁上不灭的红军标语，播撒革命火种","name":"元谋·村寨标语","num":"壹","ch":4,"duration":24.5,"folio":"25","knots":[[0,0],[3.08,2.9],[6,5.27],[8.97,7.558],[13,11],[17.12,15.56],[20,18.35],[23.47,21.719],[26,24.5]],"tags":[[0,5.2294,"元谋"],[5.27,18.3403,"元谋 · 墙字演绎"],[18.35,24.5,"龙街、江边 · 墙字演绎"]],"effects":[[0.1601,"charcoal"],[2.9162,"grit",0.35],[5.9017,"sheet",0.27],[18.0594,"sheet",0.42]],"shots":[{"start":0,"end":5.27,"art":["16A","R1"],"lines":["在元谋，战士们走得急，","来不及和乡亲们细讲。"],"cut":2.9},{"start":5.27,"end":11,"art":["16B"],"lines":["他们用木炭和土颜料，","在村寨的墙上留下了几十条标语。"],"cut":7.558},{"start":11,"end":18.35,"art":["16B","16C"],"lines":["有的讲抗日救国，有的反对苛捐杂税。","路过的人，一遍遍地读。"],"cut":15.56},{"start":18.35,"end":24.5,"art":["16C","16B"],"lines":["今天，龙街和江边的标语旧址，","都得到了保护。"],"cut":21.719}],"cues":[{"at":0,"end":2.9,"text":"在元谋，战士们走得急，","shot":0},{"at":2.9,"end":5.27,"text":"来不及和乡亲们细讲。","shot":0},{"at":5.27,"end":7.558,"text":"他们用木炭和土颜料，","shot":1},{"at":7.558,"end":11,"text":"在村寨的墙上留下了几十条标语。","shot":1},{"at":11,"end":15.56,"text":"有的讲抗日救国，有的反对苛捐杂税。","shot":2},{"at":15.56,"end":18.35,"text":"路过的人，一遍遍地读。","shot":2},{"at":18.35,"end":21.719,"text":"今天，龙街和江边的标语旧址，","shot":3},{"at":21.719,"end":24.5,"text":"都得到了保护。","shot":3}],"voice":{"lines":[{"text":"在元谋，战士们走得急，","story":"16","shot":0,"source":[10.17,12.32],"at":0,"onset":0.53,"end":2.68},{"text":"来不及和乡亲们细讲。","story":"16","shot":0,"source":[12.71,14.26],"at":2.9,"onset":3.14,"end":4.69},{"text":"他们用木炭和土颜料，","story":"16","shot":1,"source":[14.95,16.66],"at":5.27,"onset":5.65,"end":7.36},{"text":"在村寨的墙上留下了几十条标语。","story":"16","shot":1,"source":[16.95,19.52],"at":7.558,"onset":7.79,"end":10.36},{"text":"有的讲抗日救国，有的反对苛捐杂税。","story":"16","shot":2,"source":[20.25,23.86],"at":11,"onset":11.38,"end":14.99},{"text":"路过的人，一遍遍地读。","story":"16","shot":2,"source":[24.55,26.4],"at":15.56,"onset":15.8,"end":17.65},{"text":"今天，龙街和江边的标语旧址，","story":"16","shot":3,"source":[27.31,30.12],"at":18.35,"onset":18.73,"end":21.54},{"text":"都得到了保护。","story":"16","shot":3,"source":[30.3,31.27],"at":21.719,"onset":21.93,"end":22.9}],"delay":0}},{"id":"17","title":"宣威街头墙壁上不灭的长征标语，播撒革命火种","name":"宣威·街头标语","num":"贰","ch":4,"duration":28,"folio":"26","knots":[[0,0],[3.24,1.56],[4.24,3.281],[7,5.59],[11.34,9.6],[14,12.64],[16.92,15.77],[22,20.37],[26.32,23.99],[30,28]],"tags":[[0.0193,1.507,"红九军团"],[1.7665,5.5649,"红二、六军团"],[8.9347,12.6286,"宣威 · 墙字演绎"],[23.5962,28,"落水灰硐、倘塘等地仍有标语留存"]],"effects":[[0.1541,"step",0.56],[0.4959,"step",0.44],[0.8378,"step",0.22],[2.3517,"step",0.2],[3.3814,"step",0.43],[3.9335,"step",0.61],[6.3754,"grit",0.32],[13.3903,"hinge"],[17.1554,"metal"],[20.9817,"step",0.34]],"shots":[{"start":0,"end":5.59,"art":["17A"],"lines":["红九军团、红二和红六军团，","先后两次经过宣威。"],"cut":3.281},{"start":5.59,"end":12.64,"art":["17B","17A"],"lines":["有人用木炭写，有人用锅底黑灰写。","墙上写着“打富济贫”。"],"cut":9.6},{"start":12.64,"end":20.37,"art":["17A","17C"],"lines":["起初，村民见了队伍就躲。","后来，他们看见红军买卖公平，不拿乡亲的东西。"],"cut":15.77},{"start":20.37,"end":28,"art":["17D"],"lines":["越来越多的彝族、汉族乡亲走出家门，","听战士们讲抗日救国的道理。"],"cut":23.99}],"cues":[{"at":0,"end":3.281,"text":"红九军团、红二和红六军团，","shot":0},{"at":3.281,"end":5.59,"text":"先后两次经过宣威。","shot":0},{"at":5.59,"end":9.6,"text":"有人用木炭写，有人用锅底黑灰写。","shot":1},{"at":9.6,"end":12.64,"text":"墙上写着“打富济贫”。","shot":1},{"at":12.64,"end":15.77,"text":"起初，村民见了队伍就躲。","shot":2},{"at":15.77,"end":20.37,"text":"后来，他们看见红军买卖公平，不拿乡亲的东西。","shot":2},{"at":20.37,"end":23.99,"text":"越来越多的彝族、汉族乡亲走出家门，","shot":3},{"at":23.99,"end":28,"text":"听战士们讲抗日救国的道理。","shot":3}],"voice":{"lines":[{"text":"红九军团、红二和红六军团，","story":"17","shot":0,"source":[31.96,34.53],"at":0,"onset":0.55,"end":3.12},{"text":"先后两次经过宣威。","story":"17","shot":0,"source":[34.74,36.3],"at":3.281,"onset":3.47,"end":5.03},{"text":"有人用木炭写，有人用锅底黑灰写。","story":"17","shot":1,"source":[36.99,40.05],"at":5.59,"onset":5.97,"end":9.03},{"text":"墙上写着“打富济贫”。","story":"17","shot":1,"source":[40.64,42.77],"at":9.6,"onset":9.84,"end":11.97},{"text":"起初，村民见了队伍就躲。","story":"17","shot":2,"source":[43.62,45.76],"at":12.64,"onset":13.02,"end":15.16},{"text":"后来，他们看见红军买卖公平，不拿乡亲的东西。","story":"17","shot":2,"source":[46.39,50.1],"at":15.77,"onset":16.01,"end":19.72},{"text":"越来越多的彝族、汉族乡亲走出家门，","story":"17","shot":3,"source":[50.79,53.75],"at":20.37,"onset":20.75,"end":23.71},{"text":"听战士们讲抗日救国的道理。","story":"17","shot":3,"source":[54.06,56.21],"at":23.99,"onset":24.23,"end":26.38}],"delay":0}},{"id":"18","title":"龙王庙书写土地革命标语，播撒革命火种","name":"东村·龙王庙","num":"叁","ch":4,"duration":27.5,"folio":"27","knots":[[0,0],[4.19,3.303],[7,5.57],[9.62,7.853],[13,11.52],[17.35,14.87],[21,17.83],[26,21.12],[29.64,23.989],[32,27.5]],"tags":[[0,5.5539,"1935 年 4 月 30 日 · 墙字演绎"],[5.57,17.83,"东村 · 墙字演绎"],[21.12,27.5,"东村 · 墙字演绎"]],"effects":[[0.7331,"sheet",0.24],[18.0142,"step",0.65],[18.4354,"step",0.48],[18.8565,"step",0.33],[19.2776,"step",0.2],[19.6987,"step",0.1],[22.0501,"rain"]],"shots":[{"start":0,"end":5.57,"art":["18A"],"lines":["从嵩明县城出发的红一军团一部，","途经东村龙王庙。"],"cut":3.303},{"start":5.57,"end":11.52,"art":["18B"],"lines":["战士们在厢房山墙上，","从右往左，写下了一行楷书大字。"],"cut":7.853},{"start":11.52,"end":17.83,"art":["18B"],"lines":["“农民起来实行土地革命。”","这行字的末尾，没有落款。"],"cut":14.87},{"start":17.83,"end":21.12,"art":["18C"],"lines":["字写完，队伍又赶往寻甸。"],"cut":21.12},{"start":21.12,"end":27.5,"art":["18B","18D"],"lines":["东村的乡亲们，一代又一代，","守住了这面墙。"],"cut":23.989}],"cues":[{"at":0,"end":3.303,"text":"从嵩明县城出发的红一军团一部，","shot":0},{"at":3.303,"end":5.57,"text":"途经东村龙王庙。","shot":0},{"at":5.57,"end":7.853,"text":"战士们在厢房山墙上，","shot":1},{"at":7.853,"end":11.52,"text":"从右往左，写下了一行楷书大字。","shot":1},{"at":11.52,"end":14.87,"text":"“农民起来实行土地革命。”","shot":2},{"at":14.87,"end":17.83,"text":"这行字的末尾，没有落款。","shot":2},{"at":17.83,"end":21.12,"text":"字写完，队伍又赶往寻甸。","shot":3},{"at":21.12,"end":23.989,"text":"东村的乡亲们，一代又一代，","shot":4},{"at":23.989,"end":27.5,"text":"守住了这面墙。","shot":4}],"voice":{"lines":[{"text":"从嵩明县城出发的红一军团一部，","story":"18","shot":0,"source":[57.03,59.58],"at":0,"onset":0.56,"end":3.11},{"text":"途经东村龙王庙。","story":"18","shot":0,"source":[59.87,61.3],"at":3.303,"onset":3.53,"end":4.96},{"text":"战士们在厢房山墙上，","story":"18","shot":1,"source":[61.97,63.68],"at":5.57,"onset":5.95,"end":7.66},{"text":"从右往左，写下了一行楷书大字。","story":"18","shot":1,"source":[63.91,66.7],"at":7.853,"onset":8.08,"end":10.87},{"text":"“农民起来实行土地革命。”","story":"18","shot":2,"source":[67.4,69.62],"at":11.52,"onset":11.9,"end":14.12},{"text":"这行字的末尾，没有落款。","story":"18","shot":2,"source":[70.46,72.39],"at":14.87,"onset":15.11,"end":17.04},{"text":"字写完，队伍又赶往寻甸。","story":"18","shot":3,"source":[73.15,75.31],"at":17.83,"onset":18.21,"end":20.37},{"text":"东村的乡亲们，一代又一代，","story":"18","shot":4,"source":[76.11,78.41],"at":21.12,"onset":21.5,"end":23.8},{"text":"守住了这面墙。","story":"18","shot":4,"source":[78.56,79.72],"at":23.989,"onset":24.21,"end":25.37}],"delay":0}},{"id":"19","title":"天主堂墙壁留下不朽红军标语，点亮山村信仰火种","name":"三百户营村·天主堂","num":"肆","ch":4,"duration":28.5,"folio":"28","knots":[[0,0],[4.14,3.788],[7,6.16],[9.95,8.74],[14,12.67],[17.34,16.33],[22,20.37],[26.08,23.88],[30,28.5]],"tags":[[0,6.1268,"1936 年 4 月 26 日 · 三百户营村"],[11.9907,28.5,"三百户营村 · 墙字演绎"]],"effects":[[0.6222,"summer"],[3.1841,"summer",0.64],[8.4426,"pool"],[10.0694,"brush"],[17.0929,"step",0.23],[17.8038,"step",0.17],[21.6604,"sheet",0.25]],"shots":[{"start":0,"end":6.16,"art":["19A"],"lines":["这天中午，红六军团来到三百户营村，","在天主堂短暂休整。"],"cut":3.788},{"start":6.16,"end":12.67,"art":["19B","19C"],"lines":["战士们把扫帚捆起来当笔，","蘸着红土泥浆，在外墙上写了两条标语。"],"cut":8.74},{"start":12.67,"end":20.37,"art":["19C"],"lines":["其中一条写着“拥护共产党”。","从山里悄悄回村的人，看到了这些大字。"],"cut":16.33},{"start":20.37,"end":28.5,"art":["19C","19D"],"lines":["几十年过去，村里人守着这面墙，","也叮嘱孩子们，不要随意触碰。"],"cut":23.88}],"cues":[{"at":0,"end":3.788,"text":"这天中午，红六军团来到三百户营村，","shot":0},{"at":3.788,"end":6.16,"text":"在天主堂短暂休整。","shot":0},{"at":6.16,"end":8.74,"text":"战士们把扫帚捆起来当笔，","shot":1},{"at":8.74,"end":12.67,"text":"蘸着红土泥浆，在外墙上写了两条标语。","shot":1},{"at":12.67,"end":16.33,"text":"其中一条写着“拥护共产党”。","shot":2},{"at":16.33,"end":20.37,"text":"从山里悄悄回村的人，看到了这些大字。","shot":2},{"at":20.37,"end":23.88,"text":"几十年过去，村里人守着这面墙，","shot":3},{"at":23.88,"end":28.5,"text":"也叮嘱孩子们，不要随意触碰。","shot":3}],"voice":{"lines":[{"text":"这天中午，红六军团来到三百户营村，","story":"19","shot":0,"source":[80.71,83.74],"at":0,"onset":0.56,"end":3.59},{"text":"在天主堂短暂休整。","story":"19","shot":0,"source":[84.01,85.6],"at":3.788,"onset":4.02,"end":5.61},{"text":"战士们把扫帚捆起来当笔，","story":"19","shot":1,"source":[86.29,88.28],"at":6.16,"onset":6.54,"end":8.53},{"text":"蘸着红土泥浆，在外墙上写了两条标语。","story":"19","shot":1,"source":[88.57,91.69],"at":8.74,"onset":8.98,"end":12.1},{"text":"其中一条写着“拥护共产党”。","story":"19","shot":2,"source":[92.31,94.82],"at":12.67,"onset":13.05,"end":15.56},{"text":"从山里悄悄回村的人，看到了这些大字。","story":"19","shot":2,"source":[95.72,98.79],"at":16.33,"onset":16.57,"end":19.64},{"text":"几十年过去，村里人守着这面墙，","story":"19","shot":3,"source":[99.59,102.42],"at":20.37,"onset":20.75,"end":23.58},{"text":"也叮嘱孩子们，不要随意触碰。","story":"19","shot":3,"source":[102.64,104.93],"at":23.88,"onset":24.12,"end":26.41}],"delay":0}}],urls={"16A":"media/550ea8c566f8c81a014401c0.webp","16B":"media/053d90674acae316b28d6d7d.webp","16C":"media/b64d9084b280eb97692b5bd7.webp","17A":"media/c733daaf12cbd7bbc1be6f78.webp","17B":"media/bd42a93dc4aa1a4766519b55.webp","17C":"media/efc1e7f2afecdf090d01d508.webp","17D":"media/77861be4f913bccdc4e42936.webp","18A":"media/e25f584c3e4bccb93f949115.webp","18B":"media/e4c7397db0425c2a49312d47.webp","18C":"media/2860ffc122a89b1a99acb7e9.webp","18D":"media/f9d45afd94526608db8fb773.webp","19A":"media/7dd8bf4889332008f0b47357.webp","19B":"media/3f647a58302ec8b248eda5ed.webp","19C":"media/e467b3f15631d1d4ae456c14.webp","19D":"media/9a00ae98ef7df504ecc0f249.webp","R1":"media/b7fbe2fa9e9416432c89af66.webp","R2":"media/3995fa84d1ccf2366047cbe5.webp","ink":"media/1fa7b3caa8a1c2c6970934ed.webp"};
const seals={"革命火种":{"word":"星火燎原","src":"media/cf88d8adf750a87ebf217db4.webp"},"纪律如铁":{"word":"秋毫无犯","src":"media/8d8b84c9d1f8aaaee8b0fbb2.webp"},"战略运筹":{"word":"运筹帷幄","src":"media/8ad060ba13618471b1409342.webp"},"本土英烈":{"word":"英魂长存","src":"media/fb13c6274f23f4199fde256e.webp"},"民族团结":{"word":"同心相与","src":"media/97c8dc1f6d844892896aaf98.webp"},"浴血奋战":{"word":"浴血山河","src":"media/89cec9a5ca34019f8875373e.webp"},"军民鱼水":{"word":"鱼水情深","src":"media/90e7111cfdc2bb91241176ce.webp"}},embeddedVoice={"16":"media/346ce802bc48d3391ec2d2e3.bin","17":"media/48aa996e1391534048026bd0.bin","18":"media/a555553c802b55b71d2ec259.bin","19":"media/e11db9a87d04b6c14b566e51.bin","intro":"media/740c29498d7f628c4fda5221.bin"},openingLines=[{"text":"队伍在村子里停留的时间很短。","story":"intro","shot":0,"source":[0.04,2.36],"at":1.95,"onset":2.33,"end":4.65},{"text":"写在墙上的字却留了下来。","story":"intro","shot":0,"source":[2.94,5.03],"at":5.13,"onset":5.37,"end":7.46},{"text":"后来的人，沿着这些笔画，","story":"intro","shot":0,"source":[5.74,7.78],"at":8.07,"onset":8.31,"end":10.35},{"text":"读到了当年的主张。","story":"intro","shot":0,"source":[8.03,9.36],"at":10.52,"onset":10.72,"end":12.05}],openingDuration=14.5,quote={"16":["组织抗捐军，反对苛捐杂税！"],"17":["打富济贫","不交租，不还债","欢迎各族群众参加红军"],"18":["农民起来实行土地革命"],"19":["拥护共产党"]};
const ink={"columns":["组织抗捐军","反对苛捐杂税"],"row":"农民起来实行土地革命","church":"拥护共产党","street":"打富济贫","churchStart":21,"streetStart":26,"glyphs":["組","織","抗","捐","軍","反","對","苛","捐","雜","稅","農","民","起","來","實","行","土","地","革","命","擁","護","共","產","黨","打","富","濟","貧"],"side":224,"cols":7,"first":0.848,"pitch":0.084,"sha256":"1fa7b3caa8a1c2c6970934ed68c041aeb6292a848af916719f3374653e950020"};
// 一次性章内序幕，暖启动、进度恢复和直接选句均可随时中断。
const prelude=(()=>{
  const box=document.createElement('section')
  box.id='battleIntro';box.hidden=true
  box.innerHTML='<div class="land"></div><div class="land"></div><h1>革命火种<small>壁上宣言，星火燎原</small></h1><p></p><button>跳过序幕　›</button>'
  root.append(box)
  const images=[...box.querySelectorAll('.land')],copy=box.querySelector('p')
  const cuts=[0,openingLines[1].at-.52]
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
    }catch{if(token===job&&running)box.querySelector('small').textContent='壁上宣言，星火燎原 · 静读'}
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
    if(page!=='book'||last!==4)return stop()
    if(!document.hidden)t=player?Math.max(t,ctx.currentTime-player.origin):t+Math.min(.12,Math.max(0,now-lastTick)/1000)
    lastTick=Math.max(lastTick,now)
    if(t>=openingDuration)return stop()
    const a=reduce.matches?.14:.52
    images.forEach((el,i)=>{
      el.style.opacity=i===0?1:ramp(t,cuts[i],cuts[i]+a)
      if(!reduce.matches){
        el.style.transformOrigin=i?'5% 42%':'50% 44%'
        el.style.transform='scale('+(i?1+1.07*(1-ramp(t,openingLines[1].at,openingLines[3].end)):1.13-.12*ramp(t,0,cuts[1]))+')'
      }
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
    images.forEach((im,i)=>im.style.backgroundImage='url("'+urls[['R1','R2'][i]]+'")')
    box.hidden=false;spots.inert=true;root.classList.add('introducing');score.sync()
    ;sound();render(lastTick)
  }
  const headline=box.querySelector('h1')
  box.querySelector('button').onclick=stop
  listen(document,'visibilitychange',()=>{if(running){lastTick=performance.now();sound()}})
  return {start,stop,sound,get running(){return running}}
})()

// 分镜保持审批版的运动曲线，按实录的逐句锚点映射到原镜头进度。
function beat(){
 const knots=reel.knots
 const j=knots.findIndex(k=>k[1]>=time)
 if(j<0)return knots.at(-1)[0]
 if(!j)return 0
 const [a,b]=knots[j-1],[u,v]=knots[j]
 return a+(time-b)*(u-a)/(v-b)
}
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
function required(r,i){
 const keys=r.shots[i]?.art||[]
 return keys.some(k=>wallKeys.has(k))?[...keys,'ink']:keys
}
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
// 移动侧光只减暗背光面，明处保持底画颜色。
function rake(x,power){
 const x0=W*x
 const g=c.createLinearGradient(x0-W*.68,H*.28,x0+W*.68,H*.52)
 for(const [at,d] of [[0,.65],[.26,.42],[.47,.02],[.55,0],[.78,.4],[1,.63]])g.addColorStop(at,'rgba(19,10,5,'+power*d+')')
 c.fillStyle=g;c.fillRect(0,0,W,H)
}
function grit(){
 if(reduce.matches)return
 c.fillStyle='#2a1c11'
 for(let i=0;i<24;i++){
  const a=(beat()-.14-i*.053)/1.38
  if(a<0||a>1)continue
  c.globalAlpha=.86*Math.sin(Math.PI*a)
  c.fillRect((.505-.105*Math.sin(i*7)**2-.022*a)*W,(.37+.256*a*a+.044*Math.sin(i*7)**2)*H,1.1+i%3*.52,1.4+i%2)
 }
 c.globalAlpha=1
}
function yuan(k,p){
 if(k==='16A'){aim(k,1.23-.12*p,.68,.374,.304);grit()}
 if(k==='R1')aim(k,1.21-.15*p,.51,.415,.329)
 if(k==='16B'){
  if(index===1||index===2){
   const floor=H*.48,step=Math.min(W*.114,Math.max(.04*H,(floor-110)/6))
   const [x,y,w,h]=aim(k,1.015,.5,(floor-step*3)/H,.304)
   village(x+w*.56,y+h*.304,w*.126,step,step*1.15,step*1.15)
   rake(.81-.62*action.p,index===1?1:1-ramp(beat(),13,14.28))
  }else{
   const z=1.09+.062*p
   const step=Math.min(W*.11,Math.max(.048*H,(H*.63-108)/6.8))*z
   const [x,y,w,h]=aim(k,z,.5,.417,.304)
   village(x+w*.56,y+h*.304,w*.126,step,step*1.16,step*1.16)
   rake(.35-.9*p,.83)
  }
 }
 if(k==='16C')readers(k)
}
function xuan(k,p){
 if(k==='17A'){
   const second=beat()>=3.24&&index===0
   const move=reduce.matches?.4:ramp(beat(),second?3.24:0,second?7:3.24)
   const shot=index===0?[1.17-.09*move,second?.12:.61,.39,second?.35:.39]:[1.25-.14*p,.18,.4,.375]
   if(index===1){
    // 顶部题签和纸签之间留足四字。竖列止于土石分界以上。
    const low=H<=680,cy=low?.309:.35
    const room=Math.min(H*cy-105,H*(1-cy)-(low?315:343))
    const zoom=Math.min(1.78,Math.max(1.065,room/(W*.17)))
    streetLine(aim(k,zoom*(1.04-.04*p),.399,cy,.2815))
   }
   else aim(k,...shot)
   if(index===0&&!reduce.matches){
    const v=ramp(beat(),2.55,3.23)-ramp(beat(),3.24,3.99)
    c.fillStyle='rgba(32,17,7,'+v*.73+')';c.fillRect(0,0,W,H)
    rake(second?.72:.32,.47)
   }
 }
 if(k==='17B'){
   const u=reduce.matches?.5:ramp(beat(),7,11.3)
   aim(k,1.43-.21*u,.12+.8*u,.378,.235+.313*u)
 }
 if(k==='17C'){
   const u=reduce.matches?Number(beat()>=16.92):ramp(beat(),15.69,18.12)
   aim(k,1.035+.048*p,.55,.412,.49)
   // 人物与双手保持在原图。近处木边先遮住交易，再随视线退到画左。
   const wood=photo('17A'),w=.184*wood.width
   const edge=W*(.83-.773*u),dx=(1-u)*.14*W
   c.drawImage(wood,0,0,w,wood.height,edge-W*.28-dx,0,W*.28+dx,H)
   c.fillStyle='#1c1109';c.fillRect(0,0,Math.max(0,edge-W*.28-dx+1),H)
   shade(edge,0,edge+.088*W,0,[[0,'#170e068f'],[1,'#180d0400']],[edge,0,W*.09,H])
 }
 if(k==='17D')aim(k,1.196-.165*p,.16+.77*p,.358,.277)
}
// 墙面与字迹使用同一取景坐标。
function backdrop(k){
 const img=photo(k)
 if(!near.has(img)){
  const bg=document.createElement('canvas');bg.width=126;bg.height=63
  const g=bg.getContext('2d')
  g.filter='blur(6px)';g.drawImage(img,-13,-7,152,77)
  near.set(img,bg)
 }
 c.save();c.globalAlpha=.21
 c.drawImage(near.get(img),-H*.5,0,H*2,H);c.restore()
}
function wide(k,z,x,fy=.383){
 const img=photo(k),w=W*z,h=w*img.height/img.width
 const rect=[(W-w)*x,H*fy-h*.468,w,h]
 if(index<3&&z<1.9){
   backdrop(k)
   shade(0,0,0,H,[[0,'#0b0907'],[.19,'#0b090762'],[.25,'#0b0907'],[.5,'#0b0907'],[.66,'#0b090771'],[.81,'#0b0907']],[0,0,W,H])
 }
 imageAt(k,rect)
 if(index!==4)alongWall(rect)
 const top=rect[1],bottom=top+h
 const feather=Math.min(h*.152,H*.095)
 shade(0,top-1,0,top+feather,[[0,'#0b0907'],[1,'#0b090700']],[0,top-1,W,feather+2])
 shade(0,bottom-feather,0,bottom+1,[[0,'#0b090700'],[1,'#0b0907']],[0,bottom-feather-1,W,feather+3])
}
function rain(){
 if(reduce.matches)return
 const q=ramp(beat(),26.77,27.85)*(1-ramp(beat(),29.57,31.12))
 if(q<=0)return
 c.fillStyle='rgba(24,36,52,'+q*.46+')';c.fillRect(0,0,W,H)
 c.beginPath()
 for(let j=0;j<91;j++){
  const y=H*((ambient*(.51+.07*(j%6))+j*.3819)%1),x=W*((j*.6180339)%1)-y*.07
  c.moveTo(x,y);c.lineTo(x-1.8,y+10+j%7*2)
 }
 c.strokeStyle='rgba(211,226,232,'+q*.22+')';c.lineWidth=.7;c.stroke()
}
function dong(k,p){
 const reduced=reduce.matches
 if(k==='18A'){firstStrokes(aim(k,1.04+.14*p,.85,.38,.388));return}
 if(k==='18C'){aim(k,1.06,.57,.39,.438);return}
 const wideZoom=Math.max(1.94,H/W*1.18)
 if(index===1){
   const a=reduced?1:ramp(beat(),7,9.55)
   wide(k,mix(wideZoom,1,a),1)
 }else if(index===2){
   const a=reduced?1:ease(action.zoom)
   const x=action.wait?1-action.p:0
   wide(k,mix(1,wideZoom,a),x)
   const zoom=mix(1,wideZoom,a)
   const lit=(1-zoom)*x+zoom*centerOf(action.p*(ink.row.length-1))
   rake(lit,action.wait?.78:.78*(1-ramp(beat(),13,16)))
   if(action.wait)glow(W*lit,H*.332,W*.19,H*.14,'255,195,103',.11)
   if(!action.wait&&!reduced)glow(.147*W,.37*H,.26*W,.22*H,'237,170,92',.1*ramp(beat(),16.85,18.88))
 }else{
   const z=wideZoom*(1.035-.035*p)
   wide('18B',z,1)
   const step=reduced?Number(beat()>=29.64):ramp(beat(),28.66,30.21)
   if(step>0){
     c.save();c.globalAlpha=step
     const im=photo('18D'),w=W*z*.992,h=w*im.height/im.width
     // 两幅不同尺寸的墙在同一坐标叠化，字只排一次。
     c.drawImage(im,W-w-.005*W,.383*H-h*.464,w,h)
     c.restore()

     const top=.383*H-h*.464,bottom=top+h
     shade(0,top-1,0,top+.085*H,[[0,'#0b0907'],[1,'#0b090700']],[0,top-1,W,.09*H])
     shade(0,bottom-.097*H,0,bottom+1,[[0,'#0b090700'],[1,'#0b0907']],[0,bottom-.1*H,W,.11*H])
   }
   alongWall([W-W*z,.383*H-W*z*.234,W*z,W*z*.5],1-.09*step)
   rain()
 }
}
function church(k,p){
 const reduced=reduce.matches
 if(k==='19A')aim(k,1.14-.125*p,.76,.39,.411)
 if(k==='19B'){
  const v=reduced?.67:ramp(beat(),7,11.65)
  aim(k,1.22-.144*v,.56,.39,.37+.214*v)
 }
 if(k==='19C'){
  const v=reduced?Number(beat()>=17.34):ramp(beat(),16.92,20.18)
  const lift=reduced?Number(index>=2):ramp(beat(),12.22,13.98)
  const z=1.61-.59*v
  const rect=aim(k,z,.044,.349-.068*v,mix(.361,.211,lift))
  let age=0
  if(index===3){
   // 将两人留在过去，先让树影穿过路，再让干燥的笔痕显出来。
   const t=reduced?Number(beat()>=26.08):ramp(beat(),23.42,26.62)
   age=t
   if(t>0){
    const [x,y,w,h]=rect
    const b=photo('19D')
    // 用红痕上缘及缺口测得的纵向差补偿约八个源像素。柔边只经过空墙一次。
    const dw=w,dh=dw*b.height/b.width
    const X=x,Y=y+8*h/1894
    if(t>=1)c.drawImage(b,X,Y,dw,dh)
    else {
      let layer=near.get(b)
      if(!layer){
       layer=document.createElement('canvas');layer.width=b.width;layer.height=b.height
       near.set(b,layer)
      }
      const g=layer.getContext('2d'),edge=1.22-1.44*t
      g.globalCompositeOperation='copy';g.drawImage(b,0,0)
      g.globalCompositeOperation='destination-in'
      const grad=g.createLinearGradient((edge-.19)*b.width,0,(edge+.19)*b.width,0)
      grad.addColorStop(0,'transparent');grad.addColorStop(1,'black')
      g.fillStyle=grad;g.fillRect(0,0,b.width,b.height)
      c.drawImage(layer,X,Y,dw,dh)
      const mid=X+dw*edge
      shade(mid-W*.34,0,mid+W*.34,0,[[0,'#23130800'],[.5,'#26180e98'],[1,'#2a1b0900']],[mid-W*.34,0,W*.68,H])
    }
   }
  }
  churchLine(rect,age)
 }
}
function draw(){
 if(!ready||!reel||index<0)return
 const s=reel.shots[index],reduced=reduce.matches
 const p=reduced?.5:ramp(time,s.start,s.end)
 let k=s.art[0]
 if(reel.id==='16'&&time>=s.cut&&index!==1&&s.art[1])k=s.art[1]
 if(reel.id==='17'&&index===1&&beat()>=10.62)k='17A'
 if(reel.id==='17'&&index===2)k='17C'
 if(reel.id==='19'&&index===1&&beat()>=11.32)k='19C'
 if(k!==painted){
   if(painted&&!seeking&&time>=instantUntil&&!paused)previousFrame={image:still(),at:ambient,duration:reduced?.12:.68,wipe:!reduced&&['16C','17C','17D','18C','19B'].includes(k)}
   painted=k
 }
 c.fillStyle='#0b0907';c.fillRect(0,0,W,H)
 if(reel.id==='16')yuan(k,p)
 if(reel.id==='17')xuan(k,p)
 if(reel.id==='18')dong(k,p)
 if(reel.id==='19')church(k,p)
 if(!reduced&&k!=='16B'&&k!=='18B'&&!(reel.id==='19'&&beat()>26)){
  glow(W*.49,H*.355,W*.58,H*.43,'255,205,120',.028+.023*Math.sin(ambient*.83))
 }
 if(previousFrame){
  const a=ramp(ambient,previousFrame.at,previousFrame.at+previousFrame.duration)
  if(a>=1)previousFrame=null
  else dissolve(previousFrame,a)
 }
}

// 原画上独立绘制演绎排字。画布按原方向取字，改变字心坐标，不翻转字形。
const wallKeys=new Set(['16B','16C','18A','18B','18D','19C','19D','17A'])
function rub(i,x,y,w,h,angle=0,opacity=1){
 const {cols,side}=ink
 c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha*=opacity
 c.drawImage(photo('ink'),i%cols*side,Math.floor(i/cols)*side,side,side,-w/2,-h/2,w,h)
 c.restore()
}
function inkOn(apply,strength=1){
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.93*strength
 apply();c.restore()
}
function village(x,y,dx,dy,w,h,side=false){
 inkOn(()=>{
  let i=0
  ink.columns.forEach((line,col)=>{
   const scale=side?(col?1.05:.935):1
   for(let j=0;j<line.length;j++,i++){
    const cx=x-col*dx+Math.sin(i*2.2)*w*.022
    const cy=y+(j-2.5)*scale*dy+h*(.027*Math.cos(i*2.4)-.025*col)
    rub(i,cx,cy,w*scale,h*scale,side?-.032:.012)
   }
  })
 },side?.94:1)
}
function readers(k){
 // 保留人物比例与视线。只将画左泥墙内侧取作近景，沿同一条墙棱接回原画。
 const u=reduce.matches?.5:ramp(beat(),17.12,22.84)
 const im=photo(k),w=W*(1-.052*u),h=w*im.height/im.width
 const left=W*(.091+.027*u),y=H*.353-h*.31
 c.drawImage(im,left,y,w,h)
 const edge=left+w*.115
 c.drawImage(im,0,0,im.width*.115,im.height,0,y,edge,h)
 shade(0,0,edge,0,[[0,'#2e170a38'],[.8,'#29150600']],[0,0,edge,H])
 const span=left+w*.14
 const stride=Math.min(w*.108,Math.max(H*.053,(H*.538-109)/6.4))
 village(span*.722,y+h*.31+Math.max(0,111+stride*3.2-H*.353),span*.426,stride,Math.min(span*.44,stride*1.04),stride*1.135,true)
 edges([0,y,w,h])
}
const centerOf=i=>ink.first-ink.pitch*i
function alongWall(rect,strength=1){
 const [x,y,w,h]=rect
 const cy=y+h*.38
 inkOn(()=>{
  for(let i=0;i<ink.row.length;i++){
   rub(11+i,x+w*centerOf(i),cy+h*(Math.sin(i*1.87)*.005+.013*(i-4.5)/9),w*.091,w*.103)
  }
 },strength)
}
function firstStrokes(rect){
 const [x,y,w,h]=rect
 inkOn(()=>{
  for(let i=0;i<3;i++)rub(11+i,x+w*(.604-.342*i),y+h*(.355+.004*i),w*.35,w*.435,-.04)
 })
}

// 天主堂。红泥宽痕上方留一行字，先见近处的笔梢，再随取景退看全句。
// 以 19C 为坐标，19D 位移补偿后再一次性叠字，防止两组字在过渡中重影。
function churchLine([x,y,w,h],age){
 inkOn(()=>{
  for(let i=0;i<ink.church.length;i++){
   const cx=.537-i*.109
   const cy=.201+.0047*i+.0014*Math.sin(i*2.37)
   rub(ink.churchStart+i,x+w*cx,y+h*cy,w*.12,w*.139,-.077,.99-.055*age)
  }
 },1-.09*age)
}
// 宣威。木门右侧土墙的竖排笔迹只在引读该句时出现。
function streetLine([x,y,w,h]){
 inkOn(()=>{
  for(let i=0;i<ink.street.length;i++){
   rub(ink.streetStart+i,x+w*(.447+.003*i),y+h*(.226+.037*i),w*.086,w*.087,-.023)
  }
 })
}

// 横读等待独立于故事秒数。原画始终正向，视窗从原图右端移到左端。
let action={p:0},lastHint=''
const railHint=$('pathRail'),verse=$('verse'),tools=$('readingTools'),measure=$('measure')
const held=()=>!!action.wait||!!action.linger
function resetAction(){
 const atWall=reel.id==='18'&&time>=reel.shots[2].start
 action={p:atWall?1:0,done:atWall,wait:false,linger:false,touched:false,auto:null,zoom:atWall?1:0}
 lastHint=''
}
function restoreAction(pos){
 resetAction()
 if(pos.reading&&reel.id==='18'&&time===reel.shots[2].start){
  Object.assign(action,{p:clamp(pos.fraction||0),wait:true,done:false,zoom:1})
 }
}
function refreshHint(){
 const id=reel.id,show=ready&&!seeking
 const kind=!show?'':id==='16'&&index===1?'light':id==='17'&&index===1?'more':action.wait?'trace':''
 const q=show&&(id==='16'&&index===2||id==='17'&&index===1&&beat()>=10.62||id==='19'&&index===2&&time<reel.shots[2].cut||action.wait)
 const phrase=q?quote[id][0]:''
 const step=action.wait?1+Math.round((ink.row.length-1)*action.p):-1
 const size=show&&id==='18'&&index===1&&beat()>=9.4
 const key=[id,kind,phrase,size,!!action.auto].join('|')
 if(lastHint!==key){
  lastHint=key
  panel.dataset.act=kind
  cue.hidden=!kind
  railHint.hidden=kind!=='trace'&&kind!=='light'
  tools.hidden=kind!=='trace'
  measure.hidden=!size
  if(kind){
    cue.className=kind
    const label=kind==='trace'?'从右向左，沿墙读一读':kind==='light'?'移光看墙纹':'读标语'
    cue.setAttribute('aria-label',label)
    cue.innerHTML=kind==='more'?'<span>读标语</span>':kind==='trace'?'<svg viewBox="0 0 40 40"><path d="M31 20H8m9-9-9 9 9 9"/></svg>':'<svg viewBox="0 0 40 40"><path d="M12 15l-5 5 5 5m16-10 5 5-5 5M20 10v20"/></svg>'
    railHint.firstElementChild.textContent=kind==='light'?label:''
    $('autoRead').textContent=action.auto?'停在这里':'自动看完'
  }
  verse.hidden=!phrase
  const row=verse.querySelector('span')
  row.replaceChildren()
  if(action.wait){
    for(const ch of phrase){
     const glyph=document.createElement('i');glyph.textContent=ch;row.append(glyph)
    }
  }else row.textContent=phrase
 }
 if(!railHint.hidden){
  panel.style.setProperty('--spot',(82-64*action.p)+'%')
  railHint.style.setProperty('--portion',action.p)
  if(action.wait)verse.querySelectorAll('i').forEach((x,i)=>x.classList.toggle('read',i<step))
 }
}
function finishRead(){
 if(!action.wait||modal||seeking)return
 Object.assign(action,{done:true,p:1,wait:false,auto:null,zoom:1})
 savedLine='';instantUntil=time+.4;record();titles();draw();run()
}
function autoRead(){
 if(!action.wait||modal||seeking)return
 if(action.auto){action.auto=null;hint();record();return}
 action.auto={from:action.p,elapsed:0,duration:Math.max(.55,(1-action.p)*4.45)}
 if(paused)paused=false
 run()
}
$('autoRead').onclick=autoRead
$('skipRead').onclick=finishRead
$('slip').querySelectorAll('p').forEach((node,i)=>node.textContent=quote[17][i+1])
function advanceAction(dt){
 if(action.wait){
  action.zoom=reduce.matches?1:Math.min(1,action.zoom+dt/.85)
  if(action.auto){
   const a=action.auto
   a.elapsed+=dt
   const u=clamp(a.elapsed/a.duration)
   action.p=mix(a.from,1,reduce.matches?Math.floor(u*10)/10:ease(u))
   if(a.elapsed>=a.duration+.27){finishRead();return true}
  }
  return false
 }
 if(reel.id==='18'&&!action.done&&time>=reel.shots[2].start){
   time=reel.shots[2].start
   Object.assign(action,{wait:true,p:0,zoom:0})
 }
 if(reel.id==='16'&&index===1){
  if(!action.touched)action.p=reduce.matches?Number(beat()>9):ramp(beat(),7.7,11.87)
  const boundary=reel.shots[1].end
  if(gesture?.moveArt&&time>=boundary-.08){
   time=boundary-.08;action.linger=true
  }
 }
 return false
}
function startArt(g){
 g.moveArt=true;g.snapshot={...action}
 action.auto=null;action.touched=true
}
function moveArt(g,dx){
 const rect=canvas.getBoundingClientRect()
 const delta=g.kind==='light'&&!g.onKnob?(.82-(g.x+dx-rect.left)/rect.width)/.64:g.snapshot.p-dx/(rect.width*.64)
 action.p=clamp(reduce.matches?Math.round(delta*10)/10:delta)
 hint();draw()
}
function releaseArt(g,cancel){
 if(cancel)action=g.snapshot
 action.linger=false
 if(!cancel&&g.kind==='trace'){
  if(g.max<9){autoRead();return}
  if(action.p>.963){finishRead();return}
 }
 if(!cancel&&g.kind==='light'&&g.max<9){
  if(g.onKnob)action.p=action.p>.5?0:1
  else moveArt(g,0)
 }
 if(ready&&page==='story'){record();titles();draw();run()}
}
function activate(){
 if(!ready||modal||cue.hidden)return
 if(action.wait)autoRead()
 else if(reel.id==='17')openPanel('slip')
 else {action.p=action.p>.5?0:1;action.touched=true;hint();draw()}
}
$('cue').onkeydown=e=>{
 if(!action.wait||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.stopPropagation();e.preventDefault();action.auto=null
 const cells=ink.row.length-1
 const next=Math.round(action.p*cells)+(e.key==='ArrowLeft'?1:-1)
 action.p=clamp(next/cells)
 if(next>cells)finishRead()
 else {hint();draw()}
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
    // 在音频线程先约束引读的边界，主线程掉帧时也不会越过等候点。
    const limit=reel.id==='18'&&!action.done?reel.shots[2].start:reel.duration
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
    const node=source(g,reel.id==='18'?330:495,.84,true)
    room={source:node,gain:g}
    fade(g,.009,.15)
  }
  function sync(){
    const enabled=!!ctx&&!quiet&&ctx.state==='running'
    live=enabled&&page==='story'&&!frozen()
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',(enabled?'关闭':'开启')+'旁白、配乐和环境音效')
    narration.sync()
    score.scene(!!modal,!!reel&&ended(),narration.active,held()?.31:paused?.28:seeking?.36:musicOpen)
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
    if(kind==='charcoal'){burst(1470,.87,.17,.92,.16);burst(3610,1.2,.095,.62,.32)}
    if(kind==='grit')burst(2250,1.6,.15,.31,.07)
    if(kind==='brush'){burst(415,.88,.24,.87,.22);burst(1420,.92,.11,.67,.16)}
    if(kind==='summer'){burst(4510,39,.033,2.33,.44);burst(4410,44,.021,2.1,.42)}
    if(kind==='rain'){burst(2150,.63,.054,3.85,1.1);burst(650,.77,.072,3.42,.82)}
    if(kind==='metal'){burst(2800,38,.15,.27);burst(4430,43,.09,.14)}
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
    if(room&&Math.floor(a*5)!==Math.floor(b*5))fade(room.gain,reel.id==='18'&&index<3?.005:.014,.32)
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
  state.reading=action.wait;state.fraction=action.p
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
  const groups=/(三百户营村|龙王庙|天主堂|红九军团|红一军团|红六军团|土地革命|嵩明县城|抗日救国|苛捐杂税|乡亲们|彝族|汉族|宣威|寻甸|元谋)/g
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
  const value=action.wait?'从右向左，沿墙读一读':s.lines[line]
  if(savedLine!==value){
    savedLine=value
    const piece=document.createElement('span')
    typeset(piece,savedLine)
    cap.replaceChildren(piece);cap.classList.toggle('continuation',second);record()
  }
  const start=second?split:s.start,finish=s.lines.length===2&&!second?split:s.end
  const instant=reduce.matches||ended()||paused||held()||seeking||time<instantUntil
  cap.firstChild.style.opacity=instant?1:Math.min(ramp(time,start,start+.22),finish===reel.duration?1:1-ramp(time,finish-.135,finish))
  const tag=reel.tags.find(([a,b])=>a<=time&&time<=b)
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
  const waitingBefore=held()
  if(!waitingBefore)time=Math.min(reel.duration,narration.position(time+dt))
  if(advanceAction(dt))return
  if(held()!==waitingBefore)sounds.sync()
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
  if(active){cancelGesture();record();closePanel(true);sounds.stop();narration.cancel();}
  else{
    for(const anim of panel.getAnimations())anim.cancel()
    page='story';show('strategy',true);pages.inert=true;$('controls').inert=true
    show('stage',false);fit();depth=0
  }
  if(!restoring&&!replay)depth++
  reel=next;panel.dataset.story=reel.id;panel.setAttribute('aria-label',chapters[reel.ch]);$('toc').querySelector('strong').textContent=chapters[reel.ch];$('toc').querySelector('small').textContent='演绎插画 · 有声审阅';paused=false;ready=false;ambient=0;previousFrame=null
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
  paused=!paused;if(ready)titles();run()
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
    if(reel.id==='18'&&goal===reel.shots[2].start){
      action.wait=true;action.done=false;action.p=0;action.zoom=1
    }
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
  if(ready)titles()
  progressUI();record();run()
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
  const hitLight=panel.dataset.act==='light'&&e.clientY-canvas.getBoundingClientRect().top>H*.23&&e.clientY-canvas.getBoundingClientRect().top<H*.53
  const kind=bar.contains(e.target)?'track':action?cue.className:hitLight?'light':'stage'
  gesture={pointer:e.pointerId,x:e.clientX,y:e.clientY,kind,downAt:performance.now(),max:0,start:lineAt(time),wasEnd:ended()}
  // 始终由舞台持有指针。选句过程中旧触点可能会隐藏。
  panel.setPointerCapture(e.pointerId)
  if(kind==='light'||kind==='trace'){gesture.onKnob=action;startArt(gesture)}
})
function moveGesture(g,e){
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  g.max=Math.max(g.max,Math.hypot(dx,dy))
  if(!g.axis&&g.max>=10){
    if(Math.abs(dy)>Math.abs(dx)*1.22)g.axis='y'
    else if(Math.abs(dx)>Math.abs(dy)*1.22)g.axis='x'
  }
  if(g.kind==='more')return
  if(g.moveArt){
    if(g.axis==='y'){
      action=g.snapshot;action.linger=false;g.moveArt=false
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
  if(g.kind==='more'){if(g.max<10){if(e.pointerType==='touch')suppressTap=true;activate()}return}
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

// 手记正文和出处仍由原启卷数据提供，另附台本明确列出的图注与校注。
const annotations={'18':['校注','汇编原文的单字尺寸表述存疑。正文照录，画面仅标整幅长度。'],'19':['校注','第二条标语的个别用字待核，原文照录。']}
const hero={'16':'16C','17':'17D','18':'18B','19':'19C'}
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
  const isSlip=id==='slip',isNote=id==='journal',source=isSlip?cue:isNote?$('openNote'):$('contents'),box=$(id)
  origin=source
  if(!back)push()
  show('veil',true);show(id,true)
  $('scene-ui').inert=true;$('contents').setAttribute('aria-expanded',String(!isNote))
  if(isNote)note();else if(!isSlip)choices()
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
  $(isSlip?'closeSlip':isNote?'quitNote':'quitToc').focus({preventScroll:true})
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
for(const id of ['quitToc','quitNote','closeSlip','veil'])$(id).onclick=()=>{if(modal)history.back()}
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