const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

// 中間件
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// 郵件配置
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'potionyeh@gmail.com',
        pass: 'your-app-password' // 需要設置Gmail應用密碼
    }
});

// 發送郵件API
app.post('/api/send-email', async (req, res) => {
    try {
        const { to, subject, body } = req.body;
        
        const mailOptions = {
            from: 'potionyeh@gmail.com',
            to: to,
            subject: subject,
            text: body
        };
        
        await transporter.sendMail(mailOptions);
        console.log('郵件發送成功:', subject);
        res.json({ success: true, message: '郵件發送成功' });
    } catch (error) {
        console.error('郵件發送失敗:', error);
        res.json({ success: false, message: '郵件發送失敗' });
    }
});

// 提供靜態文件
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, req.path));
});

app.listen(PORT, () => {
    console.log(`服務器運行在 http://localhost:${PORT}`);
    console.log('請設置Gmail應用密碼以啟用郵件發送功能');
});
