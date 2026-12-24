# 《纸潮》五项追溯与查漏补缺证据台账

核对日期：2026-12-25

## 结论

这五项没有被证明“丢失”。它们分成两层：

- 原文件、资源或历史演示已经在 GitHub 主分支、Release 或完整 Godot 源包中。
- 其中部分没有被当前自动化路线单独触发，不能把“文件存在”写成“当前 Godot 4.8 运行验收已通过”。

本次没有发现一个位于旧 Codex 记录、Library 或 Release、但尚未进入当前归档的可确认《纸潮》源文件。没有把洱海视频误收进《纸潮》。

## 五项逐项结果

| 项目 | 找到的真实文件/记录 | 当前判断 | 仍缺的证据 |
|---|---|---|---|
| 黑猫互动 | `paper-tide/night-train.html`、`paper-tide/demos/纸潮-月光涨潮与夜车侧室.html` 中有“摸摸猫”实际交互说明。`RECOVERED_SOURCE_INDEX_2026-12-25.md` 将其映射到 `game/ride.tscn`、`game/room.gd`。 | 源文件和历史演示已归档。 | 当前 Godot 4.8 没有黑猫专门自动断言，需要实机/画面复验。 |
| 天气切换 | `RECOVERED_SOURCE_INDEX_2026-12-25.md` 映射到 `game/room.gd` 和天气资源。当前工程状态表确认天气与潮汐状态存在。 | 源文件已归档。 | `check_routes.gd` 没有单独验证天气切换，需要补一条复验。 |
| 窗外过桥列车 | `game/travel.gd`、`game/station.gd`、`game/coach.gd`、`game/archive/`，以及夜车 HTML 演示。当前路线检查通过夜车/车站路径。 | 工程资源已归档，夜车路线已通过。 | “过桥这一具体时间点”的画面断言没有单独保存。 |
| 站台抬手人物 | `game/station.gd`、站点资源，`style/reference/station.png`，并在 `RECOVERED_SOURCE_INDEX_2026-12-25.md` 有明确映射。 | 站台资源和场景已归档。 | 人物抬手动作没有单独自动断言或逐帧视频证据。 |
| 阳台门、阳台光影、花灯、水面花灯 | Release 资产 `balcony-light-complete.tar.gz`，完整 Godot 源包，`ride.tscn`、`room.gd`、地图与 shader 资源，另有 `FINAL_ADDITION_MAPPING.md` 和 `RECOVERED_SOURCE_INDEX_2026-12-25.md`。 | 相关源资源已归档。水面潮汐和船体浮动已由当前路线工程运行。 | 阳台门开启、花灯倒影和灯光随水面变化没有独立自动断言。 |

## 已核实的 GitHub 文件

- [完整性台账](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/RECOVERED_SOURCE_INDEX_2026-12-25.md)
- [新增内容映射](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/FINAL_ADDITION_MAPPING.md)
- [夜车完整 HTML](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/night-train.html)
- [月光涨潮与夜车侧室](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/demos/纸潮-月光涨潮与夜车侧室.html)
- [最终 Godot 归档 Release](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/tag/paper-tide-godot-4.8-night-train-media-v1)

Release 中已存在：

- `paper-tide-godot-4.8-complete.tar.gz`
- `study-room.tar.gz`
- `balcony-light-complete.tar.gz`
- `night-train-audio.tar.gz`
- `music-animation.tar.gz`
- `rain-season-source.tar.gz`

## 当前真实验证

在 Godot `4.8.stable.official.6b1d9928d` 下：

- `check_routes.gd` 退出码 `0`
- `check_full.gd` 退出码 `0`
- 输出：`972 poetry frames`、`12 films`、`18 cues`、`14 texts`、`3 leaves`、`Failures: 0`

这证明主路线、夜车车厢、阅读、影像、声音、存档合并和重新载入通过。它没有单独证明黑猫、天气按钮、花灯倒影、抬手动作这几个视觉细节已经逐项复演。

## “视频记录”核对结果

- 旧 Codex 记录和截图已经在 Library 中留下，能证明这些内容曾被交付描述或展示过。
- 当前 Library 中没有找到以《纸潮》命名的独立 MP4 原始视频文件。
- 仓库内已有 HTML 演示、Godot 资源、参考截图和 Release 归档。
- Library 中大量以 `Erhai-`、`Ride-`、`Silk-` 命名的视频属于洱海或人物骑行项目，没有混入《纸潮》。

## 处理结论

本轮没有找到可以安全补传、但当前仓库确实缺失的《纸潮》源文件。真正剩下的是五项专项运行证据，而不是源文件恢复：

1. 黑猫可触发复验。
2. 天气切换复验。
3. 过桥列车时间点截图或视频证据。
4. 站台抬手人物动作复验。
5. 阳台门、花灯和水面倒影复验。
