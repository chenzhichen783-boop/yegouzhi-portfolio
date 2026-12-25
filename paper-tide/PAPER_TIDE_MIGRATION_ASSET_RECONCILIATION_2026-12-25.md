# 《纸潮》迁移资产五组核对结果

更新：2026-12-25  
范围：只登记资产与证据，不修改《纸潮》正式工程。  
边界：旧工程、Godot 4.8 工程、试玩 HTML、媒体和报告分开管理。

## 状态定义

- **已定位**：找到文件或明确历史记录。
- **待解包核验**：文件已找到，但尚未解压逐项检查。
- **报告证据**：只能证明报告存在，不能证明工程运行或实机通过。
- **仅视觉检查**：图片或视频可用于视觉判断，不能替代工程验收。
- **疑似包含实际操作**：仅按文件名/用途初判，尚未逐条观看。
- **未定位**：本轮没有找到；不推断不存在。

## 第一组：迁移前旧工程

| 文件/记录 | 路径 | 版本/时间 | 来源 | 用途 | 状态 |
|---|---|---|---|---|---|
| paper-tide-mvp.zip | Library `/paper-tide-mvp.zip`，library_file_id `libfile_fde3_f-5210a69825f08191a69f87def9cc09ee_3f39087a15ec8191a22b614a9f50089c` | 28,204,729 bytes；2026-12-24 | Library | 旧/早期工程候选 | 已定位，待解包核对 |
| 纸潮.html | Library `/纸潮项目/01-入口与书房/纸潮.html` | 795,193 bytes；2026-12-20 | 历史第一版归档 | 第一版原始试玩 HTML | 已定位，旧试玩，非 Godot 工程 |
| 纸潮-竖屏.mp4 | 历史对话《主动推进项目工作》 | 历史第一版 | 对话交付记录 | 第一版演示证据 | 已记录；媒体另列，不能代替源码 |
| 第一版完整 Godot 源码 | 未找到可确认的完整压缩包或目录 | — | 历史记录称“源码和原始文件完全一致” | 迁移前主工程 | 未定位；不能推断不存在 |
| yegouzhi-fused-direct-preview.html | Library 根目录 | 24,296 bytes；2026-12-17 | Library | 历史网页试玩 | 已定位，非旧 Godot 工程 |

排除：`formal-godot48-migration-v0.1.zip`、`Erhai-Aftershore-Godot4.8.zip`属于4.8/洱海候选，不归旧工程。

## 第二组：Godot 4.8 工程

| 文件/记录 | 路径/提交 | 版本/时间 | 来源 | 用途 | 状态 |
|---|---|---|---|---|---|
| paper-tide-godot-4.8-complete.zip | GitHub `paper-tide/release/paper-tide-godot-4.8-complete.zip`；提交 `3e6fe37a32597a33afb4611f8af7987fe9d70d7f` | Godot 4.8归档 | GitHub | 4.8完整主 ZIP 候选 | 已定位，未解压核验 |
| paper-tide-godot-4.8-source-complete.zip | Release 下载链接：https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/download/paper-tide-godot-4.8-night-train-media-v1/paper-tide-godot-4.8-source-complete.zip | 418MB；SHA-256前缀 `c5e587f...` | Codex迁移/整合归档 | 可恢复源工程 | 已上传；需逐项 Godot 实机复验 |
| paper-tide/web/mobile.html | GitHub提交 `2322a00b7e7e8e2dd18e8348cfd5b60ddaf7d9ba` | Godot 4.8 Web导出 | GitHub | 手机试玩 Web 导出 | 已定位；不是源码工程 |
| Web分片 | `paper-tide/web/smallchunks/index.pck.part000-259`、`wasmchunks/index.wasm.part000-061` | 260份PCK、62份WASM | GitHub | Web导出依赖 | 已定位；不是源码工程 |
| formal-godot48-migration-v0.1.zip | Library `/formal-godot48-migration-v0.1.zip` | 43,763,978 bytes；2026-12-24 | Library | 4.8迁移候选 | 已定位，待解包核验 |
| Erhai-Aftershore-Godot4.8.zip | GitHub `erhai-backup/archives/Erhai-Aftershore-Godot4.8.zip.b64.part-001...084` | 总包SHA-256 `45ce2e81063ff075f87f9503cb03470ec7555bc283f9b782c5ca42479fd7a7cc` | GitHub | 洱海独立工程 | 已定位；排除出《纸潮》主工程 |

