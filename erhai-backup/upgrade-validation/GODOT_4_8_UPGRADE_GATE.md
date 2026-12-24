# Godot 4.8 升级门禁（隔离验证）

日期：2026-12-24

## 目的

在不改动 4.4.1 正式工程的前提下，验证两个可复用底层模块能否在 Godot 4.8 候选线上稳定工作。这里验证的是工程与运行时兼容性，不把“能启动”冒充成最终视觉达标。

## 已验证

| 模块 | 来源/许可证 | 4.8 验证 | 结果 |
|---|---|---|---|
| Quest System v2.0.3 | MIT | 自建最小场景：创建任务、开始、完成、池状态 | `QUEST_PROBE_PASS start->complete` |
| SaveState Lite v2 | MIT | 自建最小场景：启动会话、写入存档、改值、读取恢复 | `SAVE_PROBE_PASS start->save->load` |

## 发现与处理

- Quest System 仓库的默认 `project.godot` 指向缺失的 `res://test/test.tscn`，这是示例入口问题，不是插件核心 API 失败。验证时改用独立最小场景，避免把仓库入口故障误判为引擎不兼容。
- SaveState Lite 首次直接运行会因尚未完成 Godot 资源扫描而出现全局类解析错误。先执行一次 4.8 editor import，再运行最小场景，存档链路通过。升级流程必须保留“重新导入→再烟测”的步骤。
- 4.8 的项目配置可能被编辑器更新到 `config/features=4.8`；因此不能把同一份工程直接回写给 4.4.1。正式线必须保留独立副本/分支。

## 当前结论

**4.8 候选线可以继续推进，不能立即覆盖 4.4.1。**

下一道门禁：

1. 纸潮真实窗口：房间→车票→夜车→大理站转场画面回归；
2. 洱海真实窗口：骑行/下车/交互锚点/第三人称镜头回归；
3. 描边、天空、水面、体积雾 shader 对比；
4. 存档旧数据迁移；
5. Android/Web 导出与实际设备启动。

切换条件：上述门禁全部通过，且保留 4.4.1 可回退包。若任一视觉或导出门禁失败，只回退对应模块，不整项目重跑。

## 官方版本核实（2026-12-24）

- Godot 4.8 stable 官方发布日期为 2026-12-10，属于正式稳定版本，不是 beta/临时构建。
- 官方支持策略将 4.8 标为 supported；4.4.1 不应继续作为前进开发线。
- 官方迁移指南只直接覆盖 4.7 → 4.8，并明确存在需要检查的 breaking changes。因此本项目的 4.4.1 → 4.8 决策仍以本项目四道真实门禁为准，不能仅凭“版本更新”推断安全。

来源：
- https://godotengine.org/download/archive/4.8-stable/
- https://docs.godotengine.org/en/stable/about/release_policy.html
- https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.8.html

## 单向迁移规则

4.8 四道门全部通过后，停止向 4.4.1 添加新功能，4.4.1 只保留冻结回退包。这样不会再出现两个版本同时推进、插件版本反复切换、同一问题重复返工的情况。

## 4.8 新能力筛选与实际探针

已用 Godot 4.8 stable 的最小项目实际探针验证以下 API / 设置可用：

- `BoneSpaceAdjuster3D`：通过。用于角色模块化身高、四肢长度调整，避免直接缩放骨骼把子骨骼一起拉坏。它不能替代姿态与人体工程学验收，但值得加入角色基线。
- `AnimationNodeObserverOneShot`：通过。用于动画状态机在“骑行→停车→下车→坐下/观景→回到骑行”之间发出事件，减少脚本轮询和时序返工。
- `Viewport.mesh_lod_threshold`：通过。用于按镜头距离控制低模 / 中模切换，匹配近景主角、远景路人的权重策略。
- `rendering/lights_and_shadows/contact_shadow/enabled`：通过。4.8 提供屏幕空间接触阴影设置，但官方文档明确它只支持 Forward+，不支持 Mobile / Compatibility。因此它只能作为桌面高质量预览档，不能作为 Web / 低端移动的统一基线。

### 直接纳入流程的能力

1. **植被导入**：打开 `preserve alpha test coverage`，让远处草、树叶、花的透明边缘不因 mipmap 变薄；导入阈值必须与材质 alpha scissor 阈值一致。
2. **角色导入**：对 `.glb/.blend` 统一启用自动 LOD，但主角和可交互近景角色先关闭或人工检查 LOD，避免蒙皮网格在远近切换时变形。
3. **动作系统**：把 AnimationNodeObserver 接到状态机事件，不再靠“猜时间”触发下车、坐下和回头。
4. **角色模块化**：用 BoneSpaceAdjuster3D 做身高/四肢长度的受控参数，不再直接改骨骼层级或重复生成整个人物。
5. **性能验收**：每个场景同时记录 View Information、Frame Time、LOD 开关前后 primitives/FPS，先证据后扩量。

### 明确不纳入统一基线的能力

- 屏幕空间接触阴影：只放 Forward+ 桌面预览，不放 Compatibility/Web/移动基线；移动与 Web 继续用轮廓、AO、材质明暗和经过验收的接触阴影替代。
- 4.8 的新动画观察器目前属于 experimental API，先在隔离模块使用，接口锁定后再并入正式角色框架。
