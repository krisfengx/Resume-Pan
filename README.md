<p align="center">
  <img src="./desktop/resources/icon.png" alt="Resume-Pan Logo" width="96">
</p>

<h1 align="center">Resume-Pan</h1>

<hr>

<p align="center">
  一个完全本地运行的简历工作台：模块化编辑、所见即所得排版、<b>矢量 PDF 导出</b>与<b>无损导入</b>。
</p>

<p align="center">
  Web 版与 Windows 桌面版共用同一套编辑器和导出链路，简历只保存在你的设备。当前版本 <b>0.1.0</b>。
</p>

<p align="center">
  <a href="https://github.com/krisfengx/Resume-Pan/releases"><img src="https://img.shields.io/badge/Platform-Web-2b7bcd?style=flat-square" alt="Platform: Web"></a>
  <a href="https://github.com/krisfengx/Resume-Pan/releases"><img src="https://img.shields.io/badge/Platform-Windows-2f3243?style=flat-square" alt="Platform: Windows"></a>
  <a href="https://github.com/krisfengx/Resume-Pan/releases"><img src="https://img.shields.io/badge/Platform-Electron-0f9d58?style=flat-square" alt="Platform: Electron"></a>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> ·
  <a href="./README.en.md">English</a> ·
  <a href="https://github.com/krisfengx/Resume-Pan">GitHub</a> ·
  <a href="https://github.com/krisfengx/Resume-Pan/issues">Issues</a> ·
  <a href="https://github.com/krisfengx/Resume-Pan/releases">Releases</a> ·
  <a href="./docs/使用手册.md">使用手册</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-087ea4?style=flat-square&amp;logo=react&amp;logoColor=white" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Vite-5-646cff?style=flat-square&amp;logo=vite&amp;logoColor=white" alt="Vite 5">
  <img src="https://img.shields.io/badge/Electron-44-2f3243?style=flat-square&amp;logo=electron&amp;logoColor=white" alt="Electron 44">
  <img src="https://img.shields.io/badge/LICENSE-MIT%20OR%20Apache--2.0-4e8f7a?style=flat-square" alt="License: MIT OR Apache-2.0">
</p>

<p align="center">
  <img src="./docs/screenshots/01-home.png" alt="Resume-Pan 首页" width="100%">
</p>

## 核心功能图文导览

### 1. 模板库：先定版式，颜色后面再调

<p align="center">
  <img src="./docs/screenshots/02-templates.png" alt="简历模板库" width="100%">
</p>

模板库提供 **6 款模板**，由 **3 种章节标题版式**（色块 / 下划线 / 竖条等）× **校招 / 社招** 两种叙事顺序组成。每张卡片都带真实简历缩略图与标签，支持按名称、版式或标签搜索，一键即可套用。

颜色没有被做成模板差异：换主题色是编辑器里的独立开关，不必为了颜色去复制模板。

### 2. 编辑区：左边填内容，右边立刻看到成品

<p align="center">
  <img src="./docs/screenshots/04-editor.png" alt="简历编辑器" width="100%">
</p>

编辑器采用三区布局：

- **上方**：纸张预览，与最终 PDF 共用同一套字体、字号、行高与内容宽度；缩放、滚动都在这一区完成。
- **中间**：模块导航，基本信息、教育背景、专业技能、工作经历、项目经历、实习经历、校园经历、获奖情况、科研经历、自我评价一应俱全，还可以「添加模块」做自定义章节。
- **下方**：当前模块的表单，填写即自动保存，无需手动点保存。

预览走「离屏量测 → 贪心分页」两趟渲染，编辑态与导出态用的是同一套几何计算，因此预览里看到的分页和导出的 PDF 基本一致。编辑器顶部多个标签页可同时打开多份简历，拖拽标签即可换序。

### 3. 富文本：把项目经历讲清楚

<p align="center">
  <img src="./docs/screenshots/09-richtext.png" alt="富文本编辑" width="100%">
</p>

专业能力、项目描述等模块使用富文本编辑：加粗、斜体、有序 / 无序列表、缩进、撤销 / 重做都能直接用，也可以粘贴带格式的文本。基本信息支持头像上传、自定义字段（如「实习时间」「主页链接」），字段图标可从 20 多个预设里挑。

填写内容会自动排到预览纸张上；不需要的模块留空或删除即可，不会留下空白章节。

### 4. 排版控制：主题色、字体、间距都能细调

<p align="center">
  <img src="./docs/screenshots/05-style.png" alt="主题色与布局设置" width="100%">
</p>

「样式」面板提供 8 种预设主题色与自定义取色，还能切换头部信息居左 / 居中 / 平铺，以及联系方式的文字 / 图标 / 纯内容展示。章节标题的形态由模板决定，不会因为你换了颜色而跟着变。

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/10-text-panel.png" alt="文字设置" width="100%"><br><sub>字体、字号、简历语言</sub></td>
    <td width="50%"><img src="./docs/screenshots/12-spacing.png" alt="间距设置" width="100%"><br><sub>五项间距，0.5px 步进</sub></td>
  </tr>
