#!/bin/bash

# 批量更新所有HTML頁面的導航組件
echo "開始批量更新導航組件..."

# 需要更新的HTML文件列表
files=(
    "article1.html" "article2.html" "article3.html" "article4.html" "article5.html"
    "article6.html" "article7.html" "article8.html" "article9.html" "article10.html"
    "article11.html" "article13.html" "article14.html" "article15.html"
    "article16.html" "quiz.html"
)

# 為每個文件添加navigation.js腳本引用
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "更新 $file..."
        
        # 添加navigation.js腳本引用（如果還沒有）
        if ! grep -q "navigation.js" "$file"; then
            sed -i '' 's|<script src="components\.js"></script>|<script src="components.js"></script>\n    <script src="navigation.js"></script>|g' "$file"
        fi
        
        # 替換導航HTML為組件容器
        # 使用臨時文件來處理多行替換
        python3 -c "
import re
import sys

with open('$file', 'r', encoding='utf-8') as f:
    content = f.read()

# 替換導航HTML
pattern = r'<!-- Navigation -->.*?</nav>'
replacement = '    <!-- Navigation Container -->\n    <div id=\"navigation-container\"></div>'
content = re.sub(pattern, replacement, content, flags=re.DOTALL)

with open('$file', 'w', encoding='utf-8') as f:
    f.write(content)
"
        
        echo "已更新: $file"
    else
        echo "文件不存在: $file"
    fi
done

echo "批量更新完成！"
