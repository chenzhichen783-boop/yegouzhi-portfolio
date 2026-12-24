# dot 未完成任务执行与证据登记

日期：2026-12-24
执行基线：Godot 4.8.stable.official.6b1d9928d

## 任务状态

| 任务 | 当前状态 | 真实证据 | 结论 |
|---|---|---|---|
| 4.8 工程隔离导入与启动 | 已完成并验证 | `godot48_erhai_run.log`，出现 `READY meshes=115 ink_surfaces=95 renderer=gl_compatibility`、`CHAPTERS READY 11` | 4.8 副本可启动，未等于整体验收 |
| 双人骑行代理接触 | 已完成并验证 | `proxy_pose_gate.log`，出现 `PROXY_POSE_GATE PASS`，6 项检查为真 | 代理层通过，真实人物仍需整合验证 |
| 公交站 Toon 材质小样 | 已完成并验证 | `bus_stop_toon_gate.log`，出现 `BUS_STOP_TOON_PASS materials=1` | 材质包装通过，真实窗口画面仍需验证 |
| 洱海真实窗口视觉 | 被阻塞 | 当前环境没有可用窗口捕获链，只有 headless 运行证据 | 未完成，不得报通过 |
| 双人骑行真实人物整合 | 未完成 | 只有代理骨架验证，暂无真实人物场景证据 | 未完成 |
| Shader 前后对比 | 未完成 | 已导入和运行逻辑，暂无截图或视频对比 | 未完成 |
| 旧存档迁移 | 未执行 | 没有旧存档样本和迁移日志 | 未完成 |
| Android / Web 导出 | 未执行 | 没有导出包和设备启动日志 | 未完成 |
| 4.8 正式替换 4.4.1 | 未执行 | 4.4.1 仍是冻结回退基线 | 不允许替换 |

## 已执行命令

```bash
HOME=/tmp XDG_DATA_HOME=/tmp/.local/share godot --headless --path current_project/Aftershore/project --quit-after 5
HOME=/tmp XDG_DATA_HOME=/tmp/.local/share godot --headless --path pose_project/erhai-proxy-pose --quit-after 5
HOME=/tmp XDG_DATA_HOME=/tmp/.local/share godot --headless --path bus_project/bus-stop-toon --quit-after 5
```

## 当前真实进度

已建立任务并完成三个可核验的小项。核心项目升级仍处于“隔离副本逻辑和局部探针通过，真实窗口与平台门禁未通过”。

## 下一步只允许做的事

1. 为真实窗口补可用捕获链，保存画面证据。
2. 把代理接触约束接入当前人物场景，保存运行日志和画面。
3. 做 Shader 同机位前后对比。
4. 准备旧存档样本并执行迁移测试。
5. 生成 Android / Web 导出包并保存启动日志。

在这些证据出现前，不得报告“4.8 升级完成”或“项目完成”。
