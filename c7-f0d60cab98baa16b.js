Object.assign(stories,{"22":{"name":"胡如瑛——识时归革命，碧血耀滇东","body":["胡如瑛是土生土长的嵩明东村人，1901年出生在这个小村庄。十五岁那年，他就跟随云南护国军奔赴四川作战，1922年退伍还乡后，在村里组织起一支保卫队。","1948年底，他拉起了一支五百多人的武装队伍，乡亲们亲切地叫他“胡支队”。他率领游击队转战滇东北，剿灭了当地最大的土匪头子。","1949年10月，在宣威的一次战斗中，胡如瑛冲锋在前，不幸中弹牺牲，时年四十八岁。他用生命换来了人民的解放，他的名字永远刻在东村人心中。","今天的东村，红军标语依然醒目，胡如瑛故居依然矗立，红色基因在这片土地上代代相传。"],"notes":[["原文出处","昆明市嵩明县东村胡如瑛故居展板"]]},"23":{"name":"小英雄肖粉香","body":["肖粉香1922年出生在寻甸回族彝族自治县的一个贫苦家庭，父亲是个铜匠。为了帮家里还债，她从小就在地主家当使唤丫鬟，每天做饭、洗衣，还经常挨打受骂。","1935年4月29日，红军攻下了寻甸县城。伪县长李荆石见势不妙，偷偷溜出衙门想要逃跑，逃跑路上遇到了肖粉香。肖粉香一眼就认出了他，她假装帮李荆石藏进草垛，转身就跑去报告了红军，红军赶来活捉了李荆石。","红军走后，国民党卷土重来，抓走了年仅13岁的肖粉香。面对敌人的审判，她坚贞不屈，痛斥反动政府。1935年6月16日，小英雄在寻甸县城东门外英勇就义，家乡人亲切地称她为“寻甸的小刘胡兰”。"],"notes":[["原文出处","人民网转载《中国共产党新闻网》吴义国《转战云南：丹桂香飘金沙江》"]]},"24":{"name":"叶琳——小脚走完长征路","body":["叶琳出生在曲靖三宝一个贫苦农民家庭，她八岁就被送到别人家当童养媳。一九三六年四月，红六军团经过曲靖，22岁的叶琳深受鼓舞，为挣脱封建压迫和包办婚姻的锁链，她不顾自己是“缠小脚”的女人，毅然要求参加红军。","指导员看着她被裹脚布磨出血泡的双脚，轻声问：“小同志，吃得了苦吗？”少女挺直脊梁回答：“再苦，苦不过当童养媳！”","从此，叶琳迈着“解放脚”随军踏上长征之路，成为曲靖唯一参加长征的女红军，用一双小脚丈量完了二万五千里的漫漫征途。"],"notes":[["原文出处","今日头条《曲靖红色文化第一村的“三个第一”——烽火岁月里的信仰之光》"],["校注","PDF 正文页眉重复标为“故事2”，按第 4 页目录列为第七篇故事3。"]]}})
register(6,null,null,function(listen){
const musicBed=.39, musicOpen=.69
function storyLevel(lines,t){
  const id=lines[0].story,smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  if(id==='25'){
    const q=lines[7],a=lines[8]
    if(t>=q.at-1.15&&t<=a.end+2.6){
      const low=musicBed-.258*smooth((t-q.at+1.15)/1.17)
      return low+(musicOpen-low)*smooth((t-a.end-.18)/2.42)
    }
  }
  // 牺牲句与末尾年龄之间不让合唱抢入。
  if(id==='24'&&t>=lines[8].at){
    const hush=musicBed-.18*smooth((t-lines[8].at)/2.5)
    return hush+.12*smooth((t-lines.at(-1).end)/1.5)
  }
  if(id==='23'&&t>=lines[6].at&&t<lines[8].onset)
    return musicBed-.16*smooth((t-lines[6].at)/1.65)*smooth((lines[8].onset-t)/1.25)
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


function roomLevel(id,t){
 return id==='25'&&t>=23.5&&t<32?.001:id==='24'&&t>=27.3?.003:.01
}

 // 同一首曲贯穿所有章节。只改变一条音轨的增益，保留音头、余响和播放位置。

const reels=[{"id":"23","title":"胡如瑛——识时归革命，碧血耀滇东","name":"胡如瑛","num":"壹","ch":6,"duration":33.5,"folio":"34","tags":[[0,6.641,"1901 年 · 嵩明东村"],[6.65,12.64,"1922 年"],[12.65,20.191,"1948 年底"],[20.2,27.24,"1949 年 10 月 · 宣威"],[27.25,33.5,"东村 · 情境演绎"]],"effects":[[2.945,"leaf",0.5],[6.85,"wood",0.19],[12.839,"leaf",0.5],[15.481,"step",0.25],[16.161,"step",0.2],[16.897,"step",0.17],[29.571,"wood",0.17]],"shots":[{"start":0,"end":6.65,"art":["23A"],"lines":["胡如瑛出生在东村。","十五岁那年，他随云南护国军去了四川。"],"cut":2.69,"original":[0,7]},{"start":6.65,"end":12.65,"art":["23B","23A"],"lines":["1922 年，胡如瑛退伍回乡，","在村里组织起一支保卫队。"],"cut":9.99,"original":[7,13]},{"start":12.65,"end":20.2,"art":["23D","23C","23E"],"lines":["到了 1948 年底，他带起一支五百多人的队伍。","乡亲们亲切地叫他“胡支队”。"],"cut":17.03,"original":[13,21]},{"start":20.2,"end":27.25,"art":["23F"],"lines":["后来，在宣威的一次战斗中，","胡如瑛牺牲了，年仅四十八岁。"],"cut":22.97,"original":[21,28]},{"start":27.25,"end":33.5,"art":["23A","23G"],"lines":["今天，回到东村，","还能看见他的故居。"],"cut":29.64,"original":[28,35]}],"cues":[{"at":0,"text":"胡如瑛出生在东村。","shot":0,"end":2.69},{"at":2.69,"text":"十五岁那年，他随云南护国军去了四川。","shot":0,"end":6.65},{"at":6.65,"text":"1922 年，胡如瑛退伍回乡，","shot":1,"end":9.99},{"at":9.99,"text":"在村里组织起一支保卫队。","shot":1,"end":12.65},{"at":12.65,"text":"到了 1948 年底，他带起一支五百多人的队伍。","shot":2,"end":17.03},{"at":17.03,"text":"乡亲们亲切地叫他“胡支队”。","shot":2,"end":20.2},{"at":20.2,"text":"后来，在宣威的一次战斗中，","shot":3,"end":22.97},{"at":22.97,"text":"胡如瑛牺牲了，年仅四十八岁。","shot":3,"end":27.25},{"at":27.25,"text":"今天，回到东村，","shot":4,"end":29.64},{"at":29.64,"text":"还能看见他的故居。","shot":4,"end":33.5}],"voice":{"lines":[{"text":"胡如瑛出生在东村。","story":"23","shot":0,"speaker":"旁白","source":[9.79,11.38],"at":0,"onset":0.72,"end":2.31},{"text":"十五岁那年，他随云南护国军去了四川。","story":"23","shot":0,"speaker":"旁白","source":[11.98,15.23],"at":2.69,"onset":2.93,"end":6.18},{"text":"1922 年，胡如瑛退伍回乡，","story":"23","shot":1,"speaker":"旁白","source":[16.15,18.74],"at":6.65,"onset":7.19,"end":9.78},{"text":"在村里组织起一支保卫队。","story":"23","shot":1,"speaker":"旁白","source":[19.01,20.97],"at":9.99,"onset":10.23,"end":12.19},{"text":"到了 1948 年底，他带起一支五百多人的队伍。","story":"23","shot":2,"speaker":"旁白","source":[21.84,25.28],"at":12.65,"onset":13.2,"end":16.64},{"text":"乡亲们亲切地叫他“胡支队”。","story":"23","shot":2,"speaker":"旁白","source":[25.82,28.21],"at":17.03,"onset":17.27,"end":19.66},{"text":"后来，在宣威的一次战斗中，","story":"23","shot":3,"speaker":"旁白","source":[29.16,31.29],"at":20.2,"onset":20.66,"end":22.79},{"text":"胡如瑛牺牲了，年仅四十八岁。","story":"23","shot":3,"speaker":"旁白","source":[31.55,34.18],"at":22.97,"onset":23.21,"end":25.84},{"text":"今天，回到东村，","story":"23","shot":4,"speaker":"旁白","source":[35.11,36.66],"at":27.25,"onset":27.86,"end":29.41},{"text":"还能看见他的故居。","story":"23","shot":4,"speaker":"旁白","source":[36.85,38.21],"at":29.64,"onset":29.88,"end":31.24}],"delay":0}},{"id":"24","title":"小英雄肖粉香","name":"肖粉香","num":"贰","ch":6,"duration":40,"folio":"35","tags":[[0.566,6.056,"1922 年 · 寻甸"],[13.5,20.261,"1935 年 4 月 29 日"],[33,40,"1935 年 6 月 16 日 · 寻甸县城东门外"]],"effects":[[3.57,"copper",0.6],[6.53,"wood",0.25],[10.38,"sheet",0.36],[21.54,"leaf",0.76],[22.66,"step",0.55],[23.15,"step",0.5],[23.57,"step",0.45],[23.95,"step",0.38],[24.25,"step",0.29],[24.36,"leaf",0.42]],"shots":[{"start":0,"end":6.1,"art":["24A","24B"],"lines":["肖粉香生在寻甸一个贫苦人家。","她的父亲是个铜匠。"],"cut":3.78,"original":[0,7]},{"start":6.1,"end":13.5,"art":["24C","24B"],"lines":["为了帮家里还债，她从小就在地主家干活，","做饭、洗衣，还常常挨打受骂。"],"cut":10.05,"original":[7,14]},{"start":13.5,"end":20.3,"art":["24D"],"lines":["红军攻下寻甸县城那天，","肖粉香认出了正在逃跑的县长李荆石。"],"cut":16.15,"original":[14,21]},{"start":20.3,"end":27.3,"art":["24E","24F"],"lines":["她假装帮他藏进草垛，转身去报告红军。","李荆石被赶来的红军抓住了。"],"cut":24.48,"original":[21,28]},{"start":27.3,"end":33,"art":["24G"],"lines":["红军离开后，肖粉香被捕。","面对审判，她没有屈服。"],"cut":30.29,"original":[28,34]},{"start":33,"end":40,"art":["24H"],"lines":["六月十六日，她在寻甸牺牲。","那年，她才十三岁。"],"cut":36.66,"original":[34,40]}],"cues":[{"at":0,"text":"肖粉香生在寻甸一个贫苦人家。","shot":0,"end":3.78},{"at":3.78,"text":"她的父亲是个铜匠。","shot":0,"end":6.1},{"at":6.1,"text":"为了帮家里还债，她从小就在地主家干活，","shot":1,"end":10.05},{"at":10.05,"text":"做饭、洗衣，还常常挨打受骂。","shot":1,"end":13.5},{"at":13.5,"text":"红军攻下寻甸县城那天，","shot":2,"end":16.15},{"at":16.15,"text":"肖粉香认出了正在逃跑的县长李荆石。","shot":2,"end":20.3},{"at":20.3,"text":"她假装帮他藏进草垛，转身去报告红军。","shot":3,"end":24.48},{"at":24.48,"text":"李荆石被赶来的红军抓住了。","shot":3,"end":27.3},{"at":27.3,"text":"红军离开后，肖粉香被捕。","shot":4,"end":30.29},{"at":30.29,"text":"面对审判，她没有屈服。","shot":4,"end":33},{"at":33,"text":"六月十六日，她在寻甸牺牲。","shot":5,"end":36.66},{"at":36.66,"text":"那年，她才十三岁。","shot":5,"end":40}],"water":{"start":4.1,"auto":5.12},"voice":{"lines":[{"text":"肖粉香生在寻甸一个贫苦人家。","story":"24","shot":0,"speaker":"旁白","source":[39.37,42.12],"at":0,"onset":0.69,"end":3.44},{"text":"她的父亲是个铜匠。","story":"24","shot":0,"speaker":"旁白","source":[42.72,44.14],"at":3.78,"onset":4.02,"end":5.44},{"text":"为了帮家里还债，她从小就在地主家干活，","story":"24","shot":1,"speaker":"旁白","source":[44.78,48.07],"at":6.1,"onset":6.58,"end":9.87},{"text":"做饭、洗衣，还常常挨打受骂。","story":"24","shot":1,"speaker":"旁白","source":[48.39,51.1],"at":10.05,"onset":10.29,"end":13},{"text":"红军攻下寻甸县城那天，","story":"24","shot":2,"speaker":"旁白","source":[51.97,53.94],"at":13.5,"onset":13.94,"end":15.91},{"text":"肖粉香认出了正在逃跑的县长李荆石。","story":"24","shot":2,"speaker":"旁白","source":[54.15,57.24],"at":16.15,"onset":16.39,"end":19.48},{"text":"她假装帮他藏进草垛，转身去报告红军。","story":"24","shot":3,"speaker":"旁白","source":[57.81,60.95],"at":20.3,"onset":20.81,"end":23.95},{"text":"李荆石被赶来的红军抓住了。","story":"24","shot":3,"speaker":"旁白","source":[61.68,63.72],"at":24.48,"onset":24.72,"end":26.76},{"text":"红军离开后，肖粉香被捕。","story":"24","shot":4,"speaker":"旁白","source":[64.37,66.46],"at":27.3,"onset":27.86,"end":29.95},{"text":"面对审判，她没有屈服。","story":"24","shot":4,"speaker":"旁白","source":[67.11,69.04],"at":30.29,"onset":30.53,"end":32.46},{"text":"六月十六日，她在寻甸牺牲。","story":"24","shot":5,"speaker":"旁白","source":[69.68,71.92],"at":33,"onset":33.63,"end":35.87},{"text":"那年，她才十三岁。","story":"24","shot":5,"speaker":"旁白","source":[72.57,74.26],"at":36.66,"onset":36.9,"end":38.59}],"delay":0}},{"id":"25","title":"叶琳——小脚走完长征路","name":"叶琳","num":"叁","ch":6,"duration":47,"folio":"36","tags":[[6.35,13.012,"1936 年 4 月 · 曲靖"]],"effects":[[0.561,"leaf",0.47],[6.541,"step",0.28],[7.345,"step",0.36],[8.044,"step",0.46],[8.752,"step",0.48],[13.395,"step",0.45],[27.47,"sheet",0.21],[32.68,"step",0.72],[35.334,"step",0.58],[36.082,"step",0.44],[36.967,"step",0.31],[37.95,"step",0.15],[41.002,"leaf",0.36]],"shots":[{"start":0,"end":6.35,"art":["Y01"],"lines":["叶琳出生在曲靖三宝。","八岁那年，她被送去做了童养媳。"],"cut":2.93,"original":[0,6]},{"start":6.35,"end":13.05,"art":["Y02"],"lines":["1936 年四月，红六军团经过曲靖。","那年，叶琳二十二岁。"],"cut":10.27,"original":[6,13]},{"start":13.05,"end":19.4,"art":["Y03"],"lines":["她想摆脱包办婚姻。","即使从小缠过脚，她也要参加红军。"],"cut":15.34,"original":[13,20]},{"start":19.4,"end":24.65,"art":["Y04"],"lines":["指导员看到，她的双脚已被裹脚布磨出了血泡。"],"cut":24.65,"original":[20,25]},{"start":24.65,"end":27,"role":"指导员","art":["Y05"],"lines":["“小同志，吃得了苦吗？”"],"cut":27,"original":[25,29]},{"start":27,"end":29,"art":["Y06"],"lines":[],"cut":29,"original":[29,31]},{"start":29,"end":32,"role":"叶琳","art":["Y07"],"lines":["“再苦，苦不过当童养媳！”"],"cut":32,"original":[31,35]},{"start":32,"end":35,"art":["Y08"],"lines":[],"cut":35,"original":[35,38]},{"start":35,"end":40.9,"art":["Y09"],"lines":["从此，叶琳迈着一双“解放脚”，","跟着队伍走上了长征路。"],"cut":38.11,"original":[38,44]},{"start":40.9,"end":47,"art":["Y10","25A"],"lines":["一步，又一步。","叶琳走完了长征。"],"cut":43.39,"original":[44,50]}],"cues":[{"at":0,"text":"叶琳出生在曲靖三宝。","shot":0,"end":2.93},{"at":2.93,"text":"八岁那年，她被送去做了童养媳。","shot":0,"end":6.35},{"at":6.35,"text":"1936 年四月，红六军团经过曲靖。","shot":1,"end":10.27},{"at":10.27,"text":"那年，叶琳二十二岁。","shot":1,"end":13.05},{"at":13.05,"text":"她想摆脱包办婚姻。","shot":2,"end":15.34},{"at":15.34,"text":"即使从小缠过脚，她也要参加红军。","shot":2,"end":19.4},{"at":19.4,"text":"指导员看到，她的双脚已被裹脚布磨出了血泡。","shot":3,"end":24.65},{"at":24.65,"text":"“小同志，吃得了苦吗？”","shot":4,"end":27},{"at":29,"text":"“再苦，苦不过当童养媳！”","shot":6,"end":32},{"at":35,"text":"从此，叶琳迈着一双“解放脚”，","shot":8,"end":38.11},{"at":38.11,"text":"跟着队伍走上了长征路。","shot":8,"end":40.9},{"at":40.9,"text":"一步，又一步。","shot":9,"end":43.39},{"at":43.39,"text":"叶琳走完了长征。","shot":9,"end":47}],"replay":{"start":24.15,"end":35},"voice":{"lines":[{"text":"叶琳出生在曲靖三宝。","story":"25","shot":0,"speaker":"旁白","source":[75.69,77.56],"at":0,"onset":0.7,"end":2.57},{"text":"八岁那年，她被送去做了童养媳。","story":"25","shot":0,"speaker":"旁白","source":[78.17,80.66],"at":2.93,"onset":3.17,"end":5.66},{"text":"1936 年四月，红六军团经过曲靖。","story":"25","shot":1,"speaker":"旁白","source":[81.52,84.58],"at":6.35,"onset":6.85,"end":9.91},{"text":"那年，叶琳二十二岁。","story":"25","shot":1,"speaker":"旁白","source":[85.21,86.93],"at":10.27,"onset":10.51,"end":12.23},{"text":"她想摆脱包办婚姻。","story":"25","shot":2,"speaker":"旁白","source":[87.54,88.96],"at":13.05,"onset":13.54,"end":14.96},{"text":"即使从小缠过脚，她也要参加红军。","story":"25","shot":2,"speaker":"旁白","source":[89.47,92.26],"at":15.34,"onset":15.58,"end":18.37},{"text":"指导员看到，她的双脚已被裹脚布磨出了血泡。","story":"25","shot":3,"speaker":"旁白","source":[93.12,96.68],"at":19.4,"onset":19.96,"end":23.52},{"text":"“小同志，吃得了苦吗？”","story":"25","shot":4,"speaker":"指导员","source":[0.07,2.06],"at":24.65,"onset":25.01,"end":27},{"text":"“再苦，苦不过当童养媳！”","story":"25","shot":6,"speaker":"叶琳","source":[0.59,3.12],"at":29,"onset":29,"end":31.53},{"text":"从此，叶琳迈着一双“解放脚”，","story":"25","shot":8,"speaker":"旁白","source":[97.38,99.79],"at":35,"onset":35.53,"end":37.94},{"text":"跟着队伍走上了长征路。","story":"25","shot":8,"speaker":"旁白","source":[100.01,101.74],"at":38.11,"onset":38.35,"end":40.08},{"text":"一步，又一步。","story":"25","shot":9,"speaker":"旁白","source":[102.45,103.74],"at":40.9,"onset":41.45,"end":42.74},{"text":"叶琳走完了长征。","story":"25","shot":9,"speaker":"旁白","source":[104.25,105.78],"at":43.39,"onset":43.63,"end":45.16}],"delay":0}}],urls={"S1":"media/e9e63873e86de1958449e8c1.webp","23A":"media/16cba13290bad8d9d6863303.webp","23B":"media/02e692647dd4b1ccf1134793.webp","23C":"media/d29b4ead22c75835de851ebe.webp","23D":"media/f0fb7834f548497ca12ca20a.webp","23E":"media/3ef9e560401ae08ac428b2c8.webp","23F":"media/42e6d5eef328c8ab13f9894b.webp","23G":"media/15ac514461743f7a81b37a1e.webp","24A":"media/f86d96eecfd591be68e26e14.webp","24B":"media/7b96a539d14e31279ca9a3c0.webp","24C":"media/11e32d4eb9087f529388fde9.webp","24D":"media/b9e2e607fe6f1e9470d79829.webp","24E":"media/0c4acc6b32b1de94f3bf87dd.webp","24F":"media/7e799492b411a6b4b4180ab8.webp","24G":"media/6061debeab5a12ff1c4a4e87.webp","24H":"media/f07d8ddf91a43379eea5a999.webp","25A":"media/21bc5be49f852c51449b2977.webp","R1":"media/96d10519061ebfa155cea903.webp","Y01":"media/d056e0176985d2d86e56bd3c.webp","Y02":"media/bad14bb39bb4733133ca7942.webp","Y03":"media/d0a09e17266d70388abed40e.webp","Y04":"media/78b113479d701ccf7cadecff.webp","Y05":"media/d4736089f1612a1b24b37936.webp","Y06":"media/133f78560c563cd3410c91d2.webp","Y07":"media/903cebddfdc0cb2d793f1781.webp","Y08":"media/5faabf7b17cd4af73f20eedb.webp","Y09":"media/d616f7e562fd6a526c98199b.webp","Y10":"media/34b05a32ee08655f25d02ddc.webp"};
const seals={"革命火种":{"word":"星火燎原","src":"media/cf88d8adf750a87ebf217db4.webp"},"纪律如铁":{"word":"秋毫无犯","src":"media/8d8b84c9d1f8aaaee8b0fbb2.webp"},"战略运筹":{"word":"运筹帷幄","src":"media/8ad060ba13618471b1409342.webp"},"本土英烈":{"word":"英魂长存","src":"media/fb13c6274f23f4199fde256e.webp"},"民族团结":{"word":"同心相与","src":"media/97c8dc1f6d844892896aaf98.webp"},"浴血奋战":{"word":"浴血山河","src":"media/89cec9a5ca34019f8875373e.webp"},"军民鱼水":{"word":"鱼水情深","src":"media/90e7111cfdc2bb91241176ce.webp"}},embeddedVoice={"23":"media/c6e1f4d91f86869971024f38.bin","24":"media/cb2ab86d31000835947e7f22.bin","25":"media/8d2bb57485c5fa096fe12e1d.bin","intro":"media/35bd69ec8b69829e712b75a2.bin"},openingPlan={"duration":13,"lines":[{"text":"故乡的路，通向了不同的年月。","story":"intro","shot":0,"speaker":"旁白","source":[0.05,2.68],"at":2.2,"onset":2.56,"end":5.19},{"text":"请记住这三个名字。","story":"intro","shot":0,"speaker":"旁白","source":[3.61,5.07],"at":5.94,"onset":6.3,"end":7.76},{"text":"胡如瑛，肖粉香，叶琳。","story":"intro","shot":0,"speaker":"旁白","source":[5.81,8.77],"at":8.19,"onset":8.55,"end":11.51}],"reveal":[2.2,3.3,5.94],"names":[8.19,9.32,10.6],"sha256":"7f3d1450a2fed7c86ceb09ffbb234441b6d84bf422b1e93598edebb9b63e4eff","rms":-19.86,"peak":-3.11};
// 在已审篇封原坐标上分次露出引言、地点与姓名，保留下方原生目录的点击与键盘行为。
const prelude=(()=>{
 const box=document.createElement('section')
 box.id='pineIntro';box.hidden=true
 box.innerHTML='<canvas width="852" height="1846"></canvas><button>跳过序幕　›</button>'
 const screen=box.firstChild,g=screen.getContext('2d')
 let t=0,seen=false,running=false,lastTick,frame,sheet
 const {duration:openingDuration,lines:openingLines,reveal:parts,names}=openingPlan
 let job=0,player=null,buffer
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
    }catch{if(token===job&&running)box.lastChild.textContent='静读 · 跳过序幕　›'}
  }
 function cover(el){
   if(seen)return
   prepare('R1');prepare('S1')
   el.classList.add('openingPines')
 }
 function stop(){
   if(!running)return
   running=false;silence();cancelAnimationFrame(frame)
   box.hidden=true;box.remove();buffer=null;screen.width=screen.height=0
   sheet.classList.remove('openingPines');sheet=null
   root.classList.remove('introducing');score.sync()
   cache.delete('R1');cache.delete('S1')
 }
 function render(now){
   if(!running)return
   if(page!=='book'||last!==6)return stop()
   if(!document.hidden)t=player?Math.max(t,ctx.currentTime-player.origin):t+Math.min(.12,Math.max(0,now-lastTick)/1000)
   lastTick=Math.max(lastTick,now)
   if(t>=openingDuration)return stop()
   const still=reduce.matches,book=$('navArt')
   const r=prepare('R1'),net=prepare('S1')
   if(!r.ok||!net.ok){
     if(t>.8)return stop()
     frame=requestAnimationFrame(render);return
   }
   const motion=still?0:1-ramp(t,0,5.4)
   g.drawImage(r.img,0,0,852,1846)
   // 远山不动。近松和坡面在本身的暗部向外退，末段落回篇封。
   if(motion){
     // S1 的日光较低，仅从两侧松后取底。中间的山形、路折与落日沿用 R1。
     const trees=[
       ['M-80 120H170L379 285L500 496L308 576L92 596L234 765L125 846L164 1020L-80 1100Z',1],
       ['M950 120H642L419 468L620 493L723 422L715 598L789 716L734 852L950 936Z',-1]
     ]
     if(!r.sides){
       r.sides=trees.map(([path,side])=>{
         const mat=document.createElement('canvas')
         mat.width=852;mat.height=1200
         const b=mat.getContext('2d')
         b.filter='blur(25px)';b.fill(new Path2D(path));b.filter='none'
         b.globalCompositeOperation='source-in'
         b.drawImage(r.img,0,0)
         return {mat,side}
       })
       const edge=document.createElement('canvas');edge.width=852;edge.height=1200
       const b=edge.getContext('2d'),v=b.createLinearGradient(0,0,852,0)
       for(const [at,color] of [[0,'black'],[.17,'transparent'],[.83,'transparent'],[1,'black']])v.addColorStop(at,color)
       b.fillStyle=v;b.fillRect(0,0,852,1200);b.globalCompositeOperation='source-in'
       b.drawImage(net.img,-33,-79,918,1828)
       r.edge=edge
     }
     g.globalAlpha=motion*.6;g.drawImage(r.edge,0,0);g.globalAlpha=1
     for(const {mat,side} of r.sides){
       const dx=side*26*motion
       g.drawImage(mat,dx,0)
       g.save();g.translate(side>0?dx:1704+dx,0);g.scale(-1,1)
       g.drawImage(mat,0,0);g.restore()
     }
   }
   const light=[[212,1019],[479,708],[699,836]]
   for(const [i,[x,y]] of light.entries()){
     const amount=ramp(t,i*.86,i*.86+.84)
     g.save();g.translate(x,y);g.scale(1,.61)
     const grad=g.createRadialGradient(0,0,0,0,0,151)
     grad.addColorStop(0,'rgba(8,12,10,'+.88*(1-amount)+')');grad.addColorStop(1,'#080c0a00')
     g.fillStyle=grad;g.fillRect(-155,-155,310,310);g.restore()
   }
   function reveal(x,y,w,h,at){
     g.globalAlpha=ramp(t,at,at+(still?.12:.56))
     g.drawImage(book,x,y,w,h,x,y,w,h)
     g.globalAlpha=1
   }
   reveal(0,0,852,375,.26)
   reveal(90,1149,232,59,parts[0]);reveal(322,1149,455,59,parts[1]);reveal(90,1208,670,61,parts[2])
   for(let i=0;i<3;i++){
     const x=i===2?314:356,y=firstRow[6]+i*rowStep-43
     reveal(x,y,165,86,parts[i]);reveal(70,y,x-70,86,names[i]);reveal(640,y,141,86,names[i])
   }
   box.style.opacity=1-ramp(t,openingDuration-.54,openingDuration)
   sheet.classList.toggle('openingPines',t<openingDuration-.54)
   frame=requestAnimationFrame(render)
 }
 function start(){
   if(seen)return
   sheet=pages.firstElementChild
   sheet.querySelector('.frame').append(box)
   seen=running=true;t=0;lastTick=performance.now()
   screen.setAttribute("aria-label",openingLines.map(l=>l.text).join(""));box.hidden=false;root.classList.add('introducing');score.sync();sound();render(lastTick)
 }
 box.lastChild.onclick=stop
 listen(document,'visibilitychange',()=>{if(running){lastTick=performance.now();sound()}})
 return {start,stop,sound,cover,get running(){return running}}
})()

// 画面坐标归一化到原画。每镜保留整幅底图，仅在无人物交界处合回近景。
const canvas=$('view'),c=canvas.getContext('2d',{alpha:false})
const cache=new Map()
let W,H,density,near=new WeakMap(),previousFrame=null
const clamp=v=>Math.min(1,Math.max(0,v))
const mix=(a,b,p)=>a+(b-a)*p
const ease=p=>ramp(p,0,1)
let portraitTop,portraitBottom
function fit(){
  const header=$('scene-ui').querySelector('header')
  portraitTop=header.offsetTop+header.offsetHeight+25
  portraitBottom=$('caption').offsetTop-24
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


// 以图宽 415 为标尺。遮罩只做一次，按图片对象回收，保留人物及接触面。
function matte(k,path,blur=1,keyed=false){
 const img=photo(k)
 let parts=near.get(img)
 if(!parts){parts=new Map();near.set(img,parts)}
 if(parts.has(path))return parts.get(path)
 const m=document.createElement('canvas'),g=m.getContext('2d')
 m.width=830;m.height=Math.round(img.height*830/img.width)
 g.scale(2,2)
 if('filter' in g)g.filter='blur('+blur*2+'px)'
 g.fill(new Path2D(path));g.filter='none'
 g.globalCompositeOperation='source-in'
 g.drawImage(img,0,0,415,m.height/2)
 if(keyed){
   // 松针交错处按局部天色扣去枝间亮隙，树皮不作透明处理。
   const buf=g.getImageData(0,0,432,353),d=buf.data
   for(let i=0;i<d.length;i+=4){
     const u=i/4%432/2,v=Math.floor(i/4/432)/2
     if(u<52||u<95-v*.56)continue
     const grey=d[i+1]*.62+d[i+2]*.38
     const sky=44+v*.75
     d[i+3]*=clamp((sky-grey)/Math.max(11,sky*.34))
   }
   g.putImageData(buf,0,0)
 }
 parts.set(path,m)
 return m
}
function piece(k,r,path,dx=0,dy=0,zoom=1,blur=1,keyed=false){
 const [x,y,w,h]=r,img=matte(k,path,blur,keyed)
 c.drawImage(img,x+dx-w*(zoom-1)*.5,y+dy-h*(zoom-1)*.45,w*zoom,h*zoom)
}
function light(r,x,y,rx,ry,a){
 const f=r[2]/415
 glow(r[0]+x*f,r[1]+y*f,rx*f,ry*f,'255,191,101',a)
}
// 沿近处木柱或草茎的斜率遮切，两边独立取景，不叠化人像。
function cross(progress,old,straw=false){
 const p=progress,tilt=straw?.47:.028,v=W*(straw?.73:.295)
 const x=mix(-v-H*tilt*.55,W+v+H*tilt*.55,p)
 c.save()
 c.translate(x,H*.46);c.transform(1,0,tilt,1,0,0)
 c.beginPath();c.rect(0,-H,4*W,2*H);c.clip()
 c.setTransform(density,0,0,density,0,0)
 c.drawImage(old,0,0,W,H);c.restore()
 c.save();c.translate(x,H*.46);c.transform(1,0,tilt,1,0,0)
 const im=photo(straw?'24E':'23A'),f=im.width/415
 shade(-v,0,v,0,[[0,'#0c090400'],[.33,'#100b07cf'],[.65,'#100b07e6'],[1,'#0c090400']],[-v,-H,2*v,2*H])
 if(straw){
   c.transform(1,0,-.42,1,0,0)
   c.beginPath();c.moveTo(-v*.55-H*.25,-H*.55);c.lineTo(v*.48-H*.25,-H*.55)
   for(let j=0;j<=44;j++)c.lineTo(v*(.48+.029*Math.sin(j*12.4+1.7))+H*(j/40-.49)*.45,H*(j/40-.49))
   c.lineTo(-v*.53+H*.27,H*.61);c.closePath();c.clip()
   c.drawImage(im,1*f,377*f,154*f,227*f,-v*.72,-H*.55,v*1.6,H*1.18)
   c.fillStyle='#150f0699';c.fillRect(-W,-H,W*2,H*2)
 }else{
   c.drawImage(im,377*f,50*f,36*f,505*f,-v*.5,-H*.5,v,H*1.1)
 }
 c.restore()
}
function change(frame,p){
 const {image,kind}=frame
 if(kind==='door'||kind==='straw')return cross(p,image,kind==='straw')
 c.save()
 if(kind==='cut'||kind==='through'){
   if(p<.5)c.drawImage(image,0,0,W,H)
   c.fillStyle='rgba(16,15,12,'+((kind==='cut'?.29:.68)*Math.sin(Math.PI*p))+')'
   c.fillRect(0,0,W,H)
 }else{
   c.globalAlpha=1-p
   const size=kind==='drift'?1+.046*p:1
   c.drawImage(image,W*(1-size)*.48,H*(1-size)*.39,W*size,H*size)
 }
 c.restore()
}
function draw(){
 if(!ready||!reel||index<0)return
 const s=reel.shots[index]
 let k=s.art[0]
 if(k==='23A'&&index===4&&time>=s.cut-.45)k='23G'
 if(k==='24A'&&time>=s.cut+.14||k==='24C'&&time>=s.cut)k='24B'
 if(k==='24E'&&time>=s.start+1.1&&time<s.cut-.47)k='24F'
 if(k!==painted){
   if(painted&&!seeking&&time>=instantUntil&&!paused){
     const target=painted+'>'+k
     const cut=['Y05','Y06','Y07','Y08'].includes(k)
     let [kind,duration]=({
       '23B':['door',.91],'23G':['door',.92],'23D':['drift',.68],'23F':['cut',.26],
       '24F':['straw',.87],'24D':['cut',.36],'24C':['cut',.32],'24B':['fade',.24],
       'Y02':['cut',.32],'Y03':['cut',.36],'Y04':['cut',.25],'Y09':['cut',.25],'Y10':['drift',.84]
     })[k]||['drift',.69]
     if(target==='24F>24E'){kind='straw';duration=.76}
     if(reduce.matches){kind='fade';duration=.13}
     previousFrame=cut?null:{image:still(),at:ambient,duration,kind}
   }
   painted=k
 }
 c.fillStyle='#0b0907';c.fillRect(0,0,W,H)
 if(reel.id==='23')eastVillage(k)
 if(reel.id==='24')xundian(k)
 if(reel.id==='25')qujing(k)
 if(previousFrame){
   const p=ramp(ambient,previousFrame.at,previousFrame.at+previousFrame.duration)
   if(p>=1)previousFrame=null
   else change(previousFrame,p)
 }
}

// 使用当前镜的归一化进度采样原分镜曲线，音频、字幕和触控仍用实录时钟。
function motionTime(){
 const {start,end,original:[a,b]}=reel.shots[index]
 return mix(a,b,clamp((time-start)/(end-start)))
}
const move=(a,b)=>reduce.matches?.5:ramp(motionTime(),a,b)
const shortView=()=>clamp((2.12-H/W)/.4)
function eastVillage(k){
 const short=shortView()
 if(k==='23A'||k==='23G'){
   const home=index===4
   const u=home?move(28,34.75):move(0,6.96),z=home?1.24-.23*u:1.014+.21*u
   const r=aim(k,z,home?.79:.23,.38,home?.467:.421)
   const d=reduce.matches?0:home?u:1-ramp(motionTime(),2.35,5.9)
   if(d){
     // 门内向外，近柱先掠过。回望在门槛处收住。
     piece(k,r,'M371 -15H450V670L361 614L368 401Z',-W*.092*d,0,1.027,1.6)
     piece(k,r,'M-10 266L39 277L84 325L85 410L105 459L128 487L-25 537Z',.044*W*d,0,1.018,2.3)
   }
   light(r,111,367,70,32,.09)
 }else if(k==='23B'){
   const u=move(7,12.86)
   const r=aim(k,1.005+.092*u,.29,.356+.014*short,.365-.06*short)
   if(!reduce.matches)piece(k,r,'M-15 -20H29L39 342L45 532L71 762L-10 845Z',W*.063*(1-u),0,1.024,1.4)
 }else if(k==='23D'){
   const u=reduce.matches?1:viewpoint(),d=1-u
   // 空山托住天空与雾。微移带人整坡，软边只落在队伍上方的山坳。
   const sky=aim('23C',1.048,.5,.388,.402)
   const ridge=place(k,1.013+.06*d,.49,.39-.018*d,.404)
   piece(k,ridge,'M-100 240L525 362V960H-100Z',0,0,1,19)
   if(!reduce.matches){
     const a=(ambient%15)/15
     glow((-.52+2*a)*W,.327*H,.55*W,.043*H,'223,207,180',.12*Math.sin(a*Math.PI))
   }
   const trunk='M-20 -10H186L150 24L218 39L212 86L125 70L82 57L69 84L91 98L163 73L168 112L118 116L163 134L155 162L111 151L113 179L54 166Q34 221 58 321L70 398L86 451L88 526L109 661L158 840H-20Z'
   // 从完整树皮中间起镜，树后不取 23E 的第二组人影。
   const width=1.51*W,tx=W*(-.122+.233*d)
   const ty=sky[1]-.116*W
   if(tx>0)c.drawImage(photo('23E'),1,0,22,photo('23E').height,0,ty,tx+1,width*804/415)
   piece('23E',[tx,ty,width,width*804/415],trunk,0,0,1,.53,true)
 }else{
   const r=aim(k,1.085-.08*move(21.4,27.59),.61,.406,.43)
   light(r,174,219,177,50,.065)
 }
}
function basin(k){
 const again=index===1,u=again?move(10.7,14):reduce.matches?.5:ramp(time,action.drop??reel.water.auto,reel.shots[0].end)
 const r=aim(k,again?1.145-.13*u:1.08-.071*u,.18,.419,again?.447:.479)
 const [x,y,w]=r,f=w/415
 if(again)return
 const cx=x+120*f,cy=y+453*f
 cue.style.setProperty('--water-x',cx+'px');cue.style.setProperty('--water-y',cy+'px')
 if(action.drop==null){
   light(r,120,453,28,12,.26);return
 }
 const age=(time-action.drop)*1.45/Math.min(1.45,reel.shots[0].end-action.drop||1)
 if(reduce.matches||age>=1.45)return
 c.save();c.translate(cx,cy)
 c.beginPath();c.ellipse(83*f,-11*f,178*f,73*f,.094,0,2*Math.PI);c.clip()
 const p=age/1.45,strength=(1-p)**1.8
 // 同一幅水面按波前环形裁切，轻移倒影。外缘不触衣袖、双手与木盆。
 for(let j=0;j<3;j++){
   const radius=(p*270-j*35)*f
   if(radius<=0)continue
   c.save();c.beginPath();c.ellipse(0,0,radius,.31*radius,.05,0,Math.PI*2)
   c.strokeStyle='rgba(255,216,157,'+strength*(.72-j*.14)+')';c.lineWidth=1.24;c.stroke()
   c.ellipse(0,0,radius*.89,.276*radius,.05,0,Math.PI*2,true)
   c.clip('evenodd');c.drawImage(photo(k),x-cx,y-cy+2.75*strength,w,r[3]);c.restore()
 }
 c.restore()
 light(r,120,453,39,16,.27*strength)
}
function xundian(k){
 if(k==='24A'){
   const u=move(0,4.14),r=aim(k,1.39-.20*u,.67,.419,.411)
   light(r,148,342,46,19,.116+.12*u)
 }else if(k==='24B')basin(k)
 else if(k==='24C'){
   const u=move(7,10.72),r=aim(k,1.1-.09*u,.62,.34,.31)
   if(!reduce.matches)piece(k,r,'M-10 194L64 198L100 286L98 339L52 353L38 452L-10 502Z',.035*W*(1-u),0,1.025,4)
   light(r,5,470,134,166,.12)
 }else if(k==='24D'){
   const u=move(14,20.82),r=aim(k,1.12-.11*u,.91,.39,.387)
   // 近侧整个人物不拆动。焦点沿视线从辫梢移往道路。
   if(!reduce.matches){
     c.save()
     const f=r[2]/415
     c.translate(r[0],r[1]);c.scale(f,f)
     if(!reduce.matches&&motionTime()<18.6&&'filter' in c){
       const a=1-ramp(motionTime(),15.1,18.55)
       c.beginPath();c.rect(0,178,203,394);c.clip()
       c.filter='blur('+(a*2*density)+'px)'
       c.globalAlpha=a;c.drawImage(photo(k),0,0,415,948)
     }
     c.restore()
     piece(k,r,'M-10 -10H37L14 144L20 350L37 495L62 610L39 702H-20Z',.056*W*(1-u),0,1.02,2)
   }
 }else if(k==='24E'||k==='24F'){
   const u=move(21,28)
   const r=aim(k,1.026+.079*u,.68,.38+.011*shortView(),.424+.041*shortView())
   if(!reduce.matches)piece(k,r,'M-16 164L19 216L71 313L125 357L165 459L238 596L182 630L130 670L71 680L-20 761Z',.068*(1-u)*W,0,1.012,3.2)
 }else if(k==='24G'){
   const u=move(28,33.52),r=aim(k,1.13-.116*u,.14,.39,.42)
   c.save();c.translate(.73*W-.59*W*u,.431*H-.163*H*u);c.rotate(.58)
   glow(0,0,.54*W,.081*W,'255,214,142',.18);c.restore()
 }else{
   const d=1-move(34,39.66),r=aim(k,1+.16*d,.41,.39,.44)
   if(!reduce.matches)piece(k,r,'M-50 488Q161 423 482 563V920H-50Z',.046*W*d,0,1+.11*d,8)
 }
}
function qujing(k){
 const short=shortView()
 if(k==='Y01'){
   const d=1-move(0,6),r=aim(k,1+.13*d,.78,.401,.483)
   if(!reduce.matches)piece(k,r,'M-20 -10H180L95 129L28 232L21 379L38 505L85 594L-10 638Z',.061*W*d,0,1+.09*d,4)
 }else if(k==='Y02'){
   const d=1-move(6,13),r=aim(k,1.012+.16*d,.94,.394,.412-.036*short)
   if(!reduce.matches)piece(k,r,'M-10 0H63L39 99L20 203L12 298L-10 355Z',.052*W*d,0,1,1.3)
 }else if(k==='Y03'){
   const u=move(13,19.66)
   edges(drawPortrait(c,photo(k),W,portraitTop,portraitBottom,u))
}else if(k==='Y04'){
   const u=move(20,25)
   aim(k,1.06+.123*u,.53,.422,.568-.083*u)
 }else if(k==='Y05'){
   aim(k,1+.037*move(25,28.6),.26,.355,.351-.031*short)
 }else if(k==='Y06'||k==='Y07'){
   aim(k,1.017,.54,.357,.331-.019*short)
 }else if(k==='Y08'){
   aim(k,1.013,.41,.422,.444)
 }else if(k==='Y09'){
   const d=1-move(38,44)
   aim(k,1+.063*d,.6,.404,.507+.005*short)
 }else{
   const d=reduce.matches?0:1-ramp(motionTime(),44,49.9)
   const r=place(k,1,.5,.39,.399)
   if(d===0){imageAt(k,r);edges(r);return}
   // 25A 与 Y10 的天光不完全重合。天空和江湾只留 Y10，25A 仅补坡后山谷。
   const far=place(k,1+.115*d,.51,.39,.399)
   imageAt(k,far)
   const valley=place('25A',1.063+.114*d,.48,.39,.422)
   piece('25A',valley,'M-70 340L105 344L207 352L500 323V950H-70Z',0,0,1,13)
   const nearHill=place(k,1+.46*d,.51,.39+.069*d,.399)
   piece(k,nearHill,'M-100 305L9 329L75 349L153 374L256 394L415 447L540 450V1040H-100Z',0,0,1,6)
   if(d<.13)imageAt(k,r,1-ramp(d,.001,.13))
   edges(far)
 }
}

let action={},lastHint='',revisiting=false
const held=()=>!!(gesture?.moveArt||action.lock)
const inPines=()=>reel.id==='23'&&index===2
const water=()=>reel.id==='24'&&time>=reel.water.start&&index===0
function resetAction(){
 action={lock:false,drop:null,from:0,manual:null}
 lastHint='-'
}
function restoreAction(pos){
 resetAction()
 if(inPines()&&pos.pine!=null){action.manual=time;action.from=pos.pine}
}
function viewpoint(){
 if(action.manual==null)return ramp(time,reel.shots[2].start+.2,reel.shots[2].cut-.36)
 if(gesture?.moveArt)return action.from
 return mix(action.from,1,ramp(time,action.manual,Math.min(reel.shots[2].end,action.quick?action.manual+1.12:Math.max(action.manual+1.38,reel.shots[2].cut-.36))))
}
function refreshHint(){
 const pine=inPines(),year=reel.id==='23'&&index===1
 const type=ready&&!seeking?(pine?'pine':year?'year':water()&&action.drop==null?'drop':''):''
 const key=type+action.lock+paused+lineAt(time)
 if(key!==lastHint){
  lastHint=key;cue.hidden=!type;cue.className=type;panel.dataset.act=type
  const label=pine?'1948 年底':year?'1922 年':''
  cue.innerHTML=(pine?'<svg viewBox="0 0 42 28"><path d="M2 22Q18 20 36 6M10 20l3-12m-3 12 9-11m-2 8 3-13m-3 13 10-10m-5 7 10 3m-5-6 12-1M4 22l5-10M4 22l9 3"/></svg>':'')+label
  cue.setAttribute('aria-label',pine?'1948 年底，左拖或轻点绕过近松':year?'1922 年，按住停看或轻点切换':'轻触水光')
  if(year)cue.setAttribute('aria-pressed',String(action.lock))
  else cue.removeAttribute('aria-pressed')
  if(type==='year'||type==='pine')$('guide').textContent=pine?'左拖绕松 · 轻点看远山':action.lock?'再点年份续播':'按住年份停看 · 轻点锁定'
 }
 if(pine&&cue.dataset.fraction!==viewpoint().toFixed(4))cue.dataset.fraction=viewpoint().toFixed(4)
}
function drop(){
 if(action.drop!=null||!water())return
 action.drop=time
 sounds.effect('drop',.9)
 hint();draw()
}
function advanceAction(){
 if(revisiting&&time>=reel.replay.end){
   revisiting=false;time=reel.duration;previousFrame=null;painted=''
   load(reel.shots.length-1);return true
 }
 if(water()&&time>=reel.water.auto&&action.drop==null)drop()
 return false
}
function startArt(g){
 g.snapshot={...action}
 if(g.kind==='pine'){action.from=viewpoint();action.quick=false;action.manual=time;g.value=action.from}
 g.moveArt=true
 sounds.sync()
}
function moveArt(g,dx){
 if(g.kind!=='pine')return
 action.from=clamp(g.value-dx/(W*.45))
 hint();draw()
}
function releaseArt(g,cancel){
 if(cancel||g.max>=10&&(!g.axis||g.kind==='year'))action=g.snapshot
 else if(g.max<10&&performance.now()-g.downAt<340)activate()
 else if(g.kind==='pine')action.manual=time
 if(ready&&page==='story'){record();titles();draw();run()}
}
function activate(){
 if(!ready||modal||cue.hidden)return
 if(cue.className==='drop')return drop()
 if(cue.className==='year')action.lock=!action.lock
 if(inPines()){
   const start=viewpoint()
   action.from=reduce.matches||paused?1:start
   action.manual=time;action.quick=true
 }
 titles();draw();run()
}
$('answer').onclick=()=>{
 if(!ready||!ended()||reel.id!=='25'||revisiting)return
 revisiting=true;paused=false;time=reel.replay.start
 previousFrame=null;painted='';resetAction()
 load(reel.shots.findIndex(s=>time<s.end))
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
    // 回听即使主线程掉帧也不能越过旁白接回点。
    const limit=revisiting?reel.replay.end:reel.duration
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
    const node=source(g,reel.id==='24'?470:reel.id==='23'?310:570,.84,true)
    room={source:node,gain:g}
    fade(g,roomLevel(reel.id,time),.15)
  }
  function sync(){
    const enabled=!!ctx&&!quiet&&ctx.state==='running'
    live=enabled&&page==='story'&&!frozen()
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',(enabled?'关闭':'开启')+'人声、配乐和环境音效')
    narration.sync()
    score.scene(!!modal,!reel||ended(),narration.active,held()?.31:paused?.28:seeking?.36:musicOpen)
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
    if(kind==='drop'||kind==='copper'){
      const water=kind==='drop',t=ctx.currentTime
      for(const [freq,gain,len] of water?[[535,.112,.18],[970,.034,.12]]:[[472,.072,1.35],[1128,.045,.87],[2133,.018,.48]]){
        const n=ctx.createOscillator(),env=ctx.createGain()
        n.frequency.value=freq
        if(water)n.frequency.exponentialRampToValueAtTime(freq*1.82,t+.073)
        env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(gain*amount,t+.007);env.gain.exponentialRampToValueAtTime(.0001,t+len)
        n.connect(env).connect(actions);n.start(t);n.stop(t+len);playbacks.add(n);n.onended=()=>playbacks.delete(n)
      }
    }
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
    if(room&&Math.floor(a*5)!==Math.floor(b*5))fade(room.gain,roomLevel(reel.id,b),.32)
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
  if(!reel||seeking||revisiting||!ready)return
  const state=book[reel.id]??={}
  state.time=ended()||!reel.shots[index]?.lines.length?time:lines[lineAt(time)]?.at??time;state.scroll=scroll
  state.pine=inPines()&&action.manual!=null?viewpoint():null
  save()
}
const ended=()=>time>=reel.duration
const frozen=()=>paused||!ready||!!modal||!!seeking||document.hidden||page!=='story'||narration.waiting
function buttons(){
  const mode=ended()?'重播':paused||action.lock?'继续':'暂停'
  if(lastMode===mode)return
  lastMode=mode
  toggle.setAttribute('aria-label',mode)
  const d=ended()?'M4 9a8 8 0 1 1 1 8M4 3v6h6':paused||action.lock?'M6 4v16l13-8z':'M8 5v14m8-14v14'
  toggle.innerHTML='<svg viewBox="0 0 24 24"><path stroke-width="2" d="'+d+'"/></svg>'+mode
}
function hint(){if(reel)refreshHint()}
function typeset(el,copy){
  // 让地名、姓名和职务整体折行，保留逐字一致的可选文本。
  const groups=/(胡如瑛|东村|宣威|肖粉香|寻甸县城|李荆石|叶琳|指导员|红六军团|\d{4} ?年|童养媳|五百多人|护国军|胡支队)/g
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
  const value=revisiting&&index<4?'':s.lines[line]||''

  if(panel.dataset.scene!==s.art[0])panel.dataset.scene=s.art[0]

  cap.classList.toggle('speech',!!s.role)
  if(cap.dataset.role!==(s.role||''))cap.dataset.role=s.role||''
  const nickname=reel.id==='23'&&index===2&&second
  cap.classList.toggle('single',nickname)
  cap.classList.toggle('continuation',second||!!s.role)
  if(savedLine!==value||!cap.firstChild){
    savedLine=value
    const piece=document.createElement('span')
    typeset(piece,value)
    cap.replaceChildren(piece);record()
  }
  const start=second?split:s.start,finish=s.lines.length===2&&!second?split:s.end
  const instant=reduce.matches||ended()||paused||held()||seeking||time<instantUntil
  const delay=start===0?.34:!second&&index>0&&!s.role?.14:0
  cap.firstChild.style.opacity=instant||s.role?1:Math.min(ramp(time,start+delay,start+delay+.27),finish===reel.duration?1:1-ramp(time,finish-.18,finish))
  const tag=reel.tags.find(([a,b])=>a<=time&&time<=b),label=reel.id==='23'&&(index===1||index===2)?'':tag?.[2]||''
  if($('dateline').textContent!==label)$('dateline').textContent=label
  if(tag)$('dateline').style.opacity=instant?1:Math.min(ramp(time,tag[0],tag[0]+.3),tag[1]===reel.duration?1:1-ramp(time,tag[1]-.3,tag[1]))
  progressUI()
  if(reel.id==='25'&&time>=reel.replay.start&&time<reel.replay.end)$('guide').textContent=''

  hint();buttons()
}
let warmFirst=false
function run(){
  cancelAnimationFrame(frame);tickAt=0
  if(page!=='story')return
  if(ready&&!ended()&&!seeking&&!narration.failed)narration.prepare()
  if(ready&&warmFirst&&!narration.waiting){warmFirst=false;warm(reel,index)}
  buttons();hint();sounds.sync()
  if(narration.failed)$('guide').textContent='人声未载入，可重新开声'
  if(!frozen())frame=requestAnimationFrame(tick)
}
function tick(now){
  if(frozen())return
  if(ended()&&!previousFrame)return
  const dt=tickAt?Math.min(.18,Math.max(0,(now-tickAt)/1000)):0
  tickAt=now
  const before=time,atEnd=ended()
  ambient+=dt
  time=Math.min(reel.duration,held()?time:narration.position(time+dt))
  if(advanceAction())return
  sounds.advance(before,time)
  if(!atEnd&&ended()){sounds.sync();record();complete()}
  if(!ended()&&time>=reel.shots[index].end){
    cancelGesture()
    load(reel.shots.findIndex(s=>time<s.end));return
  }

  if(!atEnd)titles()
  draw()
  if(!frozen()&&(!ended()||previousFrame))frame=requestAnimationFrame(tick)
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
    const anchor=['25% 54%','55% 38%','81% 44%'][reels.indexOf(reel)]
    if(!reduce.matches)pages.animate([{transform:'scale(1)',transformOrigin:anchor},{transform:'scale(1.31)',transformOrigin:anchor}],{duration:690,easing:'cubic-bezier(.4,0,.2,1)'})
    $('stage').animate([{opacity:0},{opacity:1}],{duration:reduce.matches?110:640,easing:'ease-in-out'})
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
  revisiting=false;reel=next;panel.dataset.story=reel.id;panel.setAttribute('aria-label',chapters[reel.ch]);$('toc').querySelector('strong').textContent=chapters[reel.ch];$('toc').querySelector('small').textContent='演绎插画 · 有声审阅';paused=false;ready=false;ambient=0;previousFrame=null
  if(leaving)previousFrame={image:leaving,at:0,duration:.83,kind:'through'}
  const pos=book[reel.id]||{}
  painted=''
  time=replay?0:Math.max(0,Math.min(Number(pos.time)||0,reel.duration))
  scroll=pos.scroll||0;restoreAction(replay?{}:pos)
  if(!restoring&&!replay)push(replace)
  remember(id)
  // 直达版没有启卷按钮，第一次点故事即为开声手势。已选择静音或刷新恢复时不触发。
  if(!restoring&&!active&&!ctx&&directPreview)mute(false)

  sounds.connect()
  $('position').innerHTML='<b>'+reel.num+'</b>'+reel.name
  prepareLines()
  savedLine='';cap.replaceChildren();$('dateline').textContent='';$('inscription').replaceChildren()

  const i=reel.shots.findIndex(s=>time<s.end)
  load(i<0?reel.shots.length-1:i)
}
function exit(keepFrame=false){
  if(page!=='story')return
  cancelGesture();record();closePanel(true)
  serial++;clearTimeout(pending);cancelAnimationFrame(frame);page='book'
  ready=false;narration.cancel();sounds.sync();cache.clear();near=new WeakMap()
  previousFrame=null;painted='';reel=null
  show('strategy',false);if(!keepFrame)canvas.width=canvas.height=0;pages.inert=false;$('controls').inert=false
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
  if(+reel.id+1===bounds[reel.ch+1])return finale.open()
  enter(+reel.id+1)
}
function rewind(){
  cancelGesture()
  if(ended()){enter(+reel.id,false,true);return}
  if(action.lock){action.lock=false;paused=false}else paused=!paused
  if(ready){
    // 快速换则后立即暂停，不能把上一则的残帧和新句一起停住。
    if(paused)previousFrame=null
    titles();draw()
  }
  run()
}
$('goNext').onclick=()=>{if(ended())swipe(true)}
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
  const key=[i,!!seeking,ended(),paused,action.lock,ready].join('/')
  if(key===shown)return
  shown=key
  const last=+reel.id+1===bounds[reel.ch+1]
  const ordinal='第 '+(i+1)+' / '+lines.length+' 句'
  $('ordinal').textContent=ordinal
  bar.setAttribute('aria-valuenow',i+1)
  bar.setAttribute('aria-valuetext',ordinal+'，'+lines[i].copy)
  panel.classList.toggle('atEnd',ended())
  $('answer').textContent=quiet?'回看问答':'回听问答'
  $('answer').hidden=!(ready&&ended()&&last)
  $('steps').hidden=ended()
  $('prevLine').disabled=i===0
  $('nextLine').disabled=i===lines.length-1
  $('goNext').hidden=!ready||!ended()
  $('goNext').firstElementChild.textContent=last?'致敬':'下一则'
  $('guide').textContent=seeking?(paused?'松手停在此句':'松手从此句播放'):
    ended()?(last?'上滑进入致敬':'上滑进入《'+reels.find(r=>+r.id===+reel.id+1).name+'》'):'上滑下一句 · 下滑上一句'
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
  const shot=origin?reel.shots.findIndex(s=>goal<s.end):lines[lineAt(goal)].shot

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
  load(shot<0?reel.shots.length-1:shot)
}
function finishSeek(cancel){
  if(cancel)previewLine(-1)
  else if(seeking.current>=0)revisiting=false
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
  if(kind==='pine'||kind==='year')startArt(gesture)
})
function moveGesture(g,e){
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  g.max=Math.max(g.max,Math.hypot(dx,dy))
  if(!g.axis&&g.max>=10){
    if(Math.abs(dy)>Math.abs(dx)*1.22)g.axis='y'
    else if(Math.abs(dx)>Math.abs(dy)*1.22)g.axis='x'
  }
  if(g.kind==='drop'&&g.axis!=='y')return
  if(g.moveArt){
    if(g.axis==='y'){
      action=g.snapshot;g.moveArt=false;sounds.sync()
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
  if(g.kind==='drop'&&!seeking){if(g.max<10){if(e.pointerType==='touch')suppressTap=true;activate()}return}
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
const annotations={'23':['画面说明','东村巷口为情境演绎，故居实景待核。'],'24':['画面说明','本篇采用演绎插画，未收录汇编所列油画。'],'25':['画面说明','本篇采用演绎插画，未附纪念馆展陈照片。']}
const hero={'23':'23B','24':'24C','25':'Y07'}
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
  const resume=modal==='toc'&&!immediate&&!paused&&ready&&!ended()&&reel.shots[index].lines.length&&!revisiting&&!held()
  record();modal='';$('scene-ui').inert=false
  $('contents').setAttribute('aria-expanded','false')
  if(immediate){hidePanel();return}
  motion.onfinish=hidePanel;motion.reverse();shadeMotion.reverse()
  origin.focus({preventScroll:true})
  if(resume)stepLine(0);else run()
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
const finale=(()=>{
const pictures={qr:"media/63ef1505948b075d08c014e4.webp","river":"media/2f46143fff30d0385b228392.webp","hill":"media/f992a6ae4bb8233a1b02f391.webp","rind":"media/b74ba7aedc73e0ae5c68d8bc.webp","gate":"media/2b562be406706e1db05d98bd.webp","wall":"media/2792020d175c86a8ac15e9d1.webp","lane":"media/398abf0fb5f183cc6350bd9c.webp","trail":"media/c256c11f3b6478380bf42085.webp","now":"media/437b7bdaf8e575e978e0a350.webp","ridge":"media/222921a26397d3bfbd858b01.webp","money":"media/f5cc748395c865d97879ca81.webp","bowl":"media/df4876c2ad2e83baccc3d6d0.webp","food":"media/ce674fc9114c61a5371cbadc.webp","student":"media/0d94756bd4d81a1a4c24e69b.webp","scroll":"media/5b3be4e5bb82d8ef619cdcfc.webp","witness":"media/3e48dcf74585d4f0ad7a547a.webp","flame":"media/e9734225133db0488f64bd05.webp","paint":"media/5621d5954c97447dfe043196.webp","name":"media/0c5baf29191f2525612ec479.webp","fiber":"media/b43931e319399a413ecb5e73.webp"},speech=[{"a":21,"b":25,"role":"男","text":"山河为证，岁月为铭。"},{"a":25,"b":30,"role":"女","text":"红军的脚步曾踏遍云南的山川大地，"},{"a":30,"b":35,"role":"男","text":"留下了军民鱼水深情的动人故事，"},{"a":35,"b":40,"role":"女","text":"也留下了弥足珍贵的精神财富。"},{"a":40,"b":44,"role":"男","text":"让我们共同铭记这段历史，"},{"a":44,"b":50,"role":"女","text":"传承长征精神，汲取前行力量。"}]
const poster=(()=>{// 读完演绎或手记的书内编号。按章核对，过滤重复和超出范围的编号。
const chapters = [
  ['战略运筹','运筹帷幄','巧布棋局，挥师北上',1,4],
  ['浴血奋战','浴血山河','浴血山河，忠骨流芳',5,8],
  ['纪律如铁','秋毫无犯','秋毫无犯，信义昭昭',9,12],
  ['民族团结','同心相与','同心相与，共护山河',13,15],
  ['革命火种','星火燎原','壁上宣言，星火燎原',16,19],
  ['军民鱼水','鱼水情深','患难相护，血脉相连',20,22],
  ['本土英烈','英魂长存','故土豪杰，以身赴义',23,25]
];
function reading(ids){
 const done=new Set(ids.map(Number).filter(n=>Number.isInteger(n)&&n>0&&n<=25));
 const seals=[];
 chapters.forEach((c,i)=>{
  for(let id=c[3];id<=c[4];id++) if(!done.has(id)) return;
  seals.push(i);
 });
 return {read:done.size,seals,full:seals.length===7};
}

async function loadArt(url){
 const im=new Image();setPicture(im,url);await im.decode();return im;
}
async function loadAll(src){
 const pieces=await Promise.all(Object.entries(src).map(async ([k,v])=>[k,await loadArt(v)]));
 return Object.fromEntries(pieces);
}
// 1080 × 1920，纸面左栏为足迹与署名，右栏为扫码入口。
function drawPoster(art,ids,qr){
 const state=reading(ids);
 const {read,seals,full}=state;
 const canvas=document.createElement('canvas');
 canvas.width=1080; canvas.height=1920;
 const g=canvas.getContext('2d');
 const song='"Noto Serif SC","Songti SC","SimSun",serif';
 const hei='"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';
 const red='#922e1c',black='#31251b',gold='#e8c482',warm='#fff3d6';
 function txt(s,x,y,size,family,color,w=500,space=0,align='center',max=990){
  g.save();g.fillStyle=color;g.textBaseline='middle';g.textAlign=align;g.font=w+' '+size+'px '+family;
  g.letterSpacing=space+'px';g.fillText(s,x+(align==='center'?space/2:0),y,max);g.restore()
 }
 function line(x,y,x2,c,w=1.8){g.fillStyle=c;g.fillRect(x,y,x2-x,w)}
 function diamond(x,y,r,col){g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle=col;g.fillRect(-r,-r,2*r,2*r);g.restore()}
 function ornament(y,gap,len,color,center=540){
  for(let s of [-1,1]){
   let x=center+s*gap; const grad=g.createLinearGradient(x,y,x+s*len,y);
   grad.addColorStop(0,color);grad.addColorStop(1,color+'00');line(x,y,x+s*len,grad,2);
   diamond(x,y,5,color);
  }
 }
 function cover(im,x,y,w,h){
 const ratio=Math.max(w/im.width,h/im.height);const sw=w/ratio,sh=h/ratio;
 g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h)
 }
 g.fillStyle='#132021';g.fillRect(0,0,1080,1920);
 cover(art.paint,0,0,1080,1440);
 let sky=g.createLinearGradient(0,0,0,560);sky.addColorStop(0,'#09131075');sky.addColorStop(.5,'#08120e38');sky.addColorStop(1,'#07171100');g.fillStyle=sky;g.fillRect(0,0,1080,560);
 const tw=858,th=art.name.height*tw/art.name.width;
 g.drawImage(art.name,(1080-tw)/2,206-th/2,tw,th);
 ornament(426,258,138,gold);
 txt('红军长征过云南',540,423,48,song,warm,700,13);
 // 下端的纸面沿细小的参差边缘与行军山脊衔接
 g.save();g.beginPath();g.moveTo(0,1372);
 let seed=5438;
 for(let x=0;x<=1084;x+=4){seed=(seed*16807)%2147483647;g.lineTo(x,1370+Math.sin(x*.021)*3+Math.sin(x*.07)*1.2+seed/2147483647*5)}
 g.lineTo(1080,1920);g.lineTo(0,1920);g.closePath();g.clip();
 g.fillStyle='#f1e4cc';g.fillRect(0,1360,1080,580);
 g.globalAlpha=.68;cover(art.fiber,-26,1360,1132,600);g.globalAlpha=1;
 const shade=g.createLinearGradient(0,1370,0,1920);shade.addColorStop(0,'#70390030');shade.addColorStop(.055,'#fff7de25');shade.addColorStop(.75,'#fff7de38');shade.addColorStop(1,'#bd804218');
 g.fillStyle=shade;g.fillRect(0,1360,1080,580);g.restore();
 // 海报的落款和码图共用下沿，印章随实际完成篇数排列。
 const left=347,right=860
 ornament(1472,159,124,'#ab7640',left)
 txt(full?'全卷读毕':'阅读足迹',left,1468,55,song,red,800,9)
 const report='已读 '+read+' 则故事　·　读完 '+seals.length+' 篇'
 txt(report,left,1564,38,hei,black,500,1,'center',574)
 if(seals.length){
  const step=Math.min(140,588/seals.length)
  const size=Math.min(116,step-6)
  seals.forEach((n,k)=>{
   const x=seals.length===1?129:left+(k-(seals.length-1)/2)*step
   g.save()
   g.translate(x,1682)
   g.rotate([-3,2,-3,2,-2,3,-2][n]*Math.PI/180)
   g.drawImage(art['s'+n],-size/2,-size/2,size,size)
   g.restore()
  })
  if(seals.length===1)txt(chapters[seals[0]][2],419,1682,40,song,'#513620',700,2,'center',435)
 }else{
  txt('山河为证，岁月为铭。',left,1682,47,song,'#573d2a',700,4)
 }
 line(58,1777,636,'#ab815782',2)
 txt('云南财经大学传媒与设计艺术学院',left,1836,34,hei,'#473526',500,2,'center',580)

 // 原图含四格白边，共 41 格。每格精确落在八个输出像素上，细金线只画在白边外。
 const side=41*8,x=right-side/2,y=1448
 g.save()
 g.strokeStyle='#a87a47'
 g.lineWidth=2
 g.strokeRect(x-6,y-6,side+12,side+12)
 g.imageSmoothingEnabled=false
 g.drawImage(qr,x,y,side,side)
 g.restore()
 txt('扫码阅读长卷',right,1836,36,song,red,700,6)

 return {canvas,state,report};
}


 return {drawPoster,reading}
})()
const film=$('film'),g=film.getContext('2d',{alpha:false}),endBox=$('ending'),verse=$('verse')
const art=new Map(),stamps=[],maskCache=new Map()
let w=0,h=0,dpr=1,backdrop,transition,fromStory=false
const curve=(t,a,b)=>ramp(t,a,b),mixAt=(a,b,t)=>a+(b-a)*t
const scenes=[
 [0,'river',1.085,1.015,.48,.46],[2,'hill',1.01,1.066,.35,.46],
 [4,'rind',1.085,1.17,.55,.39],[5.5,'gate',1.07,1.15,.5,.43],
 [7,'wall',1.045,1.105,.32,.41],[9,'lane',1.125,1.06,.72,.39],
 [11,'trail',1.14,1.015,.42,.406],[13,'lane',1.075,1,.61,.39],
 [21,'trail',1.03,1.12,.53,.39],[25,'ridge',1.22,1.008,.45,.36],
 [30,'money',1.035,1.115,.47,.48],[31.5,'bowl',1.105,1.045,.55,.415],
 [33,'food',1.06,1.14,.41,.39],[35,'wall',1.095,1.005,.52,.4],
 [40,'scroll',1.56,1,.48,.44],[56,'ridge',1.107,1,.45,.39]
]
const cues=[[0,0,0.56],[1.9,1,0.4],[3.15,2,0.32],[4.25,3,0.34],[5.5,7,0.48],[9,8],[13,9],[18,10],[19.5,11],[21,12],[23,13],[28,14],[44,15]]
const moments=[0,1.9,3.15,4.25,5.5,8.15,9,13,18,19.5,21,23,25.5,28,32,38,44,48]
const filmLength=moments[moments.length-1],trim=12
// 进度条和手势使用成片秒数。画布仍按各镜原时码取景，保留每一镜完整的运镜幅度。
function sourceTime(time,cut=indexAt(time)){
 if(time>=9)return time+trim
 const [at,i]=cues[cut]
 return mixAt(scenes[i][0],scenes[i+1][0],(time-at)/(cues[cut+1][0]-at))
}
const points=[[.77,.252],[.238,.31],[.81,.405],[.224,.483],[.76,.544],[.288,.641],[.71,.719]]
function fetchArt(key,url=pictures[key]){
 if(!art.has(key)){
  const img=new Image()
  setPicture(img,url)
  const item={img,ok:false}
  item.ready=img.decode().then(()=>{item.ok=true;return img})
  art.set(key,item)
  item.ready.catch(()=>{if(art.get(key)===item)art.delete(key)})
 }
 return art.get(key)
}
function resources(cut){
 const i=cues[cut]?.[1]
 const k=scenes[i]?.[1]
 if(!k)return []
 const keys=[k]
 if(i===7)keys.push('now')
 if(i===13)keys.push('student')
 if(i===8)keys.push('witness')
 if(i>=14)keys.push('flame')
 if(i===14)for(const j of state.seals)keys.push('s'+j)
 return keys
}
function size(){
 w=root.clientWidth;h=root.clientHeight;dpr=Math.min(devicePixelRatio||1,2)
 film.width=Math.round(w*dpr);film.height=Math.round(h*dpr)
 g.setTransform(dpr,0,0,dpr,0,0)
 backdrop=document.createElement('canvas')
 backdrop.width=film.width;backdrop.height=film.height
 transition=backdrop.getContext('2d')
}
function veil(y0,y1,color='#0b0907'){
 const grad=g.createLinearGradient(0,h*y0,0,h*y1)
 grad.addColorStop(0,color+'00');grad.addColorStop(.55,color+'99');grad.addColorStop(1,color)
 g.fillStyle=grad;g.fillRect(0,0,w,h)
}
function glowAt(x,y,a,b,opacity,colour='255,213,144'){
 g.save();g.translate(w*x,h*y);g.scale(w*a,h*b)
 const grad=g.createRadialGradient(0,0,0,0,0,1)
 grad.addColorStop(0,'rgba('+colour+','+opacity+')');grad.addColorStop(1,'rgba('+colour+',0)')
 g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
}
// 仅提取有余量的近景边缘。主体与脚下山脊共用同一景深，切勿拆开人物。
const mattes={
 river:['M0 437 L75 445 136 477 216 501 300 514 400 555 V900H0Z',-.045,.015],
 gate:['M0 0H400V58L220 134 101 153 67 239 34 452 0 530Z',-.052,0],
 trail:['M0 0H400V48L215 105 143 97 83 160 36 178 0 214Z',-.046,-.015],
 ridge:['M0 330 L400 418V900H0Z',.028,.016],
 scroll:['M0 783L112 767 192 741 264 690 335 660 400 646V930H0Z',.02,.028]
}
function foreground(k,rect,amount){
 if(!mattes[k]||reduce.matches||!amount)return
 const [path,dx,dy]=mattes[k],im=art.get(k).img
 if(!maskCache.has(k)){
  const layer=document.createElement('canvas')
  layer.width=im.width;layer.height=im.height
  const ct=layer.getContext('2d')
  ct.scale(im.width/400,im.width/400);ct.filter='blur(19px)';ct.fill(new Path2D(path));ct.filter='none'
  ct.globalCompositeOperation='source-in';ct.drawImage(im,0,0,400,400*im.height/im.width)
  maskCache.set(k,layer)
 }
 const [x,y,r,s]=rect
 g.drawImage(maskCache.get(k),x+dx*r*amount,y+dy*r*amount,r,s)
}
// 今昔同机位。在一张离屏画布中让日光从门缝漫向屋檐和石街。
// 先过花枝，再到行人。红墙的交接沿旧墙阴影掠过，使两组人物错开。
function daylight(k,rect,p){
 if(p<=0)return
 const image=art.get(k).img
 if(p>=1){g.drawImage(image,...rect);return}
 if(reduce.matches){g.globalAlpha=curve(p,.43,.57);g.drawImage(image,...rect);g.globalAlpha=1;return}
 const c=transition
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h)
 c.drawImage(image,...rect)
 c.globalCompositeOperation='destination-in'
 const street=k==='now',u=street?.31:.16
 const x=rect[0]+rect[2]*u,y=rect[1]+rect[3]*(street?.31:.36)
 c.save();c.translate(x,y);c.scale(1,1.56)
 const radius=mixAt(-.32,1.19,p)*w
 const grad=c.createRadialGradient(0,0,Math.max(0,radius),0,0,Math.max(.01,radius+.32*w))
 grad.addColorStop(0,'rgba(0,0,0,'+Math.min(1,p*6)+')');grad.addColorStop(1,'transparent')
 c.fillStyle=grad;c.fillRect(-w,-h,2*w,2*h);c.restore()
 c.globalCompositeOperation='source-over'
 g.drawImage(backdrop,0,0,w,h)
}
function drawWord(k,cx,cy,maxWidth,maxHeight,alpha,reveal=1){
 if(alpha<=0)return
 const im=art.get(k).img,scale=Math.min(maxWidth*w/im.width,maxHeight*h/im.height)
 const W=scale*im.width,H=scale*im.height,X=cx*w-W/2,Y=cy*h-H/2
 g.save();g.globalAlpha=alpha
 if(reveal<1&&!reduce.matches){
  // 分行沿着笔锋亮起，透明边与纸上原字保留。
  const c=transition
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h)
  c.drawImage(im,X,Y,W,H);c.globalCompositeOperation='destination-in'
  const rows=k==='witness'?2:1
  for(let i=0;i<rows;i++){
    const f=curve(reveal,i*.39,rows===1?1:.61+i*.39),tx=X+W*(f*1.35-.35)
    const grad=c.createLinearGradient(tx,0,tx+.35*W,0)
    grad.addColorStop(0,'black');grad.addColorStop(1,'transparent')
    c.save();c.beginPath();c.rect(0,Math.round(Y+i*H/rows),w,Math.round(Y+(i+1)*H/rows)-Math.round(Y+i*H/rows));c.clip()
    c.fillStyle=grad;c.fillRect(0,0,w,h);c.restore()
  }
  c.globalCompositeOperation='source-over';g.drawImage(backdrop,0,0,w,h)
 }else g.drawImage(im,X,Y,W,H)
 g.restore()
}
// 卷尾只给读完的篇章按篇序落印。所有阶段取影片时间，暂停、拖动和回看共用同一帧。
const sealContact=50.28,sealSpacing=.55,sealDrop=.22
const sealTilt=[-.06,.03,-.04,.025,-.04,.04,-.035]

// 触纸后快速受压，再缓慢卸力。只带动画卷与纸上的印记，题字、署名和控件不动。
function sealPressure(dt){
 if(dt<0||dt>=.17)return 0
 if(dt<.032)return 1-(1-dt/.032)**2
 return 1-curve(dt,.032,.17)
}
function scrollIndent(t){
 if(reduce.matches||t<sealContact)return 0
 const n=Math.floor((t-sealContact)/sealSpacing)
 if(n>=state.seals.length)return 0
 return Math.min(2.4,h*.0029)*sealPressure(t-sealContact-n*sealSpacing)
}

function drawSeals(t,x,y,W,H){
 const size=Math.min(w*.121,h*.06),still=reduce.matches
 // 短屏的山谷上沿会被裁切。为第一枚近景大印留足题字下方的空间。
 const top=h*.18,firstY=top+size*.91+scrollIndent(t)
 state.seals.forEach((j,n)=>{
  const dt=t-(sealContact+n*sealSpacing)
  if(dt< -sealDrop)return
  const [rx,ry]=points[j],cx=x+W*rx,cy=j===0?Math.max(y+H*ry,firstY):y+H*ry
  let width=size,height=size
  g.save()
  if(still){
   g.globalAlpha=curve(dt,-.12,0)
   g.translate(cx,cy)
  }else{
   // 前段显形，末段加速下压。近处的投影随距离收紧，压实后还原原章。
   const fall=1+Math.min(0,dt)/sealDrop
   const lift=1-fall*fall*fall
   const press=sealPressure(dt)
   const scale=1+.74*lift
   width=size*(scale+.022*press)
   height=size*(scale-.055*press)
   const rise=Math.min(size*.48,Math.max(0,cy-top-size*.91))
   g.translate(cx,cy-rise*lift)
   g.globalAlpha=curve(dt,-sealDrop,-.132)*(.76+.24*fall)
   if(dt<.16){
    const shadow=1-curve(dt,0,.16)
    g.shadowColor='rgba(26,9,3,'+(.64*shadow)+')'
    g.shadowBlur=dpr*size*(.045+.21*lift)
    g.shadowOffsetY=dpr*size*(.018+.25*lift)
   }
  }
  g.rotate(sealTilt[j])
  g.drawImage(art.get('s'+j).img,-width/2,-height/2,width,height)
  g.restore()
 })
}

function shot(i,t){
 const [start,k,z0,z1,ax,ay]=scenes[i],end=scenes[i+1]?.[0]??60
 const p=curve(t,start,Math.min(end,i===14?44:i===7?18:end))
 const im=art.get(k).img,z=reduce.matches?1:mixAt(z0,z1,p)
 let W=Math.max(w,h*im.width/im.height)*z,H=W*im.height/im.width
 let x=(w-W)*ax,y=(h-H)*ay
 if(k==='scroll'){W=w*z;H=W*im.height/im.width;x=(w-W)*.5;y=(h-H)*.47+scrollIndent(t)}
 if(k==='ridge'&&i===15){
  W=Math.max(w,h*.46)*z;H=W*im.height/im.width
  x=(w-W)/2;y=h*(h<=700?.416:.465)-H*.47
 }
 const rect=[x,y,W,H]
 g.fillStyle='#0b0907';g.fillRect(0,0,w,h)
 g.drawImage(im,...rect)
 if(i===7)daylight('now',rect,curve(t,14.35,19))
 if(i===13)daylight('student',rect,curve(t,36.3,38.85))
 if(!reduce.matches){
  if(i===7)glowAt(.25+.55*curve(t,14,18),.39,.4,.45,.155*Math.sin(Math.PI*curve(t,14,19)))
  if(['river','hill','ridge','trail','scroll'].includes(k)){
    const shift=curve(t,start,end)
    const fogY=k==='trail'?.342:k==='scroll'?.504:.36
    glowAt(-.46+1.96*shift,fogY,.6,.034,.12*Math.sin(shift*Math.PI),'245,230,203')
  }
  if(k==='river'||k==='scroll'||k==='trail')glowAt(k==='river'?.44:.52,k==='river'?.49:.32,.26,.027,.115*Math.sin(p*Math.PI))
  foreground(k,rect,1-p)
 }
 if(k==='scroll'){
  g.globalAlpha=curve(t,43.4,44.4);veil(.254,.159);g.globalAlpha=1
  if(t>=49.45){
   const dim=curve(t,49.45,50.18)
   g.globalAlpha=dim;veil(.717,.816);g.globalAlpha=1
   drawSeals(t,x,y,W,H)
  }
 }
 if(i===8){
  veil(.48,.637)
  drawWord('witness',.5,.721,.82,.226,curve(t,21,21.48)*(1-curve(t,24.62,25)),curve(t,21,22.92))
 }
 if(i===15)veil(h<=700?.41:.46,h<=700?.514:.55)
}
const breaks=[0,5,3,4,3,7]
function paintFilm(time,cut){
 const [at,i,fade]=cues[cut],t=sourceTime(time,cut)
 const short=h<=700,still=reduce.matches,start=scenes[i][0]
 const duration=still?.15:i===15?1.55:i===14?1.04:[2,3,10,11,12].includes(i)?.38:.74
 const blend=curve(time,at,at+(still?duration:fade??duration))
 shot(i,t)
 if(blend<1&&i>0){
  const c=transition
  // 先存新景，画旧景，再按同一缓动曲线揭开。无须取屏幕像素。
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='copy';c.drawImage(film,0,0);c.globalCompositeOperation='source-over'
  // 旧景结尾的题字和今昔画面已完成，不再占用离屏蒙版。
  const previous=cues[cut-1][1]
  shot(previous,scenes[previous+1][0])
  g.globalAlpha=blend;g.drawImage(backdrop,0,0,w,h);g.globalAlpha=1
 }else if(i===0&&blend<1&&fromStory){g.globalAlpha=1-blend;g.drawImage(canvas,0,0,w,h);g.globalAlpha=1}
 if(t>=44){
  const u=still?curve(t,56.7,56.9):curve(t,56,57.8)
  const titleY=mixAt(.119,short?.509:.554,u)
  const fade=1-.92*Math.sin(Math.PI*u)
  drawWord('flame',.5,titleY,mixAt(.77,.701,u),.123,curve(t,44,44.52)*fade,curve(t,44,45.9))
 }
 const j=speech.findIndex(l=>t>=l.a&&t<l.b),l=speech[j]
 if(verse.dataset.index!==String(j)){
   verse.dataset.index=j+''
   verse.textContent=j>0?l.text.slice(0,breaks[j])+'\n'+l.text.slice(breaks[j]):''
   if(j===0)film.setAttribute('aria-label',l.text)
   else film.setAttribute('aria-label',j===5?'薪火相传':'山河为卷')
 }
 if(j>0)verse.style.opacity=Math.min(curve(t,l.a,l.a+.43),1-curve(t,l.b-.32,l.b))
 const sig=$('signature'),footer=$('dedication')
 sig.hidden=t<50;footer.hidden=t<57.42
 if(!sig.hidden)sig.style.opacity=curve(t,50.15,51.31)
 if(!footer.hidden)footer.style.opacity=curve(t,57.42,58.78)
}


let wordsPCM,wordsJob,wordsRetry=0;function loadWords(){if(!wordsJob&&performance.now()>=wordsRetry)wordsJob=mediaBytes('media/0fc71a7ee6fe0be2a50c0389.bin').then(b=>{wordsPCM=new Int16Array(b)}).catch(()=>{wordsJob=null;wordsRetry=performance.now()+2000;console.warn('寄语暂未载入')});return wordsJob}
// 仅一条非循环的寄语轨。拖动、暂停和返回时让上一条短淡出。
let wordsBuffer=null,spoken=null
function stopWords(){
 if(!spoken)return
 const {src,level}=spoken,now=ctx.currentTime
 spoken=null
 level.gain.cancelScheduledValues(now)
 level.gain.setTargetAtTime(0,now,.004)
 src.stop(now+.024)
}
function syncWords(t,playing){
 if(!playing||t<20.8||t>=50){stopWords();return}
 const now=ctx.currentTime
 if(spoken&&Math.abs(now-spoken.origin-t)<.12)return
 stopWords()
 if(!wordsBuffer){
   if(!wordsPCM){loadWords();return}
   const bytes=wordsPCM
   wordsBuffer=ctx.createBuffer(1,bytes.length,24000)
   const data=wordsBuffer.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=bytes[i]/32768
   wordsPCM=null
 }
 const src=ctx.createBufferSource(),level=ctx.createGain()
 src.buffer=wordsBuffer
 src.connect(level).connect(ctx.destination)
 level.gain.value=0
 level.gain.setTargetAtTime(1,now,.004)
 spoken={src,level,origin:now-t}
 src.onended=()=>{src.disconnect();level.disconnect();if(spoken?.src===src)spoken=null}
 src.start(now+Math.max(0,21-t),Math.max(0,t-21))
}

// 同一首配乐续播。山风与脚步共用短噪声源，但各自独立淡出。
let wind=null,noise=null,sealPlayed=false
function haltAir(){
 if(!wind)return
 const now=ctx.currentTime
 wind.g.gain.setTargetAtTime(0,now,.024)
 wind.src.stop(now+.18);wind=null
}
function foleyAt(freq,level,len){
 if(!noise||quiet||!gain||document.hidden||pausedFilm||overlay)return
 const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain(),now=ctx.currentTime
 src.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=.8
 src.connect(f).connect(v).connect(gain)
 v.gain.setValueAtTime(.00001,now);v.gain.linearRampToValueAtTime(level,now+.01)
 v.gain.exponentialRampToValueAtTime(.00001,now+len)
 src.start(now,1);src.stop(now+len)
}
function audioFilm(time,last=time){
 const t=sourceTime(time),prior=sourceTime(last)
 const enabled=page==='ending'&&!quiet&&!document.hidden&&ctx?.state==='running'
 const playing=enabled&&!pausedFilm&&!overlay&&!drag&&!waiting
 if(playing&&time<9&&!wordsJob)loadWords()
 syncWords(time+trim,playing)
 const volume=overlay?.19:pausedFilm||drag?.28:t<13?.67:t<21?.68-.5*curve(t,13,19):t<49?.18+.16*curve(t,21,23):.34+.33*curve(t,49,54)
 if(Math.abs(volume-endingLevel)>.008){endingLevel=volume;score.sync()}
 $('endVolume').setAttribute('aria-pressed',String(!!(enabled&&(score.playing||wind||spoken))))
 $('strike').style.display=enabled&&(score.playing||wind||spoken)?'none':''
 if(!playing||t>=22){haltAir()}
 if(!playing)return
 if(!noise){
  noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate)
  const x=noise.getChannelData(0)
  for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1
 }
 if(t<22&&!wind){
  const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain()
  src.buffer=noise;src.loop=true;f.type='bandpass';f.frequency.value=393;f.Q.value=.81
  v.gain.value=0;src.connect(f).connect(v).connect(gain);src.start();wind={src,g:v}
 }
 if(wind&&(!wind.next||t>=wind.next||t<prior)){
  const intensity=(.058+.045*curve(t,9,15))*(1-.77*curve(t,17,19))*(1-curve(t,21,22))
  wind.g.gain.setTargetAtTime(intensity,ctx.currentTime,.19);wind.next=t+.12
 }
 if(time-last>.3)return
 for(const [s,k] of [[.54,.59],[1.3,.46],[2.06,.31],[4.65,.30],[5.41,.18],[6.17,.09]])if(last<s&&time>=s)foleyAt(164,k,.36)
 if(!sealPlayed&&state.seals.length&&prior<sealContact&&t>=sealContact){
   sealPlayed=true;foleyAt(146,1.02,.43);foleyAt(550,.20,.16)
 }
}

let state,ids,frameId,lastAt,clockTime=0,pausedFilm=false,drag=null,waiting=false,overlay='',startPoint=null,token=0,fadeTimer,posterToken=0
const knob=$('filmTime'),play=$('endPlay'),close=$('endClose'),sheet=$('endOverlay')
knob.max=filmLength
function preview(){
 $('gate').style.setProperty('--ridge','url('+pictures.ridge+')')
 $('gate').style.setProperty('--witness','url('+pictures.witness+')')
}
function progress(){
 ids=completedStoryIds()
 state=poster.reading(ids)
 $('footprint').textContent=state.full?'全卷读毕':'阅读足迹'
 $('totals').innerHTML='已读 <b>'+state.read+'</b> / '+stories.length+' 则<i></i>读完 <b>'+state.seals.length+'</b> / '+chapters.length+' 篇'
}
function controls(){
 endBox.classList.remove('clean');clearTimeout(fadeTimer)
 $('shuttle').hidden=clockTime>=50-trim
 const mode=clockTime>=filmLength?'重播':pausedFilm?'播放':'暂停'
 play.setAttribute('aria-label',mode)
 const d=mode==='重播'?'M4 9a8 8 0 1 1 1 8M4 3v6h6':pausedFilm?'M6 4v16l13-8z':'M8 5v14m8-14v14'
 play.innerHTML='<svg viewBox="0 0 24 24"><path stroke-width="2" d="'+d+'"/></svg>'
 if(!pausedFilm&&!drag&&!overlay&&clockTime<50-trim)fadeTimer=setTimeout(()=>{
   if(clockTime<50-trim&&!pausedFilm&&!drag&&!overlay)endBox.classList.add('clean')
 },2350)
}
function mirror(){
 knob.value=clockTime
 knob.style.setProperty('--now',clockTime/filmLength*100+'%')
 knob.setAttribute('aria-valuetext',Math.floor(clockTime)+' 秒，共 '+filmLength+' 秒')
 const done=clockTime>=filmLength
 if($('shuttle').hidden!==(clockTime>=50-trim)||done!==(play.getAttribute('aria-label')==='重播'))controls()
}
function indexAt(t){let i=cues.length-1;while(i&&cues[i][0]>t)i--;return i}
function redraw(){
 if(page!=='ending')return
 const i=indexAt(clockTime),request=++token
 const needed=new Set([...resources(i),...resources(i-1)])
 const busy=Array.from(needed,k=>fetchArt(k)).filter(x=>!x.ok)
 if(busy.length){
   waiting=true;audioFilm(clockTime)
   Promise.all(busy.map(x=>x.ready)).then(()=>{
    if(request===token){waiting=false;lastAt=performance.now();redraw();schedule()}
   }).catch(()=>{if(request===token){waiting=false;pausedFilm=true;verse.textContent='画面加载失败，请轻触播放重试';for(const k of needed)if(!art.get(k)?.ok)art.delete(k);controls()}})
   return
 }
 waiting=false
 for(const k of resources(i+1)){needed.add(k);fetchArt(k).ready.catch(()=>{})}
 for(const k of art.keys())if(!needed.has(k)&&!k.startsWith('s')&&k!=='flame'&&k!=='witness'){art.delete(k);maskCache.delete(k)}
 paintFilm(clockTime,i);mirror()
}
function schedule(){
 cancelAnimationFrame(frameId)
 if(page!=='ending')return
 audioFilm(clockTime)
 if(!pausedFilm&&!overlay&&!document.hidden&&!drag&&!waiting&&clockTime<filmLength)frameId=requestAnimationFrame(tickFilm)
}
function tickFilm(now){
 if(page!=='ending'||pausedFilm||document.hidden||drag||overlay||waiting)return
 const old=clockTime
 clockTime=Math.min(filmLength,clockTime+Math.min(.2,Math.max(0,(now-lastAt)/1000)));lastAt=now
 redraw();audioFilm(clockTime,old)
 if(!waiting&&clockTime<filmLength)frameId=requestAnimationFrame(tickFilm)
}
function jump(t){
 if(page!=='ending'||overlay)return
 stopWords()
 clockTime=Math.max(0,Math.min(filmLength,t));lastAt=performance.now()
 if(!quiet&&clockTime<filmLength&&!wordsJob)loadWords()
 if(clockTime===0)sealPlayed=false
 redraw();controls();schedule()
}
function pause(){
 if(overlay)return
 if(clockTime>=filmLength){pausedFilm=false;return jump(0)}
 pausedFilm=!pausedFilm
 if(!pausedFilm&&verse.textContent.includes('加载失败')){delete verse.dataset.index;redraw()}
 lastAt=performance.now();controls();schedule()
}
function step(delta){
 const dest=delta>0?moments.find(t=>t>clockTime+.06):[...moments].reverse().find(t=>t<clockTime-.38)
 if(dest===undefined){if(delta<0)history.back();return}
 jump(dest)
}
function open(restoring=false){
 if(page==='ending')return
 const atEnd=restoring||page==='index'
 if(page==='book'||page==='index'){prelude.stop();show('pages',false);show('controls',false)}
 fromStory=page==='story'
 if(fromStory){exit(true);save();show('answer',false);show('goNext',false)}
 if(page==='read')dismissRead()
 cancelAnimationFrame(timer);point=null
 page='ending';progress(); $('signature').style.opacity='0'
 if(!restoring)history.pushState({scrollBook:1,screen:'ending'},'')
 show('gate',false);show('ending',true)
 for(const node of root.children)if(node!==endBox)node.inert=true
 endBox.focus();endBox.style.setProperty('--fiber','url('+pictures.fiber+')')
 $('originalWords').textContent=speech.map(l=>l.text).join('')
 for(const j of state.seals)fetchArt('s'+j,seals[chapters[j]].src).ready.catch(()=>{})
 size()
 if(fromStory)g.drawImage(canvas,0,0,w,h)
 else endBox.animate([{opacity:0},{opacity:1}],{duration:reduce.matches?130:560,fill:'none'})
 pausedFilm=false;clockTime=0;overlay='';sealPlayed=false;drag=null
 sheet.hidden=true;verse.textContent='';delete verse.dataset.index;show('signature',false);show('dedication',false)
 score.sync();jump(atEnd?filmLength:0)
}
function leave(){
 ++token;++posterToken;cancelAnimationFrame(frameId);clearTimeout(fadeTimer);haltAir();stopWords()
 for(const e of endBox.children)e.inert=false
 overlay='';drag=null;startPoint=null;sheet.hidden=true;endBox.hidden=true
 for(const node of root.children)node.inert=false
 page='cover';show('controls',true);show('front',true);show('pages',false)
 toCover();score.sync()
 art.clear();maskCache.clear();transition=backdrop=null;canvas.width=canvas.height=film.width=film.height=0
}
function restore(s){
 if(page!=='ending')open(true)
 if(s.panel)showOverlay(s.panel,true)
 else if(overlay)hideOverlay()
}
async function destination(name){
 if(name==='share')return showOverlay(name)
 if(!readyCover)await coverReady()
 if(page!=='ending'||overlay)return
 leave()
 if(name==='chapters')await route(-1)
 else saveScreen('cover')
}
function showOverlay(mode,back=false){
 if(overlay||page!=='ending')return
 overlay=mode
 if(!back)history.pushState({scrollBook:1,screen:'ending',panel:mode},'')
 schedule()
 const share=mode==='share',ticket=++posterToken
 $('overlayTitle').textContent=share?'分享长卷':'资料与制作'
 $('endShare').hidden=!share;$('credits').hidden=share
 for(const e of endBox.children)if(e!==sheet)e.inert=true
 sheet.hidden=false;close.focus()
 $('credits').scrollTop=0
 if(!reduce.matches)sheet.animate([{opacity:0,transform:'translateY(4%)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
 if(!share)return
 const image=$('souvenir'),save=$('savePrint'),actions=$('printActions')
 actions.hidden=true;image.hidden=true
 $('posterTip').textContent='正在绘制纪念海报…'
 const keys=['paint','name','fiber','qr',...state.seals.map(j=>'s'+j)]
 Promise.all(keys.map(k=>fetchArt(k).ready)).then(images=>{
  if(ticket!==posterToken)return
  const data=Object.fromEntries(keys.map((k,j)=>[k,images[j]]))
  const result=poster.drawPoster(data,ids,data.qr)
  image.alt=result.report+'。扫描右下角二维码阅读《山河为卷》。'
  image.src=save.href=result.canvas.toDataURL('image/jpeg',.94)
  image.hidden=actions.hidden=false
  $('posterTip').textContent='长按海报可保存图片或识别二维码'
 }).catch(()=>{if(ticket===posterToken)$('posterTip').textContent='海报加载失败，请返回后重试'})
}
function hideOverlay(){
 const origin=overlay==='share'?endBox.querySelector('[data-view=share]'):$('sources')
 ++posterToken;sheet.hidden=true;overlay=''
 for(const e of endBox.children)e.inert=false
 origin.focus();lastAt=performance.now();controls();schedule()
}
$('endBack').onclick=()=>history.back()
$('endSkip').onclick=()=>jump(filmLength)
$('sources').onclick=()=>showOverlay('info')
close.onclick=()=>history.back()
const shareLink='https://chi-fannn.github.io/ShanHe-history/'
$('copyPrint').onclick=async()=>{
 const ticket=posterToken
 try{
  await navigator.clipboard.writeText(shareLink)
  if(ticket===posterToken)$('posterTip').textContent='长卷链接已复制'
 }catch{
  if(ticket!==posterToken)return
  // 微信或非安全上下文不允许写剪贴板时，可直接长按选择。
  const tip=$('posterTip')
  tip.textContent=shareLink
  const range=document.createRange()
  range.selectNodeContents(tip)
  const selection=getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
 }
}
for(const b of endBox.querySelectorAll('[data-view]'))b.onclick=()=>destination(b.dataset.view)
play.onclick=()=>{pause();if(!pausedFilm)play.blur()}
$('endVolume').onclick=()=>{
 mute(!quiet&&ctx?.state==='running')
 if(ctx&&!ctx.endingBound){ctx.endingBound=true;listen(ctx,'statechange',()=>{if(page==='ending')audioFilm(clockTime)})}
 $('endVolume').blur();controls();schedule()
}
knob.onpointerdown=e=>{drag={t:clockTime};knob.setPointerCapture(e.pointerId);schedule()}
knob.oninput=()=>jump(+knob.value)
knob.onpointerup=()=>{drag=null;knob.blur();lastAt=performance.now();controls();schedule()}
knob.onpointercancel=()=>{if(drag){const t=drag.t;drag=null;jump(t)}}
// 刚上滑换页时浏览器可能省掉第一次合成 click，沿用故事页的触摸去重。
let pressedEnd=null
endBox.addEventListener('pointerdown',e=>{
 const b=e.target.closest('button')
 pressedEnd=e.isPrimary&&e.pointerType==='touch'&&b?{b,x:e.clientX,y:e.clientY,id:e.pointerId}:null
})
endBox.addEventListener('pointercancel',()=>{pressedEnd=null})
endBox.addEventListener('pointerup',e=>{
 const a=pressedEnd;pressedEnd=null
 if(!a||a.id!==e.pointerId)return
 suppressTap=true
 if(Math.hypot(e.clientX-a.x,e.clientY-a.y)<10&&a.b.contains(document.elementFromPoint(e.clientX,e.clientY)))a.b.click()
})
endBox.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||overlay||e.target.closest('button,input,a')){startPoint=null;return}
 startPoint=[e.clientX,e.clientY]
})
endBox.addEventListener('pointercancel',()=>startPoint=null)
endBox.addEventListener('pointerup',e=>{
 if(!startPoint||overlay)return
 const dx=e.clientX-startPoint[0],dy=e.clientY-startPoint[1];startPoint=null
 if(Math.abs(dy)>46&&Math.abs(dy)>Math.abs(dx)*1.35)step(dy<0?1:-1)
 else if(Math.hypot(dx,dy)<10)controls()
})
listen(document,'keydown',e=>{
 if(page!=='ending'||e.repeat)return
 if(e.key==='Escape'){e.preventDefault();history.back();return}
 if(overlay){
  if(e.key==='Tab'){
    e.preventDefault()
    const stops=[close]
    if(overlay==='share'&&!$('printActions').hidden)stops.push($('savePrint'),$('copyPrint'))
    const next=stops.indexOf(document.activeElement)+(e.shiftKey?-1:1)
    stops[(next+stops.length)%stops.length].focus()
  }
  return
 }
 if(e.target===knob)return
 if(e.key==='End')jump(filmLength)
 else if(e.key==='Home')jump(0)
 else if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft'].includes(e.key))step(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)
 else if(e.code==='Space'&&!e.target.closest('button,a'))pause()
 else if(e.key==='Tab'){controls();return}
 else return
 e.preventDefault()
})
let wheelAt=0
endBox.addEventListener('wheel',e=>{
 if(overlay||Math.abs(e.deltaY)<24||performance.now()-wheelAt<550)return
 wheelAt=performance.now();step(Math.sign(e.deltaY))
})
listen(document,'visibilitychange',()=>{
 if(page!=='ending')return
 lastAt=performance.now();schedule()
})
new ResizeObserver(()=>{if(page==='ending'){size();redraw()}}).observe(root)
return {open,restore,leave,preview,loadWords}


})()
return {scheduleBed,finale,prelude,enter,restore,exit,swipe,mark,decorate,readEnd}


})

