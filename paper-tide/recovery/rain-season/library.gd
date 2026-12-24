extends "res://memory.gd"

const FILMS=[9,5,6,7,8,0,-1,-1,-1,-1,-1,-1,-1,2,10]
const SONG=[9,5,6,7,8,0,11,12,13,14,15,16,17,2,10]
const MENUS=["works","shelf","notes","gallery","music","options"]
const LEAVES=["drawer","leaf","passage"]
const GOLDEN=Color("efd1a0")
const IVORY=Color("ffefd6")
const NIGHT=Color("101727")
var catalog=JSON.parse_string(FileAccess.get_file_as_string("res://archive/catalog.json"))
var foley=JSON.parse_string(FileAccess.get_file_as_string("res://archive/foley.json"))
var strip=preload("res://reels.gd").new()
var media=[]
var medium=-1
var playhead=0.
var duration=0.
var resting=false
var after_play="gallery"
var after_read="works"
var after_cine="reader"
var verse=0
var clock_s=0.
var auto_read=false
var touch_at=Vector2.ZERO
var ripple_age=10.
var burnt=false
var opposite=false
var paper_open=false
var depth=0.
var drift=0.
var parts=0.
var live=0.
var paper_cache
var paper_path=""

var last_page={}
var fade_in=0.
func _ready():
 super._ready()
 init_memory()
 for j in 5:
  var voice=AudioStreamPlayer.new()
  add_child(voice)
  media.append(voice)
 apply_mix()

func apply_mix():
 for j in media.size():
  var name=["film","original","fx","fx","fx"][j]
  var on=record.music if j==0 else (record.original if j==1 else record.effects)
  media[j].volume_db=linear_to_db(maxf(.0001,record.levels.get(name,80)*.01)) if on and !muted else -80.
 if ambient:ambient.volume_linear=record.levels.get("scene",65)*.01
func voice_at(j,id,offset=0.):
 var a=media[j]
 a.stop()
 a.stream_paused=false
 a.stream=load("res://archive/"+id+".ogg")
 if a.stream and offset<a.stream.get_length():a.play(offset)
var finger=2
func noise(id,level=1.):
 if muted or !record.effects:return
 finger=2+(finger-1)%3
 media[finger].volume_linear=level*record.levels.get("fx",80)*.01
 voice_at(finger,id)
func silence():
 for a in media:a.stop()
 strip.close()
 ambient.stream_paused=muted or (stage=="trip" and paused)
func toggle_audio():
 super.toggle_audio()
 apply_mix()
func menus(id):
 if overlay in MENUS:last_page[overlay]=page
 open_panel(id)
func open_panel(id):
 if overlay in MENUS:last_page[overlay]=page
 if id in MENUS:page=last_page.get(id,0)
 if id=="works" and stage=="travel" and !overlay:page=1 if loc=="back" else 0
 if overlay in ["cine","player"] and id!=overlay:silence()
 if id!=overlay:ttl=0
 super.open_panel(id)
 if id in ["cine","player"]:ambient.stream_paused=true

func entries(id):
 var seq=[]
 match id:
  "works":
   for idx in works.size():seq.append([title(idx),"text",idx])
  "shelf":
   if record.ticket:seq.append(["夜 车   /   西岸站  ·  07","train",0])
   for c in record.cards:seq.append(["雨 季   /   "+rain.data.ends[c][0],"rain",c])
   if record.get("scarf",false):seq.append(["夜 车   /   空座的红围巾","text",1])
   if record.print:seq.append(["月 光   /   纸鹤归来","moon",0])
   for i in works.size():
    if record.library.has(works[i].id):seq.append([title(i),"card",i])
  "gallery":
   for j in catalog[0].size():
    var i=FILMS.find(j)
    if i==-1 or (i==14 and record.ticket) or (i in range(14) and record.library.has(works[i].id)):
     seq.append([catalog[0][j][0],"reel",j])
  "music":
   for i in catalog[1].size():seq.append([catalog[1][i],"song",i])
  "notes":
   for tag in record.notes:
    var a=tag.split("/")
    var line=stanza[int(a[0])][int(a[1])].s
    seq.append([line.left(16)+("…" if line.length()>16 else ""),"note",tag])
  "options":
   seq=[["合并旧存档","import",0],["导出当前存档","export",0]]
   for key in ["scene","film","original","fx"]:
    var s={"scene":"环境声","film":"配乐","original":"影片原声","fx":"动作音效"}[key]
    seq.append([s+"    "+str(int(record.levels.get(key,65 if key=="scene" else 80)))+" %","vol",key])
   seq.append(["全部声音    "+("关" if muted else "开"),"mute",0])
 return seq