</table>

「文字」面板可选默认黑体、思源黑体 / 宋体、霞鹜文楷、Inter + 思源黑体，字号三档，支持中英双语切换。「间距」面板可调模块上下间距、行间距、左右边距、上边距、下边距，全部 0.5px 步进，并能一键恢复默认。

### 5. 导出 PDF：矢量版与图片版

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/11-export-menu.png" alt="单份导出菜单" width="100%"><br><sub>编辑器右上角「下载简历」</sub></td>
    <td width="50%"><img src="./docs/screenshots/06-batch-export.png" alt="批量导出弹窗" width="100%"><br><sub>简历列表「批量操作 → 批量导出」</sub></td>
  </tr>
</table>

单份导出有两种方式：

- **浏览器导出（推荐）**：走本机无头 Chrome 的 `printToPDF`，生成无损矢量 PDF，文字可选中、可搜索，放大不失真，无水印。
- **图片版 PDF（兼容模式）**：把矢量 PDF 栅格化后装进 jsPDF，适合老阅读器或对字体嵌入敏感的投递系统。

多选简历可走批量导出：勾选后一次生成多份独立 PDF，支持在 Chrome / Edge 里选择文件夹直接写入。两种方式与单份导出共用同一条渲染链路。

本产品导出的 PDF 会把简历数据压缩后放进元数据 `/Keywords`，再次导入即可 **1:1 还原**（含排版格式），同时不会像「隐藏文字」那样污染可复制文本。

### 6. 导入简历：PDF、Word、纯文本，扫描件也能 OCR

<p align="center">
  <img src="./docs/screenshots/07-import.png" alt="导入简历弹窗" width="100%">
</p>

导入支持两条路径：

- **粘贴文本**：把简历文字贴进文本框，自动识别联系方式与模块，选择模板后导入编辑器。
- **上传文件**：支持 `.pdf` / `.docx` / `.txt` / `.md`，可多选。选 1 份走解析预览，选多份则逐份入库；导入扫描件 PDF 时默认开启中文 OCR。

文字版 PDF 按坐标聚行、按 x 排序还原版面；图片型 PDF 走内置的 Tesseract 简体中文模型识别。PDF.js 的 cMap / wasm 与中文模型都随仓库本地打包，不需要联网。

### 7. 简历管理：置顶、拖拽、回收站

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/03-resumes.png" alt="简历列表" width="100%"><br><sub>网格 / 列表、置顶与卡片操作</sub></td>
    <td width="50%"><img src="./docs/screenshots/08-trash.png" alt="回收站" width="100%"><br><sub>30 天内可恢复</sub></td>
  </tr>
</table>

「我的简历」支持网格与列表两种视图，可按名称、修改时间排序，也可以自定义排序：按住卡片拖拽调整顺序，拖到最前自动置顶，置顶数量不限。卡片上还有重命名、复制、编辑、删除快捷操作。

删除是软删除：先进入回收站，保留 **30 天**，期间可一键恢复或彻底删除；到期自动清理。

### 8. 数据与隐私：本地优先，可导出备份

<p align="center">
  <img src="./docs/screenshots/13-account.png" alt="账号与数据备份" width="100%">
</p>

简历数据存在浏览器 `localStorage`（key `xl-resume-data`），应用不向任何服务器发送简历内容，字体、PDF.js、OCR 模型均为本地静态资源。页面上的「登录」只是本地身份标识，不会连接账号服务。

账号页可以导出 / 导入 JSON 备份。需要注意浏览器存储按 origin 隔离：`127.0.0.1:5173`（Web dev）、`:4173`（生产预览）、桌面端 `:8790` 起的实际端口，是三份互不相通的数据。清除浏览器数据、换浏览器或使用无痕模式都会导致简历丢失，请定期导出备份。

桌面版的数据放在 exe 同级 `data/`；打包版的安装目录拷走即带走全部数据，卸载或覆盖安装不会删除简历。

> 以上截图来自本机运行的 dev 版，使用的是 `docs/screenshots/demo-seed*.json` 中的虚构演示数据（姓名与联系方式均为示例）。可用仓库里的 `tools/shot.mjs` 复现。

## 技术栈

| 层面 | 选型 |
| --- | --- |
| 框架 | Vite 5 · React 18 · TypeScript 5 · Tailwind CSS 3 |
| 状态 | zustand 4（`persist` 到 localStorage） |
| PDF | PDF.js 6（解析）· jsPDF + html2canvas（图片版导出）· 浏览器 `printToPDF`（矢量导出） |
| OCR | Tesseract.js 7 + 简体中文模型（仅扫描件） |
| 桌面端 | Electron 44（Chromium 152），隐藏 BrowserWindow + `webContents.printToPDF` |
| 打包 | electron-builder 26（仅 Windows，本地构建），产物输出到 `desktop/releases/<版本>/` |

