# 公交站 Toon 验证包恢复说明

源文件：`erhai-bus-stop-toon-proof-v0.1.zip`
源文件大小：2,602,046 bytes
源文件 SHA-256：`dfbf5369a457db1ea72e333b4b720755707fefe4a72720cd2a32d2ab1ff27124`

恢复命令：

```bash
cat erhai-bus-stop-toon-proof-v0.1.zip.b64.part-* | base64 -d > erhai-bus-stop-toon-proof-v0.1.zip
sha256sum erhai-bus-stop-toon-proof-v0.1.zip
```

应得到上面的 SHA-256。原来仓库中的同名 zip 只有 786,445 bytes，已保留作为旧截断文件。新的 17 个 base64 分片是完整备份。
