// Four printed jackets, each drawn on a separate 400 x 600 sheet.
function letter(str,x,y,size,c,vertical=false){
 g.font=size+'px "Songti SC",STSong,"Noto Serif CJK SC",serif';g.textAlign='center';g.fillStyle=c
 if(vertical)Array.from(str).forEach((s,j)=>g.fillText(s,x,y+j*size*1.09))
 else g.fillText(str,x,y)
}
function jacket(i){
 const page=paper(800,1200);g=page.getContext('2d');g.scale(2,2)
 let red='#bc442b',blue='#102951',tan='#efe6cc'
 if(i===0){
 rect('#ead8bb',0,0,400,600)
 oval('#db4625',200,252,144)
 for(let j=0;j<22;j++){
 let y=338+j*10,x=185+26*Math.sin(j*.32)
 poly(j%3===0?'#182e36':'#153c46',15,y+76,x-35,y-65,x,y-76,x+46,y-44,385,y+76)
 line('#d3ba94',1,15,y+76,x-35,y-65,x,y-76,x+46,y-44,385,y+76)
 }
 for(let j=0;j<70;j++){let y=r(110,271);oval('#ffe0a8',200+r(-1,1)*(290-y)*.34,y,r(.35,2))}
 letter('地 球 的 皇 冠',200,75,38,'#162f38');letter('野 狗 智',200,563,18,tan)
 }else if(i===1){
 rect(blue,0,0,400,600)
 for(let j=0;j<98;j++){
 let y=j*6.4,d=32+62*Math.pow(j/98,2),x=245+Math.cos(y*.012)*76;
 line(j%6?'#688aa4':'#d7dbc9',1.35,0,y,x-d,y,x,y+5,x+d,y,400,y)
 line('#b4cccf',r(1,4),x-d*r(.25,1.1),y,x+d*r(.5,1.2),y+1)
 }
 rect('#0e2448',27,22,74,363);letter('这不是一条河',64,83,46,'#f2ead6',true)
 oval('#ea553c',272,389,37)
 for(let j=0;j<13;j++)rect('#df3926',233+r(0,21),431+j*6,r(12,58),r(1,4))
 letter('野 狗 智',77,562,17,tan)
 }else if(i===2){
 rect('#dad9ab',0,0,400,600)
 oval('#f5efd4',163,274,171);oval('#213f35',178,272,162)
 for(let j=0;j<9;j++){
 let x=r(35,365),y=r(150,456);if(x>245&&y<255)y+=128
 arc('#365742',3,247,631,165,j*36,x,y)
 local(x,y,r(-1,1),()=>{
 for(let k=0;k<5;k++){let a=k*tau/5;oval(k%2?'#d55147':'#ee8a76',Math.cos(a)*21,Math.sin(a)*21,27,17,a)}
 oval('#e6b452',0,0,10)
 for(let k=0;k<7;k++)oval('#523a2b',r(-9,9),r(-9,9),1.6)
 })
 }
 for(let j=0;j<16;j++)oval('#305640',r(113,304),r(395,595),42,10,r(-2,-.2))
 letter('野蔷薇',329,81,50,'#9f3626',true);letter('野 狗 智',62,564,16,'#1a4034')
 }else{
 rect('#a93820',0,0,400,600)
 for(let h=0;h<7;h++){
 let y=180+h*53,x=106+28*Math.cos(h)
 poly('#231f25',0,y,163,y,265,y+54,400,y+54,400,y+111,x,y+111,0,y+54)
 poly('#ed9c5b',0,y,163,y,265,y+54,102,y+54)
 line('#efc98b',1,0,y,163,y,265,y+54,400,y+54)
 }
 oval('#fcd694',298,288,53)
 for(let j=0;j<24;j++){let x=r(213,387),y=r(347,546);poly(tan,x-6,y-4,x,y,x+13,y-9,x+5,y+4,x,y+5)}
 letter('新的肝脏',147,69,51,tan);letter('会在明日长出',191,136,51,tan);letter('野 狗 智',309,571,17,tan)
 }
 for(let j=0;j<25000;j++)rect(j%2?'#2418261c':'#f7e6bf26',r(0,400),r(0,600),r(.3,1.9),r(.3,1.1))
 return page
}
const prints=works.slice(0,4).map((_,i)=>jacket(i)),order=[1,2,0,3]
let outside=false,along=0,target=0,angle=0,turn=0,seen=-1,footstep=0,tipTimer,roomLine=-1
const end=16,door=$('door'),near=$('near'),rail=$('rail'),mount=$('mount')
const routeLines=[
 ['我们聊起了高中时暗恋过的女同学，','“那再见面就是陌生人了咯。”','“喔。”'],
 ['公园的前门锁了，','我们只能从后门翻进去，','在湖边，我们依偎着抽烟，'],
 ['你说你存在了很久很久，','从一块石头变成了一座山，','一座充满无限力量的火山'],
 ['族谱多了几个字，','一代人又送走一代人，','青丝熬成华发，华发熬成纸花，']
]
function walkTo(v){
 if(v<-.55){backInside();return}
 target=clamp(v,0,end)
}
function outDoor(){
 if(outside||memory!==-1)return
 outside=true;along=target=turn=angle=0;seen=-1;held.clear();document.body.classList.add('outside')
 say('点地面往前走，点封面进入作品',4600)
 if(wind)wind.frequency.setTargetAtTime(830,audio.currentTime,.4)
 fade();tone(330,1.6,.033);tone(494,2,.022,master,.25)
}
function fade(){
 if(!reduce)$('world').animate([{opacity:.2},{opacity:1}],{duration:610,easing:'ease-out'})
}
function backInside(){
 outside=false;document.body.classList.remove('outside');held.clear();say();move(0,0,0);fade()
 if(wind)wind.frequency.setTargetAtTime(440,audio.currentTime,.45)
}
function roomDetails(){
 let [s,dx,dy]=project(1.27),x=dx+801*s,y=dy+618*s
 door.hidden=x<55||x>W-55||y<80||y>H-110
 door.style.left=x+'px';door.style.top=y+'px'
 let i=view.x<-234?0:view.x>240?1:view.z>.39?2:view.y<-58?3:-1
 if(i!==roomLine){roomLine=i;if(i!==-1)say(['我不想写诗，诗歌有太多的技巧，','发呆，发很久的呆，','远处的高楼霓虹在雾霾中晕红了浅灰色的天，','你说你是一块石头，'][i],4100)}
}
door.onclick=outDoor

