---
title: "SD卡管理器"
subtitle: "Koikatu-SceneBrowser —— 场景与卡面浏览管理插件"
date: 2026-01-01
updated: 2026-12-27
categories: ["utility"]
tags: ["BepInEx", "场景", "SD卡", "KK", "KKS"]
icon: "🧰"
version: "1.4"
latestVersion: "v1.4"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/Koikatu-SceneBrowse/releases"
source: "https://github.com/Qes001/Koikatu-SceneBrowse"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "KK_SceneBrowser.dll"
    label: "BepInEx 插件"
    url: "https://github.com/Qes001/Koikatu-SceneBrowse/releases/download/v1.4/KK_SceneBrowser.dll"
highlights:
  - "游戏内浏览、搜索与筛选 SD 卡场景"
  - "收藏、分类、重命名与批量管理场景卡"
  - "KK / KKS 通用，支持中英文与主题切换"
summary: "BepInEx 插件，用于在游戏内更方便地浏览与管理 SD 卡中的场景数据，支持 KK 与 HF 版 KKS 部署。"
---

## 简介

SD 卡管理器（Koikatu-SceneBrowser）是一个 BepInEx 插件，用于在 Koikatsu / Koikatsu Sunshine 的 CharaStudio 中浏览、搜索和管理 SD 卡里的场景卡。插件使用原生全屏式界面，不需要退出游戏再到文件夹中逐个查看。

{{< img "images/scene-browser/ui-grid.png" "SD Scene Browser v1.4 卡片网格界面" >}}

## 功能

- 在游戏内直接查看 SD 卡场景缩略图与详细信息
- 按场景名称、作者、目录、收藏和分类筛选
- 新建、重命名、删除分类，并把场景卡移入或移出分类
- 收藏场景、更新索引、查看场景路径与版本状态
- 支持中英文界面、深浅主题和快捷键关闭面板
- 设置与收藏、分类数据可导出 / 导入备份
- 提供兼容模式，避免多个整合包或 KK / KKS 混用时误拦截场景卡

## 安装

1. 下载发行版中的 `KK_SceneBrowser.dll`。
2. 将 DLL 放入游戏目录的 `BepInEx/plugins`。
3. 启动 CharaStudio 后，从插件界面打开 SD 卡管理器。

> 同一份 DLL 同时支持 Koikatsu 与 Koikatsu Sunshine。HF 版 KKS 需要将 DLL 放入对应游戏根目录的 `BepInEx/plugins`。

## 使用提示

- 首次使用可在设置窗口中更新索引，之后搜索和筛选会更快。
- 分类窗口区分“移出分类”和“删除分类”：移出只调整卡片归属，删除分类会二次确认。
- 如果不同整合包的场景卡被误拦截，可开启“兼容模式”，让读取行为与原生场景卡面板一致。
- 收藏、分类和设置数据可通过设置窗口导出备份；迁移游戏目录前建议先备份。

## 更新记录

### v1.4

- 标题栏改为双行布局，集中显示路径、语言、主题、设置与帮助。
- 新增帮助窗口，以及可导出 / 导入收藏、分类和设置的备份功能。
- 分类窗口改为左侧分类列表 + 右侧操作，增加新建、重命名、移出与删除反馈。
- 修复英文按钮、文字溢出和多处窗口交互问题。
- 新增叠加筛选开关，避免作者 / 目录筛选与收藏 / 分类筛选互相冲突。