func chosen(item):
 var i=item[2]
 match item[1]:
  "train":
   shelf_review=true
   review=-1
   start_trip(42.)
   open_panel("ticket")
  "rain":disembark(i)
  "moon":
   record.paperpage=2
   open_panel("leaf")
  "text":
   returning=false
   read(i)
  "card":
   reading=i
   opposite=false
   open_panel("card")
  "reel","song":play_media(i,item[1]=="reel")
  "note":
   var v=i.split("/")
   reading=int(v[0])
   start_cine(int(v[1]))
  "import":import_file()
  "export":export_file()
  "vol":
   var v=int(record.levels.get(i,65 if i=="scene" else 80))
   record.levels[i]=0 if v>=100 else (int(v/20.)+1)*20
   if i=="film":record.music=true
   if i=="fx":record.effects=true
   if i=="original":record.original=true
   apply_mix()
   persist()
   noise("paper")
  "mute":
   toggle_audio()
   apply_mix()

func scroll(delta):
 super.scroll(delta)
 if overlay!="reader":return
 var ii=0
 for j in stanza[reading].size():
  if stanza[reading][j].p>top_line:break
  ii=j
 record.bookmarks[works[reading].id]=ii
 persist()
func read(idx):
 after_read=overlay if overlay in ["card","shelf","works"] else ("" if returning else "works")
 super.read(idx)
 stamp(idx)
 var n=int(record.bookmarks.get(works[idx].id,0))
 super.scroll(int(stanza[idx][n].p))
func go_back():
 match overlay:
  "reader":open_panel(after_read)
  "card":menus("shelf")
  "player":open_panel(after_play)
  "cine":open_panel(after_cine)
  "passage","leaf":open_panel("drawer")
  "drawer":menus("works")
  "works","shelf":open_panel("")
  _:menus("works")
func play_media(i,is_film):
 after_play=overlay
 open_panel("player")
 medium=i if is_film else -i-1
 resting=false
 playhead=0.
 if is_film:
  duration=catalog[0][i][1]
  strip.open("res://archive/reel%d.bin"%i,i)
  if !strip.waiting and !strip.failed:sync_audio()
 else:
  voice_at(0,"cue"+str(i))
  duration=media[0].stream.get_length()
func sync_audio():
 for a in media:a.stop()
 if medium<0:voice_at(0,"cue"+str(-medium-1),playhead)
 else:
  if medium!=11:voice_at(0,"cue"+str(medium),playhead)
  if medium!=4:voice_at(1,"fx"+str(medium),playhead)
 for a in media:a.stream_paused=resting
func playback():
 if strip.waiting or strip.failed:return
 if playhead>=duration:
  playhead=0.
  resting=false
  sync_audio()
 else:
  resting=!resting
  for a in media:a.stream_paused=resting
func seek_media(pos):
 if strip.waiting or strip.failed:return
 playhead=clampf(pos,0.,duration-.05)
 sync_audio()
func start_cine(n=-1):
 after_cine=overlay
 open_panel("cine")
 auto_read=false
 burnt=false
 ripple_age=10.
 strip.open("res://plates/pages%d.bin"%reading)
 voice_at(0,"cue"+str(SONG[reading]))
 move_verse(int(record.bookmarks.get(works[reading].id,0)) if n<0 else n)
