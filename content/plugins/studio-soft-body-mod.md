---
title: "Studio Soft Body 改版"
subtitle: "Koikatu CharaStudio 软体物理与裙摆插件（单 DLL 版）"
date: 2026-01-01
updated: 2026-12-31
categories: ["studio"]
tags: ["BepInEx", "CharaStudio", "软体物理", "裙摆", "KK", "改版"]
icon: "🫧"
version: "0.4.13-mod"
latestVersion: "v0.4.13-mod"
games: ["KK"]
author: "Qes（基于 yuricorga）"
download: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v0.4.13-mod/KoikatsuStudioSoftBody.dll"
source: "https://github.com/yuricorga/StudioSoftBody"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "KoikatsuStudioSoftBody.dll"
    label: "主插件 · 改版单 DLL"
    url: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v0.4.13-mod/KoikatsuStudioSoftBody.dll"
  - name: "KoikatsuStudioSoftBodyChinese.dll"
    label: "汉化补丁（可选）"
    url: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v0.4.13-mod/KoikatsuStudioSoftBodyChinese.dll"
highlights:
  - "基于 Studio Soft Body 0.4.13 源码重新编译的独立 DLL"
  - "附可选汉化 companion DLL，面板文本改为简体中文"
  - "与原版条目分开收录，安装时与原版二选一"
summary: "Studio Soft Body 0.4.13 改版 DLL 分发，附可选简体中文汉化补丁，与原版条目分开收录。"
---

## 简介

本条目收录的是基于 [yuricorga/StudioSoftBody](https://github.com/yuricorga/StudioSoftBody) 0.4.13 源码重新编译的改版 DLL，只提供插件 DLL，与原版 ZIP 发行包分开收录。功能与原版 0.4.13 一致：为 Koikatu CharaStudio 的角色增加乳房、臀部和大腿软体物理，以及裙子与连衣裙的布料垂落和碰撞效果。

另附可选的汉化 companion 插件 `KoikatsuStudioSoftBodyChinese.dll`（v1.0.1），运行时把 Studio Soft Body 面板的英文文本替换为简体中文，不修改主插件 DLL 与游戏字体。

原版发行包与详细说明见目录中的「Studio Soft Body」条目。

## 与原版的关系

- 改版与原版使用相同的 BepInEx 插件 GUID（`org.codex.koikatsu.studiosoftbody`）及 DLL 文件名，**不能同时安装**，只能二选一。
- 本发行版只包含插件 DLL（主插件及可选汉化 DLL），不含原版 ZIP 内附带的说明文件。
- 仅适用于 Koikatu（KK）的 CharaStudio，不在主游戏与 Maker 中运行。
- 汉化补丁是独立 companion 插件（GUID `org.codex.koikatsu.studiosoftbody.zh`），与主插件分开安装，也可搭配原版主插件使用；中文显示依赖游戏已有的中文环境（如 KK_Chinese / XUnity.AutoTranslator），本补丁不替换字体。

## 安装

1. 关闭 CharaStudio。
2. 下载 `KoikatsuStudioSoftBody.dll`；需要中文面板时再下载 `KoikatsuStudioSoftBodyChinese.dll`。
3. 如果已经安装过原版 Studio Soft Body，先移除原版 `BepInEx\plugins\StudioSoftBody\` 下的 `KoikatsuStudioSoftBody.dll`，避免两个 DLL 同时加载。
4. 将主插件放入 `<游戏根目录>\BepInEx\plugins\StudioSoftBody\`。
5. 如使用汉化补丁，将 `KoikatsuStudioSoftBodyChinese.dll` 放入 `<游戏根目录>\BepInEx\plugins\`（与主插件同在 plugins 目录下，无需放进 StudioSoftBody 子目录），重新启动 CharaStudio。

> 安装前建议备份现有 BepInEx 文件。

## 主要功能

- 乳房、臀部与大腿可按角色开启软体物理，受手、嘴、身体、其它角色和 Studio 道具按压并回弹
- 裙子与连衣裙可按布料效果贴合身体、地面和家具，并支持多层裙
- 各部位可独立开关，关闭的部位几乎不占额外 CPU
- 可在 CharaStudio 面板中调整硬度、晃动、速度、波纹与碰撞范围
- 臀部、大腿和裙子默认关闭，需要时再分别开启

## 已知限制

- 与原版 0.4.13 相同的已知限制：极快动作下可能短暂穿模，两个角色嵌套站立时可能暂停更新，Detailed fingers 在 0.4.13 中不可用。
- 详细功能与更新历史请参考上游项目和目录中的原版条目。
