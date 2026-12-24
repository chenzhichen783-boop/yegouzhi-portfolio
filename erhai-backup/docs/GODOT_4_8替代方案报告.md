# 当前项目 Godot 4.4.1 → 4.8 替代方案报告

日期：2026-12-24
项目范围：纸巢 / 洱海骑行，以及可复用的 AI 游戏开发底座

## 1. 审核边界

当前工作区没有挂载完整 Godot 工程源码。本报告依据 Library 中已有的地基验证报告、4.8 升级门禁、复用模块矩阵、场景风格规范和根因审计编制。

因此，本报告可以确认已有测试记录和当前决策，不把逻辑烟测结果冒充为完整项目验收。要完成最终切换，还需要在实际工程副本中补做真实窗口、Shader、人物动作、旧存档、Android 和 Web 导出测试。

## 2. 当前项目状态

### 已通过的基础能力

- WorldKit 状态契约和接口测试通过
- 纸潮 MVP 路线通过
- 洱海 11 个章节场景的路由和暂停恢复逻辑通过
- 洱海轻任务闭环通过，覆盖骑行 → 锚点 → 固定交互 → 反馈 → 恢复骑行
- Quest System 在 Godot 4.8 隔离样例中通过 `start → complete`
- SaveState Lite 在 Godot 4.8 隔离样例中通过 `start → save → load`
- Godot 4.8 已完成隔离副本资源重新导入
- 4.8 下纸潮 MVP 和洱海路线逻辑烟测通过

### 尚未通过的门

- 双人骑车人体工程和动作接触
- 洱海真实窗口视觉
- 描边、天空、水面、体积雾 Shader 回归
- 夜车 → 大理站 → 洱海的持久状态与转场整合
- 旧存档迁移
- Android / Web 实际设备导出
- 4.8 下人物、移动、相机和真实场景的综合回归

## 3. 4.4.1 可能造成的限制

目前没有证据证明所有问题都由 4.4.1 单独造成。可以确认的是，现有工作流仍把许多问题交给手工调参，4.8 已提供一组可以替代部分手工路径的能力和验证入口。

### 已发现的替代能力

| 当前问题 | 4.8 路径 | 价值 | 适用限制 |
|---|---|---|---|
| 人物比例和四肢长度调整容易破坏骨骼 | `BoneSpaceAdjuster3D` | 通过受控骨骼空间调整，减少直接拉骨骼造成的连锁变形 | 不能替代人体工程学和姿态验收 |
| 骑行、停车、下车、坐下依赖猜时间 | `AnimationNodeObserverOneShot` | 用动画事件驱动状态机，减少脚本轮询和时序返工 | 当前为 experimental，先隔离使用 |
| 远景路人和植被过重 | `Viewport.mesh_lod_threshold`、LOD Bias | 按屏幕空间和镜头距离自动降低网格细节 | 主角和近景交互角色需人工检查 |
| 草、花、树叶远处变薄或闪烁 | Preserve Alpha Test Coverage + LOD | 保持透明边缘覆盖，改善植被远景稳定性 | 需要材质 alpha scissor 阈值一致 |
| 桌面预览接触感不足 | Forward+ Contact Shadows | 增强小物件和植被接触阴影 | Compatibility 和 Web / Mobile 不支持，不能作为统一基线 |
| 任务系统重复自建 | QuestSystem v2.0.3 | MIT 资源化任务模块，4.8 隔离探针已通过 | 仍需接入一个真实洱海轻任务 |
| 存档和检查点重复自建 | SaveState Lite v2 | MIT 存档、检查点和恢复链路，4.8 隔离探针已通过 | 需要验证现有 SaveState schema 和旧数据迁移 |
| 第三人称控制器重复摸索 | GDQuest Third-Person Controller | 抽取代码模式和镜头结构 | 只复用代码和结构，外部模型与纹理许可证不能混用 |
| 对话系统从零制作 | Dialogue Manager v4 / v3.10 | MIT 对话编辑器和运行时 | v4 要求 4.6+，4.4.1 可用 v3.10。当前项目无迫切接入需求 |

## 4. 实现路线比较

### 路线 A：继续停留在 4.4.1

做法：保留当前工程，继续用自建 WorldKit、手工动作、手工 Shader 和现有资源调整。

优点：迁移成本最低，回退简单。

风险：继续承担手工时序、角色比例、LOD、植被透明边缘和插件兼容验证成本。新能力无法成为标准路线，重复返工风险最高。

结论：只保留为冻结回退基线，不建议继续作为主开发线。

### 路线 B：直接把正式工程覆盖到 4.8

做法：直接打开正式工程，让编辑器改写项目配置并继续制作。

优点：切换快。

风险：无法区分版本迁移问题和业务改动问题，4.8 配置可能回写到主工程，插件、Shader、旧存档和导出问题难以回退。

