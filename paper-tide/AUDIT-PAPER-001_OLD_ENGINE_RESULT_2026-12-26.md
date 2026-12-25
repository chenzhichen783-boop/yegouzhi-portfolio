# AUDIT-PAPER-001｜寻找迁移前旧工程

项目：《纸潮》
任务类型：资产核对
执行范围：仅迁移前旧工程。未检查或修改 Godot 4.8 工程。

## 回传结果卡

- **任务ID**：AUDIT-PAPER-001
- **状态**：已完成（找到并核对候选包，确认一个主工程候选；未修改任何工程）
- **已完成步骤**：
  1. 扫描当前工作区，未发现工程目录，仅有任务工作目录。
  2. 从 Library 找到并只读物化四个迁移前候选包。
  3. 检查压缩包目录和文件时间。
  4. 检查 `project.godot`、主场景、启动脚本和工程脚本。
  5. 检查书房、车票、夜车、车站、大理站/洱海相关内容。
  6. 对独立洱海视觉验证切片与《纸潮》主工程候选做边界区分。
- **工程路径**：`/paper-tide-mvp.zip`（Library 保存文件）；包内根目录，包含 `project.godot`、`ride.tscn`、`ride.gd`、`room.gd`、`station.gd`、`trip.gd`、`mvp_smoke.gd`、`works.json`、`trip.bin`、`rain/`。
- **Godot版本**：包内 `project.godot` 未写明引擎版本。随包 `MVP_SMOKE_REPORT.md` 明确写明“当前环境 Godot 4.8；项目基线记录为 Godot 4.4.1”，因此旧工程基线判定为 Godot 4.4.1，版本来源是报告而不是 project.godot 字段。
- **主入口**：`res://ride.tscn`，由 `project.godot` 的 `run/main_scene` 明确指定。`ride.tscn` 挂载 `ride.gd`。
- **来源**：Library 文件 `paper-tide-mvp.zip`，Library 文件版本 0，文件大小 28,204,729 bytes，物化校验 SHA-256 `efe999422f423724847a5e7f655b4d2102b18e6101ee287c6989e28a6defdc8f`。压缩包内主要工程文件时间为 2026-12-22，`ride.gd`、`trip.gd`、`mvp_smoke.gd` 在 2026-12-24 更新。随包 `MVP_SMOKE_REPORT.md` 日期为 2026-12-24。
- **证据**：
  - `project.godot`：`config/name="纸潮 · 西窗"`，`run/main_scene="res://ride.tscn"`。
  - `ride.gd`：调用 `setup_station()`、`setup_room()`，并管理 `room`、`station`、`trip` 状态。
  - `room.gd`：加载 `room0.jpg`–`room5.jpg`，实现书房入口。
  - `station.gd`：实现车站、列车、车门、登车状态。
  - `trip.gd`：实现夜车状态、`train.ogg`、车程和返回。
  - `ride.gd`：包含 `ticket_discovered`、`ticket_flipped`、`clue_read`、`night_train_unlocked`、`station_arrived`，并显示“大理站 / 旧车票”。
  - `MVP_SMOKE_REPORT.md`：记录 `room -> ticket -> nighttrain -> station_disembark` 烟测链路，并明确这是独立副本、不是最终成品。
- **未找到**：
  - 包内没有明确写入 Godot 版本号的字段。
  - 本次没有在当前工作区发现已解压的旧工程目录。
  - 没有把 `paper-tide-mvp` 与完整洱海骑行终版或 4.8 工程等同。
- **阻塞**：
  - 旧工程可确认主流程和文件结构，但当前任务没有执行 Godot 图形运行，因此不报告画面验收。
  - 版本 4.4.1 来自随包报告，仍建议后续用原始 4.4.1 可执行文件做独立启动复核。
- **下一步**：由其他任务组继续核对 Godot 4.8 工程和 Codex 修改文件。不要在本任务中迁移、修复或覆盖旧工程。

## 候选包排除记录

| 文件 | 判定 | 依据 |
|---|---|---|
| `Erhai-Godot441-visual-project.tar.gz` | 非完整旧主工程，独立洱海视觉验证切片 | `project.godot` 名称为 `Erhai independent visual proving slice`，主入口 `res://Main.tscn`，仅有 `Lakeside.glb`、`main.gd`、着色器和 `scene_manifest.json`，无书房/车票/夜车链路。README 明确写“not a full game”。 |
| `Erhai-R2-Godot441.zip` | 非完整旧主工程，独立 R2 视觉切片 | 同样以 `Erhai independent visual proving slice` 为名，主入口 `res://Main.tscn`，无《纸潮》主流程。 |
| `Erhai-Aftershore.zip` | 非《纸潮》旧主工程，洱海/Aftershore 独立工程 | `project.godot` 名称为 `Erhai independent visual proving slice`，包含 `Main.tscn`、`Chapters.tscn`、湖景资源和 Aftershore 目录，不能替代 `paper-tide-mvp`。 |

## 最终判断

`paper-tide-mvp.zip` 可以作为《纸潮》迁移前旧工程的原始制作/迁移基线候选，并且已有足够文件级证据确认它不是单纯视觉演示。它包含书房、旧车票、夜车车站、车厢/车程和到站状态。该判断不等于工程已验收，也不等于所有历史内容都在包内。