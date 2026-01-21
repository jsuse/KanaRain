# Step 03: Interaction Logic

## 1. 思考过程 (Thought Process)
*   **当前目标**: 处理用户键盘输入，并与屏幕上的假名进行匹配。
*   **核心逻辑**:
    *   监听 `keydown` 事件。
    *   维护一个 `inputBuffer`。
    *   遍历当前活跃的 `activeKanas`。
    *   检查 `inputBuffer` 是否匹配某个假名的罗马音前缀。
*   **匹配算法**: 最长前缀匹配。但这里简化为：
    *   用户输入一个字符，追加到 buffer。
    *   检查 buffer 是否是任意 active kana 的罗马音的前缀。
    *   如果是完整匹配，消除假名，清空 buffer。
    *   如果 buffer 不是任何 active kana 的前缀，说明输入错误，清空 buffer (或者只清空 buffer)。

    *   *优化*: 如果有多个假名 active，比如 "ka" 和 "ki"，输入 "k"，此时 buffer "k" 匹配两者。继续输入 "a"，匹配 "ka"，消除 "ka"。
    *   *冲突*: 如果屏幕上有两个相同的假名怎么办？通常消除最靠下的那个。

## 2. 变更内容 (Changes)
*   创建 `js/input.js`
*   修改 `js/game.js` (集成 InputHandler)
*   修改 `js/entity.js` (可能需要添加高亮状态？暂不)

## 3. 遇到的问题与解决 (Issues & Fixes)
*   Pending...

## 4. 下一步计划 (Next Steps)
*   Phase 4: 游戏性完善 (UI, Game Over).
