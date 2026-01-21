# Step 02: Game Loop

## 1. 思考过程 (Thought Process)
*   **当前目标**: 实现游戏主循环和假名下落逻辑。
*   **核心类**:
    *   `KanaEntity`: 代表一个下落的假名，拥有 x, y, char, speed 等属性。
    *   `Game`: 管理游戏状态，包含 loop, update, draw。
*   **渲染**: 使用 Canvas API。
*   **生成逻辑**: 在 `Game` 类中定时生成 `KanaEntity`。

## 2. 变更内容 (Changes)
*   创建 `js/entity.js`
*   创建 `js/game.js`
*   创建 `js/main.js`
*   修改 `index.html` (启用 main.js)

## 3. 遇到的问题与解决 (Issues & Fixes)
*   Pending...

## 4. 下一步计划 (Next Steps)
*   Phase 3: 交互逻辑 (InputHandler)。
