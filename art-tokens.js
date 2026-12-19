'use strict';
/*
 * 《随便看看·野狗智》美术 token / stage 配置层
 *
 * This file is deliberately data-only. It does not draw, change scene state,
 * or register itself with the current renderer. The total controller can adopt
 * these tokens when the next rendering slice is approved.
 */
(function (global) {
  const safe = (x, fallback) => (x && typeof x === 'object') ? x : fallback;
  const clone = value => JSON.parse(JSON.stringify(value));

  const tokens = {
    'earth-crown': {
      palette: 'volcanic-dusk',
      texture: 'paper-ink',
      beats: 7,
      layers: {
        background: 'deep blue dusk, sparse stars, a blurred mineral moon',
        middle: 'mountain ridges grow into a volcano, rain and distant geological time',
        foreground: 'soft human silhouette, mineral crown arcs, a turned manuscript edge'
      },
      textSafeZone: { x: 0.16, y: 0.22, width: 0.68, height: 0.58, maxLines: 3 },
      echo: { kind: 'earth-crown-mineral', room: 'desk-manuscript', terrace: 'crown-halo' },
      stages: [
        { beat: 1, reveal: 'stone silhouette and first mountain ridge', textAnchor: 'lower-left' },
        { beat: 2, reveal: 'fluorite glint and a second ridge', textAnchor: 'split-diagonal' },
        { beat: 3, reveal: 'volcanic opening under the moon', textAnchor: 'upper-left' },
        { beat: 4, reveal: 'eruption glow and geological pressure', textAnchor: 'split-diagonal' },
        { beat: 5, reveal: 'two-million-year rain crossing the frame', textAnchor: 'split-diagonal' },
        { beat: 6, reveal: 'human silhouette approaching the mountain ring', textAnchor: 'lower-center' },
        { beat: 7, reveal: 'mountain crown orbit around the moon', textAnchor: 'upper-center' }
      ]
    },
    'this-is-not-a-river': {
      palette: 'wet-city',
      texture: 'film-wash',
      beats: 6,
      layers: {
        background: 'grey rain sky, distant red neon softened by mist',
        middle: 'wet road, reflected lamps, a slow night-river perspective',
        foreground: 'two indistinct figures under a convenience-store sign and rain veil'
      },
      textSafeZone: { x: 0.12, y: 0.18, width: 0.76, height: 0.62, maxLines: 3 },
      echo: { kind: 'river-line', room: 'fog-window', terrace: 'wet-light-thread' },
      stages: [
        { beat: 1, reveal: 'first cleared patch in the fogged window', textAnchor: 'lower-left' },
        { beat: 2, reveal: 'streetlight entering the puddle', textAnchor: 'split-diagonal' },
        { beat: 3, reveal: 'wet road extending toward the dark', textAnchor: 'center-right' },
        { beat: 4, reveal: 'mist thinning around the neon', textAnchor: 'upper-left' },
        { beat: 5, reveal: 'two figures reduced to soft silhouettes', textAnchor: 'lower-center' },
        { beat: 6, reveal: 'the reflected road becomes a river-line', textAnchor: 'upper-right' }
      ]
    },
    'wild-rose': {
      palette: 'rose-night',
      texture: 'charcoal-wash',
      beats: 5,
      layers: {
        background: 'indigo night, large quiet moon, smoke-like cloud bands',
        middle: 'park lake and red dress moving through broken reflected light',
        foreground: 'rose petals, two soft silhouettes, a discarded ember'
      },
      textSafeZone: { x: 0.14, y: 0.18, width: 0.72, height: 0.64, maxLines: 3 },
      echo: { kind: 'wild-rose-petal', room: 'wild-rose', terrace: 'rose-spark' },
      stages: [
        { beat: 1, reveal: 'red rose mark against the night', textAnchor: 'upper-left' },
        { beat: 2, reveal: 'park gate and lake edge', textAnchor: 'lower-right' },
        { beat: 3, reveal: 'smoke rising toward the moon', textAnchor: 'split-diagonal' },
        { beat: 4, reveal: 'cloud takes the shape of a changing body', textAnchor: 'upper-right' },
        { beat: 5, reveal: 'rose, moon and cloud settle into one frame', textAnchor: 'lower-center' }
      ]
    },
    'new-liver-tomorrow': {
      palette: 'concrete-gold',
      texture: 'chalk-ink',
      beats: 5,
      layers: {
        background: 'warm unfinished roofline, dusk turning toward blue',
        middle: 'wall blanks, moss, family silhouettes and a low stage horizon',
        foreground: 'small fire-like organ light, rough concrete edge, watching eyes'
      },
      textSafeZone: { x: 0.14, y: 0.2, width: 0.72, height: 0.58, maxLines: 3 },
      echo: { kind: 'new-liver-fire', room: 'unfinished-roof', terrace: 'warm-organ-light' },
      stages: [
        { beat: 1, reveal: 'bare wall and bare roof as literal objects', textAnchor: 'split-diagonal' },
        { beat: 2, reveal: 'one human silhouette behind the wall', textAnchor: 'split-diagonal' },
        { beat: 3, reveal: 'small fire turning into an internal organ', textAnchor: 'upper-center' },
        { beat: 4, reveal: 'family line and moss growth', textAnchor: 'split-diagonal' },
        { beat: 5, reveal: 'organ light holds against the watching dark', textAnchor: 'lower-center' }
      ]
    },
    'false-smoke': {
      palette: 'ash-moon',
      texture: 'cassette-film',
      beats: 6,
      layers: {
        background: 'winter grey, late moon, empty southern road',
        middle: 'motorcycle outline, old cassette haze and distant mountain',
        foreground: 'smoke ribbon, foxtail grass and a hand holding a small flame'
      },
      textSafeZone: { x: 0.13, y: 0.2, width: 0.74, height: 0.6, maxLines: 3 },
      echo: { kind: 'false-smoke-foxtail', room: 'radio', terrace: 'letter-at-end' },
      stages: [
        { beat: 1, reveal: 'motorcycle silhouette and first smoke thread', textAnchor: 'lower-left' },
        { beat: 2, reveal: 'smoke becomes a memory of cold breath', textAnchor: 'upper-right' },
        { beat: 3, reveal: 'old cassette grey fills the middle distance', textAnchor: 'split-diagonal' },
        { beat: 4, reveal: 'winter moon and cloud move behind the figure', textAnchor: 'upper-left' },
        { beat: 5, reveal: 'the cigarette is held beside a small flame', textAnchor: 'lower-center' },
        { beat: 6, reveal: 'smoke falls away and foxtail grass remains', textAnchor: 'upper-center' }
      ]
    }
  };

  function validateOne(id, token) {
    const stages = Array.isArray(token && token.stages) ? token.stages : [];
    const zone = safe(token && token.textSafeZone, {});
    const layers = safe(token && token.layers, {});
    const validStage = stage => stage && Number.isInteger(stage.beat) && stage.beat > 0 &&
      typeof stage.reveal === 'string' && typeof stage.textAnchor === 'string';
    const fields = Boolean(token && typeof token.palette === 'string' &&
      typeof token.texture === 'string' && Number.isInteger(token.beats) && token.beats > 0 &&
      typeof layers.background === 'string' && typeof layers.middle === 'string' &&
      typeof layers.foreground === 'string' &&
      Number.isFinite(zone.x) && Number.isFinite(zone.y) &&
      Number.isFinite(zone.width) && Number.isFinite(zone.height) &&
      Number.isInteger(zone.maxLines) && zone.maxLines > 0);
    const ordered = stages.length === token.beats && stages.every(validStage) &&
      stages.every((stage, index) => stage.beat === index + 1);
    return { id, valid: fields && ordered, fields, ordered, stageCount: stages.length };
  }

  const api = {
    version: 1,
    tokens: Object.freeze(tokens),
    get: id => tokens[id] || null,
    ids: () => Object.keys(tokens),
    validate: () => Object.keys(tokens).map(id => validateOne(id, tokens[id])),
    validateOne,
    snapshot: () => clone(tokens)
  };

  global.YGArtTokens = Object.freeze(api);
})(typeof window !== 'undefined' ? window : globalThis);
