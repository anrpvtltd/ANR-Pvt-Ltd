# 📧 Email Configuration Guide

This guide will help you configure Gmail SMTP for sending emails from the backend.

---

## 🚀 Quick Setup (Gmail)

### **Step 1: Enable 2-Factor Authentication**

1. Go to: https://myaccount.google.com/security
2. Click **"2-Step Verification"**
3. Follow the steps to enable it (if not already enabled)

### **Step 2: Generate App Password**

1. Go to: https://myaccount.google.com/apppasswords
2. You may need to sign in again
3. In "Select app" dropdown, choose **"Mail"**
4. In "Select device" dropdown, choose **"Other (Custom name)"**
5. Type: **"ANR Backend API"**
6. Click **"Generate"**
7. You'll get a 16-character password like: `abcd efgh ijkl mnop`
8. **Copy this password** (you won't see it again)

### **Step 3: Update Backend .env File**

1. Open `backend/.env` file
2. Update these lines:

```env
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

Replace:
- `your-gmail@gmail.com` with your actual Gmail address
- `abcd efgh ijkl mnop` with the App Password from Step 2

### **Step 4: Update Admin Email**

```env
ADMIN_EMAIL=info@anrpvtltd.com
```

Change this to the email where you want to receive:
- Contact form submissions
- Job applications (with resume attachments)
- Newsletter subscription notifications

### **Step 5: Test Email Configuration**

Restart the backend server:

```bash
cd backend
npm run dev
```

The server will verify email config on startup.

---

## ✅ Testing Emails

### **Test Contact Form**

```bash
# Using PowerShell
$body = @{
    name = "Test User"
    email = "test@example.com"
    details = "This is a test message"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/contact" `
    -Method POST `
    -Body $body `
    -ContentType "application/json" `
    -UseBasicParsing
```

**Expected**:
- ✅ Email sent to admin (ADMIN_EMAIL)
- ✅ Auto-reply sent to user (test@example.com)

### **Test Newsletter**

```bash
$body = @{ email = "subscriber@example.com" } | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/newsletter/subscribe" `
    -Method POST `
    -Body $body `
    -ContentType "application/json" `
    -UseBasicParsing
```

**Expected**:
- ✅ Welcome email sent to subscriber
- ✅ Notification sent to admin

---

## 🔧 Troubleshooting

### **Error: "Invalid login"**

✅ **Solution**: Make sure you're using an **App Password**, not your regular Gmail password

### **Error: "Username and Password not accepted"**

✅ **Solutions**:
1. Double-check the email and app password
2. Make sure 2-Factor Authentication is enabled
3. Generate a new App Password

### **Error: "Connection timeout"**

✅ **Solutions**:
1. Check your internet connection
2. Make sure port 587 is not blocked by firewall
3. Try changing `EMAIL_SECURE` to `true` and `EMAIL_PORT` to `465`

### **Emails going to Spam**

✅ **Solutions**:
1. Mark first email as "Not Spam"
2. Add sender email to contacts
3. For production, use a custom domain email

---

## 🌐 Alternative Email Services

If you don't want to use Gmail, here are alternatives:

### **1. SendGrid (Recommended for Production)**

```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=apikey
EMAIL_PASSWORD=your-sendgrid-api-key
```

**Free Tier**: 100 emails/day

### **2. Mailgun**

```env
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=postmaster@your-domain.mailgun.org
EMAIL_PASSWORD=your-mailgun-password
```

**Free Tier**: 5,000 emails/month (first 3 months)

### **3. Outlook/Hotmail**

```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

**Note**: May need App Password if 2FA enabled

---

## 📝 Production Deployment

For production (Vercel, Netlify, Heroku, etc.):

1. **Don't commit `.env` file**
2. Set environment variables in hosting platform:
   - Vercel: Project Settings → Environment Variables
   - Netlify: Site Settings → Environment Variables
   - Heroku: Settings → Config Vars

3. **Use environment variables**:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ADMIN_EMAIL=admin@yourcompany.com
   ```

---

## ✅ Verification Checklist

- [ ] 2-Factor Authentication enabled on Gmail
- [ ] App Password generated
- [ ] `EMAIL_USER` updated in `.env`
- [ ] `EMAIL_PASSWORD` updated in `.env`
- [ ] `ADMIN_EMAIL` updated in `.env`
- [ ] Backend server restarted
- [ ] Test email sent successfully
- [ ] Email received (check spam folder)

---

## 🆘 Need Help?

If you're still having issues:

1. Check backend logs for error messages
2. Verify email configuration with:
   ```bash
   node -e "require('./src/config/email.config.js').verifyEmailConfig()"
   ```
3. Test with a simple nodemailer script
4. Check Gmail "Less secure apps" settings (legacy)

---

**Last Updated**: February 13, 2026  
**Status**: Ready for Configuration
