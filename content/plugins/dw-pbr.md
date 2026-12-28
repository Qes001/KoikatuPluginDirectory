---
title: "DWPBR"
subtitle: "Koikatsu / Koikatsu Sunshine PBR 着色器套装"
date: 2026-01-01
updated: 2026-12-16
categories: ["graphics"]
tags: ["PBR", "Shader", "材质", "KK", "KKS"]
icon: "🎨"
version: "1.2.1"
latestVersion: "v1.2.1"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/DWPBR/releases"
source: "https://github.com/Qes001/DWPBR"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "KK_DWPBR.zipmod"
    label: "KK 版"
    url: "https://github.com/Qes001/DWPBR/releases/download/v1.2.1/KK_DWPBR.zipmod"
  - name: "KKS_DWPBR.zipmod"
    label: "KKS 版"
    url: "https://github.com/Qes001/DWPBR/releases/download/v1.2.1/KKS_DWPBR.zipmod"
highlights:
  - "11 个 PBR 着色器，覆盖身体、服装、头发、眼睛与配饰"
  - "zipmod 安装，不需要 BepInEx 插件"
  - "KK / KKS 按 Unity 版本分别编译，材质下拉直接选 DWPBR"
summary: "11 个 PBR 着色器，按材质类型覆盖 KK / KKS 角色身上会用到的部件；装成 zipmod 后在 MaterialEditor 的 Shader 下拉里选 DWPBR 即可，不需要 BepInEx 插件。"
---

## 简介

11 个着色器，按材质类型覆盖 KK / KKS 角色身上会用到的部件。装成 zipmod 后在 MaterialEditor 的 Shader 下拉里选 DWPBR 那一组即可，不需要 BepInEx 插件。

## 着色器一览

| 着色器 | 用在 | 特点 |
| --- | --- | --- |
| DWPBRSkin | 身体、脸、手足 | 保留 KK 原生乳首 / 贴花 / 液体槽位 |
| DWPBRSkinTess | 同上，需要几何细节 | 曲面细分 + 高度位移 + 位移法线；需 d3d11 |
| DWPBRClothes | 衣服、裙子、鞋、包 | 布料丝光 + 法线 + 金属/光滑贴图 + AO / 自发光 + 可选描边 |
| DWPBRClothesAlpha | 蕾丝、薄纱、罩衫 | 同上，透明队列 + Alpha 混合 + 可关深度写入 |
| DWPBRHair | 头发、眉毛、睫毛 | 各向异性 GGX + 双层高光 + 根梢渐变 |
| DWPBREye | 眼睛 | 虹膜视差、眼白/虹膜分色、湿感反射、加法高光点 |
| DWPBRAccessory | 眼镜、发饰、挂件 | 与衣服同套光照，默认偏硬表面 |
| DWPBRMetal | 金属扣、链条、镜面 | 金属度默认 1、各向异性拉丝、环境反射 |
| DWPBRGlass | 窗、镜片、瓶 | GrabPass 折射 + 厚度吸收 + 菲涅尔反射 |
| DWPBRGem | 宝石、水晶、钻石 | 三通道色散折射 + 内部刻面反射 |
| DWPBRStockings | 连裤袜、长筒袜、网袜 | 光学厚度吸收 + 纱线丝光 + 破洞遮罩 |

{{< gallery "images/dw-pbr/DWPBRSkin.png, images/dw-pbr/DWPBRClothes.png, images/dw-pbr/DWPBRHair.png, images/dw-pbr/DWPBREye.png, images/dw-pbr/DWPBRMetal.png, images/dw-pbr/DWPBRGlass.png, images/dw-pbr/DWPBRGem.png, images/dw-pbr/DWPBRStockings.png" >}}

## 安装

```text
<游戏根目录>/mods/KK_DWPBR.zipmod       # Koikatsu, Unity 5.6.2f1 编译
<游戏根目录>/mods/KKS_DWPBR.zipmod      # Koikatsu Sunshine, Unity 2019.4.9f1 编译
```

两个包不要装进同一个游戏：bundle 的 Unity 版本必须和游戏一致。装完重启，MaterialEditor → 材质 → Shader 下拉找 `DWPBR`。

> 安装前建议备份原有 mods 目录，避免与其他材质替换类 MOD 冲突。

## 更新记录

### v1.2.1

- 提供 KK / KKS 双版本 zipmod 与中文 DLL 组件，覆盖 11 类 PBR 着色器。
