# 《纸潮》项目资源总索引

更新时间：2026-12-25

## 1. 当前最终版本

- 手机试玩入口：current.html
- 最终整合内容：paper-tide-complete.html
- 版本规则：current 只指向最终整合版。

## 2. 主项目内容

- 书房、回廊、阳台/窗外、夜车侧室、作品空间：paper-tide-complete.html
- 主项目状态：PAPER_TIDE_PROJECT_STATUS.md
- 主项目恢复分卷：paper-tide-complete-parts/

## 3. 夜车历史版本

- full-night-train.html + night-train-parts/：旧版
- full-night-train-v2.html + night-train-v2-parts/：独立 v2 参考
- night-train-demo.html：独立小样
- night-train.html：历史壳
- 这些文件只用于回档和研究，不作为当前主入口。

## 4. 恢复资料

- recovery/：音频、阳台光影、音乐动画、语记和其他恢复清单
- recovery/rain-season/：雨季相关源文件
- release/：Godot 4.8 分卷和恢复包

## 5. 文档和证据

- PAPER_TIDE_VERSION_MANIFEST.md：版本规则
- PAPER_TIDE_PROJECT_STATUS.md：项目状态
- GODOT_4_8_MIGRATION_REPORT.md：迁移记录
- GODOT_4_8_VERIFICATION.md：验证记录
- recovery/ 下的 SHA-256 清单：资源完整性证据

## 6. 独立项目

- erhai-backup/：洱海项目，独立保存，未完成前不接入《纸潮》。

## 7. 管理规则

1. 最终版本优先，旧版本只回档。
2. 不同版本不混用 Loader、分卷、音频或素材。
3. 新版本必须进入独立目录并通过验证后才能成为 current。
4. 每次归档必须有版本号、提交记录、文件清单和校验值。
5. 不删除旧版，只改变主入口指向，保证可回退。