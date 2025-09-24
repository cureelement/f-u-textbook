#!/bin/bash

# Git倉庫初始化腳本
echo "🔧 設置Git倉庫..."

# 初始化Git倉庫（如果不存在）
if [ ! -d ".git" ]; then
    echo "📦 初始化Git倉庫..."
    git init
fi

# 添加遠程倉庫
echo "🔗 設置遠程倉庫..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/cureelement/f-u-textbook.git

# 設置Git配置
echo "⚙️ 設置Git配置..."
git config user.name "Auto Upload Bot"
git config user.email "auto-upload@github.com"

# 添加所有文件
echo "📁 添加所有文件..."
git add .

# 創建初始提交
echo "💾 創建初始提交..."
git commit -m "Initial commit: 身體與心靈的自由邊界" || echo "沒有新的更改需要提交"

echo "✅ Git倉庫設置完成！"
echo "🚀 現在可以使用以下命令上傳："
echo "   npm run upload"
echo "   或"
echo "   ./upload-to-github.sh"
