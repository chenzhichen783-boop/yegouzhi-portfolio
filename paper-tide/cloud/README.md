# 《纸潮》Cloud 工作区

## 安装

```bash
bash paper-tide/cloud/install.sh /workspace
```

脚本从 GitHub Release 下载完整工程并校验 SHA-256，然后解压到：

`/workspace/paper-tide-godot`

## 启动与验证

```bash
bash paper-tide/cloud/start.sh /workspace
```

工作目录应设置为：

`/workspace/paper-tide-godot`

Godot 工程入口：

`/workspace/paper-tide-godot/game/project.godot`

Cloud 环境需要预装 Godot 4.8，或把 `GODOT_BIN` 指向 Godot 4.8 可执行文件。
