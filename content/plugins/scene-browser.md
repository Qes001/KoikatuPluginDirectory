---
title: "SD卡管理器"
subtitle: "Koikatu-SceneBrowser —— 场景与卡面浏览管理插件"
date: 2026-01-01
updated: 2026-12-30
categories: ["utility"]
tags: ["BepInEx", "场景", "SD卡", "KK", "KKS"]
icon: "🧰"
version: "1.4.1"
latestVersion: "v1.4.1"
games: ["KK", "KKS"]
author: "Qes"
download: "https://github.com/Qes001/Koikatu-SceneBrowse/releases"
source: "https://github.com/Qes001/Koikatu-SceneBrowse"
proxyPrefix: "https://gh-proxy.org/"
files:
  - name: "KK_SceneBrowser.dll"
    label: "主插件"
    url: "https://github.com/Qes001/Koikatu-SceneBrowse/releases/download/v1.4.1/KK_SceneBrowser.dll"
  - name: "KK_SceneBrowser.EndfieldTheme.dll"
    label: "终末地主题（可选）"
    url: "https://github.com/Qes001/Koikatu-SceneBrowse/releases/download/v1.4.1/KK_SceneBrowser.EndfieldTheme.dll"
highlights:
  - "v1.4.1 新增主题扩展接口 ThemeApi 与终末地主题插件"
  - "游戏内浏览、搜索、筛选与分类管理 SD 卡场景"
  - "KK / KKS 通用，支持中英文与主题切换"
summary: "SD Scene Browser v1.4.1：Koikatsu / KKS 场景卡浏览器，支持网格浏览、搜索筛选、收藏分类与数据备份，并新增 ThemeApi 主题扩展与终末地主题插件。"
---

## 简介

SD 卡管理器（Koikatu-SceneBrowser）是 Koikatsu（CharaStudio）/ Koikatsu Sunshine 场景卡浏览器。用自绘的卡片网格替换「设置 → 读取数据 → 场景卡」原生面板，支持递归扫描、作者目录树、搜索、排序筛选、收藏、自定义分类与数据备份，界面支持中英文和白天 / 夜晚双主题。

> 同一份 `KK_SceneBrowser.dll` 同时支持 Koikatsu 与 Koikatsu Sunshine（KKS），无需区分版本。PNG 解码已做双引擎兼容（KK 走 `Texture2D.LoadImage`，KKS 自动切到 `ImageConversion.LoadImage`）。

{{< img "images/scene-browser/ui-grid.png" "SD Scene Browser v1.4.1 卡片网格界面" >}}

## 界面

- **标题栏（两行）**：上行是标题 `SD Scene Browser v1.4.1`、索引状态（`已索引 N 张`）和关闭按钮；下行左侧是当前路径 / 目录统计，右侧依次是 `语言`、`主题`、`设置`、`帮助` 四个按钮
- **帮助窗口**：点击 `帮助` 打开用法与注意事项说明（首次使用建议先看）
- **设置窗口**：功能开关包含 `兼容模式`、`覆盖确认`、`叠加筛选`、`更新索引`（2×2 布局）；数据备份支持 `导出数据`、`导入数据`、`打开目录`；安装主题插件后可在「设置 → 主题」切换主题组
- **筛选条**：搜索框（名字 / 作者模式 + 一键清空）与缩略图列数滑杆（4~10 列），右侧是排序键、升降序与批量按钮；下排为筛选 chip（全部 / ★收藏 / 最近 / 版本 / 大小 / 时长 / 分类）
- **左侧**：作者 / 目录树，逐级展开，行尾显示卡数；双击目录行可在资源管理器中打开该文件夹
- **中间**：卡片网格（缩略图 + 卡名 + 大小 / 对象 / 目录），悬浮时青绿描边渐入渐隐，选中 / 批量勾选时显示青绿 overlay；右侧有滚动条与页码跳转
- **右侧**：详情卡（预览、元数据、完整路径、同目录张数、读取 / 导入 / 收藏）
- **底栏**：当前选中 / 批量数量提示与「当前页 / 总数」统计

## 功能

