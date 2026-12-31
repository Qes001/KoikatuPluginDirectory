---
title: "Studio Soft Body"
subtitle: "Koikatu CharaStudio 软体物理与裙摆插件"
date: 2026-01-01
updated: 2026-12-31
categories: ["studio"]
tags: ["BepInEx", "CharaStudio", "软体物理", "裙摆", "KK"]
icon: "🫧"
version: "0.4.13"
latestVersion: "v0.4.13"
games: ["KK"]
author: "yuricorga"
download: "https://github.com/yuricorga/StudioSoftBody/releases"
source: "https://github.com/yuricorga/StudioSoftBody"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "StudioSoftBody-0.4.13-prototype.zip"
    label: "原型测试版"
    url: "https://github.com/yuricorga/StudioSoftBody/releases/download/v0.4.13/StudioSoftBody-0.4.13-prototype.zip"
  - name: "KoikatsuStudioSoftBody.dll"
    label: "改版单 DLL"
    url: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v0.4.13-mod/KoikatsuStudioSoftBody.dll"
  - name: "KoikatsuStudioSoftBodyChinese.dll"
    label: "汉化补丁（可选）"
    url: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v0.4.13-mod/KoikatsuStudioSoftBodyChinese.dll"
highlights:
  - "为 CharaStudio 增加乳房、臀部与大腿软体物理"
  - "裙子与连衣裙可按布料效果垂落、贴身和受碰撞"
  - "可分别开关各部位，降低不需要的 CPU 消耗"
summary: "Koikatu CharaStudio 原型插件，为乳房、臀部、大腿与裙子增加软体物理和布料效果。"
---

## 简介

Studio Soft Body 为 Koikatu CharaStudio 增加实时软体物理。角色的乳房、臀部和大腿可以受手、物品和其它角色碰撞，并产生凹陷、晃动和回弹；裙子与连衣裙也能像布料一样垂落、贴合身体并受碰撞。

当前发布的是原型测试版，功能与设置会继续调整。

## 功能

- 乳房软体物理：手、嘴、其它角色、Studio 物品和服装都可产生碰撞
- 臀部软体物理：按压、晃动、落地和拍击可产生自然反馈
- 大腿软体物理：顶部效果更强，向膝盖方向逐渐减弱
- 裙子与连衣裙布料效果：可贴合臀部、大腿、地面和家具，也可被手、身体与物品推动
- 支持分层裙、长裙和一体式连衣裙
- 乳房、臀部、大腿和裙子可分别开关，关闭的部位几乎不占额外 CPU
- 可在 CharaStudio 面板中调整硬度、晃动、速度、波纹和碰撞范围

## 安装

1. 关闭 CharaStudio。
2. 下载 `StudioSoftBody-0.4.13-prototype.zip`。
3. 解压到游戏根目录，即包含 `CharaStudio.exe` 和 `BepInEx` 的目录。
4. 选择“覆盖”已有文件，重新启动 CharaStudio。

> 安装前建议备份现有 BepInEx 文件。更新插件时，原有设置和绘制地图会尽量保留。

## 改版单 DLL 下载

除原版 ZIP 发行包外，另提供基于 0.4.13 源码重新编译的 `KoikatsuStudioSoftBody.dll`（改版单 DLL），只包含插件本体，放在 `BepInEx\plugins\StudioSoftBody\` 即可。

改版与原版使用相同的插件 GUID，**不能同时安装**，二者二选一；安装改版前请先移除原版 DLL。

另有可选汉化补丁 `KoikatsuStudioSoftBodyChinese.dll`（v1.0.1），把面板英文替换为简体中文，放入 `BepInEx\plugins\` 即可，可与原版或改版主插件搭配使用；中文显示依赖游戏已有的中文环境，补丁不替换字体。详细说明见目录中的「Studio Soft Body 改版」条目。

## 使用

1. 在 Studio 中按 `F9` 选择角色。
2. 打开 Studio Soft Body 面板。
3. 在对应的乳房、臀部、大腿或裙子选项卡中开启功能。
4. 调整硬度、晃动、速度、波纹和碰撞等参数。

臀部、大腿和裙子默认关闭，因为它们会额外消耗 CPU。需要时再分别开启。

## v0.4.13 更新

- 新增软臀部与软大腿。
- 裙子与连衣裙可按布料效果垂落、贴合身体并受碰撞。
- 乳房物理 CPU 占用显著降低。
- 新增首次启动教程，且可在 Tools 页面再次打开。
- 乳房、臀部、大腿与裙子可分别开关。
- 修复部分衣物不跟随皮肤、偶发冻结和其它兼容问题。

## 已知限制

- 裙子在高速动作时可能短暂露出下层，切换姿势后可能需要一两帧落位。
- 强烈晃动时，少数位置可能出现皮肤穿透衣物。
- 两个角色重叠站立时，软体可能暂停更新，分开后恢复。
- 当前原型版不提供“详细手指”功能，后续版本再恢复。
