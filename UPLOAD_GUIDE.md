# 📤 上傳到GitHub指南

由於GitHub需要認證，這裡提供幾種上傳方法：

## 方法1: 使用GitHub CLI（推薦）

### 安裝GitHub CLI
```bash
# macOS
brew install gh

# 或下載: https://cli.github.com/
```

### 認證並上傳
```bash
# 登錄GitHub
gh auth login

# 創建倉庫（如果不存在）
gh repo create cureelement/f-u-textbook --public

# 上傳文件
git add .
git commit -m "Initial upload"
git push -u origin main
```

## 方法2: 使用Personal Access Token

### 創建Token
1. 訪問: https://github.com/settings/tokens
2. 點擊 "Generate new token" → "Generate new token (classic)"
3. 選擇權限: `repo` (完整倉庫權限)
4. 複製生成的Token

### 使用Token上傳
```bash
# 設置Token
export GITHUB_TOKEN=your_token_here

# 運行上傳腳本
./upload-with-token.sh
```

## 方法3: 手動上傳

### 通過GitHub網頁界面
1. 訪問: https://github.com/cureelement/f-u-textbook
2. 如果倉庫不存在，點擊 "Create repository"
3. 使用 "uploading an existing file" 功能
4. 拖拽所有文件到網頁界面

### 使用Git命令（需要認證）
```bash
# 設置用戶信息
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 推送（需要認證）
git push -u origin main
```

## 方法4: 使用SSH Key

### 生成SSH Key
```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

### 添加到GitHub
1. 複製公鑰: `cat ~/.ssh/id_ed25519.pub`
2. 在GitHub設置中添加SSH Key
3. 更改遠程URL: `git remote set-url origin git@github.com:cureelement/f-u-textbook.git`
4. 推送: `git push -u origin main`

## 當前狀態

✅ Git倉庫已初始化
✅ 所有文件已添加到Git
✅ 初始提交已創建
❌ 需要認證才能推送到GitHub

## 下一步

選擇上述任一方法完成上傳，或者告訴我你偏好哪種方法，我可以提供更詳細的指導。
