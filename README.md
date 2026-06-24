# ICT 自學課程

由「自學課程agent」+ `teach` skill 自動生成的 HKDSE ICT 學生自學 HTML 課程。
每個課程子課題一課，含淺白解釋、重點框、互動測驗、詞彙速查。
**36 課全部已生成**（2026-06-24）。

## 如何使用（學生）
1. 用瀏覽器打開 `index.html`（課程總目錄，按 8 個單元分組）。
2. 選擇一課進入閱讀；讀完做課尾即時測驗（答案即時核對，答錯有解釋）。
3. 不明白的關鍵詞可點入對應單元的 glossary（`reference/glossary-<單元>.html`）。
4. 有疑問可呼叫「自學課程agent」深入講解或提供更多練習。

> 本機直接雙擊 `index.html` 即可（純前端，無需伺服器）。

## 如何生成 / 更新（呼叫 agent）
在主對話說「**自學課程agent**」，選擇生成模式：
- **模式 1 — 全自動**：一次過生成全部 36 課。
- **模式 2 — 自選課題**：列出 36 個課題供你勾選，只生成選定的課題。

深度規則：某課**首次**生成 → 深入閱讀對應教科書 PDF 提取原文；**重新生成**已存在的課 → 以 ICT Vault 為主。

## 架構
```
ICT 自學課程/
├── index.html              ← 課程總目錄（8 單元 → 36 課連結 + 各單元 glossary 入口）
├── MISSION.md              ← 學習目標（預填：HKDSE ICT 學生自學）
├── RESOURCES.md            ← 教材來源（只本地：ICT Vault + noteref PDF + 評估指引）
├── NOTES.md                ← 偏好/進度筆記
├── lessons/                ← 每子課題一課（0001–0036，共 36 個 HTML，含 quiz）
├── reference/              ← 7 個單元 glossary（glossary-A/B/C/D/E/選A/選C.html）
└── assets/
    ├── style.css           ← 共用排版（Tufte 風格）
    └── quiz.js             ← 互動 quiz widget（即時對答）
```

## 課程涵蓋（36 課）
- 必修 A 資訊處理：5 課（資訊系統 → 數據庫應用）
- 必修 B 電腦系統基礎：3 課（輸入輸出設備 → 電腦軟件）
- 必修 C 互聯網及其應用：6 課（建網基本知識 → 網絡保安措施）
- 必修 D 計算思維與程式編寫：6 課（問題建構 → 程式測試除錯）
- 必修 E ICT 對社會的影響：3 課（科技創新 → 知識產權）
- 選修 A 數據庫：5 課（SQL 管理 → ER 圖設計）
- 選修 C 算法與程式編寫：8 課（Python 基本知識 → 現實應用）

## 教材來源（只讀，不上網）
- 主結構/重點：`/Users/fungwingkin/pjdone/ICT Vault/wiki/`
- 深度內容：`/Users/fungwingkin/pjdone/noteref/assets/ICT/`（10 本明德教科書）
- 評估指引（次要）：`/Users/fungwingkin/pjdone/noteref/references/ICT_課程及評估指引.pdf`

## 相關
- Skill：`/Users/fungwingkin/pjdone/skilltotal/skills/teach/SKILL.md`（含課題清單、子課題↔PDF 對照、兩條鐵則、每課結構規則、模板）
- Agent：`/Users/fungwingkin/.claude/agents/self-study-ta.md`