结论：禁止采用。

### 路线 C：4.8 隔离副本 + Compatibility 兼容基线

做法：保留 4.4.1 只读回退包，4.8 副本作为候选主线。先跑逻辑、真实窗口、Shader、人物、存档和导出门禁，Compatibility 作为 Web / 移动的共同基线。

优点：能使用 4.8 的新系统和插件，同时保留低端设备与 Web 的可移植性。失败时可以按模块回退。

风险：需要完成一次完整迁移和真实设备验证。

结论：当前推荐路线。

### 路线 D：4.8 + Forward+ 桌面高质量档 + Compatibility 发布档

做法：桌面预览使用 Forward+，利用更强的接触阴影和渲染能力。Web、低端桌面和移动端使用 Compatibility，并准备材质明暗、轮廓、AO 和可移植接触阴影替代方案。

优点：能同时满足桌面画面验证和跨平台可交付性。

风险：两套渲染表现需要分别验收，不能把 Forward+ 截图当作所有平台效果。

结论：作为路线 C 通过后的渲染策略，不作为升级前提。

## 5. 当前最应该切换的技术路径

### 双人骑车

停止“重新生成整个人物 → 手工拉动作 → 录屏检查”的默认路径。

优先使用：

1. 只读人物和自行车基线
2. 几何骨架检查座位高度、男女相对高度和镜头可见性
3. 锁定手—车把、臀—座、脚—踏板、女孩—后座接触点
4. 用骨骼约束、IK、锚点和固定骑行状态处理接触
5. 用动画事件驱动骑行 → 停车 → 下车 → 坐下 / 观景 → 回到骑行
6. 仅对确认存在结构性缺陷的局部资产进行修改

已有报告显示，当前人物切片仍未最终通过，但问题已经可以量化为接触和自相交问题。应继续修局部，不重做整个人物。

### 洱海场景

优先使用：

1. StyleProfile 统一色阶、描边、光照方向和空气透视
2. 近景、中景、远景分层
3. 植被 Alpha Test Coverage 和 LOD
4. Compatibility 兼容的材质、轮廓、AO 和接触感方案
5. Forward+ 只作为桌面高质量预览
6. 先接入一个真实湖边或长椅锚点，再扩展路段

### 轻任务与存档

QuestSystem 和 SaveState Lite 已完成 4.8 隔离探针。下一步应接入一个真实洱海轻任务和一个真实旧存档样本，验证接口和迁移，而不是继续重复开发任务和存档底层。

## 6. 4.8 升级门禁

只有以下项目全部通过，才允许停止向 4.4.1 添加新功能：

1. 4.8 真实窗口能打开纸潮和洱海主场景
2. 骑行、停车、下车、交互锚点和镜头切换通过
3. 描边、天空、水面、体积雾 Shader 在 Compatibility 下通过
4. Forward+ 桌面预览和 Compatibility 发布档分别有证据
5. 人物局部接触、手脚、重心和动作状态通过
6. 旧存档可读取或完成迁移
7. Android 和 Web 导出可启动
8. 保留 4.4.1 冻结回退包

任一门禁失败，只修对应模块，不能整项目重做，也不能把逻辑通过称为升级完成。

## 7. 主动扫描后的结论

当前最值得采用的不是继续增加模型生成次数，而是：

- 以 Godot 4.8 隔离副本作为候选主线
- 以 Compatibility 作为跨平台基础
- 以 Forward+ 作为桌面高质量预览
- 用 BoneSpaceAdjuster3D、动画事件、锚点和状态机减少人物与交互返工
- 用 LOD 和 Alpha Test Coverage 处理场景性能与植被稳定性
- 复用已通过探针的 QuestSystem 和 SaveState Lite
- 对人物和场景只做局部、可回退、可量化的修复

4.8 当前状态是“逻辑候选通过，生产切换未通过”。下一步应补齐真实窗口、人物、Shader、存档和平台导出证据。

## 8. 参考来源

- Godot 4.8 官方发布页：https://godotengine.org/releases/4.8/
- Godot 4.8 稳定版：https://godotengine.org/download/archive/4.8-stable/
- 4.8 迁移指南：https://docs.godotengine.org/en/latest/tutorials/migrating/upgrading_to_godot_4.8.html
- BoneSpaceAdjuster3D：https://docs.godotengine.org/en/stable/classes/class_bonespaceadjuster3d.html
- AnimationNodeObserverOneShot：https://docs.godotengine.org/en/4.8/classes/class_animationnodeobserveroneshot.html
- Mesh LOD：https://docs.godotengine.org/en/4.8/tutorials/3d/mesh_lod.html
- 渲染器比较：https://docs.godotengine.org/en/4.8/tutorials/rendering/renderers.html
