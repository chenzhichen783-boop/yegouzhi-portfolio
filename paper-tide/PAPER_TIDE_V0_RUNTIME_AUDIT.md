# 《纸潮》V0整合工程运行核验报告

核验日期：2026-12-25
工程来源：paper-tide-godot-4.8-source-complete.zip
Release：https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/download/paper-tide-godot-4.8-night-train-media-v1/paper-tide-godot-4.8-source-complete.zip
SHA-256：c5e587f3ddfe4f91c5dec2869915b47e5525d3bd3dbf486676b6080a1ffc165b

## 核验结果

- ZIP下载成功，HTTP 200，文件大小437,938,164 bytes。
- 解压后工程目录为game/。
- 包内project.godot可读取。
- config_version=5。
- 主场景：res://ride.tscn。
- Godot 4.8本机版本：4.8.stable.official.6b1d9928d。
- renderer：gl_compatibility，移动端同样使用gl_compatibility。
- 视口：600×1000，canvas_items，expand。
- 解压后文件数：517。
- 首次导入完成，生成436个.imported资源。
- Godot 4.8无窗口编辑器初始化和资源重新导入完成。
- Godot 4.8无窗口运行完成，错误计数为0。

## 当前确认

V0基线工程已确认可被Godot 4.8导入并完成无窗口启动。该结果证明工程结构和资源导入在当前环境通过，不等于所有交互、画面、手机触控和完整主流程已经人工验收。

## 待测试

- 书房、黑猫、天气、车票和夜车交互实际操作；
- 阳台门、光影、花灯和水面效果；
- 站台人物、车窗擦拭和过桥动画；
- 西窗外路线、湖岸路线、栈桥、乌篷船和隧道分支；
- 雨季独立玩法；
- 完整主流程；
- 手机端和Web端真实体验；
- 4.8迁移后视觉回归和输入回归。
## V0交互核验追加结果

测试脚本：V0Audit临时只读脚本，未修改工程。

- 书房初始场景：PASS
- 藏书票面板：PASS
- 车票条目进入藏书票：PASS
- 点击车票进入夜车：PASS
- 夜车车票状态写入：PASS
- 夜车车票面板：PASS
- 进入夜车车厢：PASS
- 关闭车厢返回夜车：PASS
- 从夜车返回书房：PASS
- 书房进入车站：PASS
- Godot 4.8 headless交互状态脚本测试：0项断言失败。

### 阳台与黑猫

- 代码层可确认阳台路线节点存在：travel.gd包含porch位置和“擦开雨窗/下楼”动作；路线状态可进入porch。
- 当前工程文本和场景文件中未找到明确的cat/blackcat/黑猫交互节点或脚本命名。黑猫是否以图像、动画帧或非命名资源存在，不能仅凭本次脚本核验确认。
- 阳台交互仍需图形界面实际点击和视觉核对。
- 本次结果不能把黑猫标记为已实测。

### 限制

此次运行是Godot 4.8无窗口和脚本状态核验，不是手机触控或完整视觉体验。退出时有资源释放警告，未影响本次断言结果，但需要在正式运行中观察。