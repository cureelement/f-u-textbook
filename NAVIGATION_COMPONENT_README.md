# 導航組件使用說明

## 📋 概述

本項目已實現組件化導航系統，所有HTML頁面現在都使用統一的導航組件。這意味著：

- ✅ **統一管理**：所有頁面的導航欄都從 `navigation.js` 組件生成
- ✅ **易於維護**：只需要更新一個文件就能更新所有頁面的導航
- ✅ **完全一致**：確保所有頁面的導航欄完全相同
- ✅ **響應式設計**：自動支持桌面版和手機版導航

## 🚀 如何使用

### 1. 基本使用

每個HTML頁面只需要包含：

```html
<head>
    <!-- 其他head內容 -->
    <script src="navigation.js"></script>
</head>
<body>
    <!-- Navigation Container -->
    <div id="navigation-container"></div>
    
    <!-- 頁面其他內容 -->
</body>
```

### 2. 自動初始化

導航組件會在頁面載入時自動初始化，無需額外代碼。

## 🛠️ 維護指南

### 添加新的導航項目

編輯 `navigation.js` 文件中的 `navItems` 數組：

```javascript
this.navItems = [
    { href: 'index.html#philosophy', text: '哲學框架', icon: 'fas fa-brain' },
    { href: 'index.html#science', text: '科學探索', icon: 'fas fa-flask' },
    { href: 'index.html#culture', text: '文化歷史', icon: 'fas fa-globe' },
    { href: 'index.html#practice', text: '生活實踐', icon: 'fas fa-heart' },
    { href: 'article17.html', text: '情趣變態玩法', icon: 'fas fa-mask' },
    { href: 'quiz.html', text: '自我測驗', icon: 'fas fa-clipboard-check' },
    // 添加新項目
    { href: 'new-page.html', text: '新頁面', icon: 'fas fa-star' }
];
```

### 修改導航項目

直接編輯 `navigation.js` 中的對應項目即可。

### 移除導航項目

從 `navItems` 數組中刪除對應項目即可。

## 📁 文件結構

```
f-u-textbook/
├── navigation.js              # 導航組件主文件
├── batch_update_navigation.py # 批量更新腳本
├── test-navigation.html       # 測試頁面
├── NAVIGATION_COMPONENT_README.md # 本說明文檔
└── [所有HTML頁面]             # 已更新為使用組件化導航
```

## 🔧 技術細節

### 組件功能

- **自動渲染**：根據 `navItems` 配置自動生成導航HTML
- **響應式支持**：自動生成桌面版和手機版導航
- **事件處理**：自動處理手機版菜單的開關
- **動態更新**：支持運行時添加/移除導航項目

### 支持的導航項目格式

```javascript
{
    href: '鏈接地址',           // 必需：導航鏈接
    text: '顯示文字',           // 必需：導航文字
    icon: 'fas fa-icon'        // 必需：FontAwesome圖標類名
}
```

## 🧪 測試

使用 `test-navigation.html` 頁面來測試導航組件是否正常工作。

## 📝 更新日誌

- **2024-12-19**: 實現組件化導航系統
- **2024-12-19**: 批量更新所有HTML頁面
- **2024-12-19**: 添加情趣變態玩法導航項目

## ⚠️ 注意事項

1. **不要手動編輯HTML中的導航**：所有導航內容都應該通過 `navigation.js` 管理
2. **保持一致性**：所有頁面都應該使用相同的導航組件
3. **測試變更**：修改導航後請測試所有頁面確保正常工作

## 🆘 故障排除

### 導航不顯示
- 檢查 `navigation.js` 是否正確載入
- 確認頁面中有 `<div id="navigation-container"></div>`
- 檢查瀏覽器控制台是否有JavaScript錯誤

### 導航樣式問題
- 確認 `design-system.css` 已載入
- 檢查CSS類名是否正確

### 手機版菜單不工作
- 檢查 `navigation.js` 中的事件監聽器是否正確初始化
