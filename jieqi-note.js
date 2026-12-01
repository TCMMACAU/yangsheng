(function(){
var P=location.pathname.replace(/index\.html$/,"");if(P!=="/yangsheng/"&&P!=="/yangsheng")return;
/* 節氣小記：每半月一則，新的加在最前；from 為開始顯示日期（澳門時間） */
var N=[
{id:"daxue-2026",from:"2026-12-01",term:"大雪",slug:"daxue",when:"12 月 7 日交節 · 至 12 月 22 日冬至",season:"winter",seasonName:"冬藏補腎",
lead:"大雪是冬季第三個節氣。北方此時雪量較盛；澳門幾乎不下雪，卻更接近一年之中較涼的日子，日間也更短。若遇冷空氣南下，早晚溫差可以很大。這半個月仍宜「冬藏」：飲食溫熱、配以家常湯水，不必急於進補；起居早睡，衣著隨氣溫加減，讓身體慢慢收一收。",
parts:[
["飲食","溫熱家常，進補宜緩",[
"可多選家常熱湯與熱粥，配以豆腐、魚類或瘦肉，作為平和的日常選擇；一次不必多。",
"就算想進補，也以家常熱湯為主，一次不必吃得太膩、太熱。",
"湯水、茶飲以溫熱為宜，少喝冰凍飲料；空氣乾燥，記得多喝溫水。"]],
["起居","早睡待日，衣被隨寒",[
"晝更短、夜更長，可再略為提早入睡；早上等天亮、身體自然醒了再起，不必勉強太早。",
"留意天氣預報。遇冷空氣南下，頸項、腰腹與手足及時加衣；澳門日間或仍偏暖，出汗後換乾衣，免得著涼。",
"被褥可按需要略添厚；室內保暖時仍宜適時開窗換氣，避免空氣悶濁又過乾。"]],
["簡單保健","活動肩背，出汗宜微",[
"久坐後可把雙肩慢慢上下、前後轉動數次，動作輕柔，不要甩得太急。",
"散步、慢走仍合適；風大或特別涼的時段，可改在日間較暖時外出，微微出汗即可，不必練到大汗。",
"晚上少一點螢幕，留一段安靜時間再睡。"]]
],
note:"以上只供日常養生參考，不能代替醫師面診。如有持續怕冷、胸悶或其他不適，請及早就醫。"},
{id:"xiaoxue-2026",from:"2026-11-16",term:"小雪",slug:"xiaoxue",when:"11 月 22 日交節 · 至 12 月 7 日大雪",season:"winter",seasonName:"冬藏補腎",
lead:"小雪是冬季第二個節氣。北方開始見雪，但雪量未盛；澳門幾乎不下雪，這半個月更常見的，是早晚更涼、北風與乾燥漸明顯。飲食可繼續溫熱、配一點湯水，不必驟然進補。起居仍宜早睡，手足與膝部留意保暖。",
parts:[
["飲食","溫熱配湯水，潤燥勿過膩",[
"時令蔬食如白菜、豆腐、魚類、番薯，可作日常選擇；湯水、茶飲以溫熱為宜，少喝冰凍飲料。",
"花生、黑豆等平和食材，適量入湯或煮粥即可，一次不必多。",
"空氣轉乾，可適量吃些蘋果等時果，記得多喝溫水；煎炒炸與過辣、過膩的食物宜少。"]],
["起居","早睡護足，空氣勿過乾",[
"晝短夜長，可再略為提早入睡；早上不必勉強太早起，讓身體慢慢醒過來。",
"手套、襪子與膝蓋要注意保暖；澳門日間或仍偏暖，出門按氣溫加減衣物，避免穿得太厚而出汗後著涼。",
"室內若開暖風，空氣容易偏乾，可適當開窗換氣，或在室內放一碗清水；口唇乾燥時可用潤唇膏。"]],
["簡單保健","活動足踝，日間見光",[
"久坐或剛起床時，可把雙腳輕輕繞圈、再慢慢勾腳尖與踩直，每邊約十次，動作宜緩。",
"日照漸短，天氣好時到窗邊或戶外坐一會兒、走一走，讓眼睛和身體接觸一點日光。",
"晚上不妨早點放下螢幕，留一段安靜時間再睡。"]]
],
note:"以上只供日常養生參考，不能代替醫師面診。如有持續怕冷、皮膚乾裂或其他不適，請及早就醫。"},
{id:"lidong-2026",from:"2026-11-01",term:"立冬",slug:"lidong",when:"11 月 7 日交節 · 至 11 月 22 日小雪",season:"winter",seasonName:"冬藏補腎",
lead:"立冬是冬季第一個節氣。古人以「冬藏」形容這段日子：天氣轉涼，人也宜少耗、多收。澳門立冬多仍和暖，北風與乾燥卻會漸明顯。這半個月可以由「備冬」慢慢轉入「冬藏」——飲食略偏溫熱，起居早睡、少大汗，不必一下子大補。",
parts:[
["飲食","溫熱適度，忌過急大補",[
"可適量加入薑、蔥等溫性調味，或以黑芝麻、核桃仁入粥、拌菜，作平和的日常選擇；一次不必多。",
"天氣未見嚴寒，羊肉、火鍋等溫補食物宜少量、分數次，避免一下子吃得太熱太膩。",
"少喝冰凍飲料與雪糕；湯水、茶飲以溫熱為宜，記得多喝溫水。"]],
["起居","早睡晚起，去寒就溫",[
"冬令宜早一點睡、天亮後再起，讓身體有機會收一收。澳門晝夜仍不短，可按自己作息略為提早就寢即可。",
"頸項、腹部與腰部注意保暖；進出冷氣房時多帶一件薄外套，出汗後及時換乾衣，免得著涼。",
"運動宜緩和，如散步、慢走；出汗微微即可，不必練到大汗淋漓。"]],
["簡單保健","護頸暖腹，少熬夜",[
"低頭滑手機時間長了，頸項容易僵。可每小時抬抬頭、慢慢左右轉頸幾次，動作輕柔，不要甩得太急。",
"湧泉在足底前三分之一凹陷處，睡前可用拇指輕輕按揉一至兩分鐘，作日常保養。<b>請先諮詢醫師</b>。",
"天黑得早，心情有時會跟著沉一沉。儘量少熬夜，留一點安靜時間給自己或家人，比趕著補一頓更踏實。"]]
],
note:"以上只供日常養生參考，不能代替醫師面診。如有持續怕冷、腰痛或其他不適，請及早就醫。",related:{text:"天黑得早，有人會覺得心情跟著沉一沉。若想了解調節情緒的做法，可到身心課堂的「解鬱」看看。",href:"https://tcmmacau.github.io/jieyu",label:"了解解鬱 ›"}},
{id:"shuangjiang-2026",from:"2026-10-16",term:"霜降",slug:"shuangjiang",when:"10 月 23 日交節 · 至 11 月 7 日立冬",season:"autumn",seasonName:"秋收潤燥",
lead:"霜降是秋季最後一個節氣。澳門平地少見霜，但北風漸起，早晚溫差拉大，空氣也更乾。這半個月可以由「潤秋燥」慢慢過渡到「備冬藏」，飲食、衣著都一步步跟著收。",
parts:[
["飲食","溫潤清淡，時果適量",[
"柿子這時正當造，性味甘澀而寒，可作時令水果適量品嘗；不宜空腹多吃，脾胃虛寒、容易腹瀉的人宜少吃。",
"栗子、山藥、白蘿蔔是這時的平和食材，可以煮粥或煲湯。栗子較難消化，一次不宜多。",
"天涼後火鍋、燒烤、煎炸容易吃多，日常仍以清淡溫熱為主，記得多喝溫水。"]],
["起居","添衣有序，護膝暖足",[
"早晚涼、中午暖，出門可多帶一件薄外套，按氣溫增減，不必一下子穿得太厚。",
"背部、膝部和雙腳要注意保暖，冷氣和風扇可以收起，或把溫度調高一點。",
"睡前可用溫水浸腳約十至十五分鐘，水溫以舒適為度；足部感覺較差或有糖尿病的人，先用手試水溫。"]],
["簡單保健","起床慢一點，多曬太陽",[
"天氣轉涼，有些人早上會覺得膝部較緊。起床前可先在床上屈伸雙腿幾次，再慢慢下床；散步、太極拳等平緩運動較合適。",
"足三里在小腿外側、膝眼下約三寸，可每日以指腹輕輕按揉二至三分鐘，作日常保養。<b>請先諮詢醫師</b>。",
"草木轉黃，心情容易跟著低落。天氣好時多到戶外走走、曬曬太陽，與家人朋友見見面。"]]
],
note:"以上只供日常養生參考，不能代替醫師面診。如有持續咳嗽、關節腫痛或其他不適，請及早就醫。",related:{text:"秋天快要結束，有人會覺得心情跟著低落。若想了解調節情緒的做法，可到身心課堂的「解鬱」看看。",href:"https://tcmmacau.github.io/jieyu",label:"了解解鬱 ›"}}
];
var d=new Date(Date.now()+8*3600e3).toISOString().slice(0,10),n=null;
for(var k=0;k<N.length;k++)if(N[k].from<=d){n=N[k];break;}
if(!n)return;
var css="#jq-note{margin-top:2.5rem}#jq-note .jn-box{border:1px solid var(--color-line,#d8ccb6);border-radius:var(--radius-card,1.25rem);background:var(--color-paper,#f3ecdf);padding:1.5rem}#jq-note .jn-kick{font-size:.875rem;letter-spacing:.12em;color:#3F6B5C}#jq-note h2{margin-top:.4rem;font-family:'Noto Serif TC',serif;font-size:1.875rem;line-height:1.25;color:var(--color-ink,#1c241f)}#jq-note .jn-when{margin-top:.25rem;font-size:.875rem;color:var(--color-muted,#6e6558)}#jq-note .jn-lead{margin-top:1rem;max-width:46rem;color:var(--color-ink-soft,#3d4942);line-height:1.75}#jq-note .jn-grid{display:grid;gap:1.25rem;margin-top:1.25rem;border-top:1px solid var(--color-line,#d8ccb6);padding-top:1.25rem}@media(min-width:900px){#jq-note .jn-grid{grid-template-columns:repeat(3,1fr);gap:2rem}}#jq-note h3{font-family:'Noto Serif TC',serif;font-size:1.25rem;color:var(--color-ink,#1c241f)}#jq-note h3 span{margin-left:.5rem;font-family:'Noto Sans TC',sans-serif;font-size:.8rem;color:var(--color-muted,#6e6558)}#jq-note ul{margin-top:.5rem;padding:0;list-style:none}#jq-note li{position:relative;padding-left:1rem;margin-top:.5rem;font-size:.9375rem;line-height:1.7;color:var(--color-ink-soft,#3d4942)}#jq-note li:before{content:'';position:absolute;left:0;top:.7em;width:.35rem;height:.35rem;border-radius:50%;background:#3F6B5C;opacity:.7}#jq-note li b{color:var(--color-cinnabar,#9c3b2e);font-weight:600}#jq-note .jn-foot{margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;font-size:.875rem}#jq-note .jn-foot a{color:#3F6B5C;text-decoration:none;border-bottom:1px solid rgba(63,107,92,.35)}#jq-note .jn-cau{margin-top:1rem;font-size:.8125rem;color:var(--color-muted,#6e6558);line-height:1.6}#jq-note .jn-related{margin-top:1.25rem;max-width:46rem;font-size:.9375rem;line-height:1.75;color:var(--color-ink-soft,#3d4942)}#jq-note .jn-related a{color:#3F6B5C;text-decoration:none;border-bottom:1px solid rgba(63,107,92,.35)}@media print{#jq-note{display:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function html(){var g="";for(var i=0;i<n.parts.length;i++){var p=n.parts[i],li="";for(var j=0;j<p[2].length;j++)li+="<li>"+p[2][j]+"</li>";g+="<div><h3>"+p[0]+"<span>"+p[1]+"</span></h3><ul>"+li+"</ul></div>";}
return '<div class="jn-box"><p class="jn-kick">節氣小記 · 每半月一則</p><h2>'+n.term+'</h2><p class="jn-when">'+n.when+'</p><p class="jn-lead">'+n.lead+'</p><div class="jn-grid">'+g+'</div><div class="jn-foot"><a href="/yangsheng/jieqi/#'+n.slug+'">'+n.term+'的名稱由來與三候 ›</a><a href="/yangsheng/season/'+n.season+'">看季節養生：'+n.seasonName+' ›</a></div>'+(n.related?'<p class="jn-related">'+n.related.text+' <a href="'+n.related.href+'">'+n.related.label+'</a></p>':'')+'<p class="jn-cau">'+n.note+'</p></div>';}
function put(){if(document.getElementById("jq-note"))return;var s=document.querySelectorAll("main > section");if(s.length<1)return;var e=document.createElement("section");e.id="jq-note";e.className="mx-auto max-w-6xl px-4";e.setAttribute("aria-label","節氣小記 · "+n.term);e.innerHTML=html();s[0].parentNode.insertBefore(e,s[0].nextSibling);}
function go(){setTimeout(function(){put();new MutationObserver(put).observe(document.documentElement,{childList:true,subtree:true});},1200);}
if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go);
})();