// A slow light cycle gives the world a sense of passing time without turning
// the collection into an automatic video.
function timeVeil(t){
 if(memory!==-1)return
 let q=(t%96)/96,dawn=clamp(1-Math.abs(q-.18)/.11,0,1),dusk=clamp(1-Math.abs(q-.61)/.12,0,1)
 let night=Math.max(clamp((q-.72)/.16,0,1),clamp((.08-q)/.08,0,1))
 g.save();g.setTransform(ratio,0,0,ratio,0,0)
 if(outside){
  g.globalAlpha=.16*night+.08*dusk;rect(grad(0,H,'#091629','#09162900'),0,0,W,H)
  g.globalAlpha=.14*dawn+.16*dusk;rect(grad(H*.32,H,'#f6ad6b00','#f6ad6b88','#f6ad6b00'),0,0,W,H)
  if(night>.12){g.globalAlpha=.24*night;for(let i=0;i<44;i++){let x=(i*139.7+Math.sin(t*.05+i)*9)%W,y=(i*71.3)%(H*.58);oval('#e8d39b',x,y,1+(i%3)*.35)}}
 }else{
  g.globalAlpha=.12*night+.05*dusk;rect(grad(0,H,'#071427','#07142700'),0,0,W,H)
  g.globalAlpha=.10*dawn+.12*dusk;rect(grad(H*.22,H,'#e8a36b00','#e8a36b55','#e8a36b00'),0,0,W,H)
 }
 g.restore()
}

