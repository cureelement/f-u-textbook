#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 配置
const GITHUB_REPO = 'https://github.com/cureelement/f-u-textbook.git';
const BRANCH = 'main';

class AutoUploader {
    constructor() {
        this.isInitialized = false;
        this.init();
    }

    init() {
        console.log('🚀 初始化自動上傳器...');
        
        // 檢查是否在git倉庫中
        if (!fs.existsSync('.git')) {
            console.log('📦 初始化Git倉庫...');
            this.runCommand('git init');
            this.runCommand(`git remote add origin ${GITHUB_REPO}`);
        }

        // 檢查遠程倉庫
        try {
            this.runCommand('git remote -v');
        } catch (error) {
            console.log('🔗 添加遠程倉庫...');
            this.runCommand(`git remote add origin ${GITHUB_REPO}`);
        }

        this.isInitialized = true;
        console.log('✅ 初始化完成！');
    }

    runCommand(command) {
        try {
            const output = execSync(command, { encoding: 'utf8' });
            return output;
        } catch (error) {
            console.error(`❌ 命令執行失敗: ${command}`);
            console.error(error.message);
            throw error;
        }
    }

    async upload() {
        if (!this.isInitialized) {
            this.init();
        }

        console.log('📁 添加所有文件...');
        this.runCommand('git add .');

        console.log('💾 提交更改...');
        const timestamp = new Date().toLocaleString('zh-TW');
        try {
            this.runCommand(`git commit -m "Auto upload: ${timestamp}"`);
        } catch (error) {
            console.log('ℹ️ 沒有新的更改需要提交');
            return;
        }

        console.log('⬆️ 推送到GitHub...');
        try {
            this.runCommand(`git push -u origin ${BRANCH}`);
        } catch (error) {
            // 如果main分支不存在，嘗試master
            console.log('🔄 嘗試推送到master分支...');
            this.runCommand('git push -u origin master');
        }

        console.log('✅ 上傳完成！');
        console.log(`🔗 查看倉庫: ${GITHUB_REPO}`);
    }

    watch() {
        console.log('👀 開始監控文件變化...');
        console.log('按 Ctrl+C 停止監控');

        const watchPaths = ['.'];
        const ignoredPaths = ['.git', 'node_modules', '.DS_Store'];

        fs.watch('.', { recursive: true }, (eventType, filename) => {
            if (filename && !ignoredPaths.some(ignored => filename.includes(ignored))) {
                console.log(`📝 檢測到文件變化: ${filename}`);
                setTimeout(() => {
                    this.upload();
                }, 2000); // 延遲2秒避免頻繁上傳
            }
        });
    }
}

// 主程序
const uploader = new AutoUploader();

// 檢查命令行參數
const args = process.argv.slice(2);

if (args.includes('--watch') || args.includes('-w')) {
    uploader.watch();
} else {
    uploader.upload();
}