func move_verse(n):
 verse=clampi(n,0,stanza[reading].size()-1)
 clock_s=0.
 record.bookmarks[works[reading].id]=verse
 var sounds=foley.gestures.get(str(SONG[reading]),["paper"])
 noise(sounds[verse%sounds.size()])
 persist()
func next_line(dir):
 if dir>0 and verse==stanza[reading].size()-1:
  auto_read=false
  say("读至末页   ·   再点从头读")
  if parts>0:
   move_verse(0)
   parts=0.
   ttl=0.
  else:parts=2.9
 else:move_verse(verse+dir)
func gesture(p,delta):
 touch_at=p
 ripple_age=0.
 if reading==13:
  burnt=delta.y< -25 or delta.length()<12
  noise("strike" if burnt else "water")
 elif delta.length()<20:noise("ripple")
func turn_leaf(dir):
 record.paperpage=clampi(int(record.paperpage)+dir,0,2)
 fade_in=.36
 noise("paper")
 persist()
func fold():
 record.folded=true
 record.print=true
 record.moon=true
 nightfall=true
 persist()
 open_panel("")
 travel("lamp")
 noise("chime")
 say("纸鹤衔回月光   ·   藏书票已收好")
func column(px,x):
 return clampi(roundi((px-x)/177.),-1,1)
func panel_action(p,w,h):
 var x=w*.5
 var c=column(p.x,x)
 if overlay in MENUS:
  var seq=entries(overlay)
  var count=maxi(1,ceili(seq.size()/7.))
  page=clampi(page,0,count-1)
  if p.y<122:
   if p.x<186:go_back()
   elif p.x>w-186:
    paper_open=false
    open_panel("drawer")
  elif abs(p.y-(h-73))<42:
   var k=roundi((p.x-x+215)/108.)
   if k>=0 and k<5:menus(["works","shelf","gallery","music","notes"][k])
  elif abs(p.y-(h-166))<40:
   if c==0:menus("options")
   else:page=posmod(page+c,count)
  else:
   var j=roundi((p.y-181)/89.)
   if j>=0 and j<7 and j+page*7<seq.size():chosen(seq[j+page*7])
 elif overlay=="reader":
  if p.y<143 and p.x>w-181:start_cine()
  elif p.y<143 or (p.y>h-139 and !c):go_back()
  elif p.y>h-139:scroll((rows()-1)*c)
  elif p.y<245 and FILMS[reading]>=0:play_media(FILMS[reading],true)
  else:scroll((rows()-1)*(-1 if p.x<x else 1))
 elif overlay=="card":
  if p.y<120:go_back()
  elif p.y>h-140:
   if c<0:read(reading)
   elif c>0 and FILMS[reading]>=0:play_media(FILMS[reading],true)
   else:start_cine()
  else:
   opposite=!opposite
   noise("paper")
 elif overlay=="player":
  if p.y<120 and p.x<193:go_back()
  elif p.y<120 and p.x>w-193:
   toggle_audio()
   ambient.stream_paused=true
   apply_mix()
  elif abs(p.y-h+163)<38:seek_media(duration*(p.x-x+238)/476.)
  elif p.y>h-122 and c:seek_media(playhead+10*c)
  else:playback()
 elif overlay=="cine":
  if p.y<122:
   if p.x<190:go_back()
   elif p.x>w-190:keep(reading,verse)
   elif FILMS[reading]>=0:
    var old=after_cine
    open_panel(old)
    play_media(FILMS[reading],true)
  elif p.y>h-130:
   if c:next_line(c)
   else:auto_read=!auto_read
  elif reading==13 and p.y<h*.65:gesture(p,Vector2.ZERO)
  else:
   gesture(p,Vector2.ZERO)
   next_line(-1 if p.x<x-.21*w else 1)
 elif overlay in LEAVES:
  if p.y<135 and p.x<185:go_back()
  elif overlay=="drawer":
   if p.y<h*.40 or (p.y>h-140 and p.x<x):
    open_panel("leaf")
    noise("paper")
   elif !paper_open:
    paper_open=true
    noise("roll")
   else:
    depth=0.
    drift=0.
    open_panel("passage")
  elif overlay=="leaf":
   if p.y>h-128 and !c:go_back()
   else:turn_leaf(1 if p.x>=x else -1)
  elif depth>=9.4:fold()
  else:
   depth=minf(10.,depth+2.)
   noise("step")
 else:super.panel_action(p,w,h)

