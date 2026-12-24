# 纸潮 Godot 4.8 视觉回归最终报告

日期 2026-12-24

## 结果

40 个固定机位已在 Godot 4.8 下全部渲染并通过原有视觉阈值。

- 渲染环境为 Xorg dummy display 与 Mesa llvmpipe
- Godot 版本为 4.8.stable.official.6b1d9928d
- 40/40 机位 PASS
- 基准图没有替换
- 视觉比较阈值没有降低

## 修复

首次回归只有 tunnel 机位失败。Godot 4.8 下隧道摩托的深色外轮廓线量略低于基准，线量比为 0.916，低于 0.92 的下限。

已将 game/tunnel.gd 中隧道场景的多边形外轮廓宽度从 2.7 调整为 3.0。调整后 tunnel 机位结果如下：

- 色差 1.11
- 强差异 1.37%
- 线量比 0.923
- 轮廓差 7.89

四项均在原有阈值内。

## 其他验证

- check_routes.gd 通过
- check_full.gd 通过
- 972 poetry frames
- 12 films, 18 cues, 14 texts, 3 leaves
- Failures: 0

## 复现方式

在有 Xorg dummy display 的 Linux 环境中运行：

```bash
Xorg :99 -config xorg-dummy.conf -noreset -nolisten local -listen tcp -ac
DISPLAY=localhost:99 GODOT=/opt/godot/4.8/Godot_v4.8-stable_linux.x86_64 python3 style/check.py
```

本次没有使用出错画面重建基准，也没有改动任何 reference 图片。
