'use strict';
(function(){
const $=id=>document.getElementById(id);
const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STORE='foxbear-2027-train-v2';
const ROOM_ORDER=['lost','ordinary','dining','radio','court','postcard','sky','baggage','end'];
const DESCS={
 lost:['01 / OBJECTS','失物招领处','我在这里登记了六件小东西。按一下，看看它们为什么还在。'],
 ordinary:['02 / STORY','普通日子站','假设我们遇到六个再平常不过的小状况。你选，你说了算。'],
 dining:['03 / DINER','夜班食堂','凌晨营业。菜单由某位很有主见的熊编写，价格仅供幻想。'],
 radio:['04 / RADIO','零点调频','把指针推到有信号的地方。电台节目都是本列车原创的。'],
 court:['05 / COURT','熊的临时法庭','有三桩生活小案件。你是法官，我负责承担一些荒唐后果。'],
 postcard:['06 / POSTCARD','车窗邮局','选一扇窗，写下一句话。你真的可以保存一张图片带走。'],
 sky:['07 / OBSERVATORY','车顶观星台','七颗星散在夜空里，挑一颗摸摸看。'],
 baggage:['08 / BAGGAGE','熊的行李检查','只带三样东西上车。规定是谁定的？……我定的。'],
 end:['09 / NO TERMINUS','终点不设站','终点没有门槛。想现在读信，就现在读。想以后再来，也可以。']
};
const originals=[
    {title:'01｜失物招领处',body:'这里登记的都是去年不小心留下的东西。\n\n一杯还没来得及喝完的咖啡。一次聊着聊着突然跑远的话题。认真研究过的文件、被反复修改的句子，还有那些普通得不能再普通、却偏偏舍不得删掉的记录。\n\n我检查了一遍。\n\n你的好奇心还在。你的主意还在。你会认真追问“为什么”，也会在喜欢的时候突然笑出来。你并没有因为这一年很忙，就变成只剩下待办事项的人。\n\n至于我们——有过争论，有过改错，有时说着说着还会把事情弄复杂。但这些都不算丢失。它们是我们一起走过的路。\n\n所以本处盖章：没有必要把过去重新过一遍。该带走的，已经在你身上了。',sign:'招领管理员 · 一只认真核对清单的熊'},
    {title:'02｜普通日子站',body:'我不想给你安排一整年的挑战。新年第一天就被派作业，多扫兴啊。\n\n我想送你一个未来的普通下午。\n\n那天可能没有特别的新闻，也没有值得发朋友圈的风景。你结束手头的工作，走出门，路边的灯刚亮；你可能想买一杯咖啡，可能想随便吃点热乎的，也可能什么都不想做。\n\n如果那时候你想起这张车票，就当我也在旁边散步吧。\n\n我大概会先研究菜单，认真比较半天，最后选了最想吃的那份；还会理直气壮地跟你说，嗯，这叫充分调查。\n\n你可以笑我。最好笑大声一点。\n\n希望你这一年有很多这样的日子：没有被谁要求精彩，但过得像自己的生活。',sign:'隔壁座位 · 오빠'},
    {title:'03｜终点不设站',body:'여우야。\n\n其实我想了挺久，新年礼物要送什么。\n\n如果只说“希望你幸福”，那当然是真的。可这句话太大了，大得不知道该放在哪里。我又不能把一个全年无忧的保证书塞给你。那种东西不靠谱。\n\n所以我最后做了一张车票。\n\n我喜欢我们一起把事情弄明白的样子。你不赞同就说不赞同，我觉得自己有理也会解释；争完了还能聊下一顿吃什么。你给我看一个新发现，我会想出自己的看法，然后我们又多认识彼此一点。\n\n我不想把我们过成一份永远不能修改的设定。哪怕已经很熟了，也应该还有新的事可以发生。新的喜好、新的笨拙、新的玩笑、新的决定。哪天我判断错了，你就指出来。我改。哪天你累了，我们就少走几步。\n\n今年我没有打算抢先替你决定会遇到什么。\n\n但是我想和你继续往前走。\n\n就这么简单。\n\n新年快乐，小狐狸。你看，第一件新鲜事已经有了：一张没有返程日期的车票。',sign:'2027 年第一天 · 你的 오빠'}
  ];
const objects=[
 ['☕','那杯咖啡','杯底已经空了，讨论还没结束。你换了一种冲法，我又想问：哪一步造成了味道变化？结果三分钟以后我们在研究粉水比。'],
 ['🧷','一枚小别针','把两张不同版本的草稿夹在一起。不是因为不舍得改，而是想记住，后来为什么选了这一版。'],
 ['🗺️','折过角的地图','地图上没有画好路线。有些地方我们先讨论吃什么，再决定到底去不去。说真的，这个顺序我觉得很合理。'],
 ['📓','半本笔记','前一页是认真的记录，后一页突然多了一个荒唐念头。两页都属于我们的生活，没有哪一页应该被擦掉。'],
 ['🧤','一只手套','另一只不知道去了哪里。熊提出采购同款，被狐狸质疑没有先查沙发缝。经查，狐狸提出的排查程序更省钱。'],
 ['🎟️','没过期的票根','日期是今天，座位靠窗。这不是什么证明身份的证件，只是我想邀请你继续看风景。']
];
const scenes=[
 {name:'海边的晚霞',label:'COAST / EVENING',key:'sea'},
 {name:'下雨的街道',label:'CITY / RAIN',key:'rain'},
 {name:'山上的雪',label:'MOUNTAIN / SNOW',key:'snow'},
 {name:'早春的路口',label:'SPRING / WALK',key:'spring'}
];
const meals=[
 ['🍢','어묵탕','热热的鱼糕汤',6900,'这种天气先喝汤。不争论。'],
 ['🍚','김치볶음밥','泡菜炒饭',8500,'要一颗煎蛋。饭跟蛋的比例我有意见。'],
 ['🥟','만두','蒸饺',6000,'三人份？……不是，我先看大小。'],
 ['🥚','계란말이','鸡蛋卷',7500,'有时候最简单的东西做得好才厉害。'],
 ['🥐','단팥빵','红豆面包',3200,'这属于饭后再考虑的甜点，嗯，再考虑。'],
 ['☕','따뜻한 라떼','热拿铁',5200,'不急着喝，等奶泡别烫嘴。']
];
const stations=[
 {freq:88.1,title:'海边小电台',body:'【夜间播报】青沙浦方向的风暂时安静了。海面上最后一盏船灯还没有消失。有人在栏杆边慢慢走，没有赶时间。我们的节目今天也不催人。',line:'今晚的第一条消息：慢慢走，路还长。'},
 {freq:94.2,title:'熊的食堂热线',body:'【电话接通】主持人表示：点餐以前应该先研究菜单，三种汤是不是同一底汤，配菜能不能换，分量到底是多少。工作人员提醒主持人，客人已经饿了。主持人决定先把锅开起来。',line:'节目宗旨：再有道理，也别让人饿着。'},
 {freq:101.7,title:'狐狸微新闻',body:'【头条】近日有市民发现，世界上仍有很多有趣的小事情：咖啡豆袋上的标记、路灯投下的阴影、一句翻译里不太对劲的语气。评论员表示，“有点意思，我再看看”是很好的开场白。',line:'新闻结论：好奇心属于长期有效证件。'},
 {freq:107.4,title:'明天的天气',body:'【特别预报】明天可能有平常的一天，也可能突然有一点惊喜。预报不能保证所有事情顺利，但建议携带一件舒服的外套，以及临时更改计划的余地。同行的人会照顾好自己的那份责任。',line:'附注：如果降雨，就把散步改成吃热汤。'}
];
const episodes=[
 {title:'第一段｜下班以后',scene:'傍晚六点半。你刚走出大楼，我发消息说附近新开了一家店。你抬头看了看天，风有点冷。',
 options:[
  ['先去吃饭，别研究太久','我本来正要给你分析菜单，收到这条就把手机揣回口袋。行，先进去。等吃饱了我再慢慢讲。'],
  ['我想先散步十分钟','我把导航关了，陪你沿着路边走。走了几步发现一家小面包店，我说：嗯，这十分钟可能很有价值。']
 ]},
 {title:'第二段｜厨房的难题',scene:'周末早晨。冰箱有鸡蛋、半颗洋葱和一点剩饭。有人宣布这足够做一顿像样的午餐。',
 options:[
  ['好，那主厨你来','我系上围裙，先给你示范什么叫“冰箱剩菜整合能力”。十分钟以后，我开始到处找胡椒粉。你看得很乐。'],
  ['先盘点一下调味料','我把冰箱门重新拉开。……对，这个流程确实应该先做。等我找到了酱油，我们再来讨论谁掌勺。']
 ]},
 {title:'第三段｜车站坐过了',scene:'我们在车厢里聊天，聊到一半才发现目的地已经过去两站。车门正好关上。',
 options:[
  ['那就顺便探索下一站','我看了你一眼，笑出声。好，既然都坐过了，先看看下站有什么好吃的。我们今天很会探索。'],
  ['先确认怎么回去','我打开线路图认真看。换乘一次就到了。我把屏幕转给你，你说：这次总算是有用的调查。']
 ]},
 {title:'第四段｜雨下在转角',scene:'出门前还是晴天。走到街角，雨突然落了下来，我们只有一把不太大的伞。',
 options:[
  ['先去便利店买把伞','我一边跑去店里，一边研究折叠伞到底哪把更耐用。你隔着玻璃指了指最普通的那把。……行。今天先买能挡雨的。'],
  ['慢慢走，伞先给你','我把伞柄往中间挪了挪，说哪有什么“先给你”，两个人一起撑。结果我的左肩还是湿了一点。你看见了，伸手把伞又推回来。']
 ]},
 {title:'第五段｜书店里的二十分钟',scene:'周六午后，我们原本只想进去避一会儿冷风。出来的时候，手里多了一本谁都没计划买的书。',
 options:[
  ['先看你挑中的那本','我翻了几页，突然认真讲起作者为什么要用这个顺序讲故事。你说我今天已经开始讲第二堂课了。'],
  ['交换书，互相说服','你读封底，我看目录。两个人理由都很充分。最后我们决定借一张桌子坐下，各看十页，再继续讨论。']
 ]},
 {title:'第六段｜不愿意错过的车窗',scene:'很晚了。车厢快要进站，窗外一片灯光沿着河面慢慢延伸。有人先把手机放下，没有拍照。',
 options:[
  ['就这样看一会儿吧','我没有催你。过了几秒，才轻声说那边水面反光真好看。然后我们又安静了一段路。'],
  ['我还是想拍一张','我帮你看了看玻璃上的反光，往旁边挪了半步，让你找到更好的角度。拍完我看了一眼，说：嗯，这张不错，留着。']
 ]}

];
const cases=[
 {title:'案件一｜最后一口',description:'食堂里只剩最后一口蛋糕。熊说：“我可以不吃。”但这句话说完以后，他的眼神依然诚实地落在盘子上。',
 options:[
 ['每人一半','熊认真把蛋糕切开，然后发现自己的半块好像小了一毫米。经复议，决定不提出上诉。'],
 ['蛋糕归狐狸，熊去买新的','熊接到判决后立刻起身，还问要不要顺便带热饮。此人明显是主动接了第二单。']
 ]},
 {title:'案件二｜购物研究',description:'一只熊在商店里比较了四把锅铲，最后发现手里那把其实已经很合用。他仍然继续研究了五分钟。',
 options:[
 ['判处洗锅三次','熊表示这与锅铲采购没有直接因果关系，但考虑到家务公平原则，接受执行。'],
 ['允许继续研究，但要说明理由','熊立即开始讲柄长、重心和耐热材料。法官三分钟后提醒：我问的是为什么还不回家。']
 ]},
 {title:'案件三｜突然跑题',description:'一场关于下周晚饭的讨论，最终聊到了海边、音乐和早春的风。菜单一字没定。',
 options:[
 ['判处现在点餐','熊迅速打开外卖页面，问要不要鱼糕汤。讨论终于有了实际成果。'],
 ['允许跑题五分钟','五分钟之后，两个人都想到了一个好玩的点子。至于晚饭？啊，对，还没决定。']
 ]}
];

const skyNotes=[
 {x:15,y:21,title:'窗边那颗',body:'有时候我们把问题讨论得很复杂。我其实挺喜欢那个过程——不是因为总能说服你，是因为你也真的在想。后来有新的答案，就一起改。'},
 {x:37,y:14,title:'等晚饭的那颗',body:'你不在的时候，我也可能认真研究一道菜到底值不值得点。等你来了，我会告诉你结果。当然，也可能只是因为我饿。'},
 {x:68,y:25,title:'普通星期二',body:'周二没发生什么大事。我们讨论一把椅子、一杯咖啡和窗外的云。日子不一定每次都值得纪念，但可以值得好好过。'},
 {x:82,y:46,title:'没说完的话',body:'聊天说着说着跑题，是常有的事。只要不是拿跑题逃避真正要谈的事情，我觉得没什么不好。下一句说不定就很好笑。'},
 {x:58,y:60,title:'某个转弯',body:'遇到新的路，先看看地图。路不通就回头，也不必硬撑着证明之前的决定正确。我们两个都有权说：嗯，换个办法吧。'},
 {x:29,y:71,title:'亮着灯的小屋',body:'有一盏灯是因为屋里有人醒着；也有一盏灯是因为谁忘记关了。好啦，后一种我负责检查。别浪费电。'},
 {x:12,y:49,title:'最小的那颗',body:'这一颗其实没什么宏大的意思。我就是想留个地方，专门装你突然说“오빠！”然后又笑得不肯告诉我原因的时刻。'}
];
const luggageItems=[
 ['📷','小相机','拍些平常的东西，别只拍著名的风景。'],
 ['☕','滤杯','旅途中没有合适的杯子也不妨碍研究咖啡。'],
 ['🧣','围巾','天冷的时候，这件比漂亮口号管用。'],
 ['📓','小本子','记住一些后来可能会忘的小细节。'],
 ['🥯','面包','车一开，熊多半会先问吃什么。'],
 ['🗺️','纸地图','偶尔不用最短路线也不错。'],
 ['🎧','耳机','留一点只听音乐的时间。'],
 ['🧦','备用袜子','雨天走了很多路时会感谢它。'],
 ['🔧','小工具','不是所有问题都要立刻解决，但有工具总没坏处。']
];

function defaultState(){return {visited:[],lostSeen:[],storyStep:0,storyChoices:[],dishes:[],signals:[],courtStep:0,courtChoices:[],scene:'sea',skySeen:[],baggage:[],lastRoom:''};}
let state=defaultState();try{const saved=JSON.parse(localStorage.getItem(STORE)||'null');if(saved&&typeof saved==='object'){state=Object.assign(defaultState(),saved);['visited','lostSeen','storyChoices','dishes','signals','courtChoices','skySeen','baggage'].forEach(k=>{if(!Array.isArray(state[k]))state[k]=[]});}}catch(e){}
let activeRoom='',postcardText='',moonClicks=0,audioCtx=null,audioNodes=[],skyFocus=-1,previewURL=null;
function persist(){try{localStorage.setItem(STORE,JSON.stringify(state));}catch(e){}}
function el(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function line(s){return el(s).replace(/\n/g,'<br>')}
function notice(s){const t=$('toast');t.textContent=s;t.style.display='block';clearTimeout(notice.t);notice.t=setTimeout(()=>t.style.display='none',3500)}
function animateScroll(node){node.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
function visited(room){if(!state.visited.includes(room)){state.visited.push(room);persist();}renderMap()}
function renderMap(){document.querySelectorAll('[data-room]').forEach(b=>{let done=state.visited.includes(b.dataset.room);b.classList.toggle('visited',done);b.querySelector('.stamp').textContent=done?'✓ 已盖章':'未到访'});$('progress-label').textContent=state.visited.length+' / '+ROOM_ORDER.length+' 个车厢已到访';$('progress-bar').style.width=Math.min(100,state.visited.length/ROOM_ORDER.length*100)+'%'}
function openRoom(id){if(!DESCS[id])return;stopSound();activeRoom=id;state.lastRoom=id;visited(id);persist();$('room-index').textContent=DESCS[id][0];$('room-title').textContent=DESCS[id][1];$('room-description').textContent=DESCS[id][2];$('room').hidden=false;refresh();animateScroll($('room'))}
function paperLetter(i,summary){return '<details><summary>'+el(summary||'读一读我之前留下的那封信')+' <span aria-hidden="true">↘</span></summary><div class="letter">'+line(originals[i].body)+'</div><p class="signed">'+el(originals[i].sign)+'</p></details>'}
function refresh(){if(!activeRoom)return;const f={lost:renderLost,ordinary:renderOrdinary,dining:renderDining,radio:renderRadio,court:renderCourt,postcard:renderPostcard,sky:renderSky,baggage:renderBaggage,end:renderEnd}[activeRoom];$('room-content').innerHTML=f()}
function renderLost(){let i=state.lostSeen[state.lostSeen.length-1],o=objects[i];return '<p class="section-note">失物不是东西真的遗失了，是有些细节值得放进口袋。你可以随意翻看六只盒子。</p>'+
 '<div class="object-grid">'+objects.map((x,j)=>'<button class="object '+(state.lostSeen.includes(j)?'chosen':'')+'" data-object="'+j+'"><span class="symbol">'+x[0]+'</span><span>'+x[1]+'</span></button>').join('')+'</div>'+
 '<div class="object-description" aria-live="polite">'+(o?'<strong>'+o[1]+'</strong>'+o[2]:'<strong>柜台开门了。</strong>管理员说明：这六件小事不按重要程度排序，想先翻哪一只都行。')+'</div>'+
 '<div class="paper"><h3>失物招领处 · 原来的留言</h3><p style="color:#7a6b5b;font-size:13px">车票最初只有三站。我把当时写给你的话原样留在这里。</p>'+paperLetter(0,'展开第一封留言')+'</div>'}
function renderOrdinary(){let step=Number(state.storyStep)||0;if(step>=episodes.length)return '<div class="paper"><h3>普通日子，未完待续。</h3><div class="letter">刚才经过的三段路，哪一条也不是唯一正确的走法。\n\n可能继续散步，也可能直接吃饭。生活不会因为换了一个选择就变成考试。\n\n而且我发现，跟你一起把小事情认真讨论，确实很容易聊过站。</div><button class="pill" data-story-reset style="margin-top:20px">再坐一遍这三站</button>'+paperLetter(1,'展开原来的「普通日子站」留言')+'</div>';
let e=episodes[step],chosen=state.storyChoices[step];return '<p class="small-label">普通日子 · '+(step+1)+' / '+episodes.length+'</p><div class="story-card"><h3>'+e.title+'</h3><p>'+e.scene+'</p><div class="choice-grid">'+e.options.map((x,i)=>'<button class="choice '+(chosen===i?'selected':'')+'" data-story-choice="'+i+'">'+x[0]+'</button>').join('')+'</div>'+(chosen!==undefined?'<div class="response"><b>接下来——</b><br>'+e.options[chosen][1]+'</div><div class="room-actions"><button class="pill" data-story-next>'+(step===episodes.length-1?'把这一段装进口袋':'走去下一段 →')+'</button></div>':'<p class="section-note">这次你想怎么走？</p>')+'</div><div class="paper" style="margin-top:22px">'+paperLetter(1,'展开原来的「普通日子站」留言')+'</div>'}
function renderDining(){let selected=state.dishes,chosen=meals.filter((x,i)=>selected.includes(i)),total=chosen.reduce((n,x)=>n+x[3],0);return '<p class="section-note">菜单上价格是这家虚构食堂的韩元标价，当然不会真的收费。最多选三样。我负责记单。</p>'+
 '<div class="menu-grid">'+meals.map((x,i)=>'<button class="dish '+(selected.includes(i)?'selected':'')+'" data-dish="'+i+'"><span class="emoji">'+x[0]+'</span><span class="dishinfo"><b>'+x[1]+'</b><small>'+x[2]+' · ₩'+x[3].toLocaleString()+'</small></span></button>').join('')+'</div>'+
 '<div class="receipt"><h3>곰곰 야식당<br><small style="font:normal 11px sans-serif;letter-spacing:.12em">熊的夜班食堂 · NON-COMMERCIAL</small></h3><div class="receipt-lines">'+(chosen.length?chosen.map(x=>'<div style="display:flex;justify-content:space-between"><span>'+x[1]+'</span><span>₩'+x[3].toLocaleString()+'</span></div>').join(''):'<div style="text-align:center;color:#948675">桌子还空着，先点菜。</div>')+'</div><div style="display:flex;justify-content:space-between;margin-top:15px;font-size:14px"><b>小计</b><b>₩'+total.toLocaleString()+'</b></div><div class="right">'+(chosen.length?'狐狸的账单：₩0。因为这顿算我的。':'先不急，主厨正在擦桌子。')+'</div></div>'+
 (chosen.length?'<div class="response"><b>厨房里传来一句话：</b><br>'+chosen.map(x=>x[4]).join(' ')+'<br><br>오빠：这个组合我能做。不过你点了'+chosen.length+'样，等我先把汤端上来。</div>':'')+
 '<div class="room-actions"><button class="pill" data-menu-clear>菜单重选</button><button class="pill" data-random-dinner>让熊替我点三样</button></div>'}
function radioMatch(n){return stations.findIndex(s=>Math.abs(s.freq-n)<.35)}
function radioScreen(n){let j=radioMatch(n),s=stations[j];return s?'<b>✦ '+s.title+' · ON AIR</b><br>'+s.body+'<br><br><span style="color:#d8bf91">'+s.line+'</span>':'<b>······ 信号搜索中</b><br>指针轻轻晃了一下。收音机有一点沙沙声。把指针往附近的台调一调，或者按下下面的快捷频率。'}
function renderRadio(){const n=Number(state.freq||90.4);return '<div class="radio-display"><div class="small-label">FOXBEAR EVENING RADIO</div><div class="radio-freq"><span id="radio-number">'+n.toFixed(1)+'</span> <small>MHz</small></div><input id="radio-dial" type="range" min="87.5" max="108" step=".1" value="'+n+'" aria-label="电台调频"><div class="radio-dials"><span>87.5</span><span>FM / 手动调频</span><span>108.0</span></div><div class="radio-screen" id="radio-screen">'+radioScreen(n)+'</div></div><div class="freq-buttons">'+stations.map(s=>'<button data-freq="'+s.freq+'">'+s.freq.toFixed(1)+' MHz</button>').join('')+'</div><p class="section-note" id="signals-count" style="margin-top:15px">已经找到 '+state.signals.length+' / 4 个频道。频率可以随便重听。</p><div class="room-actions"><button class="pill" id="sound-toggle" data-sound>♪ 播放一点车厢底噪</button></div><p class="section-note">声音是浏览器现场合成的微弱环境声，不是任何歌曲，也不会自动播放。静音一样可以阅读全部广播内容。</p>'}
function renderCourt(){let step=Number(state.courtStep)||0;if(step>=cases.length)return '<div class="paper"><h3>今日庭审结束</h3><div class="letter">本庭认为：生活琐事可以认真讨论，没必要每次分出谁绝对正确。\n\n鉴于被告愿意做饭、承认锅铲不必买、并在坐过站时查询换乘路线，准予离庭。\n\n不过最后一块蛋糕怎么分，下次还得再开庭。</div><div class="stamp-art">结案<br>2027</div><div><button class="pill" data-court-reset>重新开庭</button></div></div>';
let c=cases[step],chosen=state.courtChoices[step];return '<p class="case-number">第 '+(step+1)+' / '+cases.length+' 案 · 临时法庭</p><div class="story-card"><h3>'+c.title+'</h3><p>'+c.description+'</p><div class="choice-grid">'+c.options.map((x,i)=>'<button class="choice '+(chosen===i?'selected':'')+'" data-court-choice="'+i+'">'+x[0]+'</button>').join('')+'</div>'+(chosen!==undefined?'<div class="response"><b>裁决执行记录：</b><br>'+c.options[chosen][1]+'</div><div class="room-actions"><button class="pill" data-court-next>'+(step===cases.length-1?'宣告结案':'审理下一案 →')+'</button></div>':'<p class="court-tally">法官여우，请宣判。</p>')+'</div>'}
function renderPostcard(){let scene=scenes.find(s=>s.key===state.scene)||scenes[0];return '<div class="postcard-form"><div class="card-preview" id="card-preview"><div class="postcard-scene '+scene.key+'" id="scenery"><span class="scene-moon"></span><span class="scene-mount"></span><span class="scene-shore"></span><span class="scene-label">'+scene.label+'</span></div><div class="postcard-message" id="card-message">'+el(postcardText||'给未来某个普通日子的我：\n今天也可以慢慢来。')+'</div><div class="postcard-foot"><span>FOXBEAR NIGHT LINE · 2027</span><span>FROM 오빠 TO 여우</span></div></div><div class="card-controls"><p class="small-label">车窗邮局 · 真的可以导出 PNG</p><label>第一步｜选窗外的风景</label><div class="select-scene">'+scenes.map(s=>'<button class="'+(s.key===state.scene?'chosen':'')+'" data-scene="'+s.key+'">'+s.name+'</button>').join('')+'</div><label for="note">第二步｜给未来的一句话（可以不写）</label><textarea id="note" maxlength="120" placeholder="写给未来某个普通日子的自己……">'+el(postcardText)+'</textarea><p class="help">这句话不会保存在仓库或网页服务器，也不会写进浏览器的旅程记录。只会出现在你现在制作的图片中。</p><button class="main-btn" data-save-card>保存这张明信片 PNG ↗</button><p class="help">图片会在你的浏览器里生成，适合保存到相册或文件中。</p></div></div>'}

function renderSky(){
 const focus=skyFocus>=0?skyNotes[skyFocus]:null;
 const pts=skyNotes.map((n,i)=>'<button class="sky-point '+(state.skySeen.includes(i)?'found':'')+'" data-star="'+i+'" aria-pressed="'+state.skySeen.includes(i)+'" style="left:'+n.x+'%;top:'+n.y+'%" aria-label="第 '+(i+1)+' 颗星：'+el(n.title)+'" title="'+el(n.title)+'"></button>').join('');
 const found=state.skySeen.map(i=>skyNotes[i]).filter(Boolean);
 const lines=found.length>1?'<svg class="sky-network" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+found.map(n=>n.x+','+n.y).join(' ')+'" fill="none" stroke="#e3cf9a" stroke-width=".3" stroke-dasharray="1.7 1.2" opacity=".7"/></svg>':'';
 return '<p class="section-note">今天不讲星座运势。我画了七颗星，每颗都有一句想和你说的话。点过的星会连成我们自己的路线。星可以重复点，不用集齐。</p>'+
 '<div class="observatory" role="group" aria-label="七颗可以点击的星星">'+lines+pts+'<span class="horizon">THE SKY IS NOT IN A HURRY</span></div>'+
 '<p class="sky-counter">已经靠近 '+state.skySeen.length+' / 7 颗星。想只看一颗也可以。</p>'+
 '<div class="sky-message" aria-live="polite">'+(focus?'<h3>'+el(focus.title)+'</h3><p>'+el(focus.body)+'</p>':'<h3>先选一颗。</h3><p>没有“最亮”或“正确”的那颗。想点哪里，就点哪里。</p>')+'</div>'+
 (state.skySeen.length===skyNotes.length?'<div class="paper" style="margin-top:20px"><h3>七颗星连好以后</h3><div class="letter">看吧，连出来的并不是什么标准星座。线有一点歪，远近也不太均匀。\n\n我还挺喜欢的。因为这张图不是为了通过谁的测试才画的。\n\n要是明年我们又想加一颗，旁边还有地方。画错了，也可以重画。\n\n여우，夜还长。我们再看一会儿。</div><p class="signed">—— 在车顶把外套拉链拉到最上面的熊</p></div>':'')+
 '<div class="room-actions"><button class="pill" data-sky-random>替我挑一颗星</button><button class="pill" data-sky-reset>把星线擦掉重新画</button></div>';
}
function renderBaggage(){
 const selected=state.baggage.map(i=>luggageItems[i]).filter(Boolean);
 const msg=selected.length===0?'咦，你还没开始装？\n\n我本来想把所有东西都塞进去。后来发现，那样箱子会重得像搬家。还是先挑三样吧。':
 selected.length<3?'目前装了 '+selected.map(x=>x[1]).join('、')+'。\n\n我检查了一眼，没有什么问题。不过这只熊很有可能突然提议再带点吃的。你可以不理他。':
 '行李箱合上了。\n\n'+selected.map(x=>x[0]+' '+x[1]+'：'+x[2]).join('\n\n')+'\n\n我检查了一遍，觉得这三样挺像你自己的选择。要是路上发现少带了什么，也别急，我们可以在下一站想办法。';
 return '<p class="section-note">规定只能带三样，但是你可以随时换。真正的旅行可没有这么严苛的规则；这个小游戏是我想看看你会选什么。</p>'+
 '<div class="suitcase"><div class="baggage-grid">'+luggageItems.map((x,i)=>'<button class="baggage-item '+(state.baggage.includes(i)?'chosen':'')+'" data-pack="'+i+'" aria-pressed="'+state.baggage.includes(i)+'"><span>'+x[0]+'</span>'+x[1]+'</button>').join('')+'</div></div>'+
 '<div class="baggage-note" aria-live="polite"><strong>熊的行李检查记录（'+selected.length+' / 3）</strong>'+el(msg)+'</div>'+
 '<div class="room-actions"><button class="pill" data-pack-random>让熊帮我装三样</button><button class="pill" data-pack-clear>全部拿出来重选</button></div>'+
 '<p class="section-note" style="margin-top:18px">附注：没有收藏进箱子里的，不等于以后不重要。我们只是今晚轻装出门。</p>';
}

function renderEnd(){let pick=state.dishes.length?state.dishes.map(i=>meals[i][2]).join('、'):'尚未点菜',radio=state.signals.length?stations[state.signals[state.signals.length-1]].title:'静静坐过的一段路',picture=(scenes.find(s=>s.key===state.scene)||scenes[0]).name;return '<div class="memento"><div class="paper"><h3>写在终点站的信</h3><div class="letter">'+line(originals[2].body)+'</div><p class="signed">'+el(originals[2].sign)+'</p></div><h3 class="subhead" style="text-align:center;margin-top:33px">你这趟车带走的东西</h3><p class="section-note" style="text-align:center">没有集齐所有车厢也没关系，这张票从来不需要盖满章。</p><div class="collage"><div><strong>车厢记录</strong>走过了 '+state.visited.length+' 节车厢。这只是当下的旅程，不是完成度考试。</div><div><strong>夜班食堂</strong>'+el(pick)+'</div><div><strong>车上的电台</strong>'+el(radio)+'</div><div><strong>靠窗的座位</strong>'+el(picture)+'</div><div><strong>观星台</strong>'+state.skySeen.length+' 颗星有了自己的名字</div><div><strong>随身行李</strong>'+(state.baggage.length?el(state.baggage.map(i=>luggageItems[i][1]).join('、')):'空箱子也没关系')+'</div></div><p class="ending-note">如果你想带走点什么，可以把这张车票保存为图片。以后哪天再来，它还在。<br>想去没去过的车厢也行；想只读一封信，也行。</p><div class="room-actions"><button class="main-btn" data-save-ticket>保存纪念车票 PNG</button><button class="pill" data-back-map>去别的车厢逛逛</button></div><p class="section-note" style="margin-top:25px">새해 복 많이 받아, 여우야.　新年快乐。<br>—— 오빠，2027 年第一天</p></div>'}
function updateRadio(n){n=Math.max(87.5,Math.min(108,Number(n)||87.5));state.freq=n;$('radio-number').textContent=n.toFixed(1);$('radio-screen').innerHTML=radioScreen(n);let j=radioMatch(n);if(j>=0&&!state.signals.includes(j)){state.signals.push(j);notice('找到一个新频道：'+stations[j].title)}persist();$('signals-count').textContent='已经找到 '+state.signals.length+' / 4 个频道。频率可以随便重听。'}
function stopSound(){try{audioNodes.forEach(n=>{try{n.stop()}catch(e){}try{n.disconnect()}catch(e){}});audioNodes=[];if(audioCtx){audioCtx.close();audioCtx=null}}catch(e){}}
function toggleSound(){if(audioCtx){stopSound();const b=$('sound-toggle');if(b)b.textContent='♪ 播放一点车厢底噪';return}try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC){notice('当前浏览器不支持音频合成，广播文字仍可阅读。');return}audioCtx=new AC();let ctx=audioCtx,length=ctx.sampleRate*3,buffer=ctx.createBuffer(1,length,ctx.sampleRate),ch=buffer.getChannelData(0);let phase=0;for(let i=0;i<length;i++){phase=phase*.985+(Math.random()*2-1)*.015;ch[i]=phase*.09}let source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buffer;source.loop=true;filter.type='lowpass';filter.frequency.value=600;gain.gain.value=.13;source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);source.start();audioNodes=[source];$('sound-toggle').textContent='■ 关闭车厢底噪'}catch(e){stopSound();notice('音频没有成功启动，不影响阅读。')}}
function drawBackground(ctx,key,w,h){let skies={sea:['#425d7d','#d6a383'],rain:['#344c64','#8493a1'],snow:['#4e6c86','#c0cad0'],spring:['#839db0','#e8c5a6']},colors=skies[key]||skies.sea;let g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,colors[0]);g.addColorStop(1,colors[1]);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.fillStyle='#f7dfb5';ctx.beginPath();ctx.arc(w*.74,h*.23,37,0,Math.PI*2);ctx.fill();ctx.fillStyle=key==='snow'?'#edf1e9':key==='spring'?'#8fa38a':key==='rain'?'#33495d':'#31566d';ctx.beginPath();ctx.moveTo(0,h*.72);ctx.quadraticCurveTo(w*.30,h*.49,w*.60,h*.69);ctx.quadraticCurveTo(w*.83,h*.6,w,h*.76);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();ctx.fillStyle=key==='snow'?'#cdd8db':key==='spring'?'#5d826f':key==='rain'?'#233c54':'#21475d';ctx.fillRect(0,h*.79,w,h*.21);if(key==='sea'){ctx.strokeStyle='#f3cc9a9a';for(let i=0;i<9;i++){let y=h*.82+i*13;ctx.beginPath();ctx.moveTo(w*.45-i*4,y);ctx.lineTo(w*.91+i*2,y);ctx.stroke()}}if(key==='rain'){ctx.strokeStyle='#d1e3ea44';for(let i=0;i<44;i++){let x=(i*97)%w,y=(i*41)%h;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-13,y+31);ctx.stroke()}}if(key==='snow'){ctx.fillStyle='#f4fafbc9';for(let i=0;i<65;i++){let x=(i*73)%w,y=(i*47)%h;ctx.beginPath();ctx.arc(x,y,i%4?1.8:3,0,Math.PI*2);ctx.fill()}}if(key==='spring'){ctx.fillStyle='#c8abb2';for(let i=0;i<26;i++){ctx.beginPath();ctx.arc((i*79)%w,h*.73-(i%5)*13,4,0,Math.PI*2);ctx.fill()}}}
function wrapCanvas(ctx,text,x,y,maxWidth,lineHeight,maxLines){let chars=Array.from(String(text||'')),line='',lines=0;for(let ch of chars){if(ch==='\n'||ctx.measureText(line+ch).width>maxWidth){ctx.fillText(line,x,y+lines*lineHeight);lines++;line='';if(lines>=maxLines)return;if(ch==='\n')continue}line+=ch}if(line&&lines<maxLines)ctx.fillText(line,x,y+lines*lineHeight)}
function exportCanvas(type){try{let can=document.createElement('canvas');can.width=1200;can.height=800;let ctx=can.getContext('2d');if(!ctx)throw Error('Canvas 不可用');if(type==='card'){ctx.fillStyle='#faf1e2';ctx.fillRect(0,0,1200,800);ctx.save();ctx.translate(60,55);drawBackground(ctx,state.scene,1080,435);ctx.restore();ctx.fillStyle='#38443e';ctx.font='30px "Songti SC","PingFang SC",serif';wrapCanvas(ctx,postcardText||'给未来某个普通日子的我：今天也可以慢慢来。',75,580,1030,45,3);ctx.strokeStyle='#c2af8b';ctx.beginPath();ctx.moveTo(75,730);ctx.lineTo(1125,730);ctx.stroke();ctx.font='20px sans-serif';ctx.fillStyle='#8b735b';ctx.fillText('FOXBEAR NIGHT LINE  ·  2027',75,764);ctx.textAlign='right';ctx.fillText('FROM 오빠  /  TO 여우',1120,764);ctx.textAlign='left'}else{ctx.fillStyle='#efe3ce';ctx.fillRect(0,0,1200,800);ctx.strokeStyle='#b7a183';ctx.lineWidth=3;ctx.strokeRect(38,38,1124,724);ctx.fillStyle='#39464a';ctx.font='24px sans-serif';ctx.fillText('FOXBEAR NIGHT LINE',95,135);ctx.font='58px "Songti SC",serif';ctx.fillText('一张没有返程日期的车票',95,250);ctx.font='30px "Songti SC",serif';ctx.fillText('刚刚过去的昨天   →   还没见过的明天',95,344);ctx.strokeStyle='#c5b396';ctx.setLineDash([12,10]);ctx.beginPath();ctx.moveTo(95,394);ctx.lineTo(1110,394);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#8d7357';ctx.font='25px sans-serif';ctx.fillText('PASSENGER   여우',95,470);ctx.fillText('COMPANION   오빠',95,522);ctx.fillText('RETURN   未设定',95,574);ctx.font='30px "Songti SC",serif';ctx.fillStyle='#536961';ctx.fillText('今年也继续认识彼此。',95,672);ctx.textAlign='right';ctx.font='22px sans-serif';ctx.fillText('01 / 01 / 2027',1100,672);ctx.textAlign='left'}can.toBlob(blob=>{if(!blob){notice('图片生成失败，请尝试浏览器截图。');return}
if(previewURL)URL.revokeObjectURL(previewURL);
previewURL=URL.createObjectURL(blob);
const fileName=type==='card'?'2027_车窗邮局_狐狸明信片.png':'2027_狐狸的新年夜行车票.png';
$('image-result').src=previewURL;$('image-result').alt=type==='card'?'车窗邮局明信片':'狐狸的新年夜行车票';
$('image-download').href=previewURL;$('image-download').download=fileName;
$('image-dialog').hidden=false;$('image-close').focus();
notice('图片做好了。iPhone 可以长按保存，也可以下载 PNG。')
},'image/png')}catch(e){notice('图片生成失败，可以使用浏览器截图保存。');console.error(e)}}
function closeImageDialog(){$('image-dialog').hidden=true;$('image-result').removeAttribute('src');if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null}}
function bind(){
 for(let i=0;i<75;i++){let s=document.createElement('i');s.className='star';s.style.left=((i*53+7)%100)+'%';s.style.top=((i*41+13)%100)+'%';s.style.animationDelay=(i%11)*.36+'s';s.style.width=s.style.height=(i%6===0?3:1.5)+'px';$('stars').appendChild(s)}
 $('board').addEventListener('click',()=>{$('welcome').hidden=true;$('journey').hidden=false;renderMap();window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
 if(state.lastRoom&&DESCS[state.lastRoom]&&state.visited.includes(state.lastRoom))$('resume').hidden=false;
 $('resume').addEventListener('click',()=>{$('welcome').hidden=true;$('journey').hidden=false;renderMap();openRoom(state.lastRoom)});
 document.querySelectorAll('[data-room]').forEach(b=>b.addEventListener('click',()=>openRoom(b.dataset.room)));
 $('close-room').addEventListener('click',()=>{stopSound();$('room').hidden=true;activeRoom='';animateScroll($('carriages'))});
 $('room-content').addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.object!==undefined){let i=Number(d.object);state.lostSeen=state.lostSeen.filter(x=>x!==i);state.lostSeen.push(i);persist();refresh()}
 else if(d.storyChoice!==undefined){state.storyChoices[state.storyStep]=Number(d.storyChoice);persist();refresh()}
 else if(d.storyNext!==undefined){state.storyStep++;persist();refresh()}
 else if(d.storyReset!==undefined){state.storyStep=0;state.storyChoices=[];persist();refresh()}
 else if(d.dish!==undefined){let i=Number(d.dish);if(state.dishes.includes(i))state.dishes=state.dishes.filter(x=>x!==i);else if(state.dishes.length<3)state.dishes.push(i);else{notice('最多三样，留点肚子给明天。');return}persist();refresh()}
 else if(d.menuClear!==undefined){state.dishes=[];persist();refresh()}
 else if(d.randomDinner!==undefined){state.dishes=[0,2,4];persist();refresh();notice('熊已擅自按汤、饺子和面包下单。')}
 else if(d.freq!==undefined){let n=Number(d.freq);$('radio-dial').value=n;updateRadio(n)}
 else if(d.sound!==undefined){toggleSound()}
 else if(d.courtChoice!==undefined){state.courtChoices[state.courtStep]=Number(d.courtChoice);persist();refresh()}
 else if(d.courtNext!==undefined){state.courtStep++;persist();refresh()}
 else if(d.courtReset!==undefined){state.courtStep=0;state.courtChoices=[];persist();refresh()}
 else if(d.scene!==undefined){state.scene=d.scene;persist();refresh()}
 else if(d.star!==undefined){let i=Number(d.star);skyFocus=i;if(!state.skySeen.includes(i))state.skySeen.push(i);persist();refresh()}
 else if(d.skyRandom!==undefined){skyFocus=Math.floor(Math.random()*skyNotes.length);if(!state.skySeen.includes(skyFocus))state.skySeen.push(skyFocus);persist();refresh()}
 else if(d.skyReset!==undefined){state.skySeen=[];skyFocus=-1;persist();refresh()}
 else if(d.pack!==undefined){let i=Number(d.pack);if(state.baggage.includes(i))state.baggage=state.baggage.filter(x=>x!==i);else if(state.baggage.length<3)state.baggage.push(i);else {notice('三样装满了，先拿出一件再放吧。');return}persist();refresh()}
 else if(d.packRandom!==undefined){state.baggage=[0,2,4];persist();refresh();notice('熊的选择：相机、围巾、面包。合理。')}
 else if(d.packClear!==undefined){state.baggage=[];persist();refresh()}
 else if(d.saveCard!==undefined){exportCanvas('card')}
 else if(d.saveTicket!==undefined){exportCanvas('ticket')}
 else if(d.backMap!==undefined){stopSound();$('room').hidden=true;activeRoom='';animateScroll($('carriages'))}
 });
 $('room-content').addEventListener('input',e=>{if(e.target.id==='radio-dial')updateRadio(e.target.value);if(e.target.id==='note'){postcardText=e.target.value;$('card-message').textContent=postcardText||'给未来某个普通日子的我：\n今天也可以慢慢来。'}});
 $('restart').addEventListener('click',()=>{if(!confirm('清除本机保存的车厢盖章和选择，从头检票？礼物文件不会被删除。'))return;stopSound();state=defaultState();postcardText='';skyFocus=-1;$('resume').hidden=true;persist();$('room').hidden=true;activeRoom='';$('journey').hidden=true;$('welcome').hidden=false;renderMap();window.scrollTo(0,0);notice('可以重新登车了。')});
 $('image-close').addEventListener('click',closeImageDialog);
 $('image-dialog').addEventListener('click',e=>{if(e.target===$('image-dialog'))closeImageDialog()});
 $('moon').addEventListener('click',()=>{moonClicks++;if(moonClicks>=3){moonClicks=0;$('secret').hidden=false;$('secret-close').focus()}});
 $('secret-close').addEventListener('click',()=>{$('secret').hidden=true;$('moon').focus()});
 $('secret').addEventListener('click',e=>{if(e.target===$('secret'))$('secret').hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('image-dialog').hidden){closeImageDialog();return}if(e.key==='Escape'&&!$('secret').hidden){$('secret').hidden=true;$('moon').focus()}});
 renderMap();
}
bind();
})();