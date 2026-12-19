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
    }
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
