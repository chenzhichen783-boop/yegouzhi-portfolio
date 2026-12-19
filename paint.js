'use strict';
const $=id=>document.getElementById(id),canvas=$('scene'),out=canvas.getContext('2d',{alpha:false}),layers=[];
let g,seed=7281,awake=false,radio=false,phase=0,memory=-1;
// Adjacent rooms turn the house into a small literary world. The navigation
// layer can set this state while the painted room keeps the same grain and ink.
let visualInteriorSpace=0,interiorPulse=0;
const interiorRooms=[
 {name:'档案室',sub:'把还没有读完的句子收好',tone:['#10252e','#27434a','#c7835f'],accent:'#e8b47d'},
 {name:'画室',sub:'让一幅画先于一句话出现',tone:['#271b28','#5a3034','#d7845c'],accent:'#f0b27d'},
 {name:'玻璃温室',sub:'植物替你保留时间',tone:['#132b2a','#315449','#b7c58d'],accent:'#c9d59b'}
];
function setInteriorSpaceVisual(i=1){visualInteriorSpace=clamp(i,1,interiorRooms.length);interiorPulse=0}
function clearInteriorSpaceVisual(){visualInteriorSpace=0;interiorPulse=0}
function interiorText(str,x,y,size,color,alpha=1){
 g.save();g.globalAlpha=alpha;g.font=size+'px "Songti SC",STSong,"Noto Serif CJK SC",serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.shadowBlur=12;g.shadowColor='#07121a';g.fillText(str,x,y);g.restore()
}
function interiorFrame(t){
 if(!visualInteriorSpace||memory!==-1||outside)return
 g.save();g.setTransform(ratio,0,0,ratio,0,0);interiorPulse=Math.min(1,interiorPulse+.02);
 const U=Math.min(W,H),room=interiorRooms[visualInteriorSpace-1];
 // This is a room-sized camera view. The old room layers are skipped by
 // walk.js while this function runs, so the threshold is a real cut to a
 // separate place rather than a translucent card over the first room.
 const roomShiftX=(typeof interiorCam!=='undefined'?interiorCam.x:0)*W*.18;
 const roomShiftY=(typeof interiorCam!=='undefined'?interiorCam.y:0)*H*.08;
 const lookX=clamp(cursor.x*3.2+roomShiftX+Math.sin(t*.12)*4,-W*.16,W*.16),lookY=clamp(cursor.y*2.1+roomShiftY+Math.cos(t*.16)*3,-H*.08,H*.08);
 rect(grad(0,H,room.tone[0],room.tone[1],room.tone[2]+'33'),0,0,W,H);
 // The room has a camera now. Back, middle and front planes respond at
 // different rates to the reader's gaze instead of behaving like one card.
 g.save();g.translate(-lookX*.18,-lookY*.12);
 const vx=W*.51,vy=H*.43,wallTop=H*.16,wallBottom=H*.74;
 // ceiling, side walls and floor form a closed volume around the vanishing
 // point. Their hard borders make the change of room legible even on mobile.
 poly('#09131d',0,0,W,0,W*.82,wallTop, W*.18,wallTop);
 poly('#12242c',0,0,W*.18,wallTop,W*.18,wallBottom,0,H);
 poly('#1a2d32',W*.82,wallTop,W,0,W,H,W*.82,wallBottom);
 poly('#2a2831',0,wallBottom,W*.82,wallBottom,W,H,0,H);
 line('#dca16e66',1.2,W*.18,wallTop,vx,vy,W*.82,wallTop);
 line('#dca16e44',1,W*.18,wallBottom,vx,vy,W*.82,wallBottom);
 poly('#09171eaa',W*.18,wallTop,W*.82,wallTop,W*.82,wallBottom,W*.18,wallBottom);
 for(let i=0;i<6;i++){let x=W*(i/5-.15);line('#d69a7040',1.2,x,0,vx+(x-vx)*.28,vy)}
 for(let i=0;i<11;i++){let q=i/10,y=wallBottom+(H-wallBottom)*q*q;line('#e7a37355',1,0,y,W,y+Math.sin(i+t*.2)*2)}
 for(let i=0;i<10;i++){let q=i/9,x=W*i/9;line('#c77e6750',1,vx,vy,x,H)}
 // The return door is embedded in the left wall, with a visible threshold.
 poly('#061017',W*.035,H*.20,W*.22,H*.20,W*.22,H*.70,W*.035,H*.70);
 line('#dca16e99',2,W*.22,H*.20,W*.22,H*.70);
 line('#e7b27a77',3,W*.03,H*.70,W*.24,H*.70);
 interiorText('回到房间',W*.13,H*.77,13,'#f5d8aa',.82);
 if(visualInteriorSpace===1){
  for(let side of [-1,1]) for(let i=0;i<4;i++){
   let w=U*(.13+i*.024),h=H*(.37+i*.02),x=vx+side*(W*(.27+i*.035)),y=H*.29+i*H*.012;
   rect('#101f26dd',x-w*.5,y,w,h);rect('#70463e',x-w*.52,y+h*.92,w*1.04,8);
   for(let j=0;j<8;j++)rect(['#a1654d','#477078','#c18a5d','#694752'][j%4],x-w*.42+j*w*.1,y+h*.16,w*.06,h*.58)
  }
  glow(vx,H*.39,U*.14,'#e7a77433');rect('#2f2429',W*.38,H*.34,W*.24,H*.23);rect('#d3a06d',W*.40,H*.37,W*.20,H*.16);
  for(let i=0;i<5;i++)line('#6f4c49',1,W*.42,H*(.40+i*.027),W*.58,H*(.40+i*.027));
  if((typeof interiorCam==='undefined'?0:interiorCam.x)<-.34){
   rect('#3a2b2b',W*.12,H*.31,W*.18,H*.29);for(let i=0;i<6;i++)line('#d6a06f88',1,W*.14,H*(.35+i*.04),W*.28,H*(.35+i*.04));interiorText('未寄出的信',W*.21,H*.25,14,'#f1c693',.88)
  }else if((typeof interiorCam==='undefined'?0:interiorCam.x)>.34){
   rect('#1f3232',W*.72,H*.29,W*.14,H*.31);for(let i=0;i<5;i++)line('#9bc5a088',1,W*.74,H*(.33+i*.045),W*.84,H*(.33+i*.045));interiorText('借来的光',W*.79,H*.25,14,'#d2dfb2',.88)
  }
  interiorText('还没有被读完的句子',vx,H*.24,15,'#f1cc9e',.9);interiorText('档案室',vx,H*.87,20,'#ffe0ae',.95);interiorText('手稿在架上留下微弱的光',vx,H*.91,12,'#e3b38c',.7);
 }else if(visualInteriorSpace===2){
  rect('#3e252bd9',W*.30,H*.26,W*.40,H*.36);line('#e2a16d99',2,W*.30,H*.26,W*.70,H*.26);
  for(let i=0;i<4;i++){let x=W*(.34+i*.105),y=H*(.31+(i%2)*.05),w=W*.08,h=H*.17;rect('#b57657',x,y,w,h);poly(i%2?'#263d43':'#a84b40',x+5,y+8,x+w*.48,y+h*.38,x+w-5,y+h*.22,x+w*.57,y+h-7);line('#efba7e88',1,x+8,y+h*.68,x+w-9,y+h*.45)}
  poly('#161a24',W*.46,H*.55,W*.54,H*.55,W*.57,H*.73,W*.43,H*.73);oval('#1c1d26',vx,H*.49,U*.05,U*.06);line('#e3a57c99',2,vx,H*.56,vx-U*.05,H*.72);line('#e3a57c99',2,vx,H*.56,vx+U*.05,H*.72);
  rect('#543536',W*.26,H*.76,W*.48,H*.045);rect('#c08054',W*.28,H*.73,W*.44,H*.025);for(let i=0;i<9;i++)oval(i%2?'#e7a36e':'#b45345',W*(.31+i*.045),H*.715,3,2);
  for(let i=0;i<18;i++){let x=(i*97+Math.sin(t*.2+i)*9)%W,y=H*(.18+(i%8)*.055);line('#ffd19a77',.8,x,y,x+W*.025,y+H*.02)}
  if((typeof interiorCam==='undefined'?0:interiorCam.x)<-.34){poly('#6d3b3c',W*.11,H*.34,W*.26,H*.27,W*.29,H*.55,W*.12,H*.62);interiorText('未完成的肖像',W*.20,H*.23,14,'#f0b391',.88)}else if((typeof interiorCam==='undefined'?0:interiorCam.x)>.34){rect('#33283a',W*.72,H*.31,W*.16,H*.27);for(let i=0;i<9;i++)oval(i%2?'#df9b6a':'#8db2a1',W*(.75+(i%3)*.045),H*(.36+(i%3)*.06),4,7);interiorText('颜料与植物',W*.80,H*.23,14,'#d8c39d',.88)}
  interiorText('让一幅画先于一句话出现',vx,H*.2,15,'#f4c39b',.88);interiorText('画室',vx,H*.87,20,'#ffd4a5',.95);interiorText('颜料还没有干',vx,H*.91,12,'#e1a583',.72);
 }else{
  rect('#193c39aa',W*.36,H*.21,W*.29,H*.34);rect('#91b49433',W*.38,H*.23,W*.25,H*.30);line('#a8c9a788',2,W*.505,H*.23,W*.505,H*.53);line('#a8c9a788',2,W*.38,H*.38,W*.63,H*.38);
  for(let i=0;i<22;i++){let side=i%2?-1:1,x=vx+side*(W*(.18+(i%7)*.035)),y=H*(.46+(i%9)*.035),s=U*(.026+.008*(i%3));line('#6f987a',1.2,vx+side*U*.02,H*.72,x,y);oval(i%3?'#6b9871':'#9db884',x,y,s,s*.34,side*.7)}
  poly('#d4b58a66',W*.46,H,W*.54,H,W*.52,H*.52,W*.48,H*.52);glow(vx,H*.34,U*.11,'#f1d48c66');oval('#efdba8',vx,H*.34,U*.05);
  if((typeof interiorCam==='undefined'?0:interiorCam.x)<-.34){for(let i=0;i<8;i++){let x=W*(.12+(i%4)*.055),y=H*(.43+(i%3)*.07);line('#9abe7a',2,x,y,x+W*.04,y-H*.06);oval('#bfd694',x+W*.04,y-H*.06,6,3)}interiorText('夜里开花的枝条',W*.24,H*.22,14,'#d3dfb1',.88)}else if((typeof interiorCam==='undefined'?0:interiorCam.x)>.34){rect('#294d3b',W*.72,H*.28,W*.14,H*.34);for(let i=0;i<6;i++)line('#b3d68d',1,W*(.74+i*.02),H*.31,W*(.77+i*.018),H*.57);interiorText('玻璃上的雨',W*.80,H*.22,14,'#d3e5b7',.88)}
  interiorText('植物替你保留时间',vx,H*.19,15,'#d7e0b5',.9);interiorText('玻璃温室',vx,H*.87,20,'#e1e5b3',.95);interiorText('叶片在夜里继续呼吸',vx,H*.91,12,'#b8c998',.74);
 }
 g.restore();
 // Near objects drift more strongly and keep the visitor aware of depth.
 g.save();g.translate(-lookX*.82,-lookY*.6);g.globalAlpha=.72+.08*Math.sin(t*.55);
 if(visualInteriorSpace===1){
  for(let i=0;i<7;i++){let x=W*(.10+i*.13)+Math.sin(t*.22+i)*5,y=H*(.73+(i%3)*.045);rect(i%2?'#8f5948':'#b37955',x,y,W*.055,H*.012);}
 }else if(visualInteriorSpace===2){
  for(let i=0;i<5;i++){let x=W*(.16+i*.18),y=H*.79+Math.sin(t*.4+i)*3;oval(i%2?'#d77b5f':'#e7a16d',x,y,5,2);}
 }else{
  for(let i=0;i<10;i++){let x=W*(.08+(i%5)*.2)+Math.sin(t*.3+i)*7,y=H*(.70+(i%2)*.06);line('#a8c994',1.5,W*.5,H*.72,x,y);oval(i%2?'#6d9b72':'#c5d596',x,y,6,2);}
 }
 g.restore();
 for(let i=0;i<24;i++){let x=(i*137+Math.sin(t*.22+i)*14)%W,y=(i*71+t*(4+i%3))%(H*.76);g.globalAlpha=.08+.03*Math.sin(t+i);oval(room.accent,x,y,1+(i%3)*.35,1+(i%3)*.35)}
 g.restore();
}
const rnd=()=>((seed=seed*16807%2147483647)/2147483647),r=(a,b)=>a+(b-a)*rnd(),choose=a=>a[Math.floor(rnd()*a.length)],tau=Math.PI*2;
function paper(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function layer(d,x,y,w,h,fn,s=1.25){if(innerWidth<710)s*=.78;let c=paper(w*s,h*s);g=c.getContext('2d');g.scale(s,s);g.translate(-x,-y);fn();layers.push({d,c,x,y,w,h})}
function motion(d,draw){layers.push({d,draw})}
function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function path(a){g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])}
function poly(c,...a){path(a);g.closePath();g.fillStyle=c;g.fill()}
function line(c,w,...a){path(a);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function oval(c,x,y,w,h=w,rot=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,rot,0,tau);g.fill()}
function arc(c,w,x,y,a,b,u,v){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function grad(y,h,...colors){let a=g.createLinearGradient(0,y,0,h);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
function local(x,y,angle,fn){g.save();g.translate(x,y);g.rotate(angle);fn();g.restore()}
function glow(x,y,R,c){let l=g.createRadialGradient(x,y,0,x,y,R);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');rect(l,x-R,y-R,R*2,R*2)}
function grain(){let c=paper(255,255),ct=c.getContext('2d'),p=ct.createImageData(255,255);for(let i=0;i<p.data.length;i+=4){p.data[i]=p.data[i+1]=p.data[i+2]=r(0,255);p.data[i+3]=215}ct.putImageData(p,0,0);$('noise').style.backgroundImage='url('+c.toDataURL()+')'}
grain()
const ink='#142530',dark='#101f29',wood='#724139',gold='#efa965',teal='#275052'
layer(45,-1450,-600,4500,2100,()=>{
rect(grad(30,465,'#668992','#b9b69d','#ffdaa0','#ffac72'),-1450,-600,4500,2100)

for(let i=0;i<24;i++){let x=r(-300,1800),y=r(76,380),w=r(60,410);poly('#fff3c045',x,y,x+w*.3,y-3,x+w*.47,y-8,x+w*.6,y-6,x+w,y-11,x+w*.48,y+1);line('#fff3ca59',1,x,y+5,x+w*.4,y+2)}
},.75)
motion(44,t=>{
 if(memory!==2) {glow(903,290,245,'#fff8ac99');oval('#ffface',903,290,59)}
 else {
 rect(grad(40,470,'#172c53','#544a73','#bf8277'),-1400,-800,4450,1820)
 for(let i=0;i<116;i++)oval('#ffedbfbb',i*451%1520,35+i*377%309,.35+i%3*.38)
 }
})
function hills(d,h,col,freq,amp,shift){layer(d,-780,100,3160,920,()=>{
let a=[-780,1010];for(let x=-780;x<=2380;x+=3){let m=x*freq+shift;
let y=h-amp*(Math.sin(m)*.47+Math.sin(m*1.92)*.25+Math.cos(m*4.2)*.13+Math.cos(m*.58)*.51+Math.cos(m*8.1)*.045)+r(-1.7,1.7);a.push(x,y)}
poly(grad(h-70,h+90,col,'#fac394'),...a,2380,1010)
},1)}
hills(25,361,'#d88b76',.014,78,0);hills(16,402,'#a36d71',.010,104,2);hills(12,437,'#58586a',.012,85,-.65)
function city(d,Y,max,colors,shade){layer(d,-720,200,3040,890,()=>{
for(let x=-720;x<2320;){let w=r(24,max),y=Y+r(-55,54)+Math.sin(x*.009)*32,side=w*.33,h=690,c=choose(colors)
rect(c,x,y,w,h);rect(shade,x,y,side,h);rect('#ffd29faa',x+side,y,w-side,2)
rect(c,x+w*.45,y-6,w*.3,7);rect(shade,x+w*.45,y-6,w*.1,7)
if(rnd()<.4){let a=x+w*.7;line(shade,1,a,y,a,y-32);line(shade,1,a-8,y-26,a+10,y-28)}
for(let j=y+8;j<y+235;j+=14){
for(let k=x+4;k<x+w-4;k+=9)rect(rnd()<.13?'#ffdf99ab':'#392f445c',k,j,5,7)
if(rnd()<.26)rect(shade,x+side,j+7,w-side+3,3)}
x+=w-2}
rect(grad(Y-30,Y+190,'#f5b88900','#e7a08d'),-720,Y-30,3040,680)
},1)}
city(9,482,66,['#d58b74','#d59a86','#ba8180'],'#97646b');city(6,552,104,['#a66c62','#ae6960','#ce8466'],'#594253')
motion(11,t=>{for(let i=0;i<7;i++){let x=1500-(t*17+i*33+742)%1620,y=232+Math.sin(i*7.7)*33+Math.sin(t*.47+i)*12,w=5+i%3*2,h=(Math.sin(t*4+i*4)-.5)*w*.5;poly('#483945',x-w,y+h,x-3,y-2,x,y,x+4,y-3,x+w,y+h*.8,x,y+2)}})
layer(4.6,-720,120,3040,804,()=>{
for(let x of [544,1194,1620,80]){
let y=x==544?338:304;poly('#393549',x-7,y,x+3,y,x+11,815,x-14,815)
for(let i=0;i<2;i++){let v=y+i*28;rect('#383046',x-42,v,84,5);for(let a of [-36,-18,22,36])rect('#41334b',x+a,v-7,5,8)}
line('#343249',3,x-32,y+30,x,y+63,x+27,y+30)}
for(let i=0;i<3;i++){let x=i*17;arc('#3c3045',1.4,544+x-30,335+i*6,800,434+i*18,1194+x-30,298+i*7);arc('#3c3045',1.6,1194+x-30,298+i*7,1456,430+i*8,1620+x-30,300);arc('#3c3045',1.5,80+x,300,300,411+i*12,544+x-30,335+i*6)}
for(let t of [.213,.239,.283,.36]){let x=(1-t)**2*514+2*t*(1-t)*800+t*t*1164,y=(1-t)**2*335+2*t*(1-t)*434+t*t*298-4;oval('#2e2b38',x,y,3.5,5,.2);oval('#2e2b38',x+2,y-4,2.7);line('#2e2b38',2,x,y,x-6,y+7)}
},1)
layer(2.05,-550,480,2700,630,()=>{
rect('#7c5249',-550,638,2700,580);rect('#dda175',-550,638,2700,6)
for(let x=-520;x<2100;x+=53){rect('#673e40',x,505,6,133);rect('#f1aa70',x+5,505,1.5,133)}
for(let x=-520;x<2100;x+=212){rect('#543743',x,499,12,140);rect('#d8855b',x+10,496,2,142)}
rect('#4b3540',-550,493,2700,13);rect('#ffcd8c',-550,492,2700,4);rect('#603e48',-550,602,2700,6)
},1)
function leaves(x,y,s,count,colors){for(let i=0;i<count;i++){
let a=r(-2.8,-.3),len=r(.28,1)*s,u=x+Math.cos(a)*len,v=y+Math.sin(a)*len,c=choose(colors);arc(c,1.4,x,y,(x+u)*.5,y-s*.43,u,v);oval(c,u,v,s*.18,s*.056,a);oval(c,u-.18*(u-x),v+7,s*.1,s*.038,a+.72)}}
function flower(x,y,size){for(let i=0;i<5;i++){let a=tau*i/5;oval(i<3?'#c64537':'#ef7050',x+size*.62*Math.cos(a),y+size*.62*Math.sin(a),size*.58,size*.52,a)}oval('#ffc35b',x,y,size*.25)}
layer(1.85,800,250,640,480,()=>{
for(let i=0;i<7;i++){let x=986+i*47;leaves(x,619,r(60,120),12,['#414643','#545641','#192e35','#284641']);rect('#964c37',x-23,614,48,45);rect('#dc8351',x-25,611,50,7)}
for(let i=0;i<11;i++){let x=952+i*25,y=570-r(15,146);arc('#46393b',2,1035+i*19,615,x-36,y+21,x,y);leaves(x,y+6,35,7,['#4f563a','#365141','#20383a']);flower(x,y,r(6,12))}
})
layer(1.24,-850,634,3300,866,()=>{
rect(grad(638,935,'#b26f52','#7b4c41','#412e35'),-850,638,3300,966)
for(let x=-30;x<=30;x++){
let a=800+x*42;line('#432f37',2,a,641,800+x*260,1600);line('#f8995a66',1,a+2,641,800+x*260+5,1600)}
for(let y of [663,701,749,820,929,1107])line('#482e38',2,-800,y,2400,y)
poly('#ffaf629c',409,668,1236,668,622,1200,-800,1200)
for(let x=100;x<=1600;x+=90)poly('#432d4190',x,669,x+12,669,x-690,1033,x-725,1033)
poly('#342c3d99',-240,850,1050,775,1034,792,-240,874)
},1)
function books(x,y,w,sz){let a=x;while(a<x+w-15){let h=r(.45,1)*sz,b=r(8,21),c=choose(['#935044','#96734d','#315356','#55393c','#a65a44','#604948',ink]);rect(c,a,y-h,b,h);rect('#111f293d',a,y-h,b*.22,h);rect('#ffc58877',a+2,y-h+7,b-4,2);if(rnd()>.5)rect('#ffdf9880',a+b*.42,y-h+17,2,h*.3);a+=b+2}}
layer(1.39,-980,-450,3560,1170,()=>{
rect(grad(-160,700,'#172e37','#39605a','#233b43'),-980,-450,1380,1150);rect('#294647',1216,-450,1400,1150);rect('#182e32',390,-450,845,531)
for(let x=-980;x<2400;x+=47){if(x>390&&x<1220)continue;rect('#11263140',x,-420,2,1100)}
poly('#b6865180',1220,150,1920,479,1920,720,1220,530);poly('#273d43aa',1220,240,1940,576,1940,598,1220,260)
for(let x of [355,1205]){rect(dark,x,49,60,670);rect('#5a3833',x+7,57,44,645);rect('#915340',x+22,63,19,630);rect('#e79a59',x+(x>800?0:56),71,5,632)}
rect(ink,330,9,957,55);rect('#854c37',363,47,877,32);rect('#ffb06b',409,76,791,4)
rect('#412d32',400,75,810,14);rect('#382b31',400,155,810,13)
for(let x=400;x<=1210;x+=117)rect('#392e33',x,85,9,78)
rect('#eda75f',408,168,800,3)
rect(ink,-980,650,1378,57);rect(ink,1216,650,1450,57)
rect('#3c2d32',390,688,854,24);rect('#ffa65c',398,688,833,6)
local(1422,278,.018,()=>{
rect('#13282c77',-85,-118,189,258);rect('#432f30',-94,-130,189,257);rect('#b68c62',-86,-122,173,241);rect('#c2a675',-70,-105,140,184);oval('#b64632',9,-50,40);poly('#405454',-70,12,-43,-14,-3,23,45,-43,70,12,70,79,-70,79);poly('#253840',-70,-8,16,45,70,12,70,79,-70,79);rect(wood,-41,95,82,2)})
for(let k=0;k<3;k++)local(1301+56*k,432+k*12,r(-.14,.14),()=>{rect('#b79973',-22,-8,47,66);rect('#573d3c',-17,-2,37,45);rect('#bc7149',-17,-2,37,22);rect('#a86647',-11,-14,23,10)})
rect('#1d292e',12,95,302,560);for(let y=195;y<=620;y+=100){books(27,y,274,89);rect('#6b4136',10,y,308,14);rect('#ae6340',15,y,294,3)}
for(let x of [10,304]){rect('#452f31',x,89,18,566);rect('#98563f',x+16,89,4,562)}
rect('#16273288',-10,90,325,565)
},1)
layer(1.27,280,95,1070,665,()=>{
for(let flip of [false,true]){g.save();if(flip){g.translate(1620,0);g.scale(-1,1)}
poly('#362b31',401,156,532,116,532,720,396,689,396,654,514,676,514,146,401,180)
poly('#4a3030',405,372,522,364,522,379,405,387)
poly('#754337',408,537,520,547,520,688,408,665)
poly('#482f30',419,553,507,561,507,666,419,651)
rect('#754035',518,125,17,586);rect('#ffb765',533,113,4,609);rect('#422931',402,161,12,509)
rect('#deb06f',510,485,16,6);rect('#965437',510,485,6,25);g.restore()}
})

// A second threshold sits beyond the reading room. It gives the interior a
// believable continuation, with a darker colour temperature and a lower
// ceiling so the visitor can feel another room waiting behind the frame.
layer(1.13,1040,102,620,650,()=>{
 rect('#17252c',1040,102,620,650)
 // deep opening and a small receding floor
 rect('#0b1720',1085,166,438,505)
 poly('#102833',1085,548,1523,548,1608,752,1004,752)
 line('#88a39a38',1,1090,555,1502,555,1587,735)
 line('#d99a6e33',1,1300,555,1300,735)
 for(let i=0;i<7;i++){
  let yy=568+i*24
  line(i%2?'#35535a':'#98684d',1,1080,yy,1530,yy+4)
 }
 // heavy plaster arch, kept graphic and slightly irregular
 poly('#4f3838',1045,112,1110,112,1110,168,1085,168,1085,540,1120,584,1120,660,1060,660)
 poly('#8d5948',1045,112,1090,112,1090,167,1068,173,1068,545,1100,581,1100,666,1045,666)
 poly('#4f3838',1510,112,1656,112,1656,666,1592,666,1592,584,1523,540,1523,170,1510,168)
 poly('#8d5948',1552,112,1656,112,1656,666,1608,666,1608,581,1540,546,1540,170,1552,167)
 // lintel, with a painted line that suggests an old partition
 rect('#302b31',1080,104,456,65);rect('#9d654c',1097,120,422,17);line('#e3a46d66',2,1100,140,1516,140)
 // small inner doorway and a hanging textile
 rect('#101c25',1229,286,158,260);rect('#2e3d43',1238,296,140,243)
 poly('#b57758',1245,305,1368,305,1352,497,1263,497)
 for(let i=0;i<6;i++)line('#d3a07655',1,1256+i*19,310,1261+i*17,493)
 // a low bench and a ceramic vessel make the annex read as lived-in
 rect('#1d2930',1145,569,282,24);rect('#8d5c46',1141,563,286,8)
 rect('#26252c',1168,593,14,111);rect('#26252c',1390,593,14,111)
 oval('#b36b4e',1470,603,33,17);rect('#7b493e',1457,614,26,77);line('#e5a16d',1,1457,622,1483,622)
 // a thin line of books catches the room's warm colour from the main shelf
 for(let i=0;i<11;i++){let x=1088+i*28,h=42+(i%4)*9;rect(['#9b5a47','#3d6360','#a57b50','#694750'][i%4],x,655-h,20,h);rect('#e3a26955',x+3,660-h,14,2)}
})

// The annex breathes independently from the main room. A nearly still lamp
// and a slow vertical glow keep it alive without turning the page into a film.
motion(1.10,t=>{
 let a=.48+.16*Math.sin(t*.42),x=1300,y=246
 g.globalAlpha=a;glow(x,y,92,'#e5a36a66');oval('#ffd69a',x,y,8,5);g.globalAlpha=1
 for(let i=0;i<9;i++){
  let yy=278+i*34+Math.sin(t*.3+i)*3
  g.globalAlpha=.08+.025*Math.sin(t*.46+i);line('#9cc0b577',1,1130,yy,1190,yy+2)
 }
 g.globalAlpha=1
})

// A second, cooler opening on the opposite side hints at a stairwell and
// makes the room feel like part of a larger house rather than a backdrop.
layer(1.15,-590,180,520,600,()=>{
 rect('#16272d',-590,180,520,600);rect('#0c1c26',-530,248,-0+350,468)
 for(let i=0;i<8;i++){
  let y=675-i*43,x=-500+i*27
  poly(i%2?'#304d54':'#486166',x,y,x+275,y-8,x+222,y-30,x-24,y-22)
  line('#b7c4a966',1,x+8,y-22,x+221,y-29)
 }
 poly('#243d43',-530,248,-180,248,-244,298,-466,298)
 line('#a2bdb355',2,-464,296,-244,296,-180,248)
 rect('#324d50',-525,250,23,470);rect('#7f5a4a',-503,259,8,445)
 oval('#c5b08b',-245,226,22,13);glow(-245,226,58,'#e6b67b55')
})
motion(1.19,t=>{
for(let f=0;f<9;f++){let l=305+f*22,h=700-6*f,a=Math.sin(t*.6+f*.11)*22;g.beginPath();g.moveTo(l,51);g.bezierCurveTo(l+20,270,l-68+a,433,l+9+a*1.4,h);g.lineTo(l+40+a*1.6,h+9);g.bezierCurveTo(l-31+a,419,l+38,265,l+27,51);g.closePath();g.fillStyle=f%2?'#e89a6399':'#ffe3a7bf';g.fill()}
})
layer(1,910,-500,255,810,()=>{
line(dark,4,1040,-500,1040,157);rect('#382b32',1027,143,26,36);rect('#b4794a',1027,163,26,6)
poly('#1a3239',1004,173,1073,173,1129,232,947,232);poly('#365156',1005,175,1030,175,990,232,949,232);rect('#2e2933',945,228,186,8);oval('#dfa060',1038,236,93,6);oval('#ffecaa',1038,239,14,10);glow(1038,244,57,'#ffd07f77')})
layer(1.02,-635,240,956,670,()=>{
leaves(56,702,352,27,[ink,'#1e3840','#284740','#182e32']);rect('#502e2f',-35,694,164,154);rect('#8d5037',-42,684,180,24)})
layer(.95,160,380,465,740,()=>{
poly('#201e29',201,682,580,682,586,711,215,735);rect('#3a282c',235,728,32,420);rect('#251d27',517,710,42,430)
poly('#9f5b3d',243,656,550,656,588,698,207,698);rect('#48282c',207,698,381,27);rect('#cb7744',207,698,382,4)
rect('#432b26',317,532,206,129);rect('#ac6337',322,534,199,121);rect('#30262a',330,542,183,104);rect('#704b38',337,548,107,94)
for(let i=0;i<33;i++)rect('#33242a',338+i*3.2,550,1.8,88)
rect('#e7a652',450,552,56,24);for(let i=0;i<12;i++)rect('#745035',452+i*4.5,554,1,i%3==0?11:6)
for(let x of [464,492]){oval('#9f7146',x,606,13);oval('#d1965d',x-2,604,11);line('#5b3934',2,x,595,x-2,603)}
line('#43303a',3,354,533,268,403)
})
layer(.90,890,235,1310,915,()=>{
poly('#231e29',1020,673,2170,673,2170,879,898,850)
poly('#975135',1077,636,2140,636,2140,774,896,774)
poly('#ec9551',1077,636,1555,636,1373,716,976,715);poly('#f6ac64',1077,636,1292,636,1061,766,911,766)
rect('#381f29',896,773,1299,35);rect('#e39858',896,771,1299,5)
rect('#39242a',950,804,54,360);rect('#784239',951,805,9,344)
rect('#492b30',1333,804,830,380);for(let i=0;i<3;i++){rect('#2c2128',1342,813+i*92,408,85);rect('#633630',1349,819+i*92,394,70);rect('#b77846',1463,832+i*92,91,7)}
for(let i=0;i<6;i++){let x=1260+r(-10,10);rect(choose(['#3a4441','#8a4633','#613339','#392835']),x,657-i*17,140,17);rect('#d3975c',x+3,658-i*17,120,11);rect('#935b42',x+6,662-i*17,108,1)}
poly('#243638',1264,444,1307,444,1306,479,1325,516,1317,569,1255,569,1249,515,1264,482)
rect('#c17849',1264,446,6,40);rect('#bd8953',1252,513,4,30)
for(let i=0;i<11;i++){let x=r(1155,1430),y=r(340,436);arc('#2b312f',2,1283,455,1260,y+5,x,y);leaves(x,y+3,48,5,['#35443a','#343335','#435543']);if(i%2)flower(x,y,10)}
poly('#48272a',965,735,1087,669,1236,684,1358,668,1397,737,1192,757)
poly('#cb9054',978,733,1086,666,1238,678,1354,665,1391,730,1195,749)
poly('#ffdda1',978,726,1083,661,1232,677,1191,744)
poly('#edbb7e',1191,744,1232,677,1355,657,1391,723)
for(let i=0;i<10;i++){let a=i*5;line('#854938b0',1.4,1095-a*1.43,674+a,1199-a*.7-r(0,35),684+a);line('#714532aa',1.5,1242-a*.47,685+a,1346+a*.42-r(0,44),671+a)}
line('#261f29',7,1256,730,1331,674);line('#ffc97b',2,1260,726,1275,715)
oval('#40292b77',1458,709,83,11);oval('#281d24',1446,667,40,27);oval('#c28757',1446,667,30,17);rect('#4e3932',1459,618,74,88);oval('#8c5239',1496,704,37,8);rect('#ad6440',1462,622,14,80);oval('#e2ab68',1496,620,38,10);oval('#261f23',1496,620,33,7)
books(1576,685,491,189)
})
motion(.95,t=>{if(radio)glow(479,560,55,'#ffae3dcc')})
layer(.91,-780,735,1280,490,()=>{
poly('#34202b',-780,740,305,756,469,832,469,1044,-780,1176)
poly('#984936',-780,740,355,754,466,838,-780,838);poly('#71322f',-780,740,36,745,190,838,-780,838)
line('#c27344',4,0,838,464,838);rect('#592b2f',-780,844,1240,199)
})
motion(.86,t=>{
let c='#191f29',l='#e7874b',a=awake?Math.sin(t*3)*20:Math.sin(t)*8;
arc(c,17,256,747,348,746,340,830+a);arc(c,14,340,826+a,330,864+a,362,872+a)
oval(l,217,713,103,57);oval(c,216,718,105,60+Math.sin(t*2));oval(c,288,754,88,22)
local(310,awake?679:719,awake?-.09:.15,()=>{
poly(c,-51,7,-50,-49,-18,-25,18,-32,43,-54,47,3);oval(c,0,4,48,38)
line(l,2,19,-32,43,-54,46,-12)
for(let i of [-1,1]){if(awake){oval('#e6c461',i*19,1,8,5);oval('#221f27',i*19,1,2,5)}else arc('#a07055',2,i*18-7,1,i*18,5,i*18+7,1)
for(let y of [0,8])line('#ad916e',.9,i*17,17,i*68,12+y*2)}
poly('#ae6956',-5,11,6,11,1,15)})
})
motion(1,t=>{for(let i=0;i<92;i++){let x=300+(i*167+Math.sin(i+t*.22)*29)%1160,y=90+(830+i*53-t*3.6%600)%600;oval('rgba(255,231,156,'+(.32+.28*Math.sin(i+t))+')',x,y,.65+i%4*.3)}})
