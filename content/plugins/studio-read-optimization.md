---
title: "Studio Read Optimization"
subtitle: "Koikatu CharaStudio 场景卡读取与显存优化"
date: 2026-01-01
updated: 2026-10-31
categories: ["system"]
tags: ["BepInEx", "CharaStudio", "场景卡", "显存", "性能"]
icon: "⚡"
version: "1.0.1"
latestVersion: "v1.0.1"
games: ["KK"]
author: "Qes"
download: "https://github.com/Qes001/StudioReadOptimization/releases"
source: "https://github.com/Qes001/StudioReadOptimization"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "StudioReadOptimization.dll"
    label: "BepInEx 插件"
    url: "https://github.com/Qes001/StudioReadOptimization/releases/download/v1.0.1/StudioReadOptimization.dll"
highlights:
  - "换场景卡后自动回收无用资源与显存"
  - "复用地图、延迟树刷新并并行预热资源"
  - "输出分段耗时日志，方便定位读取瓶颈"
summary: "Koikatu CharaStudio 插件，用于加速场景卡读取并释放读取后占用的显存，支持安全的自动与手动回收。"
---

## 简介

Studio Read Optimization 用于优化 Koikatu CharaStudio 的场景卡读取流程。它会在换卡、导入或清空场景后回收无用资源，并通过地图复用、树刷新延迟和资源预热减少读取耗时。

插件只作用于 `CharaStudio.exe`，配置文件会在首次运行时自动生成。

## 功能

### 显存回收

- 读取、导入或清空场景卡后自动执行 `UnloadUnusedAssets` 与 GC
- 默认快捷键 `F7` 可手动触发，手动触发时显示释放量
- 空场景或首次打开空卡时不执行回收
- 默认关闭 RenderTexture 释放，避免误伤其它插件的贴图缓存
- 开启 RT 释放时可设置单次上限，并跳过引擎内部、无名或正在使用的 RT

### 读取优化

- 同图换卡时复用地图和光照贴图，避免重复加载
- 建对象期间延迟整树刷新，结束后统一刷新一次
- 地图未变化时复用 vanish 碰撞体
- 后台线程预热当前场景卡需要的 `.unity3d`，只对冷缓存首次读取有效
- `[Load]` 日志输出清场、解析、建对象、地图与收尾等分段耗时

## 安装

1. 下载 `StudioReadOptimization.dll`。
2. 将 DLL 放入游戏目录的 `BepInEx/plugins/`。
3. 启动 CharaStudio，首次运行会生成：

```text
BepInEx/config/com.dafeiyu.studioreadoptimization.cfg
```

## 配置

主要配置项包括：

- `General / Hotkey`：手动回收快捷键，默认 `F7`
- `Auto Flush / Auto Flush After Scene Load`：换卡后自动回收
- `Auto Flush / Auto Flush On Scene Clear`：清空场景后自动回收
- `Auto Flush / Purge Orphan RenderTextures`：RT 释放总开关，默认关闭
- `Load Optimization / Reuse Map`：同图换卡时复用地图
- `Load Optimization / Defer Hierarchy Refresh`：延迟树刷新
- `Load Optimization / Prefetch Asset Bundles`：并行预热资源
- `Compatibility / Disable All Load Hooks`：排错时只保留显存回收

> 如果旧配置中曾开启 RenderTexture 释放，请手动改为 `false`，或删除配置文件让插件按新默认重建。

## 兼容性

- 不拦截 `Resources.UnloadUnusedAssets`
- 只 `Release` 不 `Destroy` RenderTexture，避免破坏其它插件的对象引用
- 已验证可与 `KK_SceneBrowser`、IllusionFixes 和 KKAPI 系列共存
- 若怀疑发生冲突，可开启 `Disable All Load Hooks`，回到仅做显存回收的模式

## 更新记录

### v1.0.1

- RenderTexture 释放默认改为关闭，避免误伤其它插件的贴图缓存。
- 自动回收不再释放 RT，安全模式只执行资源卸载与 GC。
- 新增 `Purge RT Max MB`，限制单次 RT 释放量。
- 新增无名 RT 跳过规则，并记录 RT 释放日志以便排查。