4.8分卷提交链已发现：`100e415...`、`05e69...`、`685e...`、`f070...`、`8ab...`、`1014...`、`320...`、`ff218...`、`e4ad...`、`bc94...`、`129...`、`0f350...`、`21d...`。这些先记为归档分卷，未解包不报完整。

## 第三组：Codex制作与修改文件

### 工程文件

以下均来自 Codex 整合/迁移工程，分类为“迁移修改/工程文件”，代码存在不能代替验收：

`game/ride.tscn`、`game/room.gd`、`game/travel.gd`、`game/maps/bike.bin`、`game/maps/boat.bin`、`game/tunnel.gd`、`game/station.gd`、`game/coach.gd`、`game/rain.gd`、`game/rain/data.json`、`game/archive/`、`game/works.json`、`game/plates/lines.json`、`game/library.gd`、`game/memory.gd`。

### Codex归档与映射

| 文件 | 来源/用途 | 分类 | 状态 |
|---|---|---|---|
| paper-tide-godot-4.8-source-complete.zip | Codex迁移/整合归档；完整源工程候选 | 迁移修改/完整源工程 | 已上传，待逐项复验 |
| RECOVERED_SOURCE_INDEX_2026-12-25.md | https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/RECOVERED_SOURCE_INDEX_2026-12-25.md | 恢复索引 | 已定位，索引证据 |
| FINAL_ADDITION_MAPPING.md | https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/FINAL_ADDITION_MAPPING.md | 新增内容映射 | 已定位，映射证据 |
| PAPER_TIDE_EVIDENCE_LEDGER_2026-12-25.md | https://github.com/chenzhichen783-boop/yegouzhi-portfolio/blob/main/paper-tide/PAPER_TIDE_EVIDENCE_LEDGER_2026-12-25.md | 测试/验收记录 | 已定位；网页演示不等于Godot4.8验收 |
| GODOT_4_8_UPGRADE_GATE.md | Library | 迁移门槛/验收规则 | 已定位，报告/规则 |
| GODOT_4_8替代方案报告.md | Library | 迁移替代路线 | 已定位，报告证据 |
| PAPER_TIDE_PROJECT_STATUS.md | Library | 项目状态报告 | 已定位，报告证据 |
| AI游戏开发管理系统.md | Library | AI流程文档 | 已定位，流程文档 |
| AI管理层监督协议.md | Library | 监督协议 | 已定位，流程文档 |
| TASK_DISPATCH_AND_EVIDENCE_2026-12-24.md | Library | 派工与证据规则 | 已定位，流程文档 |
| FOUNDATION_VALIDATION_REPORT.md | Library | 验证报告 | 已定位，报告证据 |
| validation-hour-v0.1.md | Library | 验证报告 | 已定位，报告证据 |

未发现单独命名为《纸潮》的 Codex 原始 MP4；洱海、Ride、Silk 视频已排除。

## 第四组：演示视频、截图和录屏

统一来源：ChatGPT Library 原上传/归档；创建时间集中在2026-12-20至2026-12-22。所有视频均未逐条播放核验，图片均只能做视觉检查。

### 34个视频

路径简写：下列“同目录”均指 `/纸潮项目/05-宣传与实机视频/`。

