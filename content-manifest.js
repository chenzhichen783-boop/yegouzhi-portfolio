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
      duration: 'long',
    },
    {
      id: 'lichen', legacyIndex: 5, title: '地衣', kind: 'poem', label: '诗歌',
      entry: { scene: 'corridor', object: 'wall-crack', label: '砖缝里的地衣' },
      story: { controller: 'poem-beats', beats: 6 },
      motifs: ['city-gap', 'skin', 'archive-spring', 'gravestone', 'lichen', 'rain'],
      palette: 'lichen-grey-green', texture: 'wet-stone-paper', duration: 'medium',
      body: `不耐寒，厌倦
废气的污染
身处城市夹缝
拓荒思潮荒漠。

沿着你湿润肌肤延展
依偎于你温热臂膀为牢。

寻我，将我撕扯
在田野间寻我
在存档的春天寻我
在墓碑旁寻我。

寻我，两万六千种我。

在漫长的旱季休眠，在你急切的雨后复生。`,
      stages: [
        { text: '不耐寒，厌倦', visual: '压低的城市楼群、逼近的两面墙，裂缝里一点灰绿', textAnchor: 'lower-left', layers: ['城市夹缝的冷雾', '潮湿砖墙', '裂缝里的地衣'] },
        { text: '沿着你湿润肌肤延展', visual: '纸纹噪点退开，湿石表面向前景展开', textAnchor: 'upper-right', layers: ['城市噪点', '湿石表面', '向手指伸展的地衣边缘'] },
        { text: '寻我，在墓碑旁寻我', visual: '田野、存档纸页和墓碑侧面在远中景交叠', textAnchor: 'split-diagonal', layers: ['田野与档案纸页', '墓碑的模糊侧面', '被撕开的地衣薄片'] },
        { text: '寻我，两万六千种我', visual: '多个地衣轮廓慢慢重叠，孢子像纸屑经过近处', textAnchor: 'center-right', layers: ['重叠的生态轮廓', '石面与纸页', '孢子颗粒'] },
        { text: '在漫长的旱季休眠', visual: '画面近乎静止，只剩近处孢子上下呼吸', textAnchor: 'upper-left', layers: ['干燥的灰绿空气', '冷石中景', '缓慢起伏的孢子'] },
        { text: '在你急切的雨后复生', visual: '雨丝先落在石面，再从裂缝透出暖灰绿光', textAnchor: 'lower-center', layers: ['雨后的城市远景', '湿壁与裂缝', '复生的地衣微光'] }
      ],
      ending: { blackoutText: '在你急切的雨后复生。', fullTextLabel: '进入完整原文' },
      echo: { room: 'corridor', kind: 'lichen-rain-lamp', description: '走廊砖缝变成一条可进入的湿壁路径，低位雨灯亮起。' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }
    },
    {
      id: 'smoke-ashes-rekindle', legacyIndex: 6, title: '把所有的烟都熄灭了', kind: 'prose', label: '短文',
      entry: { scene: 'studio', object: 'windowless-wall', label: '没有窗的墙' },
      story: { controller: 'prose-beats', beats: 6 },
      motifs: ['back', 'windowless-room', 'painted-sea', 'guizhou-mountains', 'fish', 'ash'],
      palette: 'sea-wall-ash', texture: 'damp-charcoal', duration: 'medium',
      body: `把所有的烟都熄灭了

就这样
赤裸的脊背
山峰般耸立在那里

我第一次见到她，在一个没有窗户的房间里
将墙壁绘制成海洋
所以你能感受到一些又咸又湿的热气

我告诉她，在贵州有一百万座山
“真的吗？我不信。”
忽地，我感觉海又离我近了一些。

与海进行一场毫无深度的、毫无艺术性的交流吧
用母语。
在耳边，轻到压不住几个音节

回归原始的空洞里
我像一条被困住的小鱼。

于是，我们将香烟熄灭
在灰烬之中，它有两次复燃。`,
      stages: [
        { text: '把所有的烟都熄灭了', visual: '无窗房间先保留四角，赤裸的背影从墙前立起', textAnchor: 'lower-left', layers: ['无窗房间的暗墙', '耸立的背影', '墙面粉尘'] },
        { text: '将墙壁绘制成海洋', visual: '蓝色海面不是替换背景，而是从墙缝里一层层渗出', textAnchor: 'upper-right', layers: ['房间四角', '从墙缝出现的海', '未干颜料和水珠'] },
        { text: '在贵州有一百万座山', visual: '山脉在海的后面叠开，湿空气遮住人物轮廓', textAnchor: 'split-diagonal', layers: ['叠开的贵州山脉', '人物与湿空气', '盐粒般的白点'] },
        { text: '与海进行一场毫无深度的、毫无艺术性的交流吧', visual: '远中景逐渐失焦，前景只保留耳边几个音节和水纹', textAnchor: 'center-right', layers: ['失焦的远方海面', '靠近耳边的空气', '音节与波纹'] },
        { text: '回归原始的空洞里', visual: '房间收缩成一个被困住的小鱼形状，水滴仍有前后距离', textAnchor: 'upper-left', layers: ['原始空洞的黑蓝远景', '收缩的房间', '被困的小鱼与悬浮水滴'] },
        { text: '在灰烬之中，它有两次复燃', visual: '第一次微光在烟灰前景，第二次从远处墙缝传来，随后全黑', textAnchor: 'lower-center', layers: ['暗墙与远处裂缝', '灰烬的中景', '两次短促微光'] }
      ],
      ending: { blackoutText: '在灰烬之中，它有两次复燃。', fullTextLabel: '进入完整原文' },
      echo: { room: 'studio', kind: 'sea-wall-rekindle', description: '没有窗的墙出现一条可绕行的湿壁，蓝墙留下两次暖光。' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }
    },
    {
      id: 'disguised-as-human-animal', legacyIndex: 7, title: '伪装成人类的动物', kind: 'prose', label: '随笔',
      entry: { scene: 'studio', object: 'wind-bell', label: '门边会响的旧摇铃' },
      story: { controller: 'prose-beats', beats: 6 },
      motifs: ['wind-bell', 'mountain', 'salt-water', 'moon-tear', 'dandelion', 'smoke'],
      palette: 'mountain-salt-amber', texture: 'paper-ink-wet-wall', duration: 'long',
      body: `有时拌嘴，惹得她发火
粗鲁地在灶台一把一把地加柴，
心里的不舒服便在天边都结出一朵
小小的乌云。

有时起夜，映着暗淡的钨丝灯光，
佝偻的背篓载回一些岁月。

扫雪过后，
一起蹲坐在门前倾听石头的心跳
我想到，几十年后，
两座紧紧依偎的小小墓碑，
也是这样。

我在左边，你在右边，
调皮地招风吹散你坟头的蒲公英，
扑在我青石色的脸上，
到那时候，风吹过摇铃，
你便看着我“咯咯”地笑。

于是瞳孔引来了一场地震
我是山里的孩子，没有品尝过咸涩的海味
你咬了我一口
说是雨后腥苦森林的滋味
我没见过真正的海，却流下了最咸的泪。

我很渴
非常渴
没有一条河
能解我恒久的干涸
我很渴
当然渴
只是月亮的泪
比水多。

无趣的时候，
只是点燃一根烟，
便可燃尽一天，
我们在酒吧里纵情欢歌，琴瑟和鸣，
却又高唱着：

“那就让我们情色（琴瑟）果腹，忘却人间疾苦”`,
      stages: [
        { text: '有时拌嘴，惹得她发火', visual: '灶台和门槛处在中景，远处山屋被雾压低，蒲公英在前景飞过', textAnchor: 'lower-left', layers: ['模糊山屋与冷雾', '灶台和门槛', '蒲公英絮与柴火'] },
        { text: '两座紧紧依偎的小小墓碑', visual: '灰蓝山线后退，门前石阶和墓碑靠近，草叶轻轻摆动', textAnchor: 'upper-right', layers: ['灰蓝山线', '墓碑与门前石阶', '摆动草叶'] },
        { text: '我没见过真正的海，却流下了最咸的泪', visual: '山口出现蓝色湿痕，人物只保留模糊背影，盐水沿石面滑落', textAnchor: 'split-diagonal', layers: ['山口的蓝色湿痕', '模糊人物背影', '盐水与石面'] },
        { text: '我很渴，只是月亮的泪比水多', visual: '月白天空和干裂土面之间，一条细河尚未成形', textAnchor: 'center-right', layers: ['月白天空', '未成形的细河', '月泪落入干裂土面'] },
        { text: '让我们情色（琴瑟）果腹，忘却人间疾苦', visual: '暗红酒吧窗和两个人的桌面轮廓，烟灰落在玻璃反光上', textAnchor: 'upper-left', layers: ['暗红酒吧窗', '桌面和人物轮廓', '烟灰与玻璃反光'] },
        { text: '风吹过摇铃，你便看着我“咯咯”地笑', visual: '人物退成动物般的剪影，摇铃响起，蓝墙底部出现潮湿苔痕', textAnchor: 'lower-center', layers: ['退远的山屋与蓝墙', '人物的模糊剪影', '摇铃、花瓣和苔痕'] }
      ],
      ending: { blackoutText: '我终于不再是一个人类。', fullTextLabel: '进入完整原文' },
      echo: { room: 'studio', kind: 'wind-bell-moss', description: '画室门边的摇铃开始轻响，蓝墙底部出现会在雨后扩张的苔痕。' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }
    },
    {
      id: 'no-longer-sad-dream-remnant', legacyIndex: 8, title: '我终于不再悲哀', kind: 'prose', label: '随笔',
      entry: { scene: 'archive', object: 'unlabelled-box', label: '没有标签的档案盒' },
      story: { controller: 'prose-beats', beats: 6 },
      motifs: ['abandonment', 'crow', 'arthropod', 'foxtail', 'jellyfish', 'white-dwarf', 'gravity-wave'],
      palette: 'dreamcore-astral-grey', texture: 'dusty-paper-starfield', duration: 'long',
      body: `所以我是被抛弃的。
对，这样的解释就很合理，活在这样的一个世界，每一件事一定要有一个完美的解释才可以，就列如我质疑我的存在，质疑我的生命，质疑我是否适用于作为人类这个个体的意义，难道存在就不能被否定吗？难道生命就必须壮丽？难道作为人，这种与生俱来被赋予的身份就不能是一种被抛弃者被强硬套上的枷锁？既然一切都要有解释，那我可不可以质疑这个世界的合理性，从那一刻一种荒诞主义的念头在我心里萌芽，我是向来不相信神学的，可我一想到雨中人，套中人，想到数亿被我抛弃的生命，我又相信了宿命，
“无数个未熄的余日是我留在昨天的墓碑，时空扭曲下，我是死在明日的人”

我终于不再悲哀，
我变成了电线杆上食腐的乌鸦，
变成了墙角处苟延残喘的节肢动物，
变成了砖缝里野蛮生长的狗尾巴草，
变成了被水母掠食的蜉蝣，
我是生产者是消费者是分解者，
是亿万年前宇宙大爆炸某颗白矮星坍缩后留下的余孽，
一则无法被确定的定义，一种冗杂的叠加态，一条不被平衡的引力波，
我开始欣喜，
我终于脱离了人类这个身份的枷锁，
我不是我，不是物质，不是话语，也不是辐射，

“我只是在某年某月某日一场旷日持久的梦里醒来，却无处安放的叹息。”`,
      stages: [
        { text: '所以我是被抛弃的', visual: '空档案室里没有编号的盒子，标签一张张被擦去', textAnchor: 'lower-left', layers: ['空档案室的灰暗远景', '没有编号的档案盒', '被擦掉的标签'] },
        { text: '我终于不再悲哀', visual: '星体轨迹弯曲，人物轮廓被拉长，定义卡片碎裂', textAnchor: 'upper-right', layers: ['弯曲的星体轨迹', '被拉长的人形', '碎裂的定义卡片'] },
        { text: '我变成了乌鸦、节肢动物和狗尾巴草', visual: '三种意象分处远、中、前景，点击后交换位置', textAnchor: 'split-diagonal', layers: ['电线杆与乌鸦', '墙角的节肢动物', '砖缝里的狗尾巴草'] },
        { text: '我是生产者是消费者是分解者', visual: '三个生态层互相穿透，细小颗粒从前景落下', textAnchor: 'center-right', layers: ['生产者的暗绿远景', '消费者的灰蓝中景', '分解者的纸屑前景'] },
        { text: '白矮星坍缩后留下的余孽', visual: '暗红星尘和椭圆引力线拉扯纸屑，空间保持深度', textAnchor: 'upper-left', layers: ['白矮星与暗红星尘', '椭圆引力线', '被拉伸的纸屑'] },
        { text: '无处安放的叹息', visual: '所有物种退成无脸剪影，档案室只剩一颗低亮白星', textAnchor: 'lower-center', layers: ['梦里醒来的空档案室', '没有脸的剪影', '无处安放的白色星点'] }
      ],
      ending: { blackoutText: '我只是无处安放的叹息。', fullTextLabel: '进入完整原文' },
      echo: { room: 'archive', kind: 'astral-box-star', description: '档案盒上出现一颗低亮度的白色星点，靠近时展开通向未知房间的窄门。' },
      typography: { measure: '31em', lineHeight: 2.16, textAlign: 'left', titleWeight: 500 }
    },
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
