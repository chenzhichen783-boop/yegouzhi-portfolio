'use strict';
/*
 * Stable work registry for 《随便看看·野狗智》.
 *
 * This module is read-only by design. It combines the public manifest with the
 * legacy renderer data without replacing either source. A later scene or
 * editor can use YGRegistry.get()/all()/report() while the existing renderer
 * keeps its current data path.
 */
(function createWorkRegistry(global){
  const KIND_LABELS={poem:'诗歌',essay:'随笔',prose:'随笔',card:'贺卡',story:'短篇小说'};
  const REQUIRED=[
    'id','title','kind','label','entry.scene','entry.object',
    'story.controller','story.beats','body'
  ];

  function readManifest(){
    const source=global.YGContent&&Array.isArray(global.YGContent.works)
      ? global.YGContent.works : [];
    return source.slice();
  }

  // works.js currently declares a top-level const rather than window.works.
  // The guarded lexical lookup supports both that legacy shape and a future
  // explicit window.works export without mutating either one.
  function readLegacyWorks(){
    try{
      if(Array.isArray(global.works))return global.works.slice();
      if(typeof works!=='undefined'&&Array.isArray(works))return works.slice();
    }catch{}
    return [];
  }

  function valueAt(record,path){
    return path.split('.').reduce((value,key)=>value==null?undefined:value[key],record);
  }

  function present(value){
    if(Array.isArray(value))return value.length>0;
    return value!==undefined&&value!==null&&String(value).trim()!=='';
  }

  function stableId(entry,index){
    if(entry&&entry.id)return String(entry.id);
    return 'legacy-'+String(index);
  }

  function buildRecord(item,index,legacy){
    const manifest=item||{};
    const legacyIndex=Number.isInteger(manifest.legacyIndex)?manifest.legacyIndex:index;
    const old=legacy[legacyIndex]||{};
    const kind=manifest.kind||old.kind||'';
    const label=manifest.label||KIND_LABELS[kind]||old.kind||'';
    return {
      id:stableId(manifest,legacyIndex),
      legacyIndex,
      title:manifest.title||old.title||'',
      kind,
      label,
      entry:manifest.entry?{
        scene:manifest.entry.scene||'',
        object:manifest.entry.object||'',
        label:manifest.entry.label||''
      }:null,
      story:manifest.story?{
        controller:manifest.story.controller||'',
        beats:Number.isFinite(manifest.story.beats)?manifest.story.beats:0
      }:null,
      motifs:Array.isArray(manifest.motifs)?manifest.motifs.slice():[],
      palette:manifest.palette||'',
      texture:manifest.texture||'',
      duration:manifest.duration||'',
      line:old.line||'',
      body:typeof manifest.body==='string'&&manifest.body.trim()?manifest.body:(typeof old.body==='string'?old.body:''),
      source:{manifest:true,legacy:Boolean(legacy[legacyIndex])}
    };
  }

  function buildReport(){
    const manifest=readManifest();
    const legacy=readLegacyWorks();
    const records=manifest.map((item,index)=>buildRecord(item,index,legacy));
    const errors=[];
    const warnings=[];
    const missingFields=[];
    const seen=new Set();

    if(!manifest.length){
      errors.push('YGContent.works is empty or unavailable');
    }
    if(!legacy.length){
      warnings.push('legacy works data is unavailable; body fields cannot be verified');
    }

    records.forEach((record,index)=>{
      if(seen.has(record.id))errors.push('Duplicate work id: '+record.id);
      seen.add(record.id);
      REQUIRED.forEach(field=>{
        if(!present(valueAt(record,field)))missingFields.push({index,id:record.id,field});
      });
      if(!Number.isInteger(record.legacyIndex)||record.legacyIndex<0){
        errors.push('Invalid legacyIndex for '+record.id);
      }
      if(record.story&&record.story.beats<1){
        errors.push('story.beats must be positive for '+record.id);
      }
    });

    const manifestIds=new Set(manifest.map((item,index)=>stableId(item,index)));
    legacy.forEach((item,index)=>{
      if(item&&!manifestIds.has('legacy-'+index)&&!manifest.some(entry=>entry.legacyIndex===index)){
        warnings.push('Legacy work at index '+index+' has no manifest entry');
      }
    });
    if(missingFields.length){
      warnings.push(missingFields.length+' required field(s) are missing');
    }

    const ok=errors.length===0&&missingFields.length===0;
    return {
      version:1,
      ok,
      sourceCounts:{manifest:manifest.length,legacy:legacy.length,records:records.length},
      records,
      missingFields,
      errors,
      warnings
    };
  }

  function keyFor(value){
    if(typeof value==='number'&&Number.isInteger(value))return {legacyIndex:value};
    const key=String(value==null?'':value).trim();
    if(/^\d+$/.test(key))return {legacyIndex:Number(key)};
    return {id:key};
  }

  const api={
    version:1,
    requiredFields:REQUIRED.slice(),
    all:function(){return buildReport().records;},
    get:function(value){
      const key=keyFor(value);
      return buildReport().records.find(record=>
        key.id?record.id===key.id:record.legacyIndex===key.legacyIndex
      )||null;
    },
    report:buildReport,
    validate:function(){return buildReport().ok;},
    sources:function(){
      const report=buildReport();
      return {manifest:report.sourceCounts.manifest,legacy:report.sourceCounts.legacy};
    }
  };

  if(!global.YGRegistry)global.YGRegistry=Object.freeze(api);
})(window);
