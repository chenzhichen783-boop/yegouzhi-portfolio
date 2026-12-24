extends "res://ride.gd"
const RD="edition:reader:20261220"
const HOME="tide-edition:atelier:02"
const OLD="tide-edition:v2:proof:20261220"
const MIX="paper.preferences.1"
const AUTO="JSON.stringify(Object.fromEntries(['edition:reader:20261220','tide-edition:atelier:02','tide-edition:v2:proof:20261220','tide-edition-v1','paper.preferences.1'].map(k=>[k,localStorage.getItem(k)])))"
var stanza=JSON.parse_string(FileAccess.get_file_as_string("res://plates/lines.json"))
var book_data=JSON.parse_string(FileAccess.get_file_as_string("res://plates/books.json"))
var notice=""
var ttl=0.
var awaiting_file=false
func say(s):
 notice=s
 ttl=2.9
 queue_redraw()
func init_memory():
 record.merge({"library":{},"bookmarks":{},"notes":[],"paperpage":0,"folded":false,"lamp":true,"moon":false,"print":false,"rain_on":false,"music":true,"effects":true,"original":true,"levels":{},"railStep":0,"imported":false})
 if !record.imported:
  if OS.has_feature("web"):
   var raw=JavaScriptBridge.eval("(()=>{try{return "+AUTO+"}catch{return ''}})()",true)
   if raw is String and raw:merge_save(raw,false)
  elif FileAccess.file_exists("user://paper-import.json"):
   merge_save(FileAccess.get_file_as_string("user://paper-import.json"),false)
 nightfall=record.moon
func stamp(idx,location=""):
 if !record.library.has(works[idx].id):
  if location=="":location=spots[loc][0] if stage=="travel" else book_data.places[idx]
  record.library[works[idx].id]=location
  say("收下一张藏书票   ·   "+str(location).left(12))
  persist()
func keep(idx,n):
 var tag=str(idx)+"/"+str(n)
 if record.notes.has(tag):
  record.notes.erase(tag)
  say("已从摘句移除")
 else:
  record.notes.append(tag)
  say("已收进我的摘句")
 persist()
func obj(v):
 if v is String and v!="" and v!="yes":v=JSON.parse_string(v)
 return v if v is Dictionary else {}
func number(v,upper):
 return clampi(int(v),0,upper) if v is float or v is int else 0
