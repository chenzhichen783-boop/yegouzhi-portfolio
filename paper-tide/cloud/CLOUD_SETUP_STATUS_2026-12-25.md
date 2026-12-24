# 《纸潮》Cloud 工作区与完整归档状态

日期：2026-12-25

## 完整工程归档

GitHub Release：

https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/tag/paper-tide-godot-4.8-night-train-media-v1

完整工程资产：

- 文件：`paper-tide-godot-4.8-complete.tar.gz`
- 大小：406,290,474 bytes
- SHA-256：`8c3ecae0c532be3d3aae92ce484d04828ba5f744be3ad1786025a78935acf04c`
- 状态：uploaded

这个 Release 资产是当前完整工程恢复源。之前 `main` 分支中的旧分卷仍然截断，不能继续使用。

## Cloud 恢复脚本

- `paper-tide/cloud/install.sh`
- `paper-tide/cloud/start.sh`
- `paper-tide/cloud/README.md`

安装脚本会：

1. 下载 Release 完整工程。
2. 校验 SHA-256。
3. 解压并寻找 `game/project.godot`。
4. 创建可写目录 `paper-tide-godot`。

启动脚本会：

1. 检查 Godot 版本。
2. 运行 `check_routes.gd`。
3. 运行 `check_full.gd`。

## Cloud 环境所需设置

- 工作目录：`/workspace/paper-tide-godot`
- 安装脚本：`paper-tide/cloud/install.sh`
- 启动脚本：`paper-tide/cloud/start.sh`
- Godot 工程：`/workspace/paper-tide-godot/game/project.godot`

当前 GitHub 侧已经准备完毕。Cloud 页面本身的工作目录字段仍需要在已登录的 Cloud 设置界面保存，当前连接只能写 GitHub，不能替用户点击 Cloud 设置页的保存按钮。