## 快速开始（Web 版）

需要 Node.js 18+ 与 npm。

```bash
git clone https://github.com/krisfengx/Resume-Pan.git
cd Resume-Pan/app
npm install
npm run dev          # http://127.0.0.1:5173
```

```bash
npm test             # 逻辑回归：渲染 / 新条目 / 导入解析
npm run typecheck    # TypeScript 检查
npm run build        # 产物输出到 app/dist
npm run preview      # 预览生产构建：http://127.0.0.1:4173
```

开发模式下，Vite 插件会自动拉起 `tools/export-service.mjs`（默认端口 8790）用于矢量 PDF 导出，需要本机安装 Chrome / Edge；服务不可用时自动回退到浏览器打印对话框。

浏览器端到端测试（先启动 `npm run dev`）：

```bash
node tools/shot.mjs --url=http://127.0.0.1:5173/resumes --seed=tools/seeds/seed-multi.json --out=shot.png
node tools/roundtrip.mjs                    # 导出 → 导入 1:1 还原
node tools/batch-export-check.mjs --mode=vector
node tools/batch-import-check.mjs
```

## 下载与开发（Windows 桌面版）

从 [Releases](https://github.com/krisfengx/Resume-Pan/releases) 下载 `0.1.0`：

| 文件 | 适用 |
| --- | --- |
| `resume-pan-desktop-0.1.0-x64-Setup.exe` | 64 位 Intel / AMD，Windows 10 / 11 |
| `resume-pan-desktop-0.1.0-arm64-Setup.exe` | ARM64 Windows 设备 |
| `resume-pan-desktop-0.1.0-win_<arch>-green.7z` | 绿色便携版，解压即用 |

- 安装版双击 Setup.exe 可自选目录；绿色版解压后运行 `Resume-Pan.exe`。
- **产物未签名**：首次运行 SmartScreen 可能显示「未知发布者」，选「更多信息 → 仍要运行」即可，这是预期行为。
- 当前仅发布 Windows x64 / arm64；macOS / Linux 暂不适配。

桌面版自带 Chromium，导出不再依赖系统安装的 Chrome。

```bash
cd desktop
npm install                 # Electron + electron-builder + 7zip-bin
npm --prefix app install    # 前端依赖
npm run build               # tsc + vite build → desktop/app/dist
npm start                   # 启动应用（本地服务从 8790 起顺延探测）
npm run smoke               # 无窗口冒烟（/ping、/export）
npm run pack:win            # 构建 Windows x64 / arm64 Release → desktop/releases/<版本>/
node tools/verify-release.mjs --out=.build-env/out   # 产物自检
```

开发模式需要两个终端：`npm run dev:vite` 与 `npm run dev`。打包时所有下载、缓存、临时文件与原始输出都落在 `desktop/.build-env/`，最终资产只进 `desktop/releases/<版本>/`。更多细节见 [desktop/README-DESKTOP.md](./desktop/README-DESKTOP.md)。

## 目录结构

```text
.
├── app/                       Web 版前端
│   ├── src/pages|components|lib|store|types
│   └── public/                静态资源（Web Font、PDF.js、Tesseract）
├── desktop/                   Electron 桌面版（独立副本）
│   ├── app/                   前端副本
│   ├── electron/              主进程：静态托管 + 本地导出服务
│   ├── tools/                 打包、自检与调试脚本
│   ├── releases/<版本>/       交付层（已忽略）
│   └── README-DESKTOP.md
├── docs/                      使用手册、截图与演示种子数据
├── tools/                     开发与测试脚本（不参与构建）
│   ├── export-service.mjs     矢量导出的无头 Chrome 服务
│   └── shot.mjs / roundtrip.mjs / batch-*-check.mjs
└── LICENSE*                   双协议文本
```

## 已知限制

- 矢量导出依赖本机 Chrome（Web 版）或内置 Chromium（桌面版）；不同机器的字体与打印引擎差异可能造成 ±1px 级排版偏差。
- OCR 仅内置简体中文模型。
- 桌面端当前只发布 Windows x64 / arm64 安装包，产物未签名，SmartScreen 会提示「未知发布者」。
- 不提供云同步与多设备同步。

## 许可证

本项目采用 **双许可**，你可任选其一使用、修改和分发：

- [MIT License](./LICENSE-MIT)
- [Apache License 2.0](./LICENSE-APACHE)

`SPDX-License-Identifier: MIT OR Apache-2.0`，完整说明见 [LICENSE](./LICENSE)。第三方依赖各自遵循其原有许可证，见 `app/package.json` 与 `desktop/package.json`。