// Ambient traces keep the space alive between discoveries. They are quiet enough
// to sit behind the writing and become more noticeable when the visitor pauses.
function spaceWhispers(t){
 if(memory!==-1)return
 g.save();g.setTransform(ratio,0,0,ratio,0,0)
 // A slow day-night cycle gives the room a memory of time. It changes the
 // atmosphere without interrupting the reader or hiding the painted layers.
 const phase=(t%150)/150, arc=Math.sin(phase*tau), daylight=Math.max(0,arc), darkness=Math.max(0,-arc), twilight=Math.max(0,1-Math.abs(arc))*0.72
 if(twilight>.03){g.globalAlpha=.055*twilight;rect(phase<.5?'#d5785c':'#8d6389',0,0,W,H)}
 if(darkness>.04){g.globalAlpha=.13*darkness;rect('#071226',0,0,W,H)}
 g.globalAlpha=1
 const U=Math.min(W,H),sunX=W*(.12+.76*phase),sunY=H*(.26-.10*Math.sin(phase*Math.PI))
 if(daylight>.12){glow(sunX,sunY,U*.10,'#ffd28b66');oval('#ffe0a0',sunX,sunY,U*.022)}
 if(darkness>.12){
  const moonX=W*(.82-.64*phase),moonY=H*(.22+.07*Math.sin(phase*Math.PI))
  glow(moonX,moonY,U*.10,'#b8d2d455');oval('#e2e5d0',moonX,moonY,U*.021)
  for(let i=0;i<20;i++){let sx=(i*83.7+W*.04)%W,sy=(i*47.3+H*.06)%H;g.globalAlpha=.12+.1*Math.sin(t*.35+i);oval('#f4e8b5',sx,sy,.8+(i%3)*.35,.8+(i%3)*.35)}
 }
 g.globalAlpha=1
 if(outside){
  let L=Math.min(H,W*1.26),vx=W*(W<H*.87?.23:.385)-W*angle-drift.x*2,vy=H*.492+Math.sin(along*4.2)*L*.005-drift.y
  for(let i=0;i<9;i++){
   let u=(t*.018+i*.137+along*.021)%1,x=(vx+Math.sin(t*.21+i*2.7)*L*.62),y=vy-H*(.18+u*.42)
   g.globalAlpha=.08+.035*Math.sin(t+i)
   line(i%2?'#f7d39b':'#b9d3c9',.7,x,y,x+L*(.06+.02*Math.sin(i)),y-3)
  }
 }else{
  let warmth=view.x>240?'#f6c58c':view.x<-234?'#9cc1c6':view.z>.39?'#efb780':'#c6d3bb'
  for(let i=0;i<22;i++){
   let x=(W*(.08+(i*37%84)/100)+Math.sin(t*.24+i)*12+cursor.x*1.8)%W
   let y=(H*(.14+(i*29%70)/100)+Math.cos(t*.31+i)*8+cursor.y*1.4)%H
   g.globalAlpha=.06+.025*Math.sin(t*.8+i)
   oval(warmth,x,y,1.1+(i%3)*.45,1.1+(i%3)*.45)
  }
  g.globalAlpha=.14
  let x=W*.5+Math.sin(t*.19)*W*.18,y=H*.27+Math.cos(t*.23)*H*.05
  line(warmth,1,x,y,x+W*.035,y-H*.015)
 }
 g.restore()
}
$('retreat').onclick=()=>{if(target<.4)backInside();else walkTo(Math.max(0,Math.round(target/4)*4-4))}
$('advance').onclick=()=>{walkTo(Math.min(end,Math.floor((target+.02)/4)*4+4))}
const envelope=document.createElement('button')
envelope.className='pin';envelope.setAttribute('aria-label','走进《假的烟》');envelope.hidden=true
rail.append(envelope)
function letterOpen(){openFalseSmoke()}
envelope.onclick=letterOpen
const galleryCaption=$('gallery-caption')
const covers=order.map((idx,j)=>{
 const b=document.createElement('button');b.className='cover';b.setAttribute('aria-label','走进《'+works[idx].title+'》')
 b.onclick=()=>{if(Math.abs(j*4-along)>2.4){walkTo(j*4);turn=0}else act(idx)}
 mount.append(b);return b
})
function onTerrace(dt){
 if(!reader.open&&!help.open){
 const key=(a,b)=>+(held.has(a)||held.has(b))
 let s=key('KeyW','ArrowUp')-key('KeyS','ArrowDown')
 if(s<0&&along<.08){backInside();return}
 if(s)target=clamp(target+dt*s*3.6,0,end)
 turn=clamp(turn+dt*.5*(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')),-.34,.25)
 }
 along+=(target-along)*(reduce?1:1-Math.exp(-dt*4.1))
 if(Math.abs(along-target)<.008)along=target
 angle+=(turn-angle)*(reduce?1:1-Math.exp(-dt*5))
 let j=clamp(Math.floor((along+1)/4),0,3),part=clamp(Math.floor((along+1-4*j)*.76),0,2)
 let idx=along>15.4?12:j*3+part
 if(idx!==seen){seen=idx;near.textContent=idx===12?'那时候不会抽烟的孩子嘴里，总是叼着一根狗尾巴草，':routeLines[j][part]
 if(!reduce)near.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:650})
 }
 $('advance').hidden=target>end-.05
 $('retreat').textContent=target<.4?'回屋':'往回走'
 if(Math.floor(along*1.4)!==footstep){footstep=Math.floor(along*1.4);tone(85,.17,.035)}
}
function terrace(t){
 g.setTransform(ratio,0,0,ratio,0,0)
 let z=along,portrait=W<H*.87,L=Math.min(H,W*1.26),f=L*.85
 let vx=W*(portrait?.23:.385)-W*angle-drift.x*2,vy=H*.492+Math.sin(z*4.2)*L*.005-drift.y
 function P(x,y,d){return [vx+x*f/d,vy-y*f/d]}
 function Q(c,x,y,d,a,b,h){poly(c,...P(x,y,d),...P(a,b,h),...P(a,-1.6,h),...P(x,-1.6,d))}
 // Floor, an open stairwell, a low concrete railing and a receding arcade
 let far=24-z
 g.save()
 poly(grad(vy,H,'#e8b27b','#b46448','#623735'),...P(-1.75,-1.6,far),...P(2.4,-1.6,far),...P(2.4,-1.6,.3),...P(-1.75,-1.6,.3))
 g.clip()
 for(let x=-10;x<=10;x++)line('#602a2875',1.3,...P(x*.65,-1.6,far),...P(x*.65,-1.6,.42))
 g.restore()
 Q('#253033',2.4,2.25,.25,2.4,2.25,far)
 poly('#563533',...P(2.4,2.25,.25),...P(2.4,2.25,far),...P(-1.75,2.25,far),...P(-1.75,2.25,.25))
 poly('#db884f',...P(2.4,2.25,.25),...P(2.4,2.25,far),...P(2.4,1.76,far),...P(2.4,1.76,.25))
 for(let k=24;k>=0;k--){
 let d=k-z;if(d<.24)continue
 line('#55343899',1.1,...P(-1.75,-1.6,d),...P(2.4,-1.6,d))
 if(k%4===0){
 poly('#4225359e',...P(-1.75,-1.6,d),...P(2.4,-1.6,d+1.39),...P(2.4,-1.6,d+1.68),...P(-1.75,-1.6,d+.18))
 if(k<24)poly('#ba6845',...P(2.39,2,d),...P(2.39,2,d+2),...P(2.39,-1.6,d+3.8),...P(2.39,-1.6,d+1.39))
 Q('#273638',-1.84,2.26,d,-1.7,2.26,d)
 Q('#d18054',-1.84,2.26,d,-1.81,2.26,d)
 line('#212832',.15*f/d,...P(-1.84,2.15,d),...P(2.4,2.15,d))
 line('#513739',.14*f/d,...P(2.32,2.15,d),...P(2.32,-1.6,d))
 }
 line('#45343b',.036*f/d,...P(-1.73,-.41,d),...P(-1.73,-1.6,d))
 }
 for(let y of [-.41,-1.29]){
 poly('#392e36',...P(-1.73,y,.27),...P(-1.73,y,far),...P(-1.73,y-.075,far),...P(-1.73,y-.075,.27))
 line('#edba72',2,...P(-1.73,y,.27),...P(-1.73,y,far))
 }
 for(let j=3;j>=0;j--){
 const d=4*j+3.35-z,b=covers[j],idx=order[j]
 if(d<.56){b.hidden=true;continue}
 let [X,Y]=P(1.13,.17,d),w=f*1.28/d,h=w*1.5,l=X-w/2,u=Y-h/2
 for(let a of [l+w*.15,l+w*.85])line('#35262c',Math.max(.8,w*.008),a,P(0,2.24,d)[1],a,u)
 rect('#341e23',l-w*.04,u-w*.04,w*1.08,h+w*.09)
 rect('#f0cf92',l-w*.013,u-w*.014,w*1.026,h+w*.028)
 g.drawImage(prints[idx],l,u,w,h)
 rect('#25182655',l,u,w*.024,h)

 b.hidden=l>W||l+w<0||w<42||u>H
 Object.assign(b.style,{left:l+'px',top:u+'px',width:w+'px',height:h+'px',zIndex:5-j})
 }
 const nearest=clamp(Math.floor((z+1)/4),0,3),nearCover=covers[nearest],nearWidth=nearCover&&!nearCover.hidden?parseFloat(nearCover.style.width)||0:0
 if(nearCover&&nearWidth>=78){galleryCaption.textContent=works[order[nearest]].title;galleryCaption.classList.add('visible')}else{galleryCaption.textContent='';galleryCaption.classList.remove('visible')}
 for(let i=0;i<26;i++){let a=t*.27+i*1.55,x=vx+Math.sin(a*.56+i)*L*.55,y=vy+Math.cos(a*.82+i)*L*.27;oval('#ffe9ad99',x,y,1.2,1.2)}
 // Six corridor bays. The last two are intentionally empty placeholders for future works.
 for(let j=5;j>=4;j--){const d=4*j+3.35-z;if(d<.56)continue;let [X,Y]=P(1.13,.17,d),w=f*1.28/d,h=w*1.5,l=X-w/2,u=Y-h/2;rect('#241e2a',l-w*.04,u-w*.04,w*1.08,h+w*.09);rect('#d6b178',l,u,w,h);rect('#503d45',l+w*.08,u+h*.34,w*.84,h*.22)}
 envelope.hidden=z<13.1
 if(z>12){
 let d=21-z
 let [x,y]=P(portrait?.75:-.45,-1.14,d),w=f/d
 envelope.style.left=x+'px';envelope.style.top=(y-w*.06)+'px'
 local(x,y,0,()=>{
 g.scale(w,w);rect('#3d2d33',-.74,0,1.48,.095);rect('#71403a',-.74,-.34,1.48,.17)
 for(let px of [-.6,.57])rect('#302534',px,-.38,.056,.84)
 rect('#ebe7ca',-.23,-.12,.46,.116);line('#50343c',.009,-.23,-.12,0,-.032,.23,-.12)
 })
 }
}

