'use strict';
/*
 * Work experience data layer for 《随便看看·野狗智》.
 *
 * This file is deliberately renderer-agnostic. It turns each literary work into
 * a small vertical slice with an entry object, staged visual beats, a complete
 * text route and a persistent world echo. Future renderers can consume this
 * contract without copying one controller per work.
 */
(function createWorkExperience(global) {
  const STAGES = {
    'earth-crown': [
      ['我在床上咳嗽', 'stone silhouette and first mountain ridge', 'lower-left'],
      ['你说你是一块石头', 'fluorite glint and a second ridge', 'split-diagonal'],
      ['一块光秃秃的萤石', 'volcanic opening under the moon', 'upper-left'],
      ['从一块石头变成了一座山', 'eruption glow and geological pressure', 'split-diagonal'],
      ['独自淋了一场两百万年的暴雨', 'geological rain crossing the frame', 'split-diagonal'],
      ['山脉与屋脊，物质与呼吸', 'human silhouette approaching the mountain ring', 'lower-center'],
      ['于是我成为了你的皇冠', 'mountain crown orbit around the moon', 'upper-center']
    ],
    'this-is-not-a-river': [
      ['周末无聊的晚上，外面是雾霭蒙蒙的回南天', 'first cleared patch in the fogged window', 'lower-left'],
      ['我们聊起了高中时暗恋过的女同学', 'streetlight entering the puddle', 'split-diagonal'],
      ['她哭着站在老家的河水里', 'wet road extending toward the dark', 'center-right'],
      ['远处的高楼霓虹在雾霾中晕红了浅灰色的天', 'mist thinning around the neon', 'upper-left'],
      ['他说，像一条夜河', 'two figures reduced to soft silhouettes', 'lower-center'],
      ['这不是一条河，是我们走过的路', 'the reflected road becomes a river-line', 'upper-right']
    ],
    'wild-rose': [
      ['她带我到了她的房间', 'red rose mark against the night', 'upper-left'],
      ['那些画像一具具尸体', 'park gate and lake edge', 'lower-right'],
      ['公园的前门锁了，我们只能从后门翻进去', 'smoke rising toward the moon', 'split-diagonal'],
      ['每抽一口，云就遮住月亮一点', 'cloud takes the shape of a changing body', 'upper-right'],
      ['变成了男人，穿裤子的云', 'rose, moon and cloud settle into one frame', 'lower-center']
    ],
    'new-liver-tomorrow': [
      ['我不想写诗，诗歌有太多的技巧', 'bare wall and bare roof as literal objects', 'split-diagonal'],
      ['墙坯就是墙坯，天台就是天台', 'one human silhouette behind the wall', 'split-diagonal'],
      ['族谱多了几个字，一代人又送走一代人', 'small fire turning into an internal organ', 'upper-center'],
      ['如同窃火的普罗米修斯', 'family line and moss growth', 'split-diagonal'],
      ['新的肝脏会在明日长出', 'organ light holds against the watching dark', 'lower-center']
    ],
    'false-smoke': [
      ['骑摩托的男人不会跳舞', 'motorcycle silhouette and first smoke thread', 'lower-left'],
      ['未成落雪的南方，冷得却像一个没有心的情人', 'smoke becomes a memory of cold breath', 'upper-right'],
      ['吐出一片浓郁的灰色', 'old cassette grey fills the middle distance', 'split-diagonal'],
      ['冬天的白是灰色的', 'winter moon and cloud move behind the figure', 'upper-left'],
      ['肉体不是纸巾，却浸满了爱', 'the cigarette is held beside a small flame', 'lower-center'],
      ['那它一定是一根假的烟', 'smoke falls away and foxtail grass remains', 'upper-center']
    ],
    'lichen': [
      ['不耐寒，厌倦', '压低的城市楼群、逼近的两面墙，裂缝里一点灰绿', 'lower-left'],
      ['沿着你湿润肌肤延展', '纸纹噪点退开，湿石表面向前景展开', 'upper-right'],
      ['寻我，在墓碑旁寻我', '田野、存档纸页和墓碑侧面在远中景交叠', 'split-diagonal'],
      ['寻我，两万六千种我', '多个地衣轮廓慢慢重叠，孢子像纸屑经过近处', 'center-right'],
      ['在漫长的旱季休眠', '画面近乎静止，只剩近处孢子上下呼吸', 'upper-left'],
      ['在你急切的雨后复生', '雨丝先落在石面，再从裂缝透出暖灰绿光', 'lower-center']
    ],
    'smoke-ashes-rekindle': [
      ['把所有的烟都熄灭了', '无窗房间先保留四角，赤裸的背影从墙前立起', 'lower-left'],
      ['将墙壁绘制成海洋', '蓝色海面不是替换背景，而是从墙缝里一层层渗出', 'upper-right'],
      ['在贵州有一百万座山', '山脉在海的后面叠开，湿空气遮住人物轮廓', 'split-diagonal'],
      ['与海进行一场毫无深度的、毫无艺术性的交流吧', '远中景逐渐失焦，前景只保留耳边几个音节和水纹', 'center-right'],
      ['回归原始的空洞里', '房间收缩成一个被困住的小鱼形状，水滴仍有前后距离', 'upper-left'],
      ['在灰烬之中，它有两次复燃', '第一次微光在烟灰前景，第二次从远处墙缝传来，随后全黑', 'lower-center']
    ],
    'disguised-as-human-animal': [
      ['有时拌嘴，惹得她发火', '灶台和门槛处在中景，远处山屋被雾压低，蒲公英在前景飞过', 'lower-left'],
      ['两座紧紧依偎的小小墓碑', '灰蓝山线后退，门前石阶和墓碑靠近，草叶轻轻摆动', 'upper-right'],
      ['我没见过真正的海，却流下了最咸的泪', '山口出现蓝色湿痕，人物只保留模糊背影，盐水沿石面滑落', 'split-diagonal'],
      ['我很渴，只是月亮的泪比水多', '月白天空和干裂土面之间，一条细河尚未成形', 'center-right'],
      ['让我们情色（琴瑟）果腹，忘却人间疾苦', '暗红酒吧窗和两个人的桌面轮廓，烟灰落在玻璃反光上', 'upper-left'],
      ['风吹过摇铃，你便看着我“咯咯”地笑', '人物退成动物般的剪影，摇铃响起，蓝墙底部出现潮湿苔痕', 'lower-center']
    ],
    'no-longer-sad-dream-remnant': [
      ['所以我是被抛弃的', '空档案室里没有编号的盒子，标签一张张被擦去', 'lower-left'],
      ['我终于不再悲哀', '星体轨迹弯曲，人物轮廓被拉长，定义卡片碎裂', 'upper-right'],
      ['我变成了乌鸦、节肢动物和狗尾巴草', '三种意象分处远、中、前景，点击后交换位置', 'split-diagonal'],
      ['我是生产者是消费者是分解者', '三个生态层互相穿透，细小颗粒从前景落下', 'center-right'],
      ['白矮星坍缩后留下的余孽', '暗红星尘和椭圆引力线拉扯纸屑，空间保持深度', 'upper-left'],
      ['无处安放的叹息', '所有物种退成无脸剪影，档案室只剩一颗低亮白星', 'lower-center']
    ]
  };

  const DEFINITIONS = [
    {
      id: 'earth-crown', legacyIndex: 0, title: '地球的皇冠', kind: 'poem', label: '诗歌',
      entry: { scene: 'room', object: 'desk-manuscript', approach: '靠近桌边，手稿自己翻开', transition: 'mineral-dusk' },
      palette: 'volcanic-dusk', texture: 'paper-ink', controller: 'poem-beats',
      ending: { blackoutText: '我是你的皇冠', gate: 'explicit-click', fullTextLabel: '进入完整原文' },
      echo: { room: 'desk-manuscript', kind: 'earth-crown-mineral', description: '桌面留下萤石光和一圈山脉形的微光' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 },
      stages: STAGES['earth-crown']
    },
    {
      id: 'this-is-not-a-river', legacyIndex: 1, title: '这不是一条河', kind: 'essay', label: '随笔',
      entry: { scene: 'room', object: 'fog-window', approach: '靠近窗上的雾，先看见一盏红灯', transition: 'rain-wash' },
      palette: 'wet-city', texture: 'film-wash', controller: 'essay-scenes',
      ending: { blackoutText: '这不是一条河，是我们走过的路', gate: 'explicit-click', fullTextLabel: '沿着湿路读完' },
      echo: { room: 'fog-window', kind: 'river-line', description: '窗上留下一条会随时间变亮的湿光线' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 },
      stages: STAGES['this-is-not-a-river']
    },
    {
      id: 'wild-rose', legacyIndex: 2, title: '野蔷薇', kind: 'essay', label: '随笔',
      entry: { scene: 'room', object: 'wild-rose', approach: '从窗边的花进入夜里的公园', transition: 'rose-night' },
      palette: 'rose-night', texture: 'charcoal-wash', controller: 'essay-scenes',
      ending: { blackoutText: '变成了男人，穿裤子的云', gate: 'explicit-click', fullTextLabel: '让云继续说下去' },
      echo: { room: 'wild-rose', kind: 'wild-rose-petal', description: '走廊里开始出现只在夜里落下的花瓣' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 },
      stages: STAGES['wild-rose']
    },
    {
      id: 'new-liver-tomorrow', legacyIndex: 3, title: '新的肝脏会在明日长出', kind: 'poem', label: '诗歌',
      entry: { scene: 'terrace', object: 'unfinished-roof', approach: '沿天台墙坯走到一小块火光前', transition: 'concrete-dusk' },
      palette: 'concrete-gold', texture: 'chalk-ink', controller: 'poem-beats',
      ending: { blackoutText: '新的肝脏会在明日长出', gate: 'explicit-click', fullTextLabel: '回到墙坯与天台' },
      echo: { room: 'unfinished-roof', kind: 'new-liver-fire', description: '青苔旁留下微弱的器官形暖光' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 },
      stages: STAGES['new-liver-tomorrow']
    },
    {
      id: 'false-smoke', legacyIndex: 4, title: '假的烟', kind: 'poem', label: '诗歌',
      entry: { scene: 'terrace', object: 'envelope-at-end', approach: '在走廊尽头拾起一封被风压住的信', transition: 'ash-moon' },
      palette: 'ash-moon', texture: 'cassette-film', controller: 'poem-beats',
      ending: { blackoutText: '它一定是一根假的烟', gate: 'explicit-click', fullTextLabel: '读完这封信' },
      echo: { room: 'radio', kind: 'false-smoke-foxtail', description: '收音机旁长出一小片狗尾巴草' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 },
      stages: STAGES['false-smoke']
    },
    { id: 'lichen', legacyIndex: 5, title: '地衣', kind: 'poem', label: '诗歌', entry: { scene: 'corridor', object: 'wall-crack', approach: '靠近砖缝里的地衣，墙面开始呼吸', transition: 'lichen-rain' }, palette: 'lichen-grey-green', texture: 'wet-stone-paper', controller: 'poem-beats', ending: { blackoutText: '在你急切的雨后复生。', gate: 'explicit-click', fullTextLabel: '进入完整原文' }, echo: { room: 'corridor', kind: 'lichen-rain-lamp', description: '走廊砖缝变成一条可进入的湿壁路径，低位雨灯亮起' }, typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }, stages: STAGES['lichen'] },
    { id: 'smoke-ashes-rekindle', legacyIndex: 6, title: '把所有的烟都熄灭了', kind: 'prose', label: '短文', entry: { scene: 'studio', object: 'windowless-wall', approach: '靠近没有窗的墙，海从裂缝后面靠近', transition: 'sea-wall-ash' }, palette: 'sea-wall-ash', texture: 'damp-charcoal', controller: 'prose-beats', ending: { blackoutText: '在灰烬之中，它有两次复燃。', gate: 'explicit-click', fullTextLabel: '进入完整原文' }, echo: { room: 'studio', kind: 'sea-wall-rekindle', description: '没有窗的墙出现一条可绕行的湿壁，蓝墙留下两次暖光' }, typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }, stages: STAGES['smoke-ashes-rekindle'] },
    { id: 'disguised-as-human-animal', legacyIndex: 7, title: '伪装成人类的动物', kind: 'prose', label: '随笔', entry: { scene: 'studio', object: 'wind-bell', approach: '触碰门边旧摇铃，山屋从蓝墙后浮出', transition: 'mountain-salt-amber' }, palette: 'mountain-salt-amber', texture: 'paper-ink-wet-wall', controller: 'prose-beats', ending: { blackoutText: '我终于不再是一个人类。', gate: 'explicit-click', fullTextLabel: '进入完整原文' }, echo: { room: 'studio', kind: 'wind-bell-moss', description: '画室门边的摇铃开始轻响，蓝墙底部出现会在雨后扩张的苔痕' }, typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }, stages: STAGES['disguised-as-human-animal'] },
    { id: 'no-longer-sad-dream-remnant', legacyIndex: 8, title: '我终于不再悲哀', kind: 'prose', label: '随笔', entry: { scene: 'archive', object: 'unlabelled-box', approach: '打开没有标签的档案盒，身份开始脱落', transition: 'dreamcore-astral-grey' }, palette: 'dreamcore-astral-grey', texture: 'dusty-paper-starfield', controller: 'prose-beats', ending: { blackoutText: '我只是无处安放的叹息。', gate: 'explicit-click', fullTextLabel: '进入完整原文' }, echo: { room: 'archive', kind: 'astral-box-star', description: '档案盒上出现一颗低亮度的白色星点，靠近时展开通向未知房间的窄门' }, typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }, stages: STAGES['no-longer-sad-dream-remnant'] }
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function bodyFor(definition) {
    const source = global.YGContent && Array.isArray(global.YGContent.works)
      ? global.YGContent.works[definition.legacyIndex] : null;
    if (source && typeof source.body === 'string') return source.body;
    try {
      if (typeof works !== 'undefined' && works[definition.legacyIndex]) return works[definition.legacyIndex].body || '';
    } catch (_) {}
    return '';
  }

  function materialize(definition) {
    const result = clone(definition);
    result.beats = result.stages.length;
    result.fullText = {
      source: { type: 'content-manifest', legacyIndex: result.legacyIndex },
      body: bodyFor(result),
      layout: clone(result.typography)
    };
    result.stages = result.stages.map((stage, index) => ({
      beat: index + 1,
      text: stage[0],
      visual: stage[1],
      textAnchor: stage[2],
      interaction: 'click-to-advance',
      layers: ['background', 'middle', 'foreground'],
      transition: index === 0 ? 'fade-in' : 'cross-dissolve'
    }));
    return result;
  }

  function all() { return DEFINITIONS.map(materialize); }
  function get(id) { const found = DEFINITIONS.find(item => item.id === id); return found ? materialize(found) : null; }

  function validateDefinition(item) {
    const errors = [];
    if (!item || !item.id || !item.title) errors.push('missing identity');
    if (!item.entry || !item.entry.scene || !item.entry.object) errors.push('missing entry');
    if (!item.ending || !item.ending.blackoutText || item.ending.gate !== 'explicit-click') errors.push('ending must have explicit blackout gate');
    if (!item.echo || !item.echo.room || !item.echo.kind) errors.push('missing world echo');
    if (!item.typography || !item.typography.measure || !Number.isFinite(item.typography.lineHeight)) errors.push('missing typography');
    if (!Array.isArray(item.stages) || item.stages.length < 3) errors.push('at least three stages required');
    (item.stages || []).forEach((stage, index) => {
      if (stage[0] === '' || stage[1] === '' || stage[2] === '') errors.push('stage '+(index + 1)+' is incomplete');
    });
    const token = global.YGArtTokens && global.YGArtTokens.get(item.id);
    if (token && token.beats !== item.stages.length) errors.push('stage count differs from art token');
    const manifest = global.YGContent && global.YGContent.get ? global.YGContent.get(item.id) : null;
    if (manifest && manifest.title !== item.title) errors.push('title differs from content manifest');
    return { id: item && item.id || '', valid: errors.length === 0, errors };
  }

  const api = Object.freeze({
    version: 1,
    all,
    get,
    ids: () => DEFINITIONS.map(item => item.id),
    validate: () => DEFINITIONS.map(validateDefinition),
    validateOne: id => {
      const item = DEFINITIONS.find(entry => entry.id === id);
      return item ? validateDefinition(item) : { id, valid: false, errors: ['unknown work id'] };
    },
    snapshot: () => clone(all())
  });

  global.YGWorkExperience = api;
})(typeof window !== 'undefined' ? window : globalThis);
