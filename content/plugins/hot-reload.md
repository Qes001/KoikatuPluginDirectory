---
title: "HotReload"
subtitle: "Koikatu / KKS zipmod 热重载插件"
date: 2026-01-01
updated: 2026-12-16
categories: ["utility"]
tags: ["BepInEx", "热重载", "zipmod", "KK", "KKS"]
icon: "🔥"
version: "1.5.0"
latestVersion: "v1.5.0"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/HotReload/releases"
source: "https://github.com/Qes001/HotReload"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "HotReload-Madevil.zip"
    label: "KK · Madevil / 经典 BepisPlugins"
    url: "https://github.com/Qes001/HotReload/releases/download/v1.5.0/HotReload-Madevil.zip"
  - name: "HotReload-RX22.zip"
    label: "KK · HF Patch / RX22"
    url: "https://github.com/Qes001/HotReload/releases/download/v1.5.0/HotReload-RX22.zip"
  - name: "HotReload-KKS.zip"
    label: "KKS · Sideloader 19.6 / 20.0"
    url: "https://github.com/Qes001/HotReload/releases/download/v1.5.0/HotReload-KKS.zip"
highlights:
  - "替换 zipmod 的 unity3d 后无需重启游戏"
  - "自动刷新场上角色的衣服、饰品与头发"
  - "支持 guid 搜索、快捷键、HTTP 接口与 KKS"
summary: "Koikatu / KKS zipmod 热重载插件。覆盖 unity3d 后即可重载，自动刷新角色部件，支持 guid 搜索、快捷键和本机 HTTP 接口。"
---

## 简介

HotReload 可以在游戏运行中释放并重载 zipmod 的 `.unity3d` 文件，不需要重启游戏。覆盖新的 bundle 后，插件会重新注册资源并刷新场上角色的衣服、饰品或头发。

{{< img "images/hot-reload/window.png" "HotReload 主窗口" >}}

## 支持环境

| 附件 | 适用环境 |
| --- | --- |
| `HotReload-Madevil.zip` | Koikatu · Madevil / 经典 BepisPlugins（Sideloader 18.x） |
| `HotReload-RX22.zip` | Koikatu · HF Patch / RX22（Sideloader 20.x） |
| `HotReload-KKS.zip` | Koikatsu Sunshine · Sideloader 19.6 / 20.0 |

> KK 与 KKS 使用不同的 payload，不能混用。请根据当前游戏环境选择对应附件。

## 安装

1. 下载适合当前环境的 zip。
2. 解压到游戏根目录，覆盖以下两个文件：

```text
BepInEx/plugins/HotReload.Boot.dll
BepInEx/hotreload/HotReload.Payload.dll
```

3. 启动游戏，按 `Ctrl + F7` 打开 HotReload 窗口。

游戏运行中也可以直接覆盖 payload，壳会自动重读；按 `Ctrl + F10` 可强制重载。

## 使用

1. 在“内容包”中填写 guid，多个 guid 可用空格或逗号分隔。
2. 不确定 guid 时，可点右侧“搜”，按 guid 或 zipmod 文件名搜索。
3. 点“释放”，把新的 `xxx.unity3d` 覆盖进 zipmod，再点“重载”。
4. 角色部件会自动重建，无需重新读取角色卡。

{{< img "images/hot-reload/window2.png" "guid / zipmod 文件名搜索" >}}

插件还支持自定义快捷键、启动后新增 zipmod 的检索、表格 / manifest 刷新，以及本机 HTTP 接口。

## HTTP 接口

v1.3.0 起提供本机接口，默认关闭。可在设置窗口开启，监听 `127.0.0.1:8712`，并通过 `BepInEx/hotreload/api.txt` 修改端口或设置 token。

- `/status`：查看版本、桥接状态与已释放包
- `/release?guid=a,b`：释放指定 guid
- `/reload`：重载已释放的包
- `/rescan`：检索启动后新增的 zipmod
- `/log`：读取最近日志

## 更新记录

### v1.5.0

- 新增窗口、设置、搜索与日志的中英文切换。
- 增加 XUnity.AutoTranslator 防二次翻译前缀。
- 修正英文模式下列宽、按钮宽度与底部按钮截断。
