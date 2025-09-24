#!/bin/bash

echo "🚀 啟動性開放指數測驗服務器..."
echo ""

# 檢查是否已安裝依賴
if [ ! -d "node_modules" ]; then
    echo "📦 安裝依賴..."
    npm install
fi

echo "🔧 設置說明："
echo "1. 要啟用郵件發送功能，請先設置Gmail應用密碼"
echo "2. 編輯 server.js 文件，將 'your-app-password' 替換為實際密碼"
echo "3. 服務器將在 http://localhost:3001 運行"
echo ""

echo "🌐 啟動服務器..."
npm start


