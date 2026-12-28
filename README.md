# Qes插件目录

基于 [Hugo](https://gohugo.io/) 的静态插件目录站点，博客式布局：首页 2 列卡片、每页 20 个、分类归档、全站搜索、明暗主题切换。

在线地址：<https://qes001.github.io/KoikatuPluginDirectory/>

## 新增插件

```bash
hugo new plugins/my-plugin.md
```

编辑生成的文件，填写 front matter 并撰写 Markdown 正文：

```yaml
---
title: "插件名称"
subtitle: "一句话副标题"
date: 2026-01-01
updated: 2026-01-01
categories: ["utility"]        # 分类 id，见 data/categories.toml
tags: ["标签1", "标签2"]
icon: "🧰"                     # 卡片封面图标（emoji）
version: "1.0.0"
games: ["KK", "KKS"]
author: "Qes"
download: "https://..."        # 可选，下载链接
source: "https://..."          # 可选，项目主页
summary: "卡片上显示的简介"
---

## 简介

## 安装

## 更新记录
```

## 本地预览与构建

```bash
hugo server -D    # 本地预览 http://localhost:1313/KoikatuPluginDirectory/
hugo              # 生成静态站点到 public/
```

## 修改分类

编辑 `data/categories.toml`，可调整分类名称、图标、主题色和排序。

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages（见 `.github/workflows/hugo.yml`）。

首次部署需在仓库 Settings → Pages 中将 Source 设为 **GitHub Actions**；若仓库名或域名变化，修改 `hugo.toml` 中的 `baseURL`。
