# 🌧️ KanaRain (假名雨)

> 一个轻量级、零依赖的 Web 端日语五十音记忆训练游戏。

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-MVP-green.svg)
![Tech](https://img.shields.io/badge/tech-HTML5%20Canvas%20%7C%20Vanilla%20JS-orange.svg)

## 📖 项目简介 (Introduction)

**KanaRain** 旨在解决日语初学者“记不住五十音”或“反应慢”的痛点。通过经典的“下落式打字”机制，利用游戏化的时间压力（Time Pressure），强制建立大脑中“字形（Visual）”与“罗马音（Input）”的强关联反射。

本项目采用 **Agent-First** 的开发理念，核心逻辑完全通过 AI 辅助编程完成，并保留了完整的 AI 思考与工作记录。

## ✨ 核心特性 (Features)

* **核心玩法**：随机掉落平假名/片假名，触底前输入正确罗马音即可消除。
* **动态难度**：随着生存时间增加，下落速度与生成频率逐渐提升。
* **智能判定**：支持多种罗马音标准（如 `shi`/`si`, `tsu`/`tu`）。
* **极致轻量**：
    * 无任何第三方框架依赖（No React/Vue/jQuery）。
    * 纯原生 ES6+ JavaScript 与 HTML5 Canvas 实现。
    * 单页面应用，即开即用。

## 🛠️ 技术栈 (Tech Stack)

* **Runtime**: Browser (Chrome/Edge/Safari/Firefox)
* **Language**: JavaScript (ES6+ Modules)
* **Rendering**: HTML5 Canvas API
* **Styling**: CSS3 (Flexbox/Grid)
* **Architecture**: State-Driven (UI与逻辑分离)

## 📂 目录结构 (Structure)

```text
/kanarain
├── /assets             # 音效与静态资源
├── /css
│   └── style.css       # 游戏界面样式
├── /js
│   ├── data.js         # 五十音映射表 (JSON Source)
│   ├── entity.js       # 游戏实体类 (Kana Object)
│   ├── game.js         # 游戏核心引擎 (Loop, Render)
│   ├── input.js        # 输入判定系统
│   └── main.js         # 入口文件
├── /history            # 🧠 AI Agent 工作记忆存档 (重要)
├── Agents.md           # 🤖 AI 开发行为规范
├── index.html          # 游戏主页
└── README.md           # 项目说明书

```

## 🚀 快速开始 (Quick Start)

由于本项目没有复杂的构建工具（Webpack/Vite），运行非常简单：

1. **克隆项目**
```bash
git clone [https://github.com/yourusername/kanarain.git](https://github.com/yourusername/kanarain.git)
cd kanarain

```


2. **运行**
* **方式 A (推荐)**: 使用 VS Code 的 "Live Server" 插件右键 `index.html` 打开。
* **方式 B**: 直接双击 `index.html` 在浏览器打开（部分 ES Module 功能可能受本地文件协议限制，建议使用方式 A）。



## ☁️ 部署 (Deployment)

本项目支持一键部署至 Cloudflare Pages。

### 方式 A: Cloudflare Dashboard (推荐)

1. 登录 Cloudflare Dashboard，进入 **Workers & Pages**。
2. 点击 **Create Application** -> **Pages** -> **Connect to Git**。
3. 选择本项目仓库。
4. **Build settings**:
    * **Framework preset**: None
    * **Build command**: (留空)
    * **Build output directory**: `.` (或者留空，如果是根目录)
5. 点击 **Save and Deploy**。

### 方式 B: Wrangler CLI

如果你本地已安装 `wrangler`：

```bash
npx wrangler pages deploy . --project-name kanarain
```

## 🤖 AI 协作协议 (Agent Protocol)

本项目是一个 **AI 辅助开发实验**。为了保证代码的一致性和可维护性，所有 AI 协作者（如 OpenCode, Cursor, Windsurf）必须严格遵守根目录下的 **`Agents.md`** 规范。

**关键规则：**

1. **历史存档**：每一步重大修改前/后，必须在 `/history` 目录下生成 Markdown 格式的思考日志。
2. **读取上下文**：在开始新任务前，AI 必须读取最近的 `/history` 存档以恢复上下文。
3. **增量验证**：遵循 MVP 原则，小步快跑，拒绝一次性生成大量未验证代码。

## 📅 开发路线图 (Roadmap)

* [ ] **Phase 1: 骨架搭建** (完成基础 Canvas 渲染与数据结构)
* [ ] **Phase 2: 核心循环** (实现下落、消除、判定逻辑)
* [ ] **Phase 3: 游戏性完善** (计分系统、HP机制、Game Over)
* [ ] **Phase 4: 视觉与反馈** (CSS美化、粒子特效、连击反馈)
* [ ] **Phase 5: 音效与发布** (Web Audio API 集成)

## 📄 开源协议 (License)

[MIT License](https://www.google.com/search?q=LICENSE) © 2026 KanaRain Project

