# 🔧 ANR PVT LTD - Backend API

Express.js backend server for ANR PVT LTD website with email integration, file uploads, and security features.

## 📋 Features

- ✉️ **Contact Form API** - Email notifications with auto-reply
- 💼 **Career Applications** - Resume upload with email delivery
- 📬 **Newsletter Subscription** - Email confirmation system
- 🔒 **Security** - Helmet, CORS, Rate Limiting
- ✅ **Validation** - Input sanitization and validation
- 📧 **Email Service** - Nodemailer with customizable templates

---

## 🚀 Quick Start

### **1. Install Dependencies**

```bash
cd backend
npm install
```

### **2. Configure Environment Variables**

Create `.env` file (copy from `.env.example`):

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

ADMIN_EMAIL=info@anrpvtltd.com
```

### **3. Start Development Server**

```bash
npm run dev
```

Server will run on: **http://localhost:5000**

---

## 📧 Email Setup (Gmail)

1. **Enable 2-Factor Authentication** in Google Account
2. **Generate App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Copy the 16-character password
3. **Update .env**:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```

---

## 🛠️ API Endpoints

### **Health Check**
```http
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "message": "ANR PVT LTD API is running",
  "timestamp": "2026-02-13T19:23:00.000Z"
}
```

---

### **Contact Form**
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "details": "Project inquiry message..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you! Your message has been sent successfully."
}
```

---

### **Job Application**
```http
POST /api/careers/apply
Content-Type: multipart/form-data

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+91 1234567890",
  "jobTitle": "Senior Full Stack Developer",
  "coverLetter": "I am interested in...",
  "resume": [file]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Application submitted successfully!"
}
```

---

### **Newsletter Subscription**
```http
POST /api/newsletter/subscribe
Content-Type: application/json

{
  "email": "subscriber@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for subscribing!"
}
```

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── email.config.js      # Nodemailer setup
│   │   └── upload.config.js     # Multer file upload
│   ├── controllers/
│   │   ├── contact.controller.js
│   │   ├── career.controller.js
│   │   └── newsletter.controller.js
│   ├── routes/
│   │   ├── contact.routes.js
│   │   ├── career.routes.js
│   │   └── newsletter.routes.js
│   ├── utils/
│   │   └── validator.js          # Validation middleware
│   └── uploads/                   # Resume storage
├── .env                           # Environment variables (not in Git)
├── .env.example                   # Environment template
├── package.json
└── server.js                      # Entry point
```

---

## 🔒 Security Features

- **Helmet** - HTTP header security
- **CORS** - Cross-origin resource sharing configuration
- **Rate Limiting** - Prevent abuse (100 requests per 15 min)
- **Input Validation** - express-validator
- **File Upload Limits** - Max 5MB for resumes
- **File Type Validation** - Only PDF/DOC/DOCX allowed

---

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start with nodemon (auto-restart) |

---

## 🧪 Testing APIs

### **Using cURL:**

```bash
# Health Check
curl http://localhost:5000/api/health

# Contact Form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "details": "This is a test message"
  }'
```

### **Using Postman:**

1. Import collection (see `docs/postman_collection.json`)
2. Set environment variable `BASE_URL` = `http://localhost:5000`
3. Test all endpoints

---

## ⚙️ Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |
| `EMAIL_HOST` | SMTP host | smtp.gmail.com |
| `EMAIL_PORT` | SMTP port | 587 |
| `EMAIL_USER` | Email username | - |
| `EMAIL_PASSWORD` | Email password/app password | - |
| `ADMIN_EMAIL` | Admin email for notifications | info@anrpvtltd.com |
| `MAX_FILE_SIZE` | Max upload size (bytes) | 5242880 (5MB) |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |

---

## 📝 License

Copyright © 2026 ANR PVT LTD. All rights reserved.
