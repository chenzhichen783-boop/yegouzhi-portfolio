# 《纸潮》资产总表（V0-V3分层初版）

> 本表已确认归档来源，但“文件存在”与“运行验收”分开记录。

## V0：洱海前最终基线

| 资产 | 工程证据 | 当前状态 |
|---|---|---|
| 书房主场景 | game/ride.tscn、game/room.gd | 已归档，待4.8运行复验 |
| 书房移动与拖动视角 | game/room.gd | 已归档，待实测 |
| 黑猫互动 | 书房场景脚本和资源 | 已归档，待实测 |
| 天气切换 | room.gd及天气资源 | 已归档，待实测 |
| 红色车票检票上车 | ride.tscn及夜车流程脚本 | 已归档，待实测 |
| 车窗连续擦拭 | coach.gd及车厢资源 | 已归档，待实测 |
| 窗外过桥列车动画 | coach.gd及影像/动画资源 | 已归档，待实测 |
| 站台人物动画 | station.gd及站点资源 | 已归档，待实测 |
| 阳台门、阳台光影、花灯、水面花灯 | ride.tscn、room.gd及资源 | 已归档，待实测 |
| 西窗外路线 | travel.gd | 已归档，待实测 |
| 自行车沿街/湖岸路线 | travel.gd、maps/bike.bin | 已归档，待实测 |
| 栈桥和乌篷船 | travel.gd、maps/boat.bin | 已归档，待实测 |
| 隧道分支和倒片交互 | tunnel.gd | 已归档，待实测 |
| 雨季独立玩法 | rain.gd、rain/data.json | 已归档，待实测 |
| 音乐、动画、环境音和交互音效 | archive/、works.json | 已归档，待实测 |

## V1：洱海后新增

当前已知候选：Erhai-*、Aftershore-*、Silk-Ride-*、PearlRide-*。具体文件和接入关系待单独映射。

## V2：Godot 4.8迁移

- 完整源工程Release：paper-tide-godot-4.8-source-complete.zip
- SHA-256：c5e587f3ddfe4f91c5dec2869915b47e5525d3bd3dbf486676b6080a1ffc165b
- 4.8路线原型和验证记录已存在
- 完整资产是否全部迁移、运行和平台验收仍待测试

## V3：测试与修复

- 已有迁移报告、测试日志、视觉回归和导出记录
- 尚未完成完整主流程、手机/Web和用户实测闭环
- 后续测试结果必须按资产逐项补入

## 来源与版本关系

- 4.4.1是迁移前基线。
- 9df4351是GitHub中zhichao.html的内容提交，不是完整源工程ZIP的上传提交。
- 完整源工程通过独立Release归档，当前作为V0资产的恢复载体和V2迁移载体登记。
- 文件存在、迁移存在和运行验收不等价。
## V0运行核验更新

- 完整源工程ZIP SHA-256已复核一致：c5e587f3ddfe4f91c5dec2869915b47e5525d3bd3dbf486676b6080a1ffc165b。
- 包内game/project.godot已读取，主场景为res://ride.tscn。
- Godot 4.8.稳定版已完成资源重新导入，生成436个.imported资源。
- Godot 4.8无窗口启动运行错误计数为0。
- V0当前状态：工程结构和资源导入已通过，交互、视觉、手机/Web和完整主流程仍待实测。
- 对应报告：PAPER_TIDE_V0_RUNTIME_AUDIT.md。