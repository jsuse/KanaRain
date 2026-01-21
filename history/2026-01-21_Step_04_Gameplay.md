# Step 04: Gameplay Polish

## 1. 思考过程 (Thought Process)
*   **当前目标**: 完善游戏性，包括分数、生命值和 Game Over 状态。
*   **核心逻辑**:
    *   **Score**: 消除假名时增加。
    *   **Lives**: 假名触底时减少。初始为 3 或 5。
    *   **Game Over**: Lives <= 0 时停止游戏循环，显示 Game Over 界面。
*   **UI 更新**: 需要在 `index.html` 添加 HUD (Head-Up Display) 和 GameOver 弹窗。
*   **状态管理**: 在 `Game` 类中添加 `gameState` ('playing', 'gameover', 'start')。

## 2. 变更内容 (Changes)
*   修改 `index.html`: 添加 Score, Lives, Game Over UI。
*   修改 `js/game.js`:
    *   添加 score, lives 属性。
    *   处理假名触底扣血逻辑。
    *   添加 `gameOver()` 方法。
    *   更新 `draw()` 渲染 UI (或者通过 DOM 更新)。

## 3. 遇到的问题与解决 (Issues & Fixes)
*   Pending...

## 4. 下一步计划 (Next Steps)
*   Phase 5: 优化与交付 (CSS, Data).
