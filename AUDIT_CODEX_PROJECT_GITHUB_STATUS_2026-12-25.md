# Codex 项目 GitHub 上传审计

核对日期：2026-12-25
仓库：chenzhichen783-boop/yegouzhi-portfolio

## 结论总表

| 项目 | 本地已完成文件 | GitHub 状态 | 结论 |
| --- | --- | --- | --- |
| 洱海 Aftershore Godot 4.8 | `Erhai-Aftershore-Godot4.8.zip`，43,752,844 bytes | 归档分片存在，清单 SHA-256 与本地一致 | 已完整上传 |
| 洱海视觉补丁 | `erhai-visual-patch-v0.1.zip`，83,311,269 bytes | base64 分片存在，清单 SHA-256 与本地一致 | 已完整上传 |
| 洱海代理姿态包 | `erhai-proxy-pose-v0.1.zip`，2,290 bytes | 仓库文件 2,290 bytes，SHA-256 一致 | 已完整上传 |
| 公交站 Toon 验证包 | `erhai-bus-stop-toon-proof-v0.1.zip`，2,602,046 bytes | 仓库文件 786,445 bytes，SHA-256 不一致 | 上传不完整 |
| 《纸潮》Godot 4.8 完整工程 | 本地工程 1,021 个文件，483,811,883 bytes | 分卷序号齐全，但 z12–z55 和末卷被截短 | 上传不完整 |
| 《纸潮》网页试读内容 | 多个 HTML 和媒体文件 | GitHub Pages 与仓库文件可访问 | 已上传网页内容 |
| 迁移、测试和管理文档 | 本地有多份报告、日志和协议 | 部分报告存在，多个本地文件没有对应仓库路径 | 文档没有全部上传 |

## 关键证据

### 已确认完整

- `erhai-backup/ERHAI_ARCHIVE_MANIFEST.md`
- `erhai-backup/archives/Erhai-Aftershore-Godot4.8.zip.b64.part-*`
- `erhai-backup/archives/erhai-visual-patch-v0.1.zip.b64.part-*`
- `erhai-backup/erhai-proxy-pose-v0.1.zip`

洱海两个大包的清单 SHA-256 与当前本地文件一致：

- Aftershore：`45ce2e81063ff075f87f9503cb03470ec7555bc283f9b782c5ca42479fd7a7cc`
- visual patch：`2b6db4651307f94baa64d703257de4d95b7302d196fc587d926e789539a38fda`

### 已确认不完整

- 公交站 Toon 包本地 2,602,046 bytes，GitHub 只有 786,445 bytes。
- 《纸潮》Godot 归档本地分卷总量 406,281,681 bytes，GitHub 对应分卷总量 116,130,333 bytes。
- 《纸潮》归档虽然文件名和序号齐全，内容已经截断，不能当成可恢复的完整工程。

### 本地存在但仓库没有对应路径的资料

- `SCENE_VISUAL_PATCH_v0.1.md`
- `GODOT_4_8替代方案报告.md`
- `TASK_DISPATCH_AND_EVIDENCE_2026-12-24.md`
- `DOT当前任务总表_2026-12-24.md`
- `bus_stop_toon_gate.log`
- `proxy_pose_gate.log`
- `godot48_erhai_run.log`

## 审计结论

豆特之前把“仓库里有文件”当成“项目已经完整备份”。这个判断不成立。

当前真实状态是：

1. 洱海主工程和视觉补丁有可校验的完整归档。
2. 代理姿态包完整。
3. 公交站 Toon 包不完整。
4. 《纸潮》Godot 完整工程不完整。
5. 多份项目进度和验证文档没有全部进入 GitHub。