func _input(e):
 var size=get_viewport_rect().size
 if overlay in MENUS or overlay in LEAVES or overlay in ["reader","player","cine","card"]:
  if e is InputEventKey and e.pressed:
   var d=-1 if e.keycode in [KEY_UP,KEY_LEFT] else 1
   if e.keycode==KEY_ESCAPE:go_back()
   elif e.keycode in [KEY_SPACE,KEY_ENTER,KEY_UP,KEY_DOWN,KEY_LEFT,KEY_RIGHT]:
    match overlay:
     "cine":next_line(d)
     "leaf":turn_leaf(d)
     "reader":scroll(d*(rows()-1))
     "player":
      if e.keycode in [KEY_SPACE,KEY_ENTER]:playback()
      else:seek_media(playhead+d*10)
     _:panel_action(size*Vector2(.5,.6),size.x,size.y)
   queue_redraw()
   return
  if held and e is InputEventMouseMotion and overlay=="passage":
   depth=clampf(depth+(prev.y-e.position.y)/70.,0.,10.)
   drift=clampf((e.position.x-start.x)*.3,-60.,60.)
  if held and e is InputEventMouseButton and !e.pressed and motion>=11:
   var delta=e.position-start
   match overlay:
    "cine":
     gesture(e.position,delta)
     if abs(delta.x)>52 or (reading!=13 and abs(delta.y)>65):
      next_line(1 if (delta.x if abs(delta.x)>abs(delta.y) else delta.y)<0 else -1)
    "leaf":
     if abs(delta.x)>36:turn_leaf(1 if delta.x<0 else -1)
    "player":
     if start.y>size.y-255:seek_media(duration*(e.position.x-size.x*.5+238)/476.)
     else:seek_media(playhead+delta.x*.15)
    "drawer":
     if delta.y>25:
      paper_open=true
      noise("roll")
    "passage":drift=0.
    _:
     if overlay in MENUS and abs(delta.y)>45:
      page=clampi(page+(-1 if delta.y>0 else 1),0,maxi(0,ceili(entries(overlay).size()/7.)-1))
   held=false
   queue_redraw()
   return
 super._input(e)

func tap(p):
 var sz=get_viewport_rect().size
 if !overlay and stage=="travel" and !floating and !encounter and loc in ["lamp","side","town","lane","shore"] and abs(p.y-sz.y+151)<19 and abs(p.x-sz.x*.5)<201:
  if loc=="lamp":record.lamp=!record.lamp
  else:record.rain_on=!record.rain_on
  noise("tick" if loc=="lamp" else "rain")
  persist()
  return
 if !overlay and stage=="travel" and floating and p.y>130 and p.y<sz.y-170:
  ripple_age=0.
  touch_at=p
  noise("water")
 super.tap(p)
func _process(dt):
 live+=dt
 ripple_age+=dt
 parts=maxf(0.,parts-dt)
 fade_in=maxf(0.,fade_in-dt)
 if ttl>0:
  ttl-=dt
  queue_redraw()
 if awaiting_file and OS.has_feature("web"):
  var raw=JavaScriptBridge.eval("window.paperFile",true)
  if raw is String:
   awaiting_file=false
   merge_save(raw)
   apply_mix()
 if overlay=="player":
  if strip.waiting:
   strip.poll(medium)
   if !strip.waiting and !strip.failed:sync_audio()
  elif !resting and !strip.failed:
   var before=playhead
   playhead=minf(duration,playhead+dt)
   var a=media[0] if media[0].playing else media[1]
   if a.playing:playhead=maxf(before,minf(duration,a.get_playback_position()+AudioServer.get_time_since_last_mix()))
   if medium>=0:
    for fx in foley.shots[medium]:
     if before<fx[0] and playhead>=fx[0]:noise(fx[1],fx[3] if fx.size()>3 else 1.)
   if playhead>=duration:
    resting=true
    for v in media:v.stop()
  queue_redraw()
 elif overlay=="cine":
  clock_s+=dt
  var hold=book_data.beats[5][verse].seconds if reading==5 else clampf(stanza[reading][verse].s.length()*.21,3.8,10.)
  if auto_read and clock_s>hold:next_line(1)
  queue_redraw()
 elif overlay in LEAVES or overlay in MENUS or overlay in ["reader","card"]:queue_redraw()
 else:
  super._process(dt)
  if stage in ["trip","station","rain"]:
   ambient.volume_linear=record.levels.get("scene",65)*.01
  if stage=="travel":
   maps[region][1].set_shader_parameter("lit",float(record.lamp))
   maps[region][1].set_shader_parameter("rain",float(record.rain_on))
   maps[region][1].set_shader_parameter("done",float(record.folded))
   if record.moon!=nightfall:
    record.moon=nightfall
    persist()

