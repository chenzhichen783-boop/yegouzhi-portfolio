# 洱海 Aftershore：Godot 4.8 隔离迁移报告

日期：2026-12-24

## 变更边界

- 来源：`original/Erhai-Aftershore/Aftershore/project`
- 目标：Godot 4.8 stable Compatibility 分支
- 原工程未修改，保留在 `original/`
- 当前只迁移项目与资源，不把实验性功能混入正式线

## 实际验证

```bash
HOME=/tmp XDG_CONFIG_HOME=/tmp/.config XDG_CACHE_HOME=/tmp/.cache XDG_DATA_HOME=/tmp/.local/share \
  godot --headless --path Aftershore/project -- --route-test
```

结果：`ROUTES COMPLETE`

覆盖：主场景加载、机位切换、杨柳树荫与亲水栈道两条路线、暂停/继续、收尾机位。

## 仍未宣称通过

- 真实窗口下的山、水、天空、描边和体积雾视觉验收
- 双人骑行人体工程与握把接触
- Android 真机帧率、触控、内存和启动
- 旧存档迁移

这些必须各自有独立证据，不能由 headless 路线通过替代。
