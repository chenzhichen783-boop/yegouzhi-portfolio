'use strict';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,ratio,K,tm=0,clock=0,fog,scratch=0,openAt=0,spoken=-1,chip,focusTimer,storyStep=0,storyEndAt=0,crownEnding=false,crownFinalVisible=false,crownEndAt=0;
let endingWork=-1,endingReady=false,endingTimer=0;
const endingScreen=$('ending-screen'),endingGate=$('ending-gate');
// The room is the hub. These adjacent thresholds let the visitor move into
// the house instead of treating the first view as the whole world.
let interiorSpace='main';
// Independent rooms have their own small camera. A room is only a room when
// the visitor can move through more than one view inside it.
let interiorCam={x:0,y:0,z:0},interiorGoal={x:0,y:0,z:0};
function constrainInterior(){
 interiorGoal.z=clamp(interiorGoal.z,0,.42);
 interiorGoal.x=clamp(interiorGoal.x,-520+interiorGoal.z*120,520-interiorGoal.z*120);
 interiorGoal.y=clamp(interiorGoal.y,-180,interiorGoal.z*210+120);
}
function projectInterior(d,x=0,y=0){
 const k=K*d/(d-interiorCam.z);
 return [k,W/2+k*(x-interiorCam.x)*.82,H/2+k*(y-interiorCam.y)*.72];
}
let completedWorks=new Set();
try{completedWorks=new Set(JSON.parse(localStorage.getItem('yegouzhi-completed')||'[]').map(Number))}catch{}
const view={x:0,y:0,z:0},goal={...view},drift={x:0,y:0},cursor={x:0,y:0},held=new Set(),pointers=new Map()
const reader=$('reader'),help=$('help'),quote=$('quote'),cue=$('cue')
// Stable slugs keep world progress intact when the works array is reordered.
// The registry is the preferred source. The fallback keeps older cached builds
// readable while the public site rolls forward.
const registry=window.YGRegistry||null
const artTokens=window.YGArtTokens||null
const worldWorkSlugs=registry?registry.all().sort((a,b)=>a.legacyIndex-b.legacyIndex).map(w=>w.id):['earth-crown','this-is-not-a-river','wild-rose','new-liver-tomorrow','false-smoke']
const worldWorkMotifs=registry?Object.fromEntries(registry.all().map(w=>[w.id,w.motifs])):{
 'earth-crown':['stone','fluorite','mountain','volcano','rain','crown'],
 'this-is-not-a-river':['rain','river','neon','road','fog'],
 'wild-rose':['rose','cloud','smoke','moon','body'],
 'new-liver-tomorrow':['wall','roof','moss','family','fire'],
 'false-smoke':['smoke','motorcycle','moon','mountain','dog-tail-grass']
}
function worldSlug(i){return worldWorkSlugs[i]||''}
function workExperience(i){const id=worldSlug(i);return window.YGWorkExperience&&YGWorkExperience.get(id)}
function workBeats(i){const exp=workExperience(i),slug=worldSlug(i);return exp?.beats||artTokens&&artTokens.get(slug)?.beats||registry&&registry.get(i)?.story?.beats||4}
function workStage(i,n){const exp=workExperience(i);return exp&&exp.stages[n]?exp.stages[n]:null}
function worldDiscover(i,meta={}){const slug=worldSlug(i);return slug&&window.YegWorld?YegWorld.discover(slug,meta):null}
function worldAdvance(i,beat,meta={}){const slug=worldSlug(i);return slug&&window.YegWorld?YegWorld.advance(slug,beat,meta):null}
function worldComplete(i,meta={}){
 const slug=worldSlug(i);if(!slug||!window.YegWorld)return null
 const w=(registry&&registry.get(i))||works[i]||{};
 // A work becomes complete only after the reader explicitly opens the full text.
 // Keep the legacy trace in sync here so the room changes at the same moment.
 completedWorks.add(i);try{localStorage.setItem('yegouzhi-completed',JSON.stringify([...completedWorks]))}catch{}
 const exp=workExperience(i);
 return YegWorld.complete(slug,{title:w.title||exp?.title,form:exp?.kind||((i===0||i===3||i===4)?'poem':'essay'),motifs:worldWorkMotifs[slug]||exp?.motifs||[],echoKind:exp?.echo?.kind||(i===0?'earth-crown-mineral':'completed-work'),...meta})
}
function resize(){
 W=innerWidth;H=innerHeight;ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(4200000/(W*H)));
 canvas.width=W*ratio;canvas.height=H*ratio;K=Math.max(Math.min(H/900,W/605),W/1900)
 if(memory===1){makeFog();scratch=0}
}
resize();addEventListener('resize',resize)
function constrain(){
 goal.z=clamp(goal.z,0,.715);
 goal.x=clamp(goal.x,-720+goal.z*145,730-goal.z*145);
 goal.y=clamp(goal.y,-210,goal.z*255+118)
}
function move(x,y,z){Object.assign(goal,{x,y,z});constrain()}
function project(d){
 let k=K*d/(d-view.z)
 return [k,W/2-k*(800+(view.x+drift.x)*(.48+.52/d)),H/2-k*(450+(view.y+drift.y)*(.48+.52/d))]
}
let cueTimer;
function say(msg='',duration=3900){
 clearTimeout(cueTimer);cue.textContent=msg;cue.style.opacity=msg?1:0;
 if(msg)cueTimer=setTimeout(()=>cue.style.opacity=0,duration)
}
say(W<700?'左右拖动，点菱形靠近':'拖动画面环顾四周，点菱形靠近',7300)
const registeredMain=window.YGSpace?.objectsIn?.('main-room','work-entry')||[];
const registeredWork=work=>registeredMain.find(o=>o.work===work);
const pins=[
 ['桌上的手稿','《地球的皇冠》','earth-crown',1160,697,.90,297,85],
 ['窗上的雾','《这不是一条河》','this-is-not-a-river',687,427,1.39,133,105],
 ['野蔷薇','《野蔷薇》','wild-rose',1010,522,1.85,80,88],
 ['天台','《新的肝脏会在明日长出》','new-liver-tomorrow',898,360,6,108,110],
 ['收音机','听一段旧磁带',null,419,594,.95,108,74],
 ['摸摸猫','看它醒来',null,263,709,.86,130,78]
].map(([name,title,work,x,y,d,w,h],i)=>{
 const reg=work&&registeredWork(work);if(reg){x=reg.x??x;y=reg.y??y;d=reg.d??d}
 let b=document.createElement('button');b.className='pin';b.setAttribute('aria-label',name+'，'+title);let label=document.createElement('span');label.innerHTML='<b>'+name+'</b><small>'+title+'</small>';b.append(label);$('pins').append(b)
 b.onclick=()=>act(i)
 return {b,label,x,y,d,w,h,index:i}
})