func art(name):
 if name!=paper_path:
  paper_cache=load("res://plates/"+name)
  paper_path=name
 return paper_cache
func mount(tex,x,h,pan=0.,height_scale=1.):
 if !tex:return
 var dim=tex.get_size()
 dim*=minf(x*2./dim.x,h/dim.y)*height_scale
 draw_texture_rect(tex,Rect2(Vector2(x+pan,h*.5)-dim*.5,dim),false)
func ornament(x,y):
 for d in [-1,1]:draw_line(Vector2(x+d*21,y),Vector2(x+d*235,y),Color("af876386"),1.5)
 draw_colored_polygon(PackedVector2Array([Vector2(x,y-6),Vector2(x+6,y),Vector2(x,y+6),Vector2(x-6,y)]),GOLDEN)
func text_block(s,x,y,font_size=27,col=IVORY):
 var line=""
 var list=[]
 for ch in s:
  if ch=="\n" or (F.get_string_size(line+ch,0,-1,font_size).x>440 and !ch in "，。！？、”）"):
   list.append(line)
   line=""
  if ch!="\n":line+=ch
 list.append(line)
 for i in list.size():caption(list[i],x,y+(i-(list.size()-1)*.5)*font_size*1.65,font_size,col)
func draw_menu(w,h,x):
 var seq=entries(overlay)
 var count=maxi(1,ceili(seq.size()/7.))
 page=clampi(page,0,count-1)
 var header={"shelf":"藏 书 票","works":"书 桌","gallery":"放 映 室","music":"唱 片 架","notes":"我 的 摘 句","options":"存档与声音"}[overlay]
 pill("‹ 返回",101,70,136)
 caption(header,x,79,26,IVORY)
 pill("抽 屉",w-101,70,136)
 ornament(x,129)
 for j in 7:
  var k=page*7+j
  if k>=seq.size():break
  var y=183+j*89
  var item=seq[k]
  var label=item[0]
  if overlay in ["works","gallery","music"]:
   caption("%02d"%(k+1),x-221,y+8,19,Color("bf9e77"))
   draw_string(F,Vector2(x-176,y+9),label,0,-1,22 if label.length()>14 else 24,IVORY)
   caption("‹" if item[1]=="text" and record.library.has(works[item[2]].id) else "·",x+224,y+9,27,GOLDEN)
   draw_line(Vector2(x-243,y+43),Vector2(x+243,y+43),Color("71665e76"))
  else:pill(label,x,y,488)
 if !seq:
  caption("窗外有一列慢车。" if overlay=="shelf" else "翻开一页诗，进入逐句。",x,h*.42,27,IVORY)
  caption("去站台，或去书桌翻一页诗。" if overlay=="shelf" else "想留下的话，点右上角摘句。",x,h*.42+58,22,GOLDEN)
 if count>1:
  pill("‹  前页",x-189,h-166,135)
  pill("后页  →",x+189,h-166,135)
  caption(str(page+1)+"   /   "+str(count),x,h-221,18,GOLDEN)
 pill("存档 · 声音",x,h-166,183,overlay=="options")
 for j in 5:pill(["书桌","藏票","影集","配乐","摘句"][j],x-215+108*j,h-73,99,overlay==["works","shelf","gallery","music","notes"][j])
