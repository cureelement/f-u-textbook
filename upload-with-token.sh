#!/bin/bash

# 使用Personal Access Token上傳到GitHub
# 需要先設置GitHub Personal Access Token

echo "🚀 使用Personal Access Token上傳到GitHub..."

# 檢查是否設置了GitHub Token
if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ 請先設置GitHub Personal Access Token:"
    echo "   1. 訪問: https://github.com/settings/tokens"
    echo "   2. 創建新的Personal Access Token"
    echo "   3. 設置環境變量: export GITHUB_TOKEN=your_token_here"
    echo ""
    echo "或者手動輸入Token:"
    read -p "請輸入你的GitHub Token: " token
    if [ -n "$token" ]; then
        GITHUB_TOKEN="$token"
    else
        echo "❌ 未提供Token，退出"
        exit 1
    fi
fi

# 設置遠程倉庫URL使用Token
echo "🔗 設置遠程倉庫URL..."
git remote set-url origin https://${GITHUB_TOKEN}@github.com/cureelement/f-u-textbook.git

# 添加所有文件
echo "📁 添加文件..."
git add .

# 提交更改
echo "💾 提交更改..."
git commit -m "Auto upload: $(date '+%Y-%m-%d %H:%M:%S')" || echo "沒有新的更改需要提交"

# 推送到GitHub
echo "⬆️ 推送到GitHub..."
git push -u origin main

echo "✅ 上傳完成！"
echo "🔗 查看倉庫: https://github.com/cureelement/f-u-textbook"
