---
title: "DWPBR"
subtitle: "面向 Koikatu / KKS 的 PBR 着色器套装"
date: 2026-01-01
updated: 2026-01-01
categories: ["graphics"]
tags: ["PBR", "Shader", "材质", "KK", "KKS"]
icon: "🎨"
version: "1.0.0"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/DWPBR/releases"
source: "https://github.com/Qes001/DWPBR"
summary: "一套 PBR 材质与着色器方案，包含 9 个 shader、manifest.xml 以及 KK / KKS 两个打包工程，提供 zipmod 形式的发行包。"
---

## 简介

DWPBR 是面向 Koikatu 与 Koikatsu Sunshine 的 PBR 着色器套装，用于给角色、服装与场景材质提供更接近物理渲染的光照表现。

## 包含内容

- 9 个 PBR 着色器与对应的 manifest.xml
- UnityProject / UnityProjectKKS 两个打包工程
- build.ps1 构建脚本与编辑器辅助工具
- 分别对应 KK 与 KKS 的 zipmod 发行包

## 安装

1. 从 Releases 下载对应游戏的 zipmod 文件（`KK_DWPBR.zipmod` 或 `KKS_DWPBR.zipmod`）。
2. 将 zipmod 放入游戏根目录的 `mods` 文件夹。
3. 启动游戏，在材质设置中选择 DWPBR 系列着色器。

> 安装前建议备份原有 mods 目录，避免与其他材质替换类 MOD 冲突。

## 更新记录

### 1.0.0

- 首个正式版本，提供 KK / KKS 双版本 zipmod。
