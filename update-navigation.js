// 批量更新所有HTML頁面的導航組件
const fs = require('fs');
const path = require('path');

// 需要更新的HTML文件列表
const htmlFiles = [
    'article1.html', 'article2.html', 'article3.html', 'article4.html', 'article5.html',
    'article6.html', 'article7.html', 'article8.html', 'article9.html', 'article10.html',
    'article11.html', 'article12.html', 'article13.html', 'article14.html', 'article15.html',
    'article16.html', 'article17.html', 'quiz.html'
];

// 導航HTML模板
const navigationTemplate = `    <!-- Navigation Container -->
    <div id="navigation-container"></div>`;

// 需要替換的導航HTML模式
const navPattern = /<!-- Navigation -->[\s\S]*?<\/nav>/g;

// 需要添加的script標籤
const scriptTag = `    <script src="navigation.js"></script>`;

// 更新單個文件
function updateFile(filename) {
    const filePath = path.join(__dirname, filename);
    
    if (!fs.existsSync(filePath)) {
        console.log(`文件不存在: ${filename}`);
        return;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 1. 添加navigation.js腳本引用
    if (!content.includes('navigation.js')) {
        content = content.replace(
            /<script src="components\.js"><\/script>/,
            `<script src="components.js"></script>\n    <script src="navigation.js"></script>`
        );
    }
    
    // 2. 替換導航HTML
    content = content.replace(navPattern, navigationTemplate);
    
    // 3. 寫回文件
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`已更新: ${filename}`);
}

// 批量更新所有文件
console.log('開始批量更新導航組件...');
htmlFiles.forEach(updateFile);
console.log('批量更新完成！');
