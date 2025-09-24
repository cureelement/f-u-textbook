#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import re
import glob

def update_html_file(filepath):
    """更新單個HTML文件的導航組件"""
    print(f"正在更新: {filepath}")
    
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 1. 添加navigation.js腳本引用（如果還沒有）
        if 'navigation.js' not in content:
            content = content.replace(
                '<script src="components.js"></script>',
                '<script src="components.js"></script>\n    <script src="navigation.js"></script>'
            )
        
        # 2. 替換導航HTML為組件容器
        # 匹配從 <!-- Navigation --> 到 </nav> 的整個導航區塊
        nav_pattern = r'<!-- Navigation -->.*?</nav>'
        replacement = '    <!-- Navigation Container -->\n    <div id="navigation-container"></div>'
        content = re.sub(nav_pattern, replacement, content, flags=re.DOTALL)
        
        # 3. 寫回文件
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"✅ 已更新: {filepath}")
        return True
        
    except Exception as e:
        print(f"❌ 更新失敗 {filepath}: {e}")
        return False

def main():
    """主函數：批量更新所有HTML文件"""
    print("🚀 開始批量更新導航組件...")
    
    # 獲取所有HTML文件
    html_files = glob.glob("article*.html") + ["quiz.html"]
    
    success_count = 0
    total_count = len(html_files)
    
    for html_file in html_files:
        if os.path.exists(html_file):
            if update_html_file(html_file):
                success_count += 1
        else:
            print(f"⚠️  文件不存在: {html_file}")
    
    print(f"\n🎉 批量更新完成！")
    print(f"📊 成功更新: {success_count}/{total_count} 個文件")
    
    if success_count == total_count:
        print("✨ 所有文件都已成功更新為組件化導航！")
    else:
        print("⚠️  部分文件更新失敗，請檢查錯誤信息")

if __name__ == "__main__":
    main()
