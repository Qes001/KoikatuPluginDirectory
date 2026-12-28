---
title: "ChaAlphaMask"
subtitle: "Koikatu / KKS 角色部件 Alpha 遮罩插件"
date: 2026-01-01
updated: 2026-11-10
categories: ["character"]
tags: ["BepInEx", "Alpha 遮罩", "角色部件", "KK", "KKS"]
icon: "🎭"
version: "1.1.1"
latestVersion: "v1.1.1"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/KoikatuChaAlphaMask/releases"
source: "https://github.com/Qes001/KoikatuChaAlphaMask"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "KK_ChaAlphaMask.dll"
    label: "KK · 中文版"
    url: "https://github.com/Qes001/KoikatuChaAlphaMask/releases/download/v1.1.1/KK_ChaAlphaMask.dll"
  - name: "KK_ChaAlphaMask_EN.dll"
    label: "KK · English"
    url: "https://github.com/Qes001/KoikatuChaAlphaMask/releases/download/v1.1.1/KK_ChaAlphaMask_EN.dll"
  - name: "KKS_ChaAlphaMask.dll"
    label: "KKS · 中文版"
    url: "https://github.com/Qes001/KoikatuChaAlphaMask/releases/download/v1.1.1/KKS_ChaAlphaMask.dll"
  - name: "KKS_ChaAlphaMask_EN.dll"
    label: "KKS · English"
    url: "https://github.com/Qes001/KoikatuChaAlphaMask/releases/download/v1.1.1/KKS_ChaAlphaMask_EN.dll"
highlights:
  - "按服装槽位导入、导出或删除角色卡内遮罩"
  - "无需修改 manifest.xml，遮罩随角色卡 / 服装卡保存"
  - "支持 KK / KKS、中文 / English 与旧数据兼容"
summary: "为 Koikatu / KKS 提供角色部件 Alpha 遮罩。可直接把 PNG 遮罩导入角色卡或服装卡，无需修改 manifest.xml。"
---

## 简介

ChaAlphaMask 用于给角色的服装部件添加身体遮罩，隐藏指定的身体区域。遮罩既可由 zipmod 的 `manifest.xml` 提供，也可以直接在捏人界面把 PNG 导入角色卡或服装卡，不需要修改 XML。

插件支持 Koikatu 与 Koikatsu Sunshine，并提供中文与 English 两套界面。

## 功能

- 捏人界面新增“角色 Alpha 遮罩”窗口，按服装槽位管理遮罩
- 导入、导出、删除卡片内 PNG 遮罩，保存角色卡或服装卡后随卡片走
- 支持各套装的独立遮罩，换场景、H 场景也能正常生效
- 每个服装栏可设置身体遮罩开关，并可把遮罩同步到其它部位
- 支持 zipmod 通过 `manifest.xml` 提供遮罩贴图
- 兼容 Madevil `PlusPack - ChaAlphaMask` 的旧卡片数据
- 与 Material Editor、Clothes Overlay（KCOX）联动

## 安装

1. 安装前置：BepInEx 5、KKAPI / KKSAPI、Material Editor、Overlay Mods（KCOX）、Sideloader 和 ExtensibleSaveFormat。
2. 根据游戏选择对应 DLL：
   - Koikatu：`KK_ChaAlphaMask.dll`
   - Koikatsu Sunshine：`KKS_ChaAlphaMask.dll`
3. 将 DLL 放入游戏目录的 `BepInEx/plugins/`。

> Koikatu 整合包（HF Patch、BetterRepack 等）可能已自带原版 `KK_ChaAlphaMask.dll`。请先备份原文件，再用本插件覆盖同名文件；不要改名并存或把备份留在 `plugins` 目录中，否则会因 GUID 重复导致插件不生效。

## 卡片内遮罩使用

{{< img "images/cha-alpha-mask/mask-window.png" "角色 Alpha 遮罩窗口" >}}

1. 进入捏人界面，在右侧 Control Panel 底部勾选“Alpha 遮罩窗口”，或按 `F5`。
2. 在对应服装槽位点“导入”，选择黑底 + 纯红的遮罩 PNG；推荐尺寸为 `512×512`。
3. 纯红区域表示要隐藏的身体部位，其余区域保持黑色。
4. 植入成功后槽位会显示缩略图；可用“导出”保存 PNG，用“删除”移除遮罩。
5. 保存角色卡或服装卡，遮罩会随卡片保存。

默认导出目录为游戏根目录的 `UserData\Overlays`，配置文件位于 `BepInEx/config/nakay.kk.ChaAlphaMask.cfg`。

### ボディマスク 开关效果

同一件衣服、同一张遮罩，只切换服装栏的 `ボディマスク` 复选框：关闭时遮罩不生效，原本要被遮住的身体部位会露出来；勾选后按遮罩隐藏对应部位。

{{< img "images/cha-alpha-mask/body-mask-off.png" "ボディマスク 关闭" >}}

{{< img "images/cha-alpha-mask/body-mask-on.png" "ボディマスク 开启" >}}

## 更新记录

### v1.1.1

- 修正遮罩缩略图把黑底显示成白底的问题。
- 导出目录默认改为 `UserData\Overlays`。
- 旧配置中的 `UserData\AlphaMask` 会在启动时自动迁移。
- 修正英文版按钮宽度与窗口宽度，避免文本截断。