func merge_save(raw,manual=true):
 if raw.length()>3000000:return false
 var pack=obj(raw)
 var reader=obj(pack.get(RD,pack.get("reader",pack)))
 var pages=obj(reader.get("pages",{}))
 var house=obj(pack.get(HOME,pack.get(OLD,pack.get("atelier",{}))))
 if !house:house=obj(pack.get(OLD))
 if !house and pack.get("tide-edition-v1")=="yes":house={"done":true}
 if !house and pack.get("revision")==1:house=pack
 var prefs=obj(pack.get(MIX))
 var modern=obj(pack.get("west",pack))
 var own=modern.get("cards") is Array and modern.get("ticket") is bool
 if !pages and !house and !prefs and !own:
  if manual:say("没有找到纸潮进度")
  return false
 if FileAccess.file_exists(SAVE):
  var prev=FileAccess.get_file_as_string(SAVE)
  var f=FileAccess.open("user://before-import-"+str(Time.get_ticks_usec())+".json",FileAccess.WRITE)
  if f:f.store_string(prev)
 if own:
  for id in modern.cards:
   if (id is float or id is int) and id in [0.,1.,2.,3.,4.] and !record.cards.has(int(id)):record.cards.append(int(id))
  record.ticket=record.ticket or modern.ticket
  record.scarf=record.get("scarf",false) or modern.get("scarf")==true
  if modern.get("rain") is Dictionary and !record.has("rain"):
   var rp=modern.rain
   for k in rain.initial:
    if rp.get(k) is bool and rain.initial[k] is bool:rain.progress[k]=rp[k]
   for k in ["done","placed","end"]:
    if rp.get(k) is float:rain.progress[k]=clampi(int(rp[k]),-1 if k=="end" else 0,4 if k=="end" else 7)
   if rp.get("pos") is float:rain.progress.pos=clampf(rp.pos,0.,4000.)
   record.rain=rain.progress.duplicate()
 var marks=reader.get("saved",[])
 if !(marks is Array):marks=[]
 for idx in works.size():
  var id=works[idx].id
  var p=obj(pages.get(id))
  if p.get("done")==true or p.get("ticket")==true or obj(modern.get("library")).has(id):
   var place=p.get("place",obj(modern.get("library")).get(id,book_data.places[idx]))
   if !record.library.has(id):record.library[id]=place.left(30) if place is String else book_data.places[idx]
  if p or obj(modern.get("bookmarks")).has(id):
   var n=number(p.get("index",obj(modern.get("bookmarks")).get(id)),stanza[idx].size()-1)
   if p.get("mode")=="paper":
    for k in stanza[idx].size():
     if stanza[idx][k].p==p.get("at"):
      n=k
      break
   if !record.bookmarks.has(id):record.bookmarks[id]=n
  for note in marks:
   if !(note is Dictionary) or note.get("id")!=id:continue
   var hit=-1
   for k in stanza[idx].size():
    if stanza[idx][k].p==note.get("line"):
     if hit<0:hit=k
     if k==note.get("beat"):
      hit=k
      break
   var tag=str(idx)+"/"+str(hit)
   if hit>=0 and !record.notes.has(tag):record.notes.append(tag)
  if modern.get("notes") is Array:
   for k in stanza[idx].size():
    var tag=str(idx)+"/"+str(k)
    if tag in modern.notes and !record.notes.has(tag):record.notes.append(tag)
 if house or own:
  for pair in [["done","folded"],["hasPrint","print"],["inkNight","moon"],["rainOn","rain_on"],["railDone","ticket"]]:
   record[pair[1]]=record[pair[1]] or house.get(pair[0])==true or modern.get(pair[1])==true
  if house.get("lightOn",modern.get("lamp")) is bool:record.lamp=house.get("lightOn",modern.get("lamp"))
  record.railStep=maxi(record.railStep,number(house.get("railStep",modern.get("railStep")),3))
  record.paperpage=maxi(record.paperpage,maxi(["dawn","dusk","night"].find(house.get("anchor")),number(modern.get("paperpage"),2)))
  nightfall=record.moon
 if own:
  for key in ["music","effects","original"]:
   if modern.get(key) is bool:record[key]=modern[key]
  if modern.get("sound") is bool:muted=!modern.sound
  if modern.get("levels") is Dictionary:prefs["levels"]=modern.levels
 for k in ["film","fx","original","scene"]:
  if obj(prefs.get("levels")).has(k):record.levels[k]=number(prefs.levels[k],100)
 if prefs.has("fx"):record.effects=prefs.fx==true
 if prefs.has("film"):record.music=prefs.film==true
 if prefs.has("scene") and !prefs.scene:record.levels.scene=0
 if prefs.has("original"):record.original=prefs.original==true
 record.imported=true
 persist()
 say("已合并存档   ·   "+str(record.library.size())+" 张作品票")
 return true
func import_file():
 if OS.has_feature("web"):
  JavaScriptBridge.eval("""(()=>{const e=document.createElement('input');e.type='file';e.accept='.json';window.paperFile=null;e.onchange=async()=>{const f=e.files[0];window.paperFile=f&&f.size<3000000?await f.text():'{}'};e.click()})()""",true)
  awaiting_file=true
 else:
  var d=FileDialog.new()
  add_child(d)
  d.access=FileDialog.ACCESS_FILESYSTEM
  d.file_mode=FileDialog.FILE_MODE_OPEN_FILE
  d.filters=PackedStringArray(["*.json"])
  d.file_selected.connect(func(p):merge_save(FileAccess.get_file_as_string(p));d.queue_free())
  d.canceled.connect(d.queue_free)
  d.popup_centered_ratio(.82)
func export_file():
 var data=JSON.stringify({"west":record})
 if OS.has_feature("web"):
  JavaScriptBridge.download_buffer(data.to_utf8_buffer(),"paper-import.json","application/json")
 else:
  var d=FileDialog.new()
  add_child(d)
  d.access=FileDialog.ACCESS_FILESYSTEM
  d.file_mode=FileDialog.FILE_MODE_SAVE_FILE
  d.current_file="paper-import.json"
  d.file_selected.connect(func(p):
   var f=FileAccess.open(p,FileAccess.WRITE)
   if f:f.store_string(data)
   say("已导出" if f else "无法写入")
   d.queue_free())
  d.canceled.connect(d.queue_free)
  d.popup_centered_ratio(.82)
