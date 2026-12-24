# 纸潮 / Paper Tide

已完成的交互文学资产归档，包含可离线打开的 HTML 试读页面，以及已核验的 Godot 路线状态机原型。

## 目录

- `demos/纸潮-伪装成人类的动物-四首交互试读.html` 四首交互试读
- `demos/纸潮-地球的皇冠-交互试读第二版.html` 《地球的皇冠》交互试读
- `demos/纸潮-四首分镜版.html` 四首分镜版
- `demos/纸潮-月光涨潮与夜车侧室.html` 《月光涨潮》与《夜车》侧室离线版
- `release/paper-tide-route-prototype-v0.1.zip` Godot 路线状态机原型

## Godot 4.8 核验

路线原型已用 Godot 4.8 的证据核验：

- `route_state_machine.log` 记录 `Godot Engine v4.8.stable.official.6b1d9928d`
- 同一日志以 `ROUTE_STATE_MACHINE_PASS` 结束
- `.godot/editor/project_metadata.cfg` 记录 Godot 4.8 稳定版可执行文件路径
- `project.godot` 使用 Godot 4 的项目配置，并设置了 `gl_compatibility` 渲染器
- `main.tscn` 作为主场景，已用 Godot 4.8 无窗口启动并通过状态机测试

这项核验针对压缩包里的路线状态机原型。它不等同于整个视觉项目已经迁移完成，HTML 试读页面是独立的自包含网页资产。

## 使用

HTML 文件可以直接在现代浏览器打开。路线原型解压后使用 Godot 4.8 导入 `project.godot`，直接运行主场景即可触发状态机测试。

这些文件是当前已完成资产的归档版本，后续版本应在独立目录或带版本号的发布包中更新。
