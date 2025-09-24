# 身體與心靈的自由邊界

探索你的內在智慧 - 一個關於人類互動的科學與美學探索平台。

## 🚀 自動上傳到GitHub

本項目包含多種自動上傳到GitHub的方法：

### 方法1: 使用Node.js腳本（推薦）

```bash
# 一次性上傳
npm run upload

# 監控文件變化並自動上傳
npm run upload -- --watch
```

### 方法2: 使用Bash腳本

```bash
# 給腳本執行權限
chmod +x upload-to-github.sh

# 執行上傳
./upload-to-github.sh
```

### 方法3: 使用GitHub Actions

項目已配置GitHub Actions工作流程，當你推送代碼到main或master分支時會自動觸發。

## 📁 項目結構

```
f-u-textbook/
├── index.html              # 主頁
├── article*.html           # 文章頁面
├── design-system.css       # 設計系統
├── components.js           # 組件庫
├── quiz.html              # 測驗頁面
├── auto-upload.js         # 自動上傳腳本
├── upload-to-github.sh    # Bash上傳腳本
├── package.json           # 項目配置
└── .github/
    └── workflows/
        └── auto-upload.yml # GitHub Actions配置
```

## 🛠️ 開發指南

1. **本地開發**: 直接在瀏覽器中打開`index.html`
2. **修改內容**: 編輯HTML、CSS或JS文件
3. **自動上傳**: 使用上述任一方法上傳到GitHub
4. **查看結果**: 訪問 [GitHub倉庫](https://github.com/cureelement/f-u-textbook)

## 📝 使用說明

### 快速開始

1. 克隆或下載項目
2. 安裝Node.js（如果使用Node.js腳本）
3. 運行上傳命令

### 監控模式

使用監控模式可以自動檢測文件變化並上傳：

```bash
npm run upload -- --watch
```

這會監控當前目錄下的所有文件變化，當檢測到變化時會自動上傳到GitHub。

## 🔧 配置

### 修改GitHub倉庫地址

如果需要上傳到不同的GitHub倉庫，請修改以下文件中的URL：

- `auto-upload.js` 中的 `GITHUB_REPO` 變量
- `upload-to-github.sh` 中的倉庫URL
- `package.json` 中的repository字段

## 📄 許可證

MIT License

## 🤝 貢獻

歡迎提交Issue和Pull Request來改進這個項目。

---

**注意**: 首次使用時，系統會自動初始化Git倉庫並設置遠程倉庫。確保你有權限訪問目標GitHub倉庫。