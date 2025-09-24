#!/bin/bash

# 自動上傳到GitHub的腳本
# 使用方法: ./upload-to-github.sh

echo "🚀 開始上傳到GitHub..."

# 檢查是否在git倉庫中
if [ ! -d ".git" ]; then
    echo "📦 初始化Git倉庫..."
    git init
    git remote add origin https://github.com/cureelement/f-u-textbook.git
fi

# 添加所有文件
echo "📁 添加文件..."
git add .

# 提交更改
echo "💾 提交更改..."
git commit -m "Auto upload: $(date '+%Y-%m-%d %H:%M:%S')" || echo "沒有新的更改需要提交"

# 推送到GitHub
echo "⬆️ 推送到GitHub..."
git push -u origin main || git push -u origin master

echo "✅ 上傳完成！"
echo "🔗 查看倉庫: https://github.com/cureelement/f-u-textbook"
