# 《纸潮》五项追溯与专项运行证据台账

核对日期：2026-12-26

## 项目边界

本台账只记录明确属于《纸潮》的内容。

《随便看看》是另一个个人网站/作品集项目。其 PDF、审美笔记、通用空间、六个网页作品和五个 GitHub 项目不计入本台账。当前仓库中同名或相似内容，必须先完成项目归属核对，不能直接并入《纸潮》。

## 五项专项结果

| 项目 | 实际画面/操作 | 结果 | 证据 |
|---|---|---|---|
| 黑猫互动 | 在《纸潮·月光涨潮与夜车侧室》页面进入夜车室后点击书上黑色猫形交互物，画面展开为带眼睛和尾巴的黑猫。 | **网页演示已实机触发**。当前 Godot 4.8 没有黑猫专门自动断言。 | [主空间演示](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/demos/%E7%BA%B8%E6%BD%AE-%E6%9C%88%E5%85%89%E6%B6%A8%E6%BD%AE%E4%B8%8E%E5%A4%9C%E8%BD%A6%E4%BE%A7%E5%AE%A4.html) |
| 天气切换 | 点击“月光涨潮”，按钮变为“收起月光”，画面从暖色夕照切换到蓝色月下水面。 | **网页演示已实机触发**。 | [主空间演示](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/demos/%E7%BA%B8%E6%BD%AE-%E6%9C%88%E5%85%89%E6%B6%A8%E6%BD%AE%E4%B8%8E%E5%A4%9C%E8%BD%A6%E4%BE%A7%E5%AE%A4.html) |
| 窗外过桥列车 | 夜车路线进入车窗场景，真实画面显示雨滴、窗景和列车阅读界面。 | **夜车窗景通过**。列车经过桥面的具体时间点尚未捕捉。 | [夜车完整版](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/full-night-train-v2.html) |
| 站台抬手人物 | 当前浏览器加载 Godot Web 画布提示缺少 WebGL2，未得到站台运行画面。 | **未完成专项实机验证**。不是文件缺失结论。 | [Godot 完整 Release](https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/tag/paper-tide-godot-4.8-night-train-media-v1) |
| 阳台门、阳台光影、花灯、水面花灯 | 主空间画面已看到室内外光影、悬挂灯、月下水面和水中游动物。阳台门开启动作没有独立画面证据。 | **光影、水面和灯光画面已看到**。阳台门和过门动画仍未验收。 | [主空间演示](https://chenzhichen783-boop.github.io/yegouzhi-portfolio/paper-tide/demos/%E7%BA%B8%E6%BD%AE-%E6%9C%88%E5%85%89%E6%B6%A8%E6%BD%AE%E4%B8%8E%E5%A4%9C%E8%BD%A6%E4%BE%A7%E5%AE%A4.html) |

## 书房细项补充

旧 Codex 记录、Library 截图 6711、6712、6713 和《纸潮》HTML 记录还明确提到：

- 抽屉可以打开
- 抽屉里有纸页、纸色和车票
- 夜晚的鱼会出现并可点击
- 黑猫有动作反馈
- 纸鹤可以触碰并带回月光
- 手稿可以打开、翻页和保留书签
- 可以拖动月亮
- 可以擦开玻璃雾气
- 书架之间有门
- 阳台增加了门和过门动画
- 花灯上有来信记录
- 水面反光会爬上书架和天花板
- 桌腿有扭曲倒影
- 吊灯在水面形成碎金色光影

这些条目已纳入《纸潮》内容盘点，但其中没有独立原文件或运行证据的，仍标为待核对。

## 自动化基础测试

- `check_routes.gd` 退出码 `0`
- `check_full.gd` 退出码 `0`
- `972 poetry frames`
- `12 films`
- `18 cues`
- `14 texts`
- `3 leaves`
- `Failures: 0`

基础测试不能替代五项视觉细节的独立验收。

## 边界规则

- 《随便看看》不计入《纸潮》。
- 同一仓库不代表同一项目。
- 同一作品名不代表同一版本。
- 同一资源文件不代表已经接入《纸潮》主路线。
- 未完成项目归属核对前，不把雨季、通用探索空间或其他作品集内容写入《纸潮》最终清单。

## 当前 Release 与网页历史证据的分层校正

本台账中的“网页演示已实机触发”指旧版网页/HTML演示，不等于当前 Godot 4.8 Release 已迁入。当前 Godot Release 的自动化基线通过，但以下项目仍未找到独立 Godot 对象或断言：

- 黑猫动作反馈
- 夜鱼点击反馈
- 阳台门推门/过门动画
- 花灯/水面花灯上的来信

这四项保留网页历史证据，状态写为“历史网页已证实，当前 Release 未证实”，不写成最终 Godot 完成项。
