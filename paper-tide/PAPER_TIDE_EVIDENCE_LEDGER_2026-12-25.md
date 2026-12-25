# 《纸潮》五项追溯与专项运行证据台账

核对日期：2026-12-26

## 结论

源文件、资源和历史演示已经在 GitHub 主分支、Release 或完整 Godot 源包中。本次继续补做了可执行的专项运行核对，并把“画面已看到”“功能已触发”“环境阻塞”分开记录。

## 五项专项结果

| 项目 | 实际画面/操作 | 结果 | 证据 |
|---|---|---|---|
| 黑猫互动 | 在《纸潮·月光涨潮与夜车侧室》页面进入夜车室后点击书上黑色猫形交互物，画面展开为带眼睛和尾巴的黑猫，随后仍保持猫画面。 | **通过，网页演示已实机触发**。当前 Godot 4.8 自动化脚本仍没有专门断言。 | [主空间演示](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/demos/%E7%BA%B8%E6%BD%AE-%E6%9C%88%E5%85%89%E6%B6%A8%E6%BD%AE%E4%B8%8E%E5%A4%9C%E8%BD%A6%E4%BE%A7%E5%AE%A4.html) |
| 天气切换 | 初始书房画面点击“月光涨潮”，按钮变为“收起月光”，画面从暖色夕照切换到蓝色月下水面状态。再次进入路线后按钮显示“收起月光”。 | **通过，网页演示已实机触发**。 | [主空间演示](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/demos/%E7%BA%B8%E6%BD%AE-%E6%9C%88%E5%85%89%E6%B6%A8%E6%BD%AE%E4%B8%8E%E5%A4%9C%E8%BD%A6%E4%BE%A7%E5%AE%A4.html) |
| 窗外过桥列车 | Godot 入口页面显示“西窗外，慢车经过石桥”，夜车路线进入车窗场景，真实画面显示雨滴、窗景、列车阅读界面。 | **夜车窗景通过**。本次没有捕捉到“列车经过桥面”这一具体时间点，不能写成过桥镜头专项通过。 | [夜车完整版](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/full-night-train-v2.html) |
| 站台抬手人物 | 尝试从夜车入口返回站台。当前浏览器加载的 Godot Web 画布提示缺少 WebGL2，未得到可用的站台运行画面或抬手动作画面。 | **未通过专项实机验证，原因是环境阻塞**。不是文件缺失结论。 | [Godot 完整 Release](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/tag/paper-tide-godot-4.8-night-train-media-v1) |
| 阳台门、阳台光影、花灯、水面花灯 | 主空间画面已看到室内外光影、悬挂灯、月下水面和水中游动物。阳台门开启这一动作未得到独立画面证据。 | **光影、水面和灯光画面通过**。阳台门开启专项仍未通过。 | [主空间演示](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/demos/%E7%BA%B8%E6%BD%AA-%E6%9C%88%E5%85%89%E6%B6%A8%E6%BD%AE%E4%B8%8E%E5%A4%9C%E8%BD%A6%E4%BE%A7%E5%AE%A4.html) |

## 本轮实际运行证据

- 黑猫画面已出现并保持。
- 天气按钮已从“月光涨潮”切换为“收起月光”。
- 夜车车窗画面已出现雨滴、车窗和夜景。
- 月下水面、鱼和室内悬挂灯画面已出现。
- Godot Web 页面实际报错：缺少 WebGL2，因此不能把站台抬手动作写成通过。
- 本轮没有找到新的可安全补传源文件。

## 自动化基础测试

Godot 4.8 下原有结果保持不变：

- `check_routes.gd` 退出码 `0`
- `check_full.gd` 退出码 `0`
- `972 poetry frames`
- `12 films`
- `18 cues`
- `14 texts`
- `3 leaves`
- `Failures: 0`

这些测试证明主路线和内容系统通过，不能替代站台抬手、阳台门和过桥时间点的独立画面证据。

## 当前待补

1. 在具备 WebGL2 的真实浏览器或 Godot 4.8 本地窗口中复验站台抬手。
2. 捕捉列车经过桥面的明确时间点。
3. 捕捉阳台门实际开启、返回和重复进入。
4. 将上述三项截图或视频作为文件上传到 GitHub 后，再把状态改为最终通过。