| # | 文件 | 大小 | 初步用途/分类 | 状态 |
|---:|---|---:|---|---|
| 1 | 纸潮-实机演示.mp4 | 6.18MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 2 | 纸潮-地图漫游.mp4 | 7.82MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 3 | 纸潮-粗线版实机.mp4 | 9.21MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 4 | 纸潮-西窗到夜车.mp4 | 8.66MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 5 | 纸潮-进站与登车.mp4 | 7.10MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 6 | 纸潮-一本可以走进去的诗集-58秒竖屏预告-纯音效.mp4 | 36.35MB | 竖屏预告 | 疑似操作，待观看 |
| 7 | 纸潮-走进一首诗-竖屏宣传片-纯音效.mp4 | 22.13MB | 竖屏宣传片 | 疑似操作，待观看 |
| 8 | 纸潮-试玩宣传片.mp4 | 4.56MB | 试玩宣传 | 疑似操作，待观看 |
| 9 | 纸潮-沼泽-配乐与动态音效试混.mp4 | 45.59MB | 视觉/声音试混 | 宣传/动画演示 |
| 10 | 纸潮-碑.mp4 | 19.85MB | 视觉/动画 | 宣传/动画演示 |
| 11 | 纸潮-六篇动画.mp4 | 20.24MB | 视觉/动画 | 宣传/动画演示 |
| 12 | 纸潮-沿途五处.mp4 | 9.73MB | 视觉/动画/路线 | 待观看判定 |
| 13 | 纸潮-船过桥下.mp4 | 7.98MB | 视觉/动画/路线 | 待观看判定 |
| 14 | 纸潮·从书房到湖岸.mp4 | 17.94MB | 视觉/路线 | 待观看判定 |
| 15 | 纸潮-桌上摘句.mp4 | 22.18MB | 交互/展示 | 待观看判定 |
| 16 | 纸潮-西窗四册.mp4 | 28.54MB | 交互/展示 | 待观看判定 |
| 17 | 纸潮-分镜04.mp4 | 19.43MB | 分镜/动画 | 宣传/动画演示 |
| 18 | 纸潮-分镜03.mp4 | 13.05MB | 分镜/动画 | 宣传/动画演示 |
| 19 | 纸潮-分镜02.mp4 | 15.26MB | 分镜/动画 | 宣传/动画演示 |
| 20 | 纸潮-分镜01.mp4 | 28.60MB | 分镜/动画 | 宣传/动画演示 |
| 21 | 纸潮-湖岸与月光涨潮-手机版.mp4 | 3.24MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 22 | 纸潮-湖岸与月光涨潮.mp4 | 16.13MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 23 | 纸潮-加粗轮廓竖屏走动.mp4 | 22.80MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 24 | 纸潮-行走中的轮廓.mp4 | 29.32MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 25 | 纸潮-从月光到夜车.mp4 | 24.72MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 26 | 纸潮-夜车-竖屏.mp4 | 19.84MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 27 | 纸潮-地球的皇冠.mp4 | 13.18MB | 视觉/动画/宣传 | 待观看判定 |
| 28 | 纸潮Ⅲ-月光涨潮.mp4 | 8.38MB | 视觉/动画/宣传 | 待观看判定 |
| 29 | 纸潮Ⅱ-带回一弯月亮.mp4 | 5.54MB | 视觉/动画/宣传 | 待观看判定 |
| 30 | 纸潮Ⅱ-纸廊尽头.mp4 | 5.51MB | 视觉/动画/宣传 | 待观看判定 |
| 31 | 纸潮Ⅱ-桌面试玩.mp4 | 18.77MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 32 | 纸潮Ⅱ-竖屏试玩.mp4 | 14.57MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 33 | 纸潮-竖屏.mp4 | 10.11MB | 工程/路线演示 | 疑似实际操作，待观看 |
| 34 | 纸潮-桌面.mp4 | 16.30MB | 工程/路线演示 | 疑似实际操作，待观看 |

### 17张图片