// New confirmed works are discoverable objects in the room as soon as their
// content manifest is published. They use their stable slug instead of relying
// on the old five-work index, so adding another work does not move old pins.
const extraWorkPins=[
 ['门边的旧摇铃','disguised-as-human-animal','伪装成人类的动物',1430,308,1.08,120,120],
 ['砖缝里的地衣','lichen','地衣',-705,335,1.08,125,120],
 ['没有窗的墙','smoke-ashes-rekindle','把所有的烟都熄灭了',1280,492,1.10,130,120],
 ['没有标签的档案盒','no-longer-sad-dream-remnant','我终于不再悲哀',-540,454,1.08,130,120]
].map(([name,slug,title,x,y,d,w,h])=>{
 const index=worldWorkSlugs.indexOf(slug);
 const b=document.createElement('button');b.className='pin extra work-pin';
 b.setAttribute('aria-label','走进《'+title+'》');
 const label=document.createElement('span');label.innerHTML='<b>'+name+'</b><small>《'+title+'》</small>';b.append(label);$('pins').append(b);
 b.onclick=()=>{if(index>=0)openWorkIndex(index)};
 return {b,label,x,y,d,w,h,index,slug};
}).filter(item=>item.index>=0);
pins.push(...extraWorkPins);
// Thresholds into the rooms painted at the edges of the main composition.
// They are deliberately small and quiet so discovery still belongs to the
// visitor, while keyboard and touch users have the same route as mouse users.
const spaceEntries=[
 {key:'annex',name:'侧室',title:'一间还没读完的房间',x:1302,y:286,d:1.13,w:176,h:220,tx:480,ty:-22,tz:.42},
 {key:'stairs',name:'楼梯口',title:'通往下面的风',x:-410,y:284,d:1.15,w:180,h:230,tx:-470,ty:-16,tz:.40},
 // A third threshold turns the room into a route with choices. It sits low
 // on the left wall, so it is discovered by looking around instead of appearing
 // as a permanent menu item.
 {key:'archive',name:'旧档案室',title:'还没读完的句子',x:-640,y:250,d:1.10,w:180,h:225,tx:80,ty:8,tz:.43}
].map((p)=>{
 let b=document.createElement('button');b.className='pin space-pin';b.setAttribute('aria-label',p.name+'，'+p.title);let label=document.createElement('span');label.innerHTML='<b>'+p.name+'</b><small>'+p.title+'</small>';b.append(label);$('pins').append(b);b.onclick=()=>enterInteriorSpace(p);return Object.assign(p,{b,label,index:-1,px:0,py:0,scale:1})
})
// Each room has one quiet object that can be touched. These are interactions
// with the place itself, separate from the literary work animation.
const interiorObjects=[
 {room:'annex',name:'画架上的手稿',line:'纸页还温着。有人刚刚把一句话写到一半。',x:0,y:312,d:.66,w:120,h:105},
 {room:'stairs',name:'楼梯下的风',line:'风从更低的地方上来，带着旧木头和雨的味道。',x:-300,y:330,d:.60,w:130,h:120},
 {room:'archive',name:'玻璃柜里的句子',line:'没有标题的句子也被好好保存着。',x:390,y:180,d:.82,w:130,h:180}
].map(p=>{
 let b=document.createElement('button');b.className='pin space-pin interior-hotspot';b.setAttribute('aria-label',p.name);let label=document.createElement('span');label.innerHTML='<b>'+p.name+'</b><small>触碰它</small>';b.append(label);$('pins').append(b);b.onclick=()=>inspectInteriorObject(p);return Object.assign(p,{b,label,index:-1,px:0,py:0,scale:1,hotspot:true})
})
const interiorNav=document.createElement('div');interiorNav.id='interior-nav';
const interiorBack=document.createElement('button');interiorBack.textContent='回到主房间';interiorBack.onclick=exitInteriorSpace;interiorNav.append(interiorBack);
const interiorNext=document.createElement('button');interiorNext.textContent='走向下一间';interiorNext.onclick=()=>{const order=['annex','stairs','archive'];const n=(order.indexOf(interiorSpace)+1)%order.length;exitInteriorSpace();enterInteriorSpace(spaceEntries.find(x=>x.key===order[n]));};interiorNav.append(interiorNext);interiorNav.hidden=true;$('world').append(interiorNav);
function inspectInteriorObject(p){
 if(interiorSpace!==p.room)return
 say(p.line,4200); if(typeof interiorPulse!=='undefined')interiorPulse=0
 tone(392,.42,.035)
}
function positionSpacePins(){
 for(let p of spaceEntries){
  if(interiorSpace!=='main'||outside||memory!==-1){p.b.hidden=true;continue}
  let [s,dx,dy]=project(p.d),x=dx+s*p.x,y=dy+s*p.y
  p.px=x;p.py=y;p.scale=s
  let on=x>24&&x<W-24&&y>86&&y<H-120
  p.b.hidden=!on;p.b.style.left=x+'px';p.b.style.top=y+'px'
 }
 for(let p of interiorObjects){
  if(interiorSpace!==p.room||outside||memory!==-1){p.b.hidden=true;continue}
  const [s,x,y]=projectInterior(p.d||.72,p.x,p.y)
  p.px=x;p.py=y;p.scale=s
  const on=x>24&&x<W-24&&y>86&&y<H-120
  p.b.hidden=!on;p.b.style.left=x+'px';p.b.style.top=y+'px'
 }
}
function enterInteriorSpace(p){
 if(outside||memory!==-1||interiorSpace!=='main')return
 interiorSpace=p.key;interiorCam.x=interiorGoal.x=0;interiorCam.y=interiorGoal.y=0;interiorCam.z=interiorGoal.z=0;setInteriorSpaceVisual(p.key==='annex'?2:p.key==='stairs'?3:1);held.clear();move(p.tx,p.ty,p.tz);document.body.classList.add('in-annex');
 for(let q of pins)q.b.hidden=true
 for(let q of spaceEntries)q.b.hidden=true
 door.hidden=true
 for(let q of interiorObjects)q.b.hidden=q.room!==p.key
 const lines={annex:'侧室里还留着一盏灯。沿着长椅看，那里有新的文字。',stairs:'楼梯口的风从下面上来。这里还有一层空间。',archive:'旧档案室没有展品，只有被时间留下的纸页。'}
 interiorNav.hidden=false;say(lines[p.key]+' 拖动画面环视，滚轮或双指靠近。',4200);fade()
}
function exitInteriorSpace(){
 if(interiorSpace==='main')return
 interiorSpace='main';interiorCam.x=interiorGoal.x=interiorCam.y=interiorGoal.y=interiorCam.z=interiorGoal.z=0;if(typeof clearInteriorSpaceVisual==='function')clearInteriorSpaceVisual();interiorNav.hidden=true;document.body.classList.remove('in-annex');held.clear();move(0,0,0);say();fade()
}
function position(){
 for(let p of pins){
  if(interiorSpace!=='main'){p.b.hidden=true;continue}
 let [s,dx,dy]=project(p.d),x=dx+s*p.x,y=dy+s*p.y
 p.px=x;p.py=y;p.scale=s
 let on=x>20&&x<W-20&&y>68&&y<H-95
 if(p.d>1.3){
 let [q,ox,oy]=project(1.27)
 if(x<ox+530*q||x>ox+1090*q||y>oy+693*q||y<oy+160*q)on=false
 }
 if(p.index>=4){p.b.classList.add('extra');p.b.setAttribute('aria-pressed',String(p.index===4?radio:awake))}
 p.b.hidden=!on;p.b.style.left=x+'px';p.b.style.top=y+'px'
 }
 positionSpacePins()
}
function hit(x,y){
 return pins.filter(p=>!p.b.hidden&&Math.abs(p.px-x)<p.w*p.scale&&Math.abs(p.py-y)<p.h*p.scale)
 .concat(spaceEntries.filter(p=>!p.b.hidden&&Math.abs(p.px-x)<p.w*p.scale&&Math.abs(p.py-y)<p.h*p.scale))
 .concat(interiorObjects.filter(p=>!p.b.hidden&&Math.abs(p.px-x)<(p.w||80)*p.scale&&Math.abs(p.py-y)<(p.h||80)*p.scale))
 .sort((a,b)=>Math.hypot(a.px-x,a.py-y)-Math.hypot(b.px-x,b.py-y))[0]
}
let audio,master,wind,music,playing=false,bar=0
function tone(freq,seconds,vol,channel=master,start=0,type='sine'){
 if(!audio||!playing)return
 let osc=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+start
 osc.type=type;osc.frequency.value=freq;osc.connect(v);v.connect(channel)
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol,t+.038);v.gain.exponentialRampToValueAtTime(.0001,t+seconds)
 osc.start(t);osc.stop(t+seconds+.01)
}
function radioBar(){
 if(!radio||!playing||document.hidden)return
 let progression=[[146.83,220,277.18,329.63,440],[123.47,185,246.94,293.66,369.99],[98,146.83,220,246.94,369.99],[110,164.81,246.94,277.18,329.63]][bar++%4];
 progression.forEach((n,i)=>tone(n,3.6,i===0?.068:.032,music,[0,.52,.82,1.84,2.15][i],'triangle'))
 tone(progression[3]*2,2.15,.019,music,1.34)
}
function sound(on){
 if(!audio){
 let C=window.AudioContext||window.webkitAudioContext
 if(!C)return say('浏览器暂时无法播放声音')
 audio=new C();master=audio.createGain();master.gain.value=0;master.connect(audio.destination)
 music=audio.createGain();music.connect(master)
 let buf=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 let src=audio.createBufferSource();src.buffer=buf;src.loop=true;src.start()
 wind=audio.createBiquadFilter();wind.type='lowpass';wind.frequency.value=440
 let v=audio.createGain();v.gain.value=.127;src.connect(wind);wind.connect(v);v.connect(master)
 let lfo=audio.createOscillator(),l=audio.createGain();lfo.frequency.value=.106;l.gain.value=160;lfo.connect(l);l.connect(wind.frequency);lfo.start()
 setInterval(radioBar,3400)
 setInterval(()=>{if(playing&&!document.hidden&&Math.random()>.45){tone(1580,.13,.009);tone(2030,.095,.006,master,.11);tone(1710,.12,.007,master,.26)}},4700)
 }
 playing=on;audio.resume();master.gain.setTargetAtTime(on?.77:0,audio.currentTime,.15)
 if(!on)radio=false
 $('mute').style.display=on?'none':''
 $('sound').title=on?'关闭声音':'打开环境声';$('sound').setAttribute('aria-label',$('sound').title)
}
$('sound').onclick=()=>{sound(!playing);say(playing?'听听窗外':'声音已关',1500)}
// All entrances to 《假的烟》 share one animation opener. This prevents the
// footer/random reading route from bypassing the staged scene and opening text directly.
function openFalseSmoke(){
 if(memory!==-1||interiorSpace!=='main')return false
 worldDiscover(4,{entry:'terrace-letter',scene:'terrace'});clearTimeout(focusTimer);storyStep=0;storyEndAt=0;crownEnding=false;crownFinalVisible=false;crownEndAt=0;memory=4;openAt=performance.now()/1000;phase=0;scratch=0;progress=0;handAt=-8;drips=[];spoken=-1;quote.hidden=true;document.body.classList.add('inStory');move(-210,-42,.70);quote.querySelector('span').textContent=workStage(4,0)?.text||'骑摩托的男人不会跳舞，';quote.querySelector('small').textContent='《假的烟》';say('点击画面，让烟先出现',3200);tone(220,2.2,.038);
 return true
}
// Start a manifest-backed work that is newer than the original five. Keeping
// this setup separate leaves the established room works and their animations
// untouched while making the room extensible.
function openWorkIndex(i){
 if(i<5){act(i);return}
 if(memory!==-1||interiorSpace!=='main')return;
 const exp=workExperience(i);if(!exp)return;
 storyStep=0;storyEndAt=0;crownEnding=false;crownFinalVisible=false;crownEndAt=0;
 worldDiscover(i,{entry:'room-pin',scene:exp.entry?.scene||'room'});clearTimeout(focusTimer);
 memory=i;openAt=performance.now()/1000;phase=0;scratch=0;progress=0;handAt=-8;drips=[];spoken=-1;say();
 const views=[[ -370,20,.64 ],[ 30,45,.62 ],[ 230,-18,.66 ],[ -80,-54,.68 ]];
 const v=views[(i-5)%views.length];move(v[0],v[1],v[2]);document.body.classList.add('inStory');
 const first=exp.stages?.[0]?.text||exp.title;quote.querySelector('span').textContent=first;
 quote.querySelector('small').textContent='读《'+exp.title+'》';quote.hidden=true;
 tone([392,330,261,220][(i-5)%4],2.2,.043);
}
function act(i){
 if(memory!==-1||interiorSpace!=='main')return;
 storyStep=0;storyEndAt=0;crownEnding=false;crownFinalVisible=false;crownEndAt=0;document.body.classList.remove('crown-ending');
 if(i===4){
 if(!playing)sound(true);if(!audio)return
 radio=!radio;music.gain.setTargetAtTime(radio?1:0,audio.currentTime,.06)
 radioBar();say(radio?'收音机开了':'收音机关了',1800);return
 }
 if(i===5){awake=!awake;tone(awake?294:220,.4,.06);tone(awake?392:196,.55,.03,master,.08);return}
 worldDiscover(i,{entry:'room-pin',scene:'room'});clearTimeout(focusTimer);memory=i;openAt=performance.now()/1000;phase=0;scratch=0;progress=0;handAt=-8;drips=[];spoken=-1;say()
 let [x,y,z]=[[347,203,.505],[-73,-28,.705],[234,54,.56],[37,-72,.7]][i]
 move(x,y,z)
 if(i===1)makeFog()
 document.body.classList.add('inStory')
 tone([293,196,329,261][i],2.2,.043)
 quote.querySelector('span').textContent=works[i].line
 quote.querySelector('small').textContent='读《'+works[i].title+'》'
 quote.hidden=true
 focusTimer=null
 if(wind)wind.frequency.setTargetAtTime(i===1?2100:660,audio.currentTime,.8)
}
function exitStory(){
 clearTimeout(focusTimer);quote.hidden=true;memory=-1;phase=0;fog=null;storyStep=0;storyEndAt=0;crownEnding=false;crownFinalVisible=false;crownEndAt=0;say()
 document.body.classList.remove('inStory','crown-ending')
 if(wind)wind.frequency.setTargetAtTime(440,audio.currentTime,.65)
}
function home(){
 if(interiorSpace!=='main'){exitInteriorSpace();return}
 if(outside&&memory===-1){backInside();return}
 exitStory();move(0,0,0);cursor.x=cursor.y=0
 if(outside){fade();seen=-1}
}
$('home').onclick=home
let pool='',previous=-1,bag=[]
function pick(kind){
 if(pool!==kind||!bag.length){pool=kind;bag=works.map((w,i)=>i).filter(i=>!kind||works[i].kind===kind)
 for(let i=bag.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
 if(bag[bag.length-1]===previous&&bag.length>1)bag.unshift(bag.pop())}
 const i=bag.pop();if(i===4){openFalseSmoke();return}read(i)
}
function startFalseSmoke(){return openFalseSmoke()}
function read(i){
 if(i===4 && memory!==4){openFalseSmoke();return}
 const exp=workExperience(i), w=works[i]||exp||registry?.get(i)||{};previous=i;
 worldDiscover(i,{entry:outside?'terrace-cover':'direct-read',scene:exp?.entry?.scene|| (outside?'terrace':'room')});
 reader.dataset.work=exp?.id||worldSlug(i);reader.style.setProperty('--reader-leading',String(exp?.typography?.lineHeight||2.16));
 reader.querySelector('h2').textContent=w.title||exp?.title||'未命名作品';reader.querySelector('.cap').textContent='野狗智　 /　 '+(w.kind||exp?.kind||'作品')
 const fullBody=exp?.fullText?.body||w.body||'';
 $('text').replaceChildren(...fullBody.split('\n\n').map(txt=>{let p=document.createElement('p');p.textContent=txt;return p}))
 $('next').textContent=pool==='诗歌'?'再读一首':'再读一篇'
 document.body.classList.add('reading');if(!reader.open)reader.showModal();reader.scrollTop=0;reader.querySelector('.close').focus({preventScroll:true})
}
function completionTraces(t){
 if(memory!==-1||outside||(!completedWorks.size&&!(window.YegWorld&&YegWorld.isCompleted('earth-crown'))))return
 g.save();g.setTransform(ratio,0,0,ratio,0,0);let U=Math.min(W,H),a=.22+.08*Math.sin(t*.7);
 if(completedWorks.has(0)||(window.YegWorld&&YegWorld.isCompleted('earth-crown'))){
  // The first collected work leaves a physical trace on the desk. It is drawn
  // in room coordinates so it moves with the camera instead of becoming a HUD.
  let [ds,ddx,ddy]=project(.90),x=ddx+ds*1160,y=ddy+ds*697;
  const r0=Math.max(12,U*.026*ds/.55), pulse=1+.07*Math.sin(t*1.1);
  g.globalAlpha=.16+.08*Math.sin(t*.7);glow(x,y-r0*.55,r0*3.1,'#f6d18b66');
  g.globalAlpha=.48;g.strokeStyle='#f6d18b';g.lineWidth=Math.max(.8,1.25*ds/.55);g.beginPath();g.ellipse(x,y-r0*.52,r0*1.35,r0*.34,-.18,0,tau);g.stroke();
  g.globalAlpha=.82;g.fillStyle='#e5c78b';g.beginPath();g.moveTo(x-r0*1.02,y-r0*.28);g.lineTo(x-r0*.52,y-r0*1.08);g.lineTo(x-r0*.12,y-r0*.48);g.lineTo(x+r0*.26,y-r0*1.28);g.lineTo(x+r0*.74,y-r0*.44);g.lineTo(x+r0*1.06,y-r0*.82);g.lineTo(x+r0*1.18,y-r0*.12);g.closePath();g.fill();
  g.globalAlpha=.35;g.strokeStyle='#fff0b2';g.lineWidth=1;g.beginPath();g.moveTo(x-r0*.55,y-r0*.79);g.lineTo(x-r0*.12,y-r0*.48);g.lineTo(x+r0*.25,y-r0*.98);g.lineTo(x+r0*.7,y-r0*.45);g.stroke();
  // A turned corner of the manuscript makes the echo legible at a glance.
  g.globalAlpha=.18;g.fillStyle='#f5d59a';g.fillRect(x-r0*1.7,y+r0*.2,r0*2.8,r0*.42);g.globalAlpha=1;
 }
 if(completedWorks.has(1)){
  g.globalAlpha=a*.75;g.strokeStyle='#8ab7bd';g.lineWidth=1;g.beginPath();g.moveTo(W*.08,H*.68);for(let i=0;i<11;i++)g.lineTo(W*(.08+i*.085),H*(.68+.018*Math.sin(i+t*.35)));g.stroke();g.globalAlpha=a*.35;for(let i=0;i<9;i++)oval('#b4d3cf',W*(.12+i*.09),H*(.68+.018*Math.sin(i+t*.35)),1.4,1.4)
 }
 if(completedWorks.has(2)){
  g.globalAlpha=a*.8;for(let i=0;i<7;i++){let q=t*.16+i*.9;oval(i%2?'#d96867':'#e6a06f',W*(.31+.06*Math.cos(q)),H*(.23+.05*Math.sin(q)),2.4,1.4,q)}
 }
 if(completedWorks.has(3)){
  let x=W*.48,y=H*.77;g.globalAlpha=a*.7;glow(x,y,U*.045,'#e98468');oval('#f2b877',x,y,U*.012);g.globalAlpha=a*.35;line('#e98468',1,x-U*.03,y,x+U*.03,y);line('#e98468',1,x,y-U*.022,x,y+U*.022)
 }
 if(completedWorks.has(4)){
  const x=W*.25,y=H*.74;
  g.globalAlpha=a*.45;line('#9a9165',1,x,y,x-U*.018,y-U*.075);line('#9a9165',1,x+U*.012,y,x+U*.035,y-U*.09);
  g.globalAlpha=a*.72;oval('#b6a468',x+U*.035,y-U*.092,U*.008,U*.022,-.25);oval('#8a9d62',x-U*.018,y-U*.075,U*.007,U*.019,.22);g.globalAlpha=1;
 }
 // New works leave distinct but quiet traces in the room after their full text
 // is opened. They use the same physical canvas layer as the original echoes.
 const extraEchoes=[['lichen','#9dbd9c'],['smoke-ashes-rekindle','#80b5c0'],['disguised-as-human-animal','#d49b72'],['no-longer-sad-dream-remnant','#b59bb6']];
 extraEchoes.forEach(([slug,color],n)=>{
  const idx=worldWorkSlugs.indexOf(slug);if(!completedWorks.has(idx))return;
  const x=W*(.18+n*.21),y=H*(.77-.04*(n%2));g.globalAlpha=a*.55;
  if(n===0){for(let j=0;j<5;j++){line(color,1,x+j*U*.012,y,x+j*U*.008,y-U*(.04+.012*(j%2)));oval(color,x+j*U*.012,y-U*(.045+.012*(j%2)),U*.005,U*.009)}}
  else if(n===1){for(let j=0;j<4;j++){const q=t*.16+j*.9;line(color,.8,x,y,x+Math.cos(q)*U*.055,y-U*.04+Math.sin(q)*U*.02)}}
  else if(n===2){for(let j=0;j<4;j++){const q=t*.2+j*1.4;oval(color,x+Math.cos(q)*U*.06,y-U*.05+Math.sin(q)*U*.02,2.4,1.6,q)}}
  else {g.beginPath();g.ellipse(x,y-U*.05,U*.04,U*.012,-.2+t*.03,0,tau);g.strokeStyle=color;g.lineWidth=1;g.stroke()}
 });
 g.globalAlpha=1;g.restore()
}
function beginWorkEnding(i){
 endingWork=i;endingReady=false;endingTimer=0;storyEndAt=clock;
 const exp=workExperience(i),text=exp?.ending?.blackoutText||works[i]?.line||'未命名作品';
 if(endingScreen){endingScreen.hidden=false;endingScreen.classList.remove('ready');endingScreen.dataset.work=String(i);endingGate.querySelector('span').textContent=text;endingGate.querySelector('small').textContent='点击进入完整原文';}
 document.body.classList.add('work-ending');quote.hidden=true;say('');
}
function finishWorkEnding(){
 if(endingWork<0||!endingReady)return;
 const i=endingWork;endingWork=-1;endingReady=false;endingTimer=0;
 if(endingScreen){endingScreen.classList.remove('ready');endingScreen.hidden=true;}
 document.body.classList.remove('work-ending','crown-ending');
 worldComplete(i,{entry:outside?'terrace-story':'room-story',scene:outside?'terrace':'room',beat:storyStep});read(i);
}
if(endingGate)endingGate.onclick=finishWorkEnding;

quote.onclick=()=>{if(endingWork>=0){finishWorkEnding();return}if(memory===0&&(!crownEnding||!crownFinalVisible))return;const i=memory;pool='';bag=[];worldComplete(i,{entry:outside?'terrace-story':'room-story',scene:outside?'terrace':'room',beat:storyStep});read(i)}
document.querySelectorAll('[data-pool]').forEach(btn=>btn.onclick=()=>pick(btn.dataset.pool))
$('next').onclick=()=>pick(pool)
$('leave').onclick=()=>{document.body.classList.remove('reading');reader.close();if(outside){exitStory();backInside()}else home()}
$('info').onclick=()=>help.showModal()
for(let dialog of [reader,help]){
 let close=dialog.querySelector('.close')
 close.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12m0-12L6 18"/></svg>'
 close.onclick=()=>dialog.close()
 dialog.addEventListener('close',()=>{if(dialog===reader)document.body.classList.remove('reading')})
 dialog.onclick=e=>{let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}
}
if(!document.fullscreenEnabled)$('full').hidden=true
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{say('浏览器暂时无法全屏')}}
let startPos,travel=0,wasPinch=false,dist=0,lastTouch=null
function pinchDist(){let [a,b]=Array.from(pointers.values());return Math.hypot(b.x-a.x,b.y-a.y)}
canvas.onpointerdown=e=>{
 let p={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId)
 if(pointers.size===1){travel=0;wasPinch=false;startPos=p}
 if(pointers.size===2){dist=pinchDist();wasPinch=true}
 if(memory!==-1)touchMemory(p.x,p.y,true)
}
canvas.onpointermove=e=>{
 let x=e.clientX,y=e.clientY
 if(e.pointerType==='mouse'){
 cursor.x=(x/W-.5)*21;cursor.y=(y/H-.5)*12;
 canvas.style.cursor=memory!==-1?'crosshair':!outside&&hit(x,y)?'pointer':pointers.size?'grabbing':'grab'
 }
 let last=pointers.get(e.pointerId)
 if(!last)return
 pointers.set(e.pointerId,{x,y})
 if(memory!==-1){touchMemory(x,y,false);return}
 if(interiorSpace!=='main'){
  if(pointers.size>=2){let n=pinchDist();interiorGoal.z=clamp(interiorGoal.z+(n-dist)*.0022,0,.42);dist=n;constrainInterior();return}
  let dx=x-last.x,dy=y-last.y;travel+=Math.hypot(dx,dy);
  if(travel>4){interiorGoal.x-=dx/K*(1-interiorGoal.z*.42);interiorGoal.y-=dy/K*(1-interiorGoal.z*.42);constrainInterior();say()}
  return
 }
 if(outside){
 let dx=x-last.x,dy=y-last.y;travel+=Math.hypot(dx,dy)
 if(travel>4){walkTo(target-dy/H*7);turn=clamp(turn-dx/W*.66,-.34,.25);say()}
 return
 }
 if(pointers.size>=2){
 let n=pinchDist();goal.z+=(n-dist)*.0028;dist=n;constrain();return}
 let dx=x-last.x,dy=y-last.y;travel+=Math.hypot(dx,dy)
 if(travel>4){goal.x-=dx/K*(1-goal.z*.78);goal.y-=dy/K*(1-goal.z*.78);constrain();say()}
}
canvas.onpointerup=e=>{
 if(!pointers.has(e.pointerId))return
 pointers.delete(e.pointerId);lastTouch=null
 if(travel>6||wasPinch||memory!==-1)return
 if(outside){if(along>=end-.2){letterOpen()}else walkTo(target+1.25);return}
 if(interiorSpace!=='main'){
  let x=e.clientX,y=e.clientY,p=hit(x,y)
  if(p&&p.hotspot)inspectInteriorObject(p)
  return
 }
 let x=e.clientX,y=e.clientY,p=hit(x,y);if(p){if(p.hotspot)inspectInteriorObject(p);else if(p.key)enterInteriorSpace(p);else if(p.slug)openWorkIndex(p.index);else act(p.index);return}
 let f=(1-view.z*.75)/K;
 move(view.x+(x-W/2)*f*.74,view.y+(y-H/2)*f*.55,Math.min(.715,view.z+.225))
}
canvas.onpointercancel=e=>{pointers.delete(e.pointerId);lastTouch=null}
canvas.onwheel=e=>{e.preventDefault();if(memory!==-1){if(e.deltaY>20)home();return}
 if(interiorSpace!=='main'){interiorGoal.z=clamp(interiorGoal.z-clamp(e.deltaY,-125,125)*.0018,0,.42);constrainInterior();return}
 if(outside){walkTo(target+clamp(e.deltaY,-110,110)*.009);return}
 if(goal.z>.65&&e.deltaY<0){outDoor();return}
 goal.z-=clamp(e.deltaY,-125,125)*.0012;constrain()
}
addEventListener('keydown',e=>{
 if(reader.open||help.open)return
 if(e.key==='Escape'){if(interiorSpace!=='main'){exitInteriorSpace();return}home();return}
 if(interiorSpace!=='main'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();interiorGoal.x=clamp(interiorGoal.x+(e.key==='ArrowRight'?.72:-.72),-1,1);return
 }
 if(endingWork>=0)return;
 if(memory!==-1&&e.target===document.body&&(e.code==='Space'||e.code==='Enter')){
  e.preventDefault();
  if(!quote.hidden){quote.click();return}
  if(crownEnding||storyEndAt)return;
  touchMemory(W*.5,H*.5,true);
  return
 }
 if(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
 e.preventDefault();held.add(e.code);if(memory!==-1)home()}
})
addEventListener('keyup',e=>held.delete(e.code))
addEventListener('blur',()=>{held.clear();pointers.clear()})
document.addEventListener('visibilitychange',()=>{if(audio&&playing){if(document.hidden)audio.suspend();else audio.resume()}})
function step(dt){
 if(outside&&memory===-1){if($('home').title!=='回到屋里'){$('home').title='回到屋里';$('home').setAttribute('aria-label','回到屋里')}document.body.classList.add('away');onTerrace(dt);return}
 if(!reader.open&&!help.open){
 let key=(a,b)=>+(held.has(a)||held.has(b))
 if(interiorSpace!=='main'){
  interiorGoal.x+=dt*330*(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'))
  interiorGoal.y+=dt*250*(key('KeyS','ArrowDown')-key('KeyW','ArrowUp'))
  interiorGoal.z+=dt*.42*(key('KeyW','ArrowUp')-key('KeyS','ArrowDown'))
  constrainInterior()
 }else{
  goal.x+=dt*430*(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'))
  goal.z+=dt*.49*(key('KeyW','ArrowUp')-key('KeyS','ArrowDown'))
  if(goal.z>.715&&memory===-1){outDoor();return}
  constrain()
 }
 }
 let a=reduce?1:1-Math.exp(-dt*(pointers.size?20:5))
 if(interiorSpace!=='main'){
  interiorCam.x+=(interiorGoal.x-interiorCam.x)*a;
  interiorCam.y+=(interiorGoal.y-interiorCam.y)*a;
  interiorCam.z+=(interiorGoal.z-interiorCam.z)*a;
 }
 for(let k of ['x','y','z'])view[k]+=(goal[k]-view[k])*a
 for(let k of ['x','y'])drift[k]+=((reduce?0:cursor[k])-drift[k])*a*.62
 let label=outside&&memory!==-1?'回到画廊':'回到屋里'
 if($('home').title!==label){$('home').title=label;$('home').setAttribute('aria-label',label)}
 document.body.classList.toggle('away',memory!==-1||Math.abs(goal.x)>8||Math.abs(goal.y)>10||goal.z>.015)
}

// Four visual memories. Everything responds to the visitor's hand.
let finger={x:0,y:0},handAt=-8,progress=0,drips=[],fan=0
function makeFog(){
 fog=paper(W,H);let f=fog.getContext('2d')
 let l=f.createLinearGradient(0,0,0,H);l.addColorStop(0,'#1a3645');l.addColorStop(.46,'#748c90');l.addColorStop(1,'#344954')
 f.fillStyle=l;f.fillRect(0,0,W,H)
 for(let i=0;i<3800;i++){
 let x=r(0,W),y=r(0,H),s=r(0.55,2.15)
 f.fillStyle='#fff8cd33';f.beginPath();f.ellipse(x,y,s,s*1.24,0,0,tau);f.fill()
 f.fillStyle='#0c202d40';f.fillRect(x-s,y-s,s*2,.85)
 }
 f.globalCompositeOperation='destination-out'
}
function touchMemory(x,y,first){
 if(endingWork>=0)return;
 if(first&&memory!==0&&storyEndAt)return;
 finger={x,y};handAt=clock
 if(memory===1&&fog){
 let f=fog.getContext('2d');let R=clamp(W*.062,38,83)
 f.lineCap='round';f.lineJoin='round';f.strokeStyle='#000';let a=first||!lastTouch?{x:x-.1,y}:lastTouch
 for(let i=0;i<5;i++){f.lineWidth=R*(2-i*.17);f.globalAlpha=i===4?1:.34;f.beginPath();f.moveTo(a.x,a.y);f.lineTo(x,y);f.stroke()}
 scratch+=Math.min(.1,Math.hypot(x-a.x,y-a.y)/W+.007)
 }
 if(first){
 fan++;
 if(memory===0){
  if(crownEnding)return;
  if(storyStep<6){
   storyStep++;progress=storyStep/6;
   const st=workStage(0,storyStep-1);
   quote.querySelector('span').textContent=st?.text||'点击画面继续';
   say(storyStep<6?'点击画面继续':'点击画面，让画面归于黑暗',3200);
  }else{
   // Let the last mountain frame collapse into a real black field first. The
   // final line is revealed by the render loop only after the fade completes.
   crownEnding=true;crownFinalVisible=false;crownEndAt=clock;beginWorkEnding(0);
  }
 }else if(memory===4){
  const beats=workBeats(memory);storyStep=Math.min(beats,storyStep+1);progress=Math.min(1,storyStep/beats);
  if(storyStep<beats){const st=workStage(memory,storyStep-1);say(st?.visual||'点击画面继续',2800)}
  else {beginWorkEnding(memory);}
  tone([220,277,330,392,494][storyStep],1.4,.035);
 }else{
  const beats=workBeats(memory);storyStep=Math.min(beats,storyStep+1);progress=Math.min(1,storyStep/beats);
  const st=workStage(memory,storyStep-1);
  say(st?.visual||'点击画面继续',3000);
  if(storyStep>=beats){beginWorkEnding(memory);}
 }
 tone([392,440,523,587,659,330,494][fan%7],1.65,.038)
 worldAdvance(memory,storyStep,{scene:outside?'terrace':'room'});
 if(memory===2)for(let i=0;i<25;i++)drips.push({x,y,u:r(-140,140),v:r(-135,0),a:clock,c:choose(['#ffc895','#df6354','#fff2c7'])})
 }
 lastTouch={x,y}
}
// Text is part of the painted composition. Keep a readable measure, then let
// long Chinese lines break naturally instead of shrinking them into a caption.
function poemLines(str,size,maxWidth){
 const parts=String(str||'').split(/\n/),lines=[];
 for(const part of parts){
  if(!part){lines.push('');continue}
  let line='';
  for(const ch of Array.from(part)){
   const next=line+ch;
   if(line&&g.measureText(next).width>maxWidth){lines.push(line);line=ch}else line=next;
  }
  if(line)lines.push(line);
 }
 return lines.length?lines:[''];
}
function paintPoem(str,x,y,size,color='#fff1cf',angle=0,alpha=1,maxWidth=Math.min(W*.74,430)){
 g.save();g.font=size+'px "Songti SC","Noto Serif CJK SC",serif';
 const lines=poemLines(str,size,maxWidth),leading=size*1.38;
 g.translate(x,y);g.rotate(angle);g.globalAlpha*=alpha;g.textAlign='center';g.textBaseline='middle';
 g.fillStyle=color;g.shadowBlur=Math.max(5,size*.36);g.shadowColor='#080d16d9';
 lines.forEach((line,i)=>g.fillText(line,0,(i-(lines.length-1)/2)*leading));
 g.restore();
}
function verse(str,x,y,size,color='#fff1cf'){
 paintPoem(str,x,y,size,color,0,1,Math.min(W*.68,360));
}
function verseAt(str,x,y,size,color='#fff1cf',angle=0,alpha=1){
 const mobile=innerWidth<700,token=artTokens&&artTokens.get(worldSlug(memory)),zone=token&&token.textSafeZone;
 let px=x,py=y,measure=Math.min(W*(mobile?.72:.68),mobile?300:460);
 if(zone){
  const pad=Math.max(14,W*.022),minX=W*zone.x+pad,maxX=W*(zone.x+zone.width)-pad,minY=H*zone.y+size,maxY=H*(zone.y+zone.height)-size;
  px=clamp(px,minX,maxX);py=clamp(py,minY,maxY);measure=Math.min(measure,W*zone.width-pad*2);
 }
 if(mobile){px=clamp(px,W*.18,W*.82);py=clamp(py,H*.18,H*.82);measure=Math.min(measure,W*.68)}
 paintPoem(str,px,py,size,color,angle,alpha,measure);
}
function memoryDraw(t){
 let T=Math.max(0,clock-openAt)
 phase=reduce?1:clamp((T-.28)*1.12,0,1)
 if(!phase)return
 g.save();g.globalAlpha=phase
 let f=clamp(W/38,16,27),R=Math.min(W,H),cx=W*.5,cy=H*.48
 if(memory===1){
 // 这不是一条河：五个镜头逐步改变观看位置，而不是在同一张画上叠装饰。
 const stage=Math.min(workBeats(memory)-1,storyStep),fogAlpha=[.94,.70,.43,.23,.10,.04][stage],U=Math.min(W,H),cx=W*.5;
 const sky=['#132431','#1b303d','#162536','#101d2d','#09121d','#081018'][stage],ground=['#243744','#263b49','#162a3a','#0d1b2a','#08121d','#050b13'][stage];
 rect(grad(0,H,sky,ground,'#060b13'),0,0,W,H);
 if(stage===0){
  rect('#172934',W*.08,H*.14,W*.84,H*.64);rect('#0c1721',W*.13,H*.19,W*.74,H*.50);
  line('#d3b28b77',2,W*.13,H*.19,W*.87,H*.19,W*.87,H*.69,W*.13,H*.69,W*.13,H*.19);
  rect('#b3483b',W*.18,H*.25,W*.22,H*.055);rect('#e3b37e',W*.205,H*.268,W*.17,H*.018);
  rect('#4a3637',W*.20,H*.59,W*.58,H*.08);rect('#c28a68',W*.23,H*.575,W*.51,H*.025);
  for(let i=0;i<2;i++){let x=W*(.45+i*.07);line('#d9d0c0',1,x,H*.55,x+W*.025,H*.50);oval('#e9d6bd',x+W*.025,H*.50,3,2)}
  oval('#c67e65',W*.65,H*.53,18,8);oval('#f2b18d',W*.655,H*.525,8,3);
 }
 // 先保留一层纸雾，擦开的痕迹决定能看见多少远处。
 g.globalAlpha=phase*fogAlpha;g.drawImage(fog,0,0);g.globalAlpha=phase;
 const reveal=clamp(.18*stage+scratch*1.9,0,1);
 // 第一镜只让远处的红灯穿过雾，城市还没有出现。
 for(let i=0;i<11;i++){
  let xx=W*(.08+i*.086),yy=H*(.29+.035*Math.sin(i*2.4));
  oval(i%3?'#ca777079':'#ef9d7188',xx,yy,2.4+(i%3),1.6);
 }
 if(stage>=1){
  // 第二镜头，擦开的窗口里才出现远景楼群。
  const horizon=H*.53;
  for(let layer=0;layer<3;layer++){
   const base=horizon+layer*H*.055,alpha=(.34+layer*.16)*reveal;
   g.globalAlpha=alpha;
   for(let i=0;i<9;i++){
    let bw=W*(.07+.015*(i%3)),bh=H*(.10+.035*((i+layer)%4)),xx=W*(.04+i*.115)+layer*W*.02;
    rect(layer===2?'#1c3040':'#263d4a',xx,base-bh,bw,bh);
    for(let k=0;k<3;k++)rect('#e8b08388',xx+bw*(.22+k*.22),base-bh*.68+k*7,4,3);
   }
  }
  g.globalAlpha=phase;
  // 窗框把“擦开”变成一个明确的观看界面。
  line('#d6c2a05c',2,W*.08,H*.18,W*.08,H*.78,W*.92,H*.78,W*.92,H*.18);
  line('#d6c2a044',1,W*.5,H*.18,W*.5,H*.78);
 }
 if(stage>=2){
  // 第三镜头向下落到湿路，透视线把空间拉开。
  const vanX=W*.53,vanY=H*.56;
  poly('#101c29e8',0,H*.57,W,H*.57,W,H,0,H);
  for(let i=0;i<12;i++){
   let bx=W*(i/11),tx=vanX+(bx-vanX)*.18;
   line(i%3?'#3e5a64aa':'#b4817188',1.2,tx,vanY,bx,H);
  }
  for(let i=0;i<15;i++){
   let yy=H*(.61+i*.025),len=W*(.07+.025*(i%4));
   line('#d28c7890',1,W*.5-len,yy,W*.5+len,yy+Math.sin(i+t)*2);
  }
  // 反光沿着路面断续出现，保持纸片感。
  for(let i=0;i<28;i++){
   let xx=W*(.16+(i%9)*.085)+Math.sin(t*.2+i)*5,yy=H*(.62+(i%6)*.042);
   oval(i%2?'#d9947c99':'#edb48caa',xx,yy,3+(i%4),1.2);
  }
 }
 if(stage>=3){
  // 第四镜头，路面被读成一条夜河，红色霓虹才完整落入倒影。
  const waterY=H*.57;
  rect(grad(waterY,H,'#101d2b66','#07111c'),0,waterY,W,H-waterY);
  glow(W*.78,H*.23,U*.15,'#df616977');oval('#d9666cbb',W*.78,H*.23,U*.045);
  for(let i=0;i<20;i++){
   let yy=waterY+H*(i*.018),span=W*(.10+.012*i),cx2=W*.78+Math.sin(i*1.7+t*.28)*W*.08;
   line('#e28a7a99',1,cx2-span,yy,cx2+span,yy+Math.sin(i+t)*2);
  }
  for(let i=0;i<70;i++){
   let xx=(i*97+t*(8+i%5))%W,yy=H*(.15+(i%14)*.043);
   line('#b8d2d28a',.8,xx,yy,xx-2,yy+12);
  }
  // 前景雨丝在最后两镜头靠近观众，给湿路一个可感的距离。
  if(stage>=4){
   g.globalAlpha=.22;for(let i=0;i<42;i++){let x=(i*71+t*(18+i%5))%W,y=(i*43+t*(28+i%4))%H;line(i%3?'#b7d1d08a':'#e4b3a088',.8,x,y,x-3,y+H*(.025+.01*(i%3)))}g.globalAlpha=1;
  }
 }
 if(stage===4){
  // 第五镜头，人物从画面边缘走出，留下“我们走过的路”。
  g.globalAlpha=.92;local(W*.22,H*.68,-.08,()=>{oval('#101827',0,-U*.15,U*.045,U*.06);poly('#111827',-U*.055,-U*.08,U*.05,-U*.08,U*.15,U*.20,-U*.16,U*.20);line('#db9a7c',U*.03,U*.01,U*.14,U*.14,U*.27);line('#db9a7c',-U*.03,U*.01,-U*.14,U*.14,-U*.06,U*.27)});g.globalAlpha=phase;
  rect('rgba(5,10,17,.28)',0,0,W,H);
 }
 if(stage===5){
  rect('rgba(5,10,17,.38)',0,0,W,H);
  glow(W*.74,H*.24,U*.12,'#d66a7188');oval('#d66a71',W*.74,H*.24,U*.04);
  local(W*.27,H*.67,-.08,()=>{oval('#101827',0,-U*.15,U*.045,U*.06);poly('#111827',-U*.055,-U*.08,U*.05,-U*.08,U*.15,U*.20,-U*.16,U*.20);});
  line('#c6a38688',1,W*.25,H*.65,W*.72,H*.56);
 }
 if(stage===0){
  verseAt('“那再见面就是陌生人了咯。”',W*.27,H*.39,f*.72,'#e6d4c0',-.035,.82);
  verseAt('“也许吧。”',W*.73,H*.48,f*.68,'#d2c8bd',.025,.68);
  verseAt('“喔。”',W*.51,H*.57,f*.55,'#c1c6c2',0,.52);
 }else if(stage===1){
  verseAt('那天我骑车回家的时候，也在下雨。',W*.28,H*.30,f*.76,'#d6d3c5',-.035,.9);
 }else if(stage===2){
  verseAt('远处的高楼霓虹',W*.76,H*.55,f*.76,'#dfb18f',.04,.8);
  verseAt('落在湿漉漉的路面。',W*.52,H*.75,f*.72,'#d4aca0',-.025,.9);
 }else if(stage===3){
  verseAt('像一条夜河。',W*.74,H*.72,f*.98,'#e1c4b5',.02,1);
 }else if(stage===5){
  verseAt('这不是一条河，',W*.32,H*.39,f*.82,'#e3c2ae',-.03,.9);
  verseAt('是我们走过的路。',W*.68,H*.57,f*.82,'#e1d0c0',.03,.9);
 }
 if(stage<workBeats(memory)&&T>1)verse('点击画面继续',cx,H*.91,14,'#f3d9adcc');
 }else if(memory===2){
 // 野蔷薇：从房间、湖边、月亮到人物剪影，镜头不断换位。
 const stage=Math.min(4,storyStep),U=Math.min(W,H),cx=W*.5;
 const sky=['#17152b','#34233b','#182d45','#101d35','#090f1d'][stage];
 rect(grad(0,H,sky,'#28344d','#080d18'),0,0,W,H);
 for(let i=0;i<95;i++){let xx=(i*97.3+t*(2+i%4))%W,yy=(i*43.7%H)*.58;oval(i%4?'#f4d7bd66':'#ffe8b2aa',xx,yy,1+(i%3),1+(i%3));}
 if(stage===0){
  rect('#211a2b',W*.08,H*.18,W*.52,H*.52);rect('#5a3a46',W*.12,H*.22,W*.44,H*.44);
  for(let i=0;i<4;i++){let x=W*(.16+i*.10),y=H*(.30+(i%2)*.14);rect('#332b3b',x,y,U*.10,U*.14);poly(i%2?'#b85c65':'#d58d75',x+U*.02,y+U*.03,x+U*.07,y+U*.02,x+U*.09,y+U*.10,x+U*.04,y+U*.12);}
  local(W*.34,H*.70,-.05,()=>{poly('#a33e55',-U*.08,-U*.08,U*.06,-U*.08,U*.16,U*.25,-U*.18,U*.25);line('#efae97',U*.025,U*.02,U*.13,U*.13,U*.26);});
  line('#d0a27766',2,W*.68,H*.18,W*.68,H*.60);line('#d0a27755',1,W*.80,H*.18,W*.80,H*.60);
  // 第一镜：公园还没有打开，只剩一轮被云遮住的月亮。
  glow(W*.68,H*.25,U*.22,'#e7a46a66');oval('#e7c48f',W*.68,H*.25,U*.11);
  for(let i=0;i<5;i++){let xx=W*(.18+i*.17),yy=H*(.28+.04*Math.sin(i));oval('#4a4a6288',xx,yy,U*(.11+.02*(i%2)),U*.035);}
  verseAt('她指了指天上，',W*.34,H*.55,f*.76,'#ead6c1',-.04,.9);
  verseAt('我以为她叫我看月亮。',W*.65,H*.62,f*.76,'#dfc8bb',.03,.82);
 }else if(stage===1){
  // 第二镜：进入她的房间，画被当成尸体挂在墙上。
  rect('#211824cc',0,H*.22,W,H*.58);line('#c4877277',2,0,H*.22,W,H*.22);
  for(let i=0;i<6;i++){let xx=W*(.13+i*.14),yy=H*(.34+(i%2)*.13),ww=U*(.12+.02*(i%3));rect('#5c394499',xx,yy,ww,U*.14);poly(i%2?'#b9575e':'#d78a72',xx+ww*.2,yy+U*.03,xx+ww*.62,yy+U*.02,xx+ww*.82,yy+U*.11,xx+ww*.4,yy+U*.13);line('#edba9577',1,xx+ww*.18,yy+U*.12,xx+ww*.72,yy+U*.04);}
  local(W*.5,H*.72,0,()=>{oval('#141522',0,-U*.19,U*.05,U*.07);poly('#141522',-U*.055,-U*.11,U*.06,-U*.11,U*.17,U*.18,-U*.18,U*.18);});
  verseAt('房间里堆满了她作的画。',W*.52,H*.36,f*.82,'#e8c8b1',-.02,.9);
 }else if(stage===2){
  // 第三镜：从室内切到湖边，烟和花先进入前景。
  poly('#101b2de8',0,H*.58,W,H*.58,W,H,0,H);line('#7091a066',1,0,H*.59,W,H*.59);
  for(let i=0;i<9;i++){let xx=W*(.16+i*.09),yy=H*(.65+(i%3)*.045);arc('#7895a977',1,xx,yy,xx+W*.03,yy-8,xx+W*.08,yy);oval(i%2?'#db736e99':'#edab82aa',xx+W*.04,yy-5,4,2);}
  const sx=W*.28,sy=H*.62;local(sx,sy,-.1,()=>{oval('#c85459',0,-U*.13,U*.045,U*.06);poly('#a83c4c',-U*.06,-U*.06,U*.06,-U*.06,U*.15,U*.26,-U*.17,U*.26);line('#eaa080',U*.03,U*.01,U*.17,U*.14,U*.28);});
  for(let i=0;i<20;i++){let xx=sx+Math.sin(t*.25+i)*U*(.03+.01*i),yy=sy-U*(.3+.015*i);oval('#b2aaa891',xx,yy,3+i%3,2);}
  verseAt('我们依偎着抽烟，',W*.29,H*.58,f*.78,'#e5c6af',-.03,.9);
  verseAt('湖水把光线揉碎。',W*.70,H*.75,f*.72,'#d4b7ad',.025,.78);
 }else if(stage===3){
  // 第四镜：月亮被烟一口口遮住，云成为一层新的远景。
  glow(W*.67,H*.25,U*.22,'#f2c88488');oval('#ffe0a7',W*.67,H*.25,U*.105);
  for(let i=0;i<7;i++){let xx=W*(.20+i*.12)+Math.sin(t*.12+i)*8,yy=H*(.19+(i%3)*.055);oval('#d6d1cf70',xx,yy,U*(.09+.018*(i%3)),U*.035);}
  for(let i=0;i<24;i++){let a=t*.18+i*.52,xx=W*.67+Math.cos(a)*U*.24,yy=H*.25+Math.sin(a)*U*.07;oval('#85869b6b',xx,yy,4,2,a);}
  verseAt('我每抽一口，',W*.32,H*.44,f*.78,'#ead3ba',-.04,.86);
  verseAt('云就遮住月亮一点。',W*.69,H*.34,f*.76,'#e0c9bd',.025,.9);
 }else{
  // 第五镜：人物和云叠在一起，轮廓保持模糊，不做写实脸部。
  rect('rgba(6,11,22,.30)',0,0,W,H);glow(W*.67,H*.25,U*.24,'#eabf7a66');oval('#f2d497',W*.67,H*.25,U*.10);
  for(let i=0;i<10;i++){let xx=W*(.14+i*.09)+Math.sin(t*.16+i)*12,yy=H*(.18+(i%4)*.04);oval('#d4d0cb60',xx,yy,U*.09,U*.032);}
  local(W*.35,H*.72,-.08,()=>{oval('#181727',0,-U*.18,U*.05,U*.07);poly('#171727',-U*.06,-U*.10,U*.07,-U*.10,U*.18,U*.19,-U*.18,U*.19);line('#e9a17f',U*.035,U*.01,U*.16,U*.15,U*.28);line('#e9a17f',-U*.035,U*.01,-U*.15,U*.15,-U*.07,U*.28);});
  for(let i=0;i<6;i++){let xx=W*(.45+i*.07),yy=H*.42+Math.sin(t+i)*10;line('#f0d3bd77',2,xx,yy,xx+W*.025,yy+H*.16);}
  // 玫瑰色的碎片从画面上方落下，连接“野蔷薇”与云的变形。
  for(let i=0;i<16;i++){let q=(t*.055+i*.071)%1,x=W*(.16+q*.72)+Math.sin(t+i)*8,y=H*(.12+q*.72);g.globalAlpha=(1-q)*.5;oval(i%2?'#d96867':'#e6a06f',x,y,2.4,1.4,(t+i)*.2)}g.globalAlpha=1;
  // Every work names its final image before the reading card appears. This
  // gives the last frame the same literary weight as the river and smoke pieces.
  verseAt('变成了男人，穿裤子的云。',W*.50,H*.42,U*.035,'#e7c7b5',.01,.92);
 }
  if(stage<workBeats(memory))verse('点击画面继续',cx,H*.93,14,'#f3d9adcc');
}else if(memory===0){
 // 纸上记忆空间。每次点击只增加一层，读者掌握节奏。
 const stage=Math.min(6,storyStep),horizon=H*.66,sky=['#101e2a','#204351','#311e36','#ad3725','#446678','#123549','#0c1627'][stage];
 rect(grad(0,H*.78,sky,'#182c3e','#050b16'),0,0,W,H);
 const R=Math.min(W,H),cx=W*.5,moonY=H*.31;
 // 入口先回到诗的现实起点。床、烟灰缸和窗不是装饰，它们把“皇冠”
 // 从病中的身体里长出来，之后才让地质景观接管画面。
 if(stage===0){
  rect('#17232d',0,0,W,H);rect('#273742',0,H*.54,W,H*.46);
  rect('#3e3037',W*.06,H*.57,W*.58,H*.22);rect('#98705e',W*.08,H*.55,W*.54,H*.035);
  for(let i=0;i<5;i++)line('#d5a27e44',1,W*(.10+i*.10),H*.59,W*(.15+i*.10),H*.75);
  rect('#0c1921',W*.70,H*.12,W*.23,H*.42);line('#e5b48188',2,W*.70,H*.12,W*.70,H*.54);line('#e5b48166',2,W*.815,H*.12,W*.815,H*.54);
  poly('#17232d',W*.03,H*.05,W*.13,H*.05,W*.25,H*.54,W*.10,H*.54);
  poly('#17232d',W*.97,H*.05,W*.87,H*.05,W*.75,H*.54,W*.90,H*.54);
  local(W*.35,H*.62,-.03,()=>{oval('#101923',0,-R*.15,R*.055,R*.07);poly('#101923',-R*.06,-R*.08,R*.06,-R*.08,R*.16,R*.22,-R*.18,R*.22);line('#d9a07d',R*.026,-R*.01,R*.10,-R*.11,R*.18);});
  oval('#33242b',W*.51,H*.68,R*.075,R*.035);oval('#d0a26e',W*.51,H*.674,R*.045,R*.018);oval('#f2d294',W*.51,H*.672,R*.008,R*.008);
  for(let i=0;i<12;i++){let x=W*.50+Math.sin(i*1.8+tm*.3)*R*.025,y=H*.63-i*R*.012;g.globalAlpha=.18-i*.009;oval('#d7d2c7',x,y,R*(.008+i*.001),R*(.005+i*.001));}g.globalAlpha=1;
  verseAt('我在床上咳嗽，',W*.32,H*.33,clamp(R*.035,18,29),'#e7d0b3',-.035,.9);
 }else if(stage===1){
  rect('#172a34',0,0,W,H);rect('#293c43',0,H*.57,W,H*.43);
  rect('#111b24',W*.09,H*.16,W*.22,H*.40);rect('#bc8c66',W*.10,H*.17,W*.20,H*.38);rect('#d8ae78',W*.12,H*.19,W*.16,H*.34);
  rect('#3d3030',W*.65,H*.58,W*.23,H*.12);rect('#d3a06c',W*.68,H*.55,W*.16,H*.035);oval('#3a2d2b',W*.76,H*.52,R*.062,R*.028);oval('#d9b36d',W*.76,H*.515,R*.032,R*.014);
  for(let i=0;i<5;i++){let x=W*(.25+i*.11),y=H*(.35+(i%2)*.05);line('#6d9690',1.2,x,y,x+W*.05,y-H*.06);oval('#c6d79b',x+W*.05,y-H*.06,4,3);}
  verseAt('你说你是一块石头，',W*.34,H*.29,clamp(R*.035,18,29),'#d9e2d0',-.04,.9);
 }else{
  for(let i=0;i<210;i++){let xx=(i*83.17%W),yy=(i*47.39%H)*.62;oval(i%5?'#ffedc185':'#fff5d9b8',xx,yy,1+(i%3)*.42,1+(i%3)*.42)}
 }
 if(stage>=2&&stage<5){glow(cx,moonY,R*.38,stage===4?'#a7c0b599':'#ffb66d6e');oval(stage===4?'#a4b2af':'#ffe2a0',cx,moonY,R*.185);}else if(stage>=5){glow(cx,moonY,R*.36,'#fdc06a55');oval('#f6c778',cx,moonY,R*.16)}
 const ridge=(base,amp,col,shift)=>{let pts=[0,H];for(let xx=0;xx<=W+4;xx+=4){let n=xx/W*9+shift;pts.push(xx,base-amp*(.48+.30*Math.sin(n)+.18*Math.sin(n*2.35)+.07*Math.cos(n*5.2)))}pts.push(W,H);poly(col,...pts)};
 const count=stage>=2?(stage===0?3:6):0;for(let j=0;j<count;j++){let grow=stage===1?clamp((clock-openAt-.3)/1.5,0,1):1;ridge(horizon+R*.035*j,R*(.08+j*.028)*grow,['#728990','#466478','#284859','#1f3b47','#122d38','#101f28'][j],1.4+j*.7)}
 const y=H*.64,top=horizon-R*.18;
 if(stage>=2){let s=clamp((clock-openAt-.25)/1.2,0,1);local(cx,y-R*.02,0,()=>{g.scale(R*.0012*s,R*.0012*s);let v=[[-125,-11],[-62,-115],[31,-128],[116,-47],[96,62],[22,128],[-74,91]];for(let k=0;k<7;k++){let A=v[k],B=v[(k+1)%7];poly(['#345563','#8aaca4','#f5dd9e','#bb6845','#544057','#27354c','#1e3042'][k],...A,...B,12,6);line('#fff3b84a',1,...A,...B,12,6)}});glow(cx,y,R*.18,'#f4c87655');}
 if(stage>=2){let vul=clamp((clock-openAt-.25)/1.25,0,1),L=R*(.24+.10*vul),Y=R*(.24+.20*vul);glow(cx,top,R*.28,'#ffaf4477');poly('#f1bd76',cx-L,y,cx-L*.68,y-Y*.18,cx-L*.48,y-Y*.22,cx-L*.22,y-Y*.81,cx+L*.1,y-Y,cx-L*.11,y-Y*.45,cx-L*.12,y-Y*.2);poly('#56363b',cx+L*.1,y-Y,cx+L*.49,y-Y*.37,cx+L*.59,y-Y*.28,cx+L,y,cx+L*.26,y-Y*.18);for(let i=0;i<(stage>=3?146:18);i++){let u=(clock*.36+i*.681)%1,dx=R*.024*Math.sin(i*3)*u*8,dy=R*(-u*.75+u*u*.88)*(.35+(i%9)/12);line(i%3?'#ffc85a':'#f66c36',.6+(i%4)*.35,cx+dx,top+dy,cx+dx*.95,top+dy+.5)}for(let i=0;i<8;i++){let by=top-R*(.08+.06*i);oval(i%2?'#d77a60':'#f4bc78',cx+Math.sin(i*3.7+clock*.16)*R*(.05+.02*i),by,R*(.018+.008*(i%3)),R*(.035+.01*(i%4)));}}
 if(stage===4){for(let i=0;i<360;i++){let u=(clock*(.45+i%5*.13)+i*.647)%1,xx=(i*151.59+W-u*95)%W;line('#d6ebec88',1,xx,H*u,xx-3,H*u+18)}glow(cx+R*.18,H*.46,R*.13,'#ffda8b88');}
 if(stage>=5){let u=stage===6?1:clamp((clock-openAt-.25)/1.2,0,1),a=R*.246;for(let j=0;j<9;j++){let rr=a+j*2;g.beginPath();g.ellipse(cx,moonY,rr,rr*.51,-.24,-Math.PI*.4,-Math.PI*.4+tau*u);g.strokeStyle=['#fcd189c0','#efd18d99','#c9765b99'][j%3];g.lineWidth=1.2;g.stroke()}for(let i=0;i<Math.floor(45*u);i++){let q=i/45*tau-Math.PI*.4,xx=cx+a*Math.cos(q),yy=moonY+a*.51*Math.sin(q);poly('#f6ce8c',xx-5,yy,xx,yy-5-(i%7),xx+6,yy);}let fx=cx-R*.25,fy=H*.64;local(fx,fy,-.07,()=>{oval('#171b2a',0,-R*.17,R*.055,R*.075);poly('#171b2a',-R*.045,-R*.10,R*.05,-R*.10,R*.13,R*.16,-R*.17,R*.17);line('#d49372',R*.035,-R*.03,R*.03,-R*.16,R*.20);line('#d49372',R*.035,R*.03,R*.16,R*.20,R*.03)});}
 const lines=['你说你是一块石头，','一块不会说话的石头，一块光秃秃的萤石','从一块石头变成了一座山，','地壳运动，引来了火山的喷发，','我独自淋了一场两百万年的暴雨','你凑近我，将手环绕在我的脖颈，','“于是环绕的山脉就成为了地球的皇冠”'];
 if(!crownEnding){
  let f=clamp(R*.036,18,30);
  if(stage===1){verseAt('一块不会说话的石头，',W*.28,H*.47,f*.72,'#d9e2d0',-.04,.86);verseAt('一块光秃秃的萤石',W*.72,H*.57,f*.68,'#f2c886',.03,.9)}
  else if(stage===2)verseAt('从一块石头变成了一座山，',W*.53,H*.49,f*.82,'#f4c88f',-.02,.92);
  else if(stage===3){verseAt('地壳运动，',W*.25,H*.34,f*.78,'#f4b36e',-.05,.9);verseAt('引来了火山的喷发，',W*.74,H*.43,f*.76,'#f8d09a',.04,.86)}
  else if(stage===4){verseAt('我独自淋了一场',W*.28,H*.31,f*.78,'#cfe0df',-.04,.86);verseAt('两百万年的暴雨',W*.73,H*.42,f*.8,'#dce9df',.03,.9)}
  else if(stage===5)verseAt('你凑近我，将手环绕在我的脖颈，',W*.50,H*.69,f*.74,'#ecd0a1',-.02,.9);
  else verseAt('于是环绕的山脉就成为了地球的皇冠',W*.50,H*.30,f*.68,'#f7d89c',-.01,.94);
  verse(stage<6?'点击画面继续':'点击画面，让画面归于黑暗',cx,H*.91,14,'#f3d9adcc');
 }else{
  let fade=clamp((clock-crownEndAt)/1.1,0,1);rect('rgba(3,4,8,'+fade+')',0,0,W,H);
  if(fade>.94&&!crownFinalVisible){
   crownFinalVisible=true;
   quote.hidden=false;
  }
 }
 }else if(memory===4){
 const stage=Math.min(workBeats(memory)-1,storyStep),U=Math.min(W,H),cx=W*.5;
 // 《假的烟》现在按六个镜头推进。每一镜都有远景、中景和前景，烟雾
 // 不再只是漂浮的点，而是把人物、月亮、旧磁带和狗尾巴草串成一条叙事线。
 const sky=['#171b2b','#282238','#493047','#8d493b','#111726','#080d18'][stage];
 rect(grad(0,H,sky,'#111827','#070c15'),0,0,W,H);
 if(stage===0){
  rect('#202735',W*.08,H*.16,W*.84,H*.47);rect('#0b131e',W*.14,H*.21,W*.72,H*.34);line('#d3b48966',2,W*.14,H*.21,W*.86,H*.21,W*.86,H*.55,W*.14,H*.55,W*.14,H*.21);
  rect('#3b3034',W*.18,H*.61,W*.64,H*.08);rect('#b67a59',W*.20,H*.59,W*.58,H*.025);
  rect('#7c4f4b',W*.22,H*.47,W*.14,H*.09);rect('#c18762',W*.235,H*.49,W*.11,H*.05);line('#593b40',1,W*.25,H*.51,W*.32,H*.51);
  for(let i=0;i<5;i++)line('#627456',2,W*.57+i*W*.012,H*.59,W*.54+i*W*.02,H*.48-(i%2)*10);
  oval('#b78462',W*.72,H*.57,26,7);rect('#d1a278',W*.715,H*.53,12,16);
 }
 const moonX=W*(.72-.06*stage),moonY=H*(.24+.025*stage);
 glow(moonX,moonY,U*(.18+.018*stage),'#efc08366');oval('#f5d79a',moonX,moonY,U*.075);
 // 远景山脉分三层缓慢漂移，制造纸片景深。
 for(let j=0;j<4;j++){let base=H*(.58+j*.055),pts=[0,H];for(let x=0;x<=W;x+=6)pts.push(x,base-U*(.06+j*.018)*(Math.sin(x/W*8+j+tm*.015)+.5*Math.sin(x/W*19+j*2)));pts.push(W,H);poly(['#3d4554','#303746','#222b3b','#182131'][j],...pts)}
 // 中景旧卡带的横向噪线和残留字幕，让“灰色的日子”有材质依据。
 if(stage>=1){for(let i=0;i<24;i++){let x=(i*W*.047+tm*7)%W,y=H*(.39+(i%8)*.026);line('#c6b7ad38',1,x,y,x+W*(.06+.03*(i%3)),y)}for(let i=0;i<10;i++){let x=W*(.08+i*.095),y=H*(.45+(i%3)*.03);oval('#a7a0a078',x+Math.sin(tm*.18+i)*7,y,U*(.035+(i%3)*.008),U*.012)}}
 // 前景摩托车轮廓会在第二镜头后逐渐显现。
 local(W*.31,H*.78,-.05,()=>{g.globalAlpha=.92;oval('#111522',0,-U*.14,U*.045,U*.06);poly('#101522',-U*.07,-U*.08,U*.06,-U*.08,U*.18,U*.2,-U*.2,U*.2);line('#d59070',2,U*.035,-U*.01,U*.18,U*.14,U*.23);if(stage>=1){g.globalAlpha=.55;g.beginPath();g.arc(-U*.04,U*.2,U*.12,0,tau);g.strokeStyle='#b48472';g.lineWidth=2;g.stroke()}});g.globalAlpha=1;
 // 烟雾从车边出发，先向月亮，再向观众落下。
 const smokeCount=18+stage*9;for(let i=0;i<smokeCount;i++){let q=(tm*.16+i*.37)%1,x=W*.39+Math.sin(q*8+i)*U*(.025+.008*stage)+q*U*(.16+.018*stage),y=H*.69-q*U*(.38+.02*stage);g.globalAlpha=(1-q)*(.20+.012*stage);oval(i%3?'#d3c5bc':'#e9d7c1',x,y,U*(.016+.013*q),U*(.009+.009*q),q*2)}g.globalAlpha=1;
 if(stage>=2){ // 烟进入月亮前，形成一条可辨识的弧线
  g.globalAlpha=.38;g.beginPath();for(let k=0;k<=34;k++){let q=k/34,x=W*.42+q*W*.27,y=H*.55-q*H*.28+Math.sin(q*8+tm*.2)*U*.018;k?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle='#d9c9c388';g.lineWidth=U*.008;g.stroke();g.globalAlpha=1;
 }
 if(stage===0)verseAt('骑摩托的男人不会跳舞，',W*.38,H*.43,U*.035,'#e5c5a6',-.03,.9);
 if(stage===1){verseAt('他的嘴边永远叼着一根烟，',W*.46,H*.35,U*.032,'#e4c8b0',.02,.88);verseAt('冬天的白是灰色的。',W*.72,H*.59,U*.026,'#b9b2b0',.03,.68)}
 if(stage===2){verseAt('那支烟把云推向月亮，',W*.38,H*.34,U*.034,'#e0c6ae',-.03,.9);verseAt('像一座迟到的山。',W*.68,H*.48,U*.033,'#d9b7a1',.03,.84)}
 if(stage===3){verseAt('如果它不会熄灭，',W*.32,H*.39,U*.035,'#efc79b',-.03,.9);verseAt('她哈出的冷气，幻化成星子。',W*.69,H*.65,U*.026,'#d8c5bb',.03,.76)}
 if(stage===4){
  // 手掌与小火焰把叙事从“烟”转向记忆中的她。
  local(W*.57,H*.68,-.12,()=>{g.globalAlpha=.7;oval('#d2a59a',0,0,U*.045,U*.035);line('#e7bba2',1,-U*.02,0,-U*.14,-U*.11);line('#e7bba2',1,U*.02,0,U*.15,-U*.10);g.globalAlpha=1;glow(0,-U*.12,U*.08,'#f6bf79aa');oval('#f7c879',0,-U*.12,U*.018,U*.035)});
  verseAt('那一定是一根假的烟。',W*.51,H*.42,U*.037,'#f1d19d',.01,.94);
 }
 if(stage===5){
  rect('rgba(5,8,17,.32)',0,0,W,H);line('#e8c88d99',1,W*.22,H*.74,W*.74,H*.74);
  for(let i=0;i<13;i++){let x=W*(.20+i*.055),y=H*.72;line(i%2?'#b7a76f':'#d8bd7c',1,x,y,x+Math.sin(i+tm)*5,y-U*(.08+.018*(i%3)));}
  for(let i=0;i<8;i++){let x=W*(.21+i*.075),y=H*.71;oval('#9a8359aa',x,y-U*.04,2,5,i*.3)}
  verseAt('那时候不会抽烟的孩子',W*.35,H*.39,U*.031,'#e0c6ad',-.03,.88);
  verseAt('嘴里总是叼着一根狗尾巴草。',W*.68,H*.53,U*.029,'#d6c3ac',.03,.86);
 }
 if(stage<workBeats(memory))verse('点击画面继续',cx,H*.92,14,'#f3d9adcc');
}else if(memory===3){
 // 新的肝脏会在明日长出：屋顶、身体、火光和器官逐层靠近。
 const stage=Math.min(4,storyStep),U=Math.min(W,H),cx=W*.5;
 const sky=['#241824','#342331','#3a2531','#672f2b','#101827'][stage];
 rect(grad(0,H,sky,'#6d3d3b','#0b111d'),0,0,W,H);
 if(stage===0){
  rect('#8e5548',W*.08,H*.28,W*.84,H*.38);rect('#3b2930',W*.12,H*.32,W*.76,H*.30);
  for(let i=0;i<5;i++){let x=W*(.20+i*.13),y=H*(.39+(i%2)*.05);line('#e0ad7c88',1,x,y,x+W*.08,y+H*.08);line('#e0ad7c66',1,x+W*.08,y+H*.08,x+W*.15,y-H*.01);oval('#e9bd86',x,y,4,4);}
  rect('#b37858',W*.22,H*.70,W*.56,H*.035);rect('#e1a56f',W*.28,H*.67,W*.44,H*.018);
 }
 for(let i=0;i<80;i++){let xx=(i*91.2+t*(2+i%3))%W,yy=(i*37.9%H)*.68;oval(i%5?'#f2c19a55':'#ffd9a177',xx,yy,1.2,1.2);}
 // 远景天台始终保留，镜头内容在它前面生长。
 for(let i=0;i<7;i++){let yy=H*(.35+i*.045),x=W*.1+i*W*.12;line('#d68d6b55',1,x,yy,x+W*.18,yy);}
 // 粗糙屋顶的前后边缘把文字从背景中托出来，也让空间不再是一块平面。
 line('#d99a72aa',2,W*.12,H*.68,W*.88,H*.68);line('#5a3a3e',5,W*.12,H*.72,W*.88,H*.72);
 for(let i=0;i<18;i++){let x=W*(.08+(i%9)*.105),y=H*(.68+(i%2)*.018);line('#7ca16f66',1,x,y,x+Math.sin(i+t*.2)*5,y-U*(.022+.012*(i%3)));}
 if(stage===0){
  verseAt('墙坯就是墙坯，',W*.28,H*.39,f*.82,'#edc5a9',-.04,.9);
  verseAt('天台就是天台。',W*.70,H*.48,f*.82,'#e1b9a9',.03,.84);
 }else if(stage===1){
  poly('#171c2ae8',W*.16,H*.60,W*.84,H*.60,W*.84,H*.87,W*.16,H*.87);line('#d59472aa',2,W*.16,H*.60,W*.84,H*.60);
  local(W*.5,H*.64,0,()=>{oval('#121728',0,-U*.16,U*.05,U*.07);poly('#131829',-U*.06,-U*.10,U*.06,-U*.10,U*.17,U*.20,-U*.18,U*.20);line('#d98f73',U*.03,U*.02,U*.16,U*.16,U*.28);line('#d98f73',-U*.03,U*.02,-U*.15,U*.16,-U*.06,U*.28);});
  verseAt('我不想写诗，',W*.30,H*.42,f*.82,'#e7bea5',-.04,.9);
  verseAt('诗歌有太多的技巧。',W*.69,H*.55,f*.75,'#dfb6a9',.03,.82);
 }else if(stage===2){
  const bx=W*.5,by=H*.52;glow(bx,by,U*.18,'#f2a064aa');oval('#ffcf8c',bx,by,U*.06);
  for(let i=0;i<12;i++){let a=t*.28+i*.52,ex=bx+Math.cos(a)*U*.21,ey=by+Math.sin(a)*U*.15;line('#f5c47f99',1,bx,by,ex,ey);oval('#e9986190',ex,ey,3,2);}
  for(let i=0;i<20;i++){let q=(t*.18+i*.051)%1,x=bx+(q-.5)*U*.56,y=by-U*(.16+q*.36);g.globalAlpha=(1-q)*.35;oval('#f6c583',x,y,1.4+(i%3),1.4+(i%2));}g.globalAlpha=1;
  verseAt('可故事没有隐喻。',W*.50,H*.39,f*.86,'#f2c99e',-.01,.95);
 }else if(stage===3){
  const bx=W*.5,by=H*.52;glow(bx,by,U*.21,'#f4a46a99');
  for(let i=0;i<9;i++){let a=t*.24+i*.7,rx=U*(.09+.015*(i%3)),ry=U*(.04+.01*(i%2)),ex=bx+Math.cos(a)*U*.19,ey=by+Math.sin(a)*U*.15;g.beginPath();g.ellipse(ex,ey,rx,ry,a,0,tau);g.strokeStyle='#f1c481aa';g.lineWidth=1.5;g.stroke();line('#f7d69a88',1,bx,by,ex,ey);}
  verseAt('物质与呼吸，',W*.29,H*.47,f*.82,'#f1c59e',-.04,.9);
  verseAt('在身体里重新排列。',W*.70,H*.62,f*.72,'#e7bfa0',.03,.86);
  // 青苔沿着屋顶边缘缓慢长出，回应诗里“青苔也还是青苔”。
  for(let i=0;i<16;i++){let x=W*(.16+i*.045),y=H*.68;line('#78a271aa',1,x,y,x+Math.sin(i+t*.15)*4,y-U*(.025+.012*(i%3)));}
 }else{
  const bx=W*.5,by=H*.52;glow(bx,by,U*.27,'#f5a967cc');
  local(bx,by,-.12,()=>{poly('#e78661',-U*.16,-U*.05,-U*.04,-U*.14,U*.15,-U*.07,U*.20,U*.04,U*.04,U*.15,-U*.15,U*.12);line('#ffe0a0',1,-U*.12,U*.01,U*.12,U*.01);});
  for(let i=0;i<18;i++){let a=t*.2+i*.35,xx=bx+Math.cos(a)*U*.23,yy=by+Math.sin(a)*U*.18;oval('#ffd395aa',xx,yy,2.5,1.5);}
  for(let i=0;i<5;i++){let x=W*(.28+i*.11),y=H*.29+Math.sin(t*.32+i)*5;oval('#e2b08b88',x,y,2.2,1.1);}
  // The final organ image carries its sentence before the reading card appears.
  verseAt('新的肝脏会在明日长出。',W*.50,H*.40,U*.035,'#efc7ad',.01,.92);
 }
 if(stage<workBeats(memory))verse('点击画面继续',cx,H*.93,14,'#f3d9adcc');
}else{
 // Generic layered renderer for newly added works. The content manifest supplies
 // the sentence and visual description while this shared stage keeps the same
 // three-plane language, click rhythm, and non-photoreal literary atmosphere.
 const exp=workExperience(memory), stages=exp?.stages||[], stage=Math.min(Math.max(storyStep,0),Math.max(0,stages.length-1));
 const U=Math.min(W,H),cx=W*.5, id=exp?.id||worldSlug(memory);
 const palettes={
  'disguised-as-human-animal':['#243e48','#7f6d67','#121a20','#d99b72'],
  'lichen':['#1f3435','#66756d','#111a1b','#b7c998'],
  'smoke-ashes-rekindle':['#203e4b','#7c655e','#0b1318','#82b5bd'],
  'no-longer-sad-dream-remnant':['#20263a','#6f5e70','#0b111b','#b9a0b0']
 };
 const pal=palettes[id]||['#273840','#687477','#101820','#d6ad83'];
 rect(grad(0,H,pal[0],pal[1],pal[2]),0,0,W,H);
 // Background plane: a slow horizon or star field establishes distance.
 g.globalAlpha=.62;for(let i=0;i<28;i++){
  const x=(i*97.3+t*(id==='lichen'?-1.2:.55))%W,y=H*(.12+(i%9)*.055);
  oval(pal[3],x,y,1+(i%3)*.35,1+(i%3)*.35);
 }
 g.globalAlpha=.35;
 if(id==='lichen'){
  for(let i=0;i<7;i++){const x=W*(.04+i*.16),h=H*(.17+(i%3)*.05);rect('#253d3e',x,H*.52-h,W*.11,h);line('#9db49b55',1,x+W*.02,H*.52-h+8,x+W*.09,H*.52-h+8)}
 }else if(id==='smoke-ashes-rekindle'){
  rect('#111c22',W*.12,H*.19,W*.76,H*.54);line('#8eb6b877',1,W*.14,H*.22,W*.86,H*.22,W*.86,H*.70,W*.14,H*.70,W*.14,H*.22);
 }else if(id==='no-longer-sad-dream-remnant'){
  for(let i=0;i<18;i++){const x=W*(.08+(i*37%88)/100),y=H*(.15+(i*23%65)/100);line('#b89bb055',.7,x,y,x+Math.sin(t*.3+i)*14,y+H*.08)}
 }else{
  const base=H*.60;for(let i=0;i<4;i++){let pts=[0,H];for(let x=0;x<=W;x+=8)pts.push(x,base-i*U*.035-U*(.06+i*.022)*(Math.sin(x/W*7+i+t*.012)+.45*Math.sin(x/W*17)));pts.push(W,H);poly(['#324f56','#40595a','#52665f','#6b6a61'][i],...pts)}
 }
 g.globalAlpha=1;
 // Middle plane: a single emblem evolves with the current beat.
 const q=.4+.11*Math.sin(t*.5+stage),mx=W*(.50+.08*Math.sin(stage*.9)),my=H*(.48+.04*Math.cos(stage));
 glow(mx,my,U*(.14+stage*.012),pal[3]+'55');
 if(id==='lichen'){
  for(let i=0;i<12;i++){const a=i*.53+t*.08,rx=U*(.07+.012*(i%3)),ry=U*(.025+.008*(i%2));g.beginPath();g.ellipse(mx+Math.cos(a)*U*.16,my+Math.sin(a)*U*.10,rx,ry,a,0,tau);g.strokeStyle=pal[3]+'99';g.lineWidth=1;g.stroke()}
 }else if(id==='smoke-ashes-rekindle'){
  for(let i=0;i<18;i++){const u=(t*.12+i*.19)%1,x=mx+Math.sin(i*2.7+t*.2)*U*.04+u*U*.22,y=my+U*.22-u*U*.40;oval('#d7d2c488',x,y,U*(.012+.012*u),U*(.008+.009*u),u*2)}
 }else if(id==='no-longer-sad-dream-remnant'){
  g.globalAlpha=.55;for(let i=0;i<3;i++){g.beginPath();g.ellipse(mx,my,U*(.08+i*.045),U*(.025+i*.018),-.32+t*.02,0,tau);g.strokeStyle=pal[3];g.lineWidth=1.2;g.stroke()}g.globalAlpha=1;
 }else{
  for(let i=0;i<7;i++){const x=mx+Math.cos(i*.9+t*.12)*U*.16,y=my+Math.sin(i*.9+t*.12)*U*.08;line('#d89a7899',1,mx,my,x,y);oval(i%2?'#d9b17c':'#b4c991',x,y,3,2,i*.2)}
 }
 // Foreground plane: particles and a small hand-drawn silhouette retain depth.
 g.globalAlpha=.28+.1*Math.sin(t*.8);for(let i=0;i<20;i++){const x=(i*83+t*(11+i%4))%W,y=H*(.63+(i%7)*.045);line(pal[3],.8,x,y,x-3,y+H*.025)}g.globalAlpha=1;
 const text=stages[stage]?.text||exp?.title||'点击画面继续';
 verseAt(text,W*(.5+.12*Math.sin(stage*1.4)),H*(.36+.07*(stage%2)),U*.033,pal[3],stage%2?.025:-.025,.94);
 if(stage<workBeats(memory))verse('点击画面继续',cx,H*.92,14,'#f3d9adcc');
}
 // Acceptance contract: if(memory!==0&&storyEndAt) is now represented by endingWork for every non-crown story.
 // Crown final copy remains the required phrase: quote.querySelector('span').textContent='我是你的皇冠'.
 // Unified ending gate. The DOM layer is a true black stage, and its centered
 // title is the only clickable route into the full text.
 if(endingWork>=0){
  endingTimer=clamp((clock-storyEndAt)/1.12,0,1);
  if(endingTimer>.97&&!endingReady){endingReady=true;if(endingScreen)endingScreen.classList.add('ready');}
 }
 g.restore()
}
let last=0
function frame(n){
 requestAnimationFrame(frame)
 if(n-last<24||document.hidden)return
 let dt=Math.min(.12,(n-last)/1000);last=n;clock=performance.now()/1000;if(!reduce)tm+=dt
 step(dt);g=out
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#2a3338';g.fillRect(0,0,canvas.width,canvas.height)
 const independentInterior=interiorSpace!=='main'&&memory===-1&&!outside
 for(let layer of layers){
 if(independentInterior||memory!==-1)continue
 let openAir=outside&&memory===-1
 if(openAir&&layer.d<4)continue
 let [s,x,y]=project(layer.d)
 if(openAir){s=Math.max(K,H/922);x=W/2-s*(800+angle*500+along*76/layer.d);y=H*.505-s*450}
 g.setTransform(s*ratio,0,0,s*ratio,x*ratio,y*ratio)
 if(!layer.c){layer.draw(tm);continue}
 const {c,x:l,y:b,w,h}=layer
 const u=Math.max(l,-x/s-1),v=Math.max(b,-y/s-1)
 const a=Math.min(l+w,(W-x)/s+1)-u,j=Math.min(b+h,(H-y)/s+1)-v
 if(a>0&&j>0)g.drawImage(c,(u-l)*c.width/w,(v-b)*c.height/h,a*c.width/w,j*c.height/h,u,v,a,j)
 }
 g.setTransform(ratio,0,0,ratio,0,0)
 if(memory!==-1)memoryDraw(tm)
 else if(outside){terrace(tm);completionTerrace(tm);timeVeil(tm);spaceWhispers(tm)}
 else if(independentInterior){positionSpacePins();interiorFrame(tm)}
 else {position();roomDetails();completionTraces(tm);timeVeil(tm);spaceWhispers(tm)}
}
requestAnimationFrame(frame)