function completionTerrace(t){
 if(memory!==-1||(!completedWorks.size&&!(window.YegWorld&&YegWorld.isCompleted('earth-crown'))))return
 g.save();g.setTransform(ratio,0,0,ratio,0,0)
 let L=Math.min(H,W*1.26),portrait=W<H*.87,vx=W*(portrait?.23:.385)-W*angle-drift.x*2,vy=H*.492+Math.sin(along*4.2)*L*.005-drift.y
 if(completedWorks.has(0)||(window.YegWorld&&YegWorld.isCompleted('earth-crown'))){
  const ex=vx+L*.23,ey=vy-L*.19,rr=L*.14, pulse=.72+.12*Math.sin(t*1.1);
  g.globalAlpha=.16+.07*Math.sin(t*.7);glow(ex,ey,rr*1.8,'#f6d18b55');
  g.globalAlpha=.42;g.strokeStyle='#f6d18b';g.lineWidth=1.3;g.beginPath();g.ellipse(ex,ey,rr,rr*.32,-.18,0,tau);g.stroke();
  g.globalAlpha=.72;g.fillStyle='#e5c78b';g.beginPath();g.moveTo(ex-rr*.72,ey);g.lineTo(ex-rr*.38,ey-rr*.47);g.lineTo(ex-rr*.08,ey-.14*rr);g.lineTo(ex+.16*rr,ey-rr*.58);g.lineTo(ex+.52*rr,ey-.12*rr);g.lineTo(ex+.79*rr,ey-rr*.34);g.lineTo(ex+.87*rr,ey+.08*rr);g.closePath();g.fill();g.globalAlpha=1;
 }
 if(completedWorks.has(1)){
  g.globalAlpha=.35;for(let i=0;i<10;i++){let x=vx-L*.55+i*L*.12,y=vy-L*(.24+.02*Math.sin(t+i));line('#9bc8c5',.8,x,y,x+L*.035,y-2)}
 }
 if(completedWorks.has(2)){
  g.globalAlpha=.4;for(let i=0;i<5;i++){let q=t*.18+i*1.1;oval(i%2?'#d96867':'#e6a06f',vx+Math.cos(q)*L*.5,vy-L*(.29+.03*Math.sin(q)),2.2,1.4,q)}
 }
 if(completedWorks.has(3)){
  g.globalAlpha=.3;glow(vx+L*.02,vy-L*.12,L*.05,'#e98468');oval('#f2b877',vx+L*.02,vy-L*.12,L*.01)
 }
 g.restore()
}

