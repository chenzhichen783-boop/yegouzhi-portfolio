/*
 * 《随便看看·野狗智》世界状态层
 *
 * This module intentionally has no rendering responsibilities. It records the
 * reader's discoveries and the small changes left in the literary world so a
 * later scene can react to them without changing the content's stable slug.
 * It is local-only by design. Publishing new work updates the public content,
 * while each reader keeps their own exploration history in this browser.
 */
(function createWorldState(global){
  'use strict';
  const STORAGE_KEY='yegouzhi-world-state-v1';
  const LEGACY_KEY='yegouzhi-completed';
  const legacySlugs={
    0:'earth-crown',
    1:'this-is-not-a-river',
    2:'wild-rose',
    3:'new-liver-tomorrow',
    4:'false-smoke',
    5:'lamb-fat'
  };
  const legacyTitles={
    'earth-crown':'地球的皇冠',
    'this-is-not-a-river':'这不是一条河',
    'wild-rose':'野蔷薇',
    'new-liver-tomorrow':'新的肝脏会在明日长出',
    'false-smoke':'假的烟',
    'lamb-fat':'羊脂'
  };
  const now=()=>Date.now();
  const asSlug=id=>{
    if(typeof id==='number'&&legacySlugs[id])return legacySlugs[id];
    if(typeof id==='string'&&/^\d+$/.test(id)&&legacySlugs[Number(id)])return legacySlugs[Number(id)];
    return String(id||'').trim();
  };
  const emptyState=()=>({
    version:1,
    discovered:[],
    active:{},
    completed:[],
    collection:{},
    echoes:{},
    world:{time:'dusk',weather:'clear',season:'late-summer'},
    updatedAt:now()
  });
  const copy=value=>JSON.parse(JSON.stringify(value));
  let state=emptyState();
  try{
    const saved=JSON.parse(global.localStorage?.getItem(STORAGE_KEY)||'null');
    if(saved&&typeof saved==='object')state={...state,...saved,active:{...state.active,...(saved.active||{})},collection:{...state.collection,...(saved.collection||{})},echoes:{...state.echoes,...(saved.echoes||{})},world:{...state.world,...(saved.world||{})}};
    // Migrate the pre-manifest completion list without deleting it. The old
    // renderer still reads that list for its ambient traces.
    const old=JSON.parse(global.localStorage?.getItem(LEGACY_KEY)||'[]');
    if(Array.isArray(old))old.forEach(i=>{
      const slug=asSlug(i);
      if(slug&&!state.completed.includes(slug))state.completed.push(slug);
      if(slug&&!state.discovered.includes(slug))state.discovered.push(slug);
      if(slug&&!state.collection[slug])state.collection[slug]={form:'memory-trace',title:legacyTitles[slug]||slug,completedAt:now()};
      if(slug&&!state.echoes[slug])state.echoes[slug]={kind:'completed-work',updatedAt:now()};
    });
  }catch{
    state=emptyState();
  }

  function persist(){
    state.updatedAt=now();
    try{global.localStorage?.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}
  }
  function emit(type,detail={}){
    try{global.dispatchEvent(new CustomEvent('yegouzhi:world-change',{detail:{type,...detail,state:copy(state)}}));}catch{}
  }
  function ensure(slug){
    const id=asSlug(slug);
    if(!id)return '';
    if(!state.discovered.includes(id))state.discovered.push(id);
    return id;
  }
  function discover(slug,meta={}){
    const id=ensure(slug); if(!id)return null;
    const previous=state.active[id]||{};
    state.active[id]={...previous,entry:meta.entry||previous.entry||'',scene:meta.scene||previous.scene||'',beat:Number.isFinite(meta.beat)?meta.beat:(previous.beat||0),discoveredAt:previous.discoveredAt||now(),updatedAt:now()};
    persist();emit('discover',{slug:id,meta});
    return copy(state.active[id]);
  }
  function begin(slug,beat=0,meta={}){return discover(slug,{...meta,beat});}
  function advance(slug,beat,meta={}){
    const id=ensure(slug); if(!id)return null;
    const previous=state.active[id]||{};
    state.active[id]={...previous,beat:Math.max(0,Number(beat)||0),updatedAt:now(),...meta};
    persist();emit('advance',{slug:id,beat:state.active[id].beat});
    return copy(state.active[id]);
  }
  function complete(slug,meta={}){
    const id=ensure(slug); if(!id)return null;
    if(!state.completed.includes(id))state.completed.push(id);
    const completedAt=now();
    state.active[id]={...(state.active[id]||{}),beat:Number.isFinite(meta.beat)?meta.beat:(state.active[id]?.beat||0),completedAt,updatedAt:completedAt};
    state.collection[id]={form:meta.form||'memory-trace',title:meta.title||legacyTitles[id]||id,completedAt,entry:meta.entry||'',motifs:Array.isArray(meta.motifs)?meta.motifs.slice():[]};
    state.echoes[id]={kind:meta.echoKind||'completed-work',updatedAt:completedAt,scene:meta.scene||''};
    if(meta.world&&typeof meta.world==='object')state.world={...state.world,...meta.world};
    persist();emit('complete',{slug:id,meta});
    return copy(state.collection[id]);
  }
  function saveProgress(slug,beat,meta={}){return advance(slug,beat,meta);}
  function setWorld(patch={}){
    if(patch&&typeof patch==='object')state.world={...state.world,...patch};
    persist();emit('world-update',{world:copy(state.world)});return copy(state.world);
  }
  function getState(){return copy(state);}
  function isDiscovered(id){return state.discovered.includes(asSlug(id));}
  function isCompleted(id){return state.completed.includes(asSlug(id));}
  function getProgress(id){const item=state.active[asSlug(id)];return item?copy(item):null;}
  function getEcho(id){const item=state.echoes[asSlug(id)];return item?copy(item):null;}
  function getCollection(id){const item=state.collection[asSlug(id)];return item?copy(item):null;}
  function reset(){state=emptyState();persist();emit('reset');return getState();}
  global.YegWorld={
    version:1,
    storageKey:STORAGE_KEY,
    legacyMap:copy(legacySlugs),
    slugForLegacy:asSlug,
    discover,
    begin,
    advance,
    saveProgress,
    complete,
    setWorld,
    getState,
    getProgress,
    getEcho,
    getCollection,
    isDiscovered,
    isCompleted,
    reset
  };
  persist();
})(window);
