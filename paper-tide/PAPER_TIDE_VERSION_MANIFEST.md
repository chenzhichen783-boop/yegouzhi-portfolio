# 《纸潮》版本管理清单

更新时间：2026-12-25

## 主版本

- 当前主入口：paper-tide/current.html
- 实际入口：paper-tide/paper-tide-complete.html
- 主版本依据：最终整合内容优先，书房、回廊、阳台/窗外、夜车侧室、总集和原有作品空间统一从同一入口读取。
- 试玩入口只指向主版本，不指向单独夜车 Demo。

## 夜车版本分层

| 层级 | 文件/目录 | 用途 | 处理 |
|---|---|---|---|
| 主版本 | paper-tide/paper-tide-complete.html | 最终整合试玩入口 | 当前主入口 |
| 旧版参考 | paper-tide/full-night-train.html + night-train-parts/ | 夜车独立旧版 | 归档 |
| 旧版参考 | paper-tide/full-night-train-v2.html + night-train-v2-parts/ | 夜车独立 v2 参考 | 归档，不冒充主版本 |
| 独立小样 | paper-tide/night-train-demo.html | 单独 Demo | 归档 |
| 历史壳 | paper-tide/night-train.html | 历史尝试 | 禁止作为主入口 |

## 规则

1. current.html 只指向 paper-tide-complete.html。
2. 夜车独立版本只做回退和研究，不与主版本混拼。
3. 新版本必须先独立验证，再更新主入口。
4. 主版本、Loader、分卷和素材必须有对应清单与提交记录。
5. 没有完整源码或实机证据的版本，不能命名为最终版。