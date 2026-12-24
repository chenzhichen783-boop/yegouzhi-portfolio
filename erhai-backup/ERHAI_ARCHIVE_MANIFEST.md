# 洱海工程归档清单

## 已完成场景基线
- `Erhai-Aftershore.zip`: 58,092,151 bytes; SHA-256 `7667c2b4b05e87beafb5085d48ab6156eb0bba44081b2455b61565277acbbf13`; 分片恢复说明见 `erhai-backup/manifest.md`。
- `Erhai-Aftershore-Godot4.8.zip`: 43,752,844 bytes; SHA-256 `45ce2e81063ff075f87f9503cb03470ec7555bc283f9b782c5ca42479fd7a7cc`。
- `erhai-visual-patch-v0.1.zip`: 83,311,269 bytes; SHA-256 `2b6db4651307f94baa64d703257de4d95b7302d196fc587d926e789539a38fda`。

这两个大包也按 base64 分片保存：
- `erhai-backup/archives/Erhai-Aftershore-Godot4.8.zip.b64.part-*`
- `erhai-backup/archives/erhai-visual-patch-v0.1.zip.b64.part-*`

恢复方式：`cat <分片通配符> | base64 -d > 原文件.zip`，再用上面的 SHA-256 校验。

## 优化与测试资料
迁移报告、路线测试日志、洱海风格规范、场景对比图、参考图、人物动作包、公交站 Toon 验证包、世界包 v0.1/v0.2、代理姿态包均位于 `erhai-backup/` 下。

说明：这是在现有 GitHub 仓库中新增的备份目录，不覆盖《纸潮》原有内容。
