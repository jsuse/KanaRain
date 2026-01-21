# 1. 项目需求文档 (PRD)

**项目名称**：KanaRain (日语五十音下落练习)
**版本**：v1.0 (MVP)
**平台**：Web (HTML5/Canvas)

## 1.1 项目背景与目标

* **痛点**：日语初学者难以建立“字形”与“罗马音”的快速反射。
* **目标**：开发一个轻量级网页游戏，通过时间压力的游戏机制，训练用户对平假名/片假名的瞬间识别能力。

## 1.2 用户流程 (User Story)

1. 用户打开网页，选择难度（平假名/片假名/混合）。
2. 点击“开始游戏”，进入游戏主循环。
3. 屏幕上方随机掉落假名（如「あ」）。
4. 用户在物理键盘输入对应罗马音（"a"）。
5. **判定**：
* 输入正确：假名消失，得分增加，播放成功音效。
* 输入错误：清空当前输入缓冲区，播放提示音。
* 触底未消：假名触碰底部红线，生命值（HP）减少。


6. HP 归零，游戏结束，显示最终得分与“最高连击数”，提供“重试”按钮。

## 1.3 功能需求

| ID | 功能模块 | 详细描述 | 优先级 |
| --- | --- | --- | --- |
| F-01 | **核心循环** | 假名生成、下落逻辑、碰撞检测（触底）。 | P0 |
| F-02 | **输入系统** | 监听键盘事件，匹配当前屏幕上的假名罗马音。支持多键判定（如 "shi" 和 "si"）。 | P0 |
| F-03 | **计分与HP** | 界面实时显示 Score 和 HP 条。随着分数增加，下落速度逐渐加快。 | P1 |
| F-04 | **假名数据库** | 完整的清音、浊音、半浊音数据结构。 | P0 |
| F-05 | **游戏状态** | Start, Playing, Paused, Game Over 四种状态切换。 | P1 |

## 1.4 非功能需求

* **性能**：在移动端浏览器（接外接键盘）和 PC 浏览器上均能保持 60 FPS。
* **无依赖**：MVP 版本不使用 React/Vue，仅使用原生 ES6+ 和 HTML5 Canvas，确保代码轻量且易于 Agent 维护。

---

# 2. 技术规格文档 (Technical Spec)

## 2.1 技术栈

* **Core**: Vanilla JavaScript (ES6+)
* **Rendering**: HTML5 Canvas API (优于 DOM 操作，适合频繁运动物体)
* **Styling**: CSS3 (用于 UI 覆盖层，如开始菜单、结算面板)
* **Deployment**: 静态页面 (GitHub Pages / Vercel)

## 2.2 目录结构

```text
/kanarain
├── /css
│   └── style.css       # UI 样式
├── /js
│   ├── data.js         # 五十音数据 (JSON Const)
│   ├── entity.js       # Kana 类 (下落物体逻辑)
│   ├── game.js         # 游戏主循环 (Update, Draw)
│   └── main.js         # 入口文件与事件监听
├── /assets             # 音效文件
├── /history            # 【关键】Agent 工作记录存档
├── index.html          # 主页面
└── Agents.md           # Agent 行为规范

```

## 2.3 核心数据结构 (`data.js`)

```javascript
const KANA_DATA = [
    { char: 'あ', romaji: ['a'], type: 'hira' },
    { char: 'ち', romaji: ['chi', 'ti'], type: 'hira' }, // 支持多种拼写
    // ...
];

```

## 2.4 核心类设计

* **`Game` 类**：管理 `lastTime`, `score`, `lives`, `activeKanas` 数组。包含 `loop()` 方法。
* **`KanaEntity` 类**：包含 `x`, `y`, `speed`, `char`, `romaji`。包含 `draw(ctx)` 和 `update(dt)` 方法。
