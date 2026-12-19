'use strict';
/* Data source for rooms, thresholds, discoverable objects, and work entries. */
(function(global){
  const rooms=[
    {id:'main-room',type:'room',title:'房间',connections:[{to:'roof-gallery',via:'走出去',kind:'door'}],objects:[
      {id:'desk-manuscript',kind:'work-entry',label:'桌上的手稿',work:'earth-crown',x:1160,y:697,d:.90},
      {id:'fog-window',kind:'work-entry',label:'窗上的雾',work:'this-is-not-a-river',x:687,y:427,d:1.39},
      {id:'wild-rose',kind:'work-entry',label:'窗边的野蔷薇',work:'wild-rose',x:1010,y:522,d:1.85},
      {id:'radio',kind:'ambient',label:'收音机',x:419,y:594,d:.95},
      {id:'cat',kind:'ambient',label:'猫',x:263,y:709,d:.86},
      {id:'annex-threshold',kind:'threshold',label:'侧室',to:'studio-room',x:1302,y:286,d:1.13},
      {id:'stair-threshold',kind:'threshold',label:'楼梯口',to:'stairwell',x:-410,y:284,d:1.15},
      {id:'archive-threshold',kind:'threshold',label:'旧档案室',to:'archive-room',x:-640,y:250,d:1.10}
    ]},
    {id:'roof-gallery',type:'gallery',title:'天台画廊',connections:[{to:'main-room',via:'回屋',kind:'door'}],objects:[
      {id:'unfinished-roof',kind:'work-entry',label:'天台的墙坯',work:'new-liver-tomorrow',position:8},
      {id:'envelope-at-end',kind:'work-entry',label:'走廊尽头的信',work:'false-smoke',position:16}
    ]},
    {id:'studio-room',type:'room',title:'画室',connections:[{to:'main-room',via:'返回房间',kind:'door'}],objects:[
      {id:'studio-manuscript',kind:'ambient',label:'画架上的手稿',x:0,y:312,d:.66},{id:'studio-door',kind:'threshold',label:'回到房间',to:'main-room',x:-490,y:385,d:1.10}]},
    {id:'stairwell',type:'room',title:'楼梯口',connections:[{to:'main-room',via:'返回房间',kind:'door'}],objects:[
      {id:'stair-wind',kind:'ambient',label:'楼梯下的风',x:-300,y:330,d:.60},{id:'stair-door',kind:'threshold',label:'回到房间',to:'main-room',x:-490,y:385,d:1.10}]},
    {id:'archive-room',type:'room',title:'旧档案室',connections:[{to:'main-room',via:'返回房间',kind:'door'}],objects:[
      {id:'archive-sentence',kind:'ambient',label:'玻璃柜里的句子',x:390,y:180,d:.82},{id:'archive-door',kind:'threshold',label:'回到房间',to:'main-room',x:-490,y:385,d:1.10}]}
  ];
  const roomById=Object.create(null),objectById=Object.create(null);
  rooms.forEach(room=>{roomById[room.id]=room;(room.objects||[]).forEach(object=>{object.room=room.id;objectById[object.id]=object})});
  const clone=x=>JSON.parse(JSON.stringify(x));
  const getRoom=id=>roomById[String(id||'')]||null;
  const getObject=id=>objectById[String(id||'')]||null;
  const objectsIn=(roomId,kind)=>{const room=getRoom(roomId);return room?(room.objects||[]).filter(x=>!kind||x.kind===kind).map(clone):[]};
  const workEntry=work=>{for(const room of rooms){const object=(room.objects||[]).find(x=>x.work===work);if(object)return {room:room.id,object:clone(object)}}return null};
  function validate(){const errors=[],ids=new Set();rooms.forEach(room=>(room.objects||[]).forEach(object=>{if(!object.id||ids.has(object.id))errors.push('duplicate object '+object.id);ids.add(object.id);if(object.to&&!roomById[object.to])errors.push(object.id+' points to missing room '+object.to)}));return {ok:!errors.length,rooms:rooms.length,objects:ids.size,errors}};
  global.YGSpace=Object.freeze({version:1,rooms:Object.freeze(rooms),getRoom,getObject,objectsIn,workEntry,validate,snapshot:()=>clone(rooms)});
})(window);
