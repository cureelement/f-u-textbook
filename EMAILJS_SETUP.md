# EmailJS 設置指南

## 什麼是EmailJS？
EmailJS是一個免費的第三方郵件服務，不需要後端服務器，直接在前端發送郵件。

## 設置步驟

### 1. 註冊EmailJS帳戶
- 前往 [EmailJS官網](https://www.emailjs.com/)
- 點擊 "Sign Up" 註冊免費帳戶
- 使用你的Gmail帳戶註冊

### 2. 創建郵件服務
- 登入後，前往 "Email Services"
- 點擊 "Add New Service"
- 選擇 "Gmail"
- 連接你的Gmail帳戶

### 3. 創建郵件模板
- 前往 "Email Templates"
- 點擊 "Create New Template"
- 設置模板內容：

**模板設置：**
```
收件人: {{to_email}}
主題: {{subject}}
內容: {{message}}
```

### 4. 獲取配置信息
- **Public Key**: 在 "Account" → "General" 中找到
- **Service ID**: 在 "Email Services" 中找到
- **Template ID**: 在 "Email Templates" 中找到

### 5. 更新代碼
編輯 `quiz.html` 文件，替換以下內容：

```javascript
// 第951行
emailjs.init('YOUR_PUBLIC_KEY'); // 替換為你的Public Key

// 第978行
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', emailData)
```

## 優點
- ✅ 免費使用（每月200封郵件）
- ✅ 不需要後端服務器
- ✅ 不需要Gmail應用密碼
- ✅ 設置簡單
- ✅ 安全可靠

## 測試
1. 完成設置後，訪問測驗頁面
2. 完成測驗
3. 檢查你的Gmail信箱
4. 查看瀏覽器控制台的發送狀態

## 注意事項
- 免費版本每月限制200封郵件
- 需要驗證Gmail帳戶
- 模板需要正確設置變量


