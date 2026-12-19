'use strict';
/*
 * 《随便看看·野狗智》内容目录
 *
 * This is deliberately a small, static manifest. The public site can keep using
 * the legacy works.js renderer while every work receives a stable slug. New
 * works can be added here without changing old array positions or routes.
 */
(function (global) {
  const works = [
    {
      id: 'earth-crown',
      legacyIndex: 0,
      title: '地球的皇冠',
      kind: 'poem',
      label: '诗歌',
      entry: { scene: 'room', object: 'desk-manuscript', label: '桌上的手稿' },
      story: { controller: 'poem-beats', beats: 7 },
      motifs: ['stone', 'fluorite', 'mountain', 'volcano', 'rain', 'crown'],
      palette: 'volcanic-dusk',
      texture: 'paper-ink',
      duration: 'long'
    },
    {
      id: 'this-is-not-a-river',
      legacyIndex: 1,
      title: '这不是一条河',
      kind: 'essay',
      label: '随笔',
      entry: { scene: 'room', object: 'fog-window', label: '窗上的雾' },
      story: { controller: 'essay-scenes', beats: 6 },
      motifs: ['rain', 'river', 'road', 'mist', 'neon', 'phone-call'],
      palette: 'wet-city',
      texture: 'film-wash',
      duration: 'medium'
    },
    {
      id: 'wild-rose',
      legacyIndex: 2,
      title: '野蔷薇',
      kind: 'essay',
      label: '随笔',
      entry: { scene: 'room', object: 'wild-rose', label: '窗边的野蔷薇' },
      story: { controller: 'essay-scenes', beats: 5 },
      motifs: ['rose', 'moon', 'cloud', 'smoke', 'lake', 'red-dress'],
      palette: 'rose-night',
      texture: 'charcoal-wash',
      duration: 'medium'
    },
    {
      id: 'new-liver-tomorrow',
      legacyIndex: 3,
      title: '新的肝脏会在明日长出',
      kind: 'poem',
      label: '诗歌',
      entry: { scene: 'terrace', object: 'unfinished-roof', label: '天台的墙坯' },
      story: { controller: 'poem-beats', beats: 5 },
      motifs: ['wall', 'moss', 'family', 'fire', 'audience', 'healing'],
      palette: 'concrete-gold',
      texture: 'chalk-ink',
      duration: 'medium'
    },
    {
      id: 'false-smoke',
      legacyIndex: 4,
      title: '假的烟',
      kind: 'poem',
      label: '诗歌',
      entry: { scene: 'terrace', object: 'envelope-at-end', label: '走廊尽头的信' },
      story: { controller: 'poem-beats', beats: 6 },
      motifs: ['smoke', 'motorcycle', 'winter', 'moon', 'cloud', 'foxtail'],
      palette: 'ash-moon',
      texture: 'cassette-film',
      duration: 'long'
    }
  ];

  const byId = Object.create(null);
  const byLegacyIndex = Object.create(null);
  works.forEach(function (work) {
    if (byId[work.id]) throw new Error('Duplicate work id: ' + work.id);
    byId[work.id] = work;
    byLegacyIndex[work.legacyIndex] = work;
  });

  const api = {
    version: 1,
    works: Object.freeze(works),
    byId: byId,
    byLegacyIndex: byLegacyIndex,
    get: function (id) { return byId[id] || null; },
    fromLegacyIndex: function (index) { return byLegacyIndex[index] || null; },
    ids: function () { return works.map(function (work) { return work.id; }); },
    validate: function () {
      const ids = works.map(function (work) { return work.id; });
      return ids.length === new Set(ids).size && works.every(function (work) {
        return Boolean(work.id && work.title && work.entry && work.story);
      });
    }
  };

  global.YGContent = Object.freeze(api);
})(window);