func draw_card(w,h,x):
 pill("‹ 藏票",101,70,136)
 caption("野 狗 智   /   藏 书 票",x,80,22,GOLDEN)
 var box=Rect2(x-226,h*.5-319,452,621)
 draw_rect(box,Color("f3d6a1"))
 draw_rect(box.grow(-10),Color("764432"),false,2)
 if opposite:
  caption("拾 于",x,h*.5-227,24,Color("804938"))
  text_block(record.library[works[reading].id],x,h*.5-154,28,NIGHT)
  text_block(stanza[reading][0].s,x,h*.5+20,23,NIGHT)
  caption("纸 潮     /     "+str(reading+1).pad_zeros(2),x,h*.5+226,22,Color("804938"))
 else:
  var tex=art("cover%d.jpg"%reading)
  var rect=Rect2(box.position+Vector2(22,22),Vector2(408,471))
  var d=tex.get_size()
  var crop=rect.size*minf(d.x/408.,d.y/471.)
  draw_texture_rect_region(tex,rect,Rect2((d-crop)*.5,crop))
  text_block(title(reading),x,h*.5+247,26,NIGHT)
 caption("轻触翻面",x,h*.5+357,20,GOLDEN)
 pill("全文",x-178,h-75,146)
 pill("逐句",x,h-75,149,true)
 if FILMS[reading]>=0:pill("影片",x+178,h-75,146)
func draw_leaves(w,h,x):
 var label=""
 if overlay=="drawer":
  mount(art(("crane" if record.folded else "open")+".webp" if paper_open else "closed.webp"),x,h)
  pill("三张试页",x-126,h-80,213)
  pill("走进回廊" if paper_open else "拉开抽屉",x+118,h-80,228,true)
 elif overlay=="passage":
  mount(art("pass%d.webp"%roundi(depth)),x,h,drift,1.04+fmod(depth+.5,1.)*.022)
  label="轻触纸鹤    ·    带月光回西窗" if depth>=9.4 else "向上滑动或轻点    ·    走近纸鹤"
  pill(label,x,h-80,463,true)
 else:
  var n=int(record.paperpage)
  mount(art(["morning.webp","evening.webp","midnight.webp"][n]),x,h)
  if fade_in>0:draw_rect(Rect2(0,0,w,h),Color(1.,.88,.58,fade_in*.64))
  for i in 7:
   var r=fposmod(live*19+i*19,137.)
   var pt=Vector2(x+sin(i*129.)*80,h*.73+r*.54)
   draw_line(pt-Vector2(r*.35,0),pt+Vector2(r*.35,0),Color(1.,.85,.49,.25*(1-r/137.)),1.4)
  pill(["晨 光","暮 色","月 夜"][n],x,h-82,177,true)
  if n>0:pill("‹ 前页",x-184,h-82,138)
  if n<2:pill("后页 →",x+184,h-82,138)
 pill("‹ 返回",101,70,136)
func sparks():
 if ripple_age>=1.8:return
 var u=ripple_age/1.8
 if burnt and overlay=="cine" and reading==13:
  for i in 34:
   var v=fposmod(i*.31+u*2.,1.)
   var p=touch_at+Vector2(sin(4*i+v*6)*29*(1.-v),-v*165)
   draw_circle(p,(1-v)*6+1,Color(1.,.35+v*.45,.08,(1-u)*(1-v)))
 else:
  for i in 3:
   draw_set_transform(touch_at,0,Vector2(1,.37))
   draw_arc(Vector2.ZERO,u*121+i*17,0,TAU,50,Color(1.,.9,.73,(1-u)*.62),2.,true)
   draw_set_transform(Vector2.ZERO)
