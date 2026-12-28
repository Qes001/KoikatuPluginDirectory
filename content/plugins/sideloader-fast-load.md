---
title: "KK Sideloader Fast Load"
subtitle: "KK 启动与捏人界面加载加速插件"
date: 2026-01-01
updated: 2026-12-19
categories: ["system"]
tags: ["BepInEx", "Sideloader", "启动加速", "性能", "KK"]
icon: "⚡"
version: "1.0.0"
latestVersion: "v1.0.0"
games: ["KK"]
author: "Qes"
download: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v1.0.0/00_KK_SideloaderFastLoad.dll"
source: "https://github.com/Qes001/KoikatuPluginDirectory"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "00_KK_SideloaderFastLoad.dll"
    label: "独立插件"
    url: "https://github.com/Qes001/KoikatuPluginDirectory/releases/download/v1.0.0/00_KK_SideloaderFastLoad.dll"
highlights:
  - "解决 KK mod 太多导致的启动与捏人界面载入慢"
  - "CPU 线程越多越快，最高支持 64 线程"
  - "必须保留 00_ 前缀，确保插件最先加载"
summary: "用于加速 Koikatu 启动和捏人界面载入。CPU 线程越多越快，最高支持 64 线程；必须保留 00_ 前缀。"
---

## 简介

KK Sideloader Fast Load 用于解决 Koikatu 安装了大量 mod 后，启动游戏和载入捏人界面速度变慢的问题。插件会利用多线程并行处理，CPU 线程越多，启动与载入通常越快；最高支持 64 个线程。

实测中，14900K（32 线程）可把原本约 2 分钟的启动时间减少到约 15 秒。实际效果还会受到 CPU 单核性能和存储设备影响。

## 安装

1. 下载 `00_KK_SideloaderFastLoad.dll`。
2. 将 DLL 放入游戏目录的 `BepInEx/plugins/`。
3. **务必保留文件名前面的 `00_` 序号**，不要重命名或删除。

> `00_` 前缀用于保证该插件第一个加载。若去掉前缀，插件可能不会先于其它插件运行，无法发挥加速效果。

## 线程配置

启动游戏后，可在 F1 插件面板中修改线程数。

- 机械硬盘：建议 `4-8` 线程，过多线程可能产生反效果
- NVMe SSD：建议 `16-32` 线程
- CPU 更强、线程更多时，通常启动和载入速度更快
- 插件最高支持 `64` 个线程

配置太低或存储设备较慢时，效果可能不如预期。建议先按存储类型设置线程数，再根据实际启动时间微调。

## 注意事项

- 插件必须是第一个加载的插件，文件名必须以 `00_` 开头。
- 不要把 DLL 改名为不带 `00_` 的文件名。
- 如果启动速度没有改善，请先确认插件是否位于 `BepInEx/plugins/`，并检查文件名是否仍为 `00_KK_SideloaderFastLoad.dll`。
