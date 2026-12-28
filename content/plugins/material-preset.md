---
title: "Material Preset"
subtitle: "Koikatu / KKS 材质参数导出与导入插件"
date: 2026-01-01
updated: 2026-12-16
categories: ["utility"]
tags: ["BepInEx", "Material Editor", "材质", "KK", "KKS"]
icon: "🎛️"
version: "0.4.0"
latestVersion: "v0.4.0"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/Koikatu-MaterialPreset/releases"
source: "https://github.com/Qes001/Koikatu-MaterialPreset"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "KK_MaterialPreset.dll"
    label: "KK / KKS 通用"
    url: "https://github.com/Qes001/Koikatu-MaterialPreset/releases/download/v0.4.0/KK_MaterialPreset.dll"
highlights:
  - "导出 / 导入 Material Editor 的材质参数"
  - "支持 JSON、TXT 与参数 + 贴图 ZIP 包"
  - "兼容 KK / KKS 与多版本 Material Editor"
summary: "为 Koikatu / KKS Material Editor 增加材质参数导出与导入。可保存 JSON、TXT，或导出包含贴图的 ZIP 包。"
---

## 简介

Material Preset 为 Koikatsu 的 Material Editor 增加“导出参数 / 导入参数”窗口。它可以把当前选中材质的着色器参数保存为文件，并在另一台游戏或另一个角色上快速套用。

插件只导出着色器名、数值参数和贴图 UV 参数，不会复制贴图本体。需要整套复制时，可使用包含贴图的 ZIP 包。

## 功能

- 跟随 Material Editor 当前选中的材质，无需重复选择
- 导出时可填写备注，备注会写入预设文件
- 支持 JSON、TXT 与“参数 + 贴图”ZIP 包
- 文件列表可一键导入、删除或打开导出目录
- 导入时自动切换着色器，再写入材质参数
- 支持中英文界面，并避免 XUnity.AutoTranslator 二次翻译
- 兼容 KK / KKS 与 Material Editor 3.5、3.7、5.0

## 安装

1. 安装前置 Material Editor：
   - KK：`KK_MaterialEditor.dll`
   - KKS：`KKS_MaterialEditor.dll`
2. 将 `KK_MaterialPreset.dll` 放入 `BepInEx/plugins/`。
3. 启动游戏，在 Maker 或 Studio 中按 `Ctrl + F9` 打开窗口。

> KKS 版同样使用这份 DLL，放入 KKS 游戏根目录的 `BepInEx/plugins/` 即可。

## 使用

1. 在 Material Editor 中选中要分享的材质。
2. 按 `Ctrl + F9` 打开 Material Preset。
3. 点“导出…”并填写备注：
   - “导出包（参数 + 贴图）”：打包参数与贴图，导入后整套复制
   - “导出 JSON” / “导出 TXT”：只导出参数与 UV 数据
4. 把 `UserData/MaterialPreset/` 中的文件发给对方。
5. 对方把文件放入自己的同名目录，刷新列表后选中目标材质并导入。

## 文件格式

- JSON：完整参数，适合程序读取和编辑
- TXT：按 `键 = 值` 保存，可直接用记事本修改
- ZIP：标准 ZIP 包，包含 `preset.json`、贴图 PNG 与说明文本

JSON / TXT 不包含贴图本体；如果目标材质没有对应的 zipmod，贴图仍会保留目标材质自己的贴图。

## 更新记录

### v0.4.0

- 界面重做为深色圆角 Yuppi.Ui 风格。
- 新增左上角“中 / EN”语言切换，界面与提示全部本地化。
- 屏蔽 XUnity.AutoTranslator 对插件界面的二次翻译。
- 修正英文按钮宽度被截断的问题。