func draw_cine(w,h,x):
 var n=stanza[reading][verse]
 var phase=mini(2,int(clock_s/1.12))
 var tex=strip.at(verse*3+phase)
 mount(tex,x,h,0,1.+minf(clock_s,6.)*.004)
 sparks()
 shade(w,h)
 pill("‹ 返回",101,70,136)
 if FILMS[reading]>=0:pill("影 片",x,70,136)
 var saved=record.notes.has(str(reading)+"/"+str(verse))
 pill("已 摘" if saved else "摘 句",w-101,70,136,saved)
 var u=clampf(clock_s*3.,0.,1.)
 var s="\n".join(n.rows) if n.has("rows") else n.s
 text_block(s,x,h*.69+(1.-u)*11,26 if s.length()<50 else 22,Color(IVORY,u))
 if reading==13:caption("点火   ·   下滑划水   ·   左滑翻页",x,h-213,19,GOLDEN)
 caption(str(verse+1)+"     /     "+str(stanza[reading].size()),x,h-151,21,GOLDEN)
 pill("‹ 上句",x-178,h-77,148)
 pill("暂停" if auto_read else "自动",x,h-77,146,true)
 pill("重读" if parts>0 else ("读完" if verse==stanza[reading].size()-1 else "下句 →"),x+178,h-77,148)
func mmss(s):return "%02d:%02d"%[int(s/60.),int(s)%60]
func draw_player(w,h,x):
 if medium>=0:
  mount(strip.at(int(playhead*12)),x,h)
  if strip.waiting:caption("正在装片…",x,h*.5,25,GOLDEN)
  if strip.failed:text_block("未能读取胶片，请解压整个试玩包。",x,h*.5)
 else:
  var center=Vector2(x,h*.39)
  draw_circle(center,210,Color("080d17"))
  for j in range(72,211,5):
   draw_arc(center,j,0,TAU,96,Color("242b3a"),1.5,true)
  draw_circle(center,64,Color("b6523b"))
  draw_circle(center,9,NIGHT)
  draw_arc(center,52,playhead*1.9,playhead*1.9+1.3,32,GOLDEN,3,true)
  text_block(catalog[1][-medium-1],x,h*.69,25)
 shade(w,h)
 pill("‹ 返回",101,70,136)
 pill("静 音" if muted else "有 声",w-101,70,136)
 var point=x-238+476*playhead/maxf(duration,.1)
 draw_line(Vector2(x-238,h-163),Vector2(x+238,h-163),Color("817462"),3.)
 draw_line(Vector2(x-238,h-163),Vector2(point,h-163),GOLDEN,3.)
 draw_circle(Vector2(point,h-163),8,GOLDEN)
 caption(mmss(playhead)+"   /   "+mmss(duration),x,h-194,18,IVORY)
 pill("退十秒",x-178,h-74,141)
 pill(("重播" if playhead>=duration else "播放") if resting else "暂停",x,h-74,147,true)
 pill("进十秒",x+178,h-74,141)
func _draw():
 if overlay in MENUS or overlay in LEAVES or overlay in ["card","cine","player"]:
  var sz=get_viewport_rect().size
  var x=sz.x*.5
  draw_rect(Rect2(Vector2.ZERO,sz),NIGHT)
  if overlay in MENUS:draw_menu(sz.x,sz.y,x)
  elif overlay=="card":draw_card(sz.x,sz.y,x)
  elif overlay=="player":draw_player(sz.x,sz.y,x)
  elif overlay=="cine":draw_cine(sz.x,sz.y,x)
  else:draw_leaves(sz.x,sz.y,x)
 else:
  super._draw()
  var sz=get_viewport_rect().size
  if overlay=="reader":pill("逐 句",sz.x-101,70,136,true)
  if stage=="travel" and !overlay:
   if record.rain_on and region!="study":
    for i in 130:
     var a=Vector2(fposmod(i*67.-live*92.,sz.x),fposmod(i*139.+live*680.,sz.y))
     draw_line(a,a+Vector2(-2,15),Color(.72,.80,.92,.31),1.3)
   if floating:sparks()
 if ttl>0:
  var sz=get_viewport_rect().size
  pill(notice,sz.x*.5,sz.y-191,534)
