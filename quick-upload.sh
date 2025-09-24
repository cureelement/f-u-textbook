#!/bin/bash

echo "🚀 快速上傳解決方案"
echo ""
echo "選項1: 使用 curepotion 創建新倉庫"
echo "選項2: 使用 cureelement 的認證"
echo "選項3: 手動上傳"
echo ""

read -p "請選擇選項 (1/2/3): " choice

case $choice in
    1)
        echo "🔄 更改為 curepotion 的倉庫..."
        git remote set-url origin https://github.com/curepotion/f-u-textbook.git
        echo "現在嘗試推送到 curepotion/f-u-textbook..."
        git push -u origin main
        ;;
    2)
        echo "🔐 請提供 cureelement 的認證信息..."
        read -p "GitHub 用戶名: " username
        read -s -p "Personal Access Token: " token
        echo ""
        git remote set-url origin https://${username}:${token}@github.com/cureelement/f-u-textbook.git
        git push -u origin main
        ;;
    3)
        echo "📁 準備手動上傳..."
        echo "1. 訪問: https://github.com/cureelement/f-u-textbook"
        echo "2. 點擊 'uploading an existing file'"
        echo "3. 拖拽所有文件到網頁界面"
        echo ""
        echo "或者訪問: https://github.com/curepotion/f-u-textbook 創建新倉庫"
        ;;
    *)
        echo "❌ 無效選項"
        ;;
esac
