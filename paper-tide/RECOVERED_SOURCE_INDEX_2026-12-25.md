# 《纸潮》旧版实际交付内容恢复索引

更新时间：2026-12-25

## 完整源工程

完整 Godot 4.8 工程已经上传到 GitHub Release：

- [paper-tide-godot-4.8-source-complete.zip](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/download/paper-tide-godot-4.8-night-train-media-v1/paper-tide-godot-4.8-source-complete.zip)
- 本地文件：`source/纸潮-整合版Godot工程.zip`
- 文件大小：418 MB
- SHA-256：`c5e587f3ddfe4f91c5dec2869915b47e5525d3bd3dbf486676b6080a1ffc165b`

## 从工程压缩包核实到的原文件

| 旧版交付内容 | 工程证据 | 当前归档状态 |
|---|---|---|
| 书房主场景 | `game/ride.tscn`、`game/room.gd` | 已找回并随完整源工程上传 |
| 书房移动与拖动视角 | `game/room.gd` | 已找回并随完整源工程上传 |
| 黑猫互动 | 书房主场景脚本和场景资源 | 已找回并随完整源工程上传，需在 Godot 4.8 本地运行复验 |
| 天气切换 | `game/room.gd`、天气资源 | 已找回并随完整源工程上传 |
| 红色车票检票上车 | `game/ride.tscn`、夜车流程脚本 | 已找回并随完整源工程上传 |
| 车窗连续擦拭 | `game/coach.gd`、车厢资源 | 已找回并随完整源工程上传 |
| 窗外过桥列车动画 | `game/coach.gd`、夜车影像/动画资源 | 已找回并随完整源工程上传 |
| 站台人物动画 | `game/station.gd`、站点资源 | 已找回并随完整源工程上传 |
| 阳台门、阳台光影、花灯、水面花灯 | `game/ride.tscn`、`game/room.gd`、地图与光影资源 | 已找回并随完整源工程上传，需在 Godot 4.8 本地运行复验 |
| 西窗外路线 | `game/travel.gd` | 已找回并随完整源工程上传 |
| 自行车沿街/湖岸路线 | `game/travel.gd`、`game/maps/bike.bin` | 已找回并随完整源工程上传 |
| 栈桥和乌篷船 | `game/travel.gd`、`game/maps/boat.bin` | 已找回并随完整源工程上传 |
| 隧道分支和倒片交互 | `game/tunnel.gd` | 已找回并随完整源工程上传 |
| 雨季独立玩法 | `game/rain.gd`、`game/rain/data.json` | 已找回并随完整源工程上传 |
| 音乐、动画、环境音和交互音效 | `game/archive/`、`game/works.json` | 已找回并随完整源工程上传 |

## 当前结论

GitHub 之前的分卷归档确实存在截断问题。现在完整源工程已经作为 Release 资产保存，不能再把旧版实际交付内容只当作方案记录。

“已找回并上传”表示原文件已经在完整源工程中核实。黑猫、阳台门、花灯、水面花灯、过桥列车和站台人物的最终运行状态，仍需用 Godot 4.8 打开该完整源工程逐项复验，不能把文件存在等同于运行验收通过。
