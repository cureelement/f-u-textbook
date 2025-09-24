# 身體與心靈的自由邊界 - 設計系統指南

## 🎨 設計原則

### 核心價值觀
- **專業性**: 使用學術和科學的語言包裝
- **引導性**: 通過"你"的稱呼建立親密感
- **漸進性**: 從保守到開放的學習路徑
- **美學性**: 高品質的視覺設計

## 🎯 顏色系統

### 主色調
```css
--color-primary: #fbbf24        /* 主色 - 金色 */
--color-primary-dark: #f59e0b   /* 主色深色 */
--color-primary-light: #fde047  /* 主色淺色 */
```

### 次要色調
```css
--color-secondary: #6b7280      /* 次要色 - 灰色 */
--color-accent: #f97316         /* 強調色 - 橙色 */
```

### 背景色
```css
--bg-primary: #111827           /* 主背景 - 深灰 */
--bg-secondary: #1f2937         /* 次背景 - 中灰 */
--bg-tertiary: #374151          /* 第三背景 - 淺灰 */
--bg-card: #1f2937              /* 卡片背景 */
--bg-card-hover: #374151        /* 卡片懸停背景 */
```

### 文字色
```css
--text-primary: #f9fafb         /* 主文字 - 白色 */
--text-secondary: #d1d5db       /* 次文字 - 淺灰 */
--text-muted: #9ca3af           /* 靜音文字 - 中灰 */
--text-accent: #fbbf24          /* 強調文字 - 金色 */
```

## 🔤 字體系統

### 字體家族
```css
--font-display: 'Playfair Display', serif    /* 標題字體 */
--font-body: 'Inter', sans-serif             /* 正文字體 */
--font-accent: 'Cormorant Garamond', serif   /* 強調字體 */
```

### 字體大小
- `text-xs`: 12px
- `text-sm`: 14px
- `text-base`: 16px
- `text-lg`: 18px
- `text-xl`: 20px
- `text-2xl`: 24px
- `text-3xl`: 30px
- `text-4xl`: 36px
- `text-5xl`: 48px
- `text-6xl`: 60px

## 📐 間距系統

### 基礎間距
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-5`: 20px
- `space-6`: 24px
- `space-8`: 32px
- `space-10`: 40px
- `space-12`: 48px
- `space-16`: 64px
- `space-20`: 80px

## 🧩 組件系統

### 按鈕組件

#### 主要按鈕
```html
<a href="#" class="btn btn-primary">
    <i class="fas fa-compass mr-2"></i>
    開始探索
</a>
```

#### 次要按鈕
```html
<a href="#" class="btn btn-secondary">
    <i class="fas fa-chart-line mr-2"></i>
    測驗開放度
</a>
```

#### 按鈕尺寸
- `btn-sm`: 小按鈕
- `btn`: 標準按鈕
- `btn-lg`: 大按鈕

### 卡片組件

#### 標準卡片
```html
<div class="card">
    <h3 class="text-2xl font-display text-text-primary mb-4">標題</h3>
    <p class="text-text-muted">內容描述</p>
</div>
```

#### 可點擊卡片
```html
<div class="card" data-href="article1.html">
    <h3 class="text-2xl font-display text-text-primary mb-4">標題</h3>
    <p class="text-text-muted">內容描述</p>
</div>
```

### 標籤組件

#### 主要標籤
```html
<div class="badge badge-primary">
    <i class="fas fa-dna mr-1"></i>生理科學
</div>
```

#### 次要標籤
```html
<div class="badge badge-secondary">神經科學</div>
```

### 導航組件

#### 桌面導航
```html
<nav class="nav">
    <div class="nav-container">
        <a href="#" class="nav-brand">品牌名稱</a>
        <ul class="nav-links">
            <li><a href="#section1" class="nav-link">連結1</a></li>
            <li><a href="#section2" class="nav-link">連結2</a></li>
        </ul>
    </div>
</nav>
```

#### 移動端導航
```html
<button id="mobile-menu-button" class="nav-mobile-toggle">
    <i class="fas fa-bars"></i>
</button>
<div id="mobile-menu" class="nav-mobile">
    <ul class="nav-mobile-links">
        <li><a href="#section1" class="nav-mobile-link">
            <i class="fas fa-icon"></i>連結1
        </a></li>
    </ul>
</div>
```

## 🎭 動畫系統

### 滾動動畫
```html
<div data-aos="fade-up" data-aos-delay="200">
    內容
</div>
```

### 懸停效果
```html
<div class="hover-lift">懸停時會上升</div>
<div class="hover-glow">懸停時會發光</div>
```

### 自定義動畫
```html
<div class="animate-fadeInUp">淡入上升</div>
<div class="animate-fadeInLeft">淡入左滑</div>
<div class="animate-fadeInRight">淡入右滑</div>
```

## 📱 響應式設計

### 斷點系統
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### 響應式類別
```html
<div class="grid grid-2 md:grid-3 lg:grid-4">
    響應式網格
</div>
```

## 🎨 特殊效果

### 漸變文字
```html
<span class="text-gradient">漸變文字</span>
```

### 玻璃效果
```html
<div class="glass">玻璃效果背景</div>
```

### 發光效果
```html
<div class="glow">發光邊框</div>
```

## 📋 使用指南

### 1. 引入設計系統
```html
<link rel="stylesheet" href="design-system.css">
<script src="components.js"></script>
```

### 2. 使用組件
```html
<!-- 自動初始化所有組件 -->
<script>
new App();
</script>
```

### 3. 自定義樣式
```css
/* 使用CSS變量進行自定義 */
:root {
  --color-primary: #your-color;
}
```

## 🔧 開發工具

### 組件庫
- `Navigation`: 導航組件
- `AnimationController`: 動畫控制器
- `QuizComponent`: 測驗組件
- `CardComponent`: 卡片組件
- `FormComponent`: 表單組件

### 工具函數
- `Utils.debounce()`: 防抖函數
- `Utils.throttle()`: 節流函數
- `Utils.scrollToElement()`: 滾動到元素
- `Utils.isInViewport()`: 檢查元素是否在視窗中

## 📝 最佳實踐

### 1. 一致性
- 始終使用設計系統的顏色和字體
- 保持組件使用的一致性
- 遵循間距系統

### 2. 可訪問性
- 使用語義化HTML
- 提供鍵盤導航支持
- 確保顏色對比度

### 3. 性能
- 使用CSS變量減少重複代碼
- 合理使用動畫避免性能問題
- 優化圖片和字體載入

### 4. 維護性
- 使用組件化思維
- 保持代碼結構清晰
- 定期更新設計系統

## 🚀 擴展指南

### 添加新組件
1. 在 `design-system.css` 中定義樣式
2. 在 `components.js` 中創建組件類
3. 在 `STYLE_GUIDE.md` 中更新文檔

### 添加新顏色
1. 在CSS變量中定義顏色
2. 在Tailwind配置中添加顏色
3. 更新顏色系統文檔

### 添加新動畫
1. 定義關鍵幀動畫
2. 創建動畫類別
3. 在組件中使用動畫

---

*這個設計系統確保了整個網站的視覺一致性和用戶體驗的統一性。*