- 在游戏内直接查看 SD 卡场景缩略图与详细信息，递归扫描 `UserData\studio\scene`
- 按场景名称、作者、目录、收藏、版本、大小、时长和分类筛选，支持排序与批量操作
- 新建、重命名、删除分类，并把场景卡移入或移出分类；收藏与分类按路径持久化，不改动磁盘文件
- 收藏场景、更新索引、查看场景路径与版本状态；支持「覆盖数据」把当前场景写回刚读取的卡
- 支持中英文界面、深浅主题、快捷键关闭面板，以及 v1.4.1 新增的主题扩展接口 `ThemeApi`
- 设置与收藏、分类数据可导出 / 导入备份
- 提供兼容模式，避免多个整合包或 KK / KKS 混用时误拦截场景卡

### 主题扩展（v1.4.1 新增）

新增公开主题扩展接口 `ThemeApi` 与独立主题插件 `KK_SceneBrowser.EndfieldTheme.dll`：默认仍是内置主题，安装主题 DLL 后在「设置 → 主题」中选择「默认主题 / 终末地主题」，终末地主题可通过下拉选择「信号黄 / 工业金 / 暖橙」。该主题还移植了工程网格、顶沿信号条与标尺、斜纹加载条与 5% 分段仪表、预览角标、按钮悬停擦除等组件，并带右下切角。第三方主题接入方式见仓库的 `docs/THEME_API.md`。

## 安装

1. 下载发行版中的 `KK_SceneBrowser.dll`（需要主题时同时下载 `KK_SceneBrowser.EndfieldTheme.dll`）。
2. 将两个 DLL 一起放到 `<游戏根目录>\BepInEx\plugins\KK_SceneBrowser\`。
   - 只装 `KK_SceneBrowser.dll` 即保持原版内置界面；
   - 同时安装 `KK_SceneBrowser.EndfieldTheme.dll` 可在「设置 → 主题」中切换终末地主题。
3. 启动 `CharaStudio.exe`，打开「设置 → 读取数据 → 场景卡」；`BepInEx\LogOutput.log` 出现 `KK Scene Browser` 加载信息即生效。

> 只在 `CharaStudio.exe` 内加载，需要 BepInEx 5.4.x（x64）。同一份 DLL 同时支持 Koikatsu 与 Koikatsu Sunshine；HF 版 KKS 需放到对应游戏根目录的 `BepInEx\plugins\KK_SceneBrowser\`。

## 使用提示

- 首次使用可在设置窗口中更新索引，之后搜索和筛选会更快。
- 分类窗口区分“移出分类”和“删除分类”：移出只调整卡片归属，删除分类会二次确认。
- 如果不同整合包的场景卡被误拦截，可开启“兼容模式”，让读取行为与原生场景卡面板一致。
- 收藏、分类和设置数据可通过设置窗口导出备份；迁移游戏目录前建议先备份。

## 更新记录

### v1.4.1

- 新增公开主题扩展接口 `ThemeApi` 与独立主题插件 `KK_SceneBrowser.EndfieldTheme.dll`；安装主题 DLL 后在「设置 → 主题」切换主题组，终末地主题支持「信号黄 / 工业金 / 暖橙」配色
- 终末地主题移植工程网格、顶沿信号条与标尺、斜纹加载条与 5% 分段仪表、预览角标、按钮悬停擦除等 UI 组件，并带右下切角
- 设置窗口 4 个功能开关改为 2×2 布局并修正英文文字宽度；主题切换原地刷新、不关闭设置窗口
- 非默认主题禁用顶栏白天 / 夜晚按钮，明暗由主题自带色板控制；强调色底改用深色文字保证可读性
- 修复左侧目录悬浮下划线残留小点、悬浮色不跟随主题色，以及 BepInEx 元数据版本号滞后问题

### v1.4

- 标题栏改为双行布局，集中显示路径、语言、主题、设置与帮助。
- 新增帮助窗口，以及可导出 / 导入收藏、分类和设置的备份功能。
- 分类窗口改为左侧分类列表 + 右侧操作，增加新建、重命名、移出与删除反馈。
- 修复英文按钮、文字溢出和多处窗口交互问题。
- 新增叠加筛选开关，避免作者 / 目录筛选与收藏 / 分类筛选互相冲突。