路径简写：除第17项外均为 `/纸潮项目/06-视觉资产与实验/`。全部状态为“仅视觉检查/未逐张核验”。

纸潮-描边对照.jpg（1.32MB）；月光涨潮与纸鹤.png（0.59MB）；拱窗书桌.png（0.60MB）；湖岸暮色.png（0.50MB）；加粗轮廓月光涨潮.png（0.67MB）；加粗轮廓回廊.png（0.56MB）；加粗轮廓书房.png（0.64MB）；桌椅勾线前后.png（0.99MB）；椅背与桌沿对照.jpg（0.35MB）；夜车侧室暮色.png（0.68MB）；月下纸鱼.png（0.63MB）；藏书回廊.png（0.52MB）；书房细轮廓.png（0.61MB）；从总集到窗边.jpg（0.76MB）；主室与侧室对照.jpg（1.24MB）；夜车-同机位.jpg（0.89MB）；纸潮Ⅲ-藏书票.png（1.56MB，根目录）。

## 第五组：交接文档、迁移报告和验收记录

| 文件 | 路径/提交 | 用途 | 状态 |
|---|---|---|---|
| 纸潮_迁移与资产核对清单_交豆特.md | 未定位 | 用户指定的五组任务清单 | 未定位；不推断不存在 |
| 纸潮-验收说明.pdf | Library `/纸潮项目/00-索引与原文/纸潮-验收说明.pdf` | 验收说明 | 已定位；仅报告证据 |
| 纸潮-首轮试玩与后续交接单.txt | Library `/纸潮项目/00-索引与原文/纸潮-首轮试玩与后续交接单.txt` | 试玩与后续交接 | 已定位；交接文档 |
| 给豆塔的AI游戏开发管理系统交接说明.txt | Library `/给豆塔的AI游戏开发管理系统交接说明.txt` | AI/项目交接 | 已定位；交接文档 |
| 纸潮-地图迁移Godot工程.zip | Library `/纸潮项目/04-工程与可运行包/纸潮-地图迁移Godot工程.zip` | 迁移工程包 | 已定位；未解压核验 |
| PAPER_TIDE_PROJECT_STATUS.md | Library `/PAPER_TIDE_PROJECT_STATUS.md` | 主工程状态报告 | 已定位；报告证据 |
| TASK_DISPATCH_AND_EVIDENCE_2026-12-24.md | Library | 派工与证据规则 | 已定位；报告/规则 |
| GODOT_4_8_UPGRADE_GATE.md | Library | Godot 4.8升级门槛 | 已定位；门禁报告 |
| GODOT_4_8替代方案报告.md | Library | 迁移替代路线 | 已定位；报告证据 |
| FOUNDATION_VALIDATION_REPORT.md | Library | 基础验证报告 | 已定位；报告证据 |
| Checks.txt / Checks(1).txt | Library | 检查记录 | 已定位；报告/脚本证据 |
| ROUTE_STUDY_TO_DALI_STATION.md | Library | 书房到大理站路线研究 | 已定位；路线研究，不等于实机通过 |
| MIGRATION_4_8_REPORT.md | GitHub提交 `1631d2c3c65654c12665815807e126eff94773b7` | 迁移报告 | 路径存在但内容是 `cat: MIGRATION_4_8_REPORT.md: No such file or directory`，无效占位，不算报告或PASS |

## 五组核对结论

1. 4.8源工程和 Web 导出已定位，但主 ZIP 尚未逐项解压核验。
2. 迁移前完整 Godot 旧工程仍未定位；`paper-tide-mvp.zip`只是最明确的旧/早期候选。
3. Codex制作/迁移文件、映射文档和证据台账已定位；不能把代码、报告或网页演示当作实机验收。
4. 34个视频和17张图片已定位；视频尚未逐条播放，图片只能做视觉检查。
5. 用户指定的原始清单文件未定位；不推断不存在。
6. 本轮没有修改《纸潮》正式工程。
