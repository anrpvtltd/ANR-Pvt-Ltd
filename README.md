# 🚀 ANR PVT LTD - Full-Stack Web Application

<div align="center">

![React](https://img.shields.io/badge/React-19.2.0-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?style=for-the-badge&logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express)
![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)

**A modern, full-stack application for ANR PVT LTD's software solutions and services**

[Live Demo](#) | [Documentation](#features) | [Report Bug](https://github.com/anrpvtltd/ANR-Pvt-Ltd/issues)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Email Configuration](#email-configuration)
- [Contributing](#contributing)

---

## 🎯 About

ANR PVT LTD is a premium software solutions company offering cutting-edge services. This repository contains a **full-stack web application** with:

- **Frontend**: Modern React + Vite UI with premium design
- **Backend**: RESTful API with Express.js, email integration, and file uploads

### **Services Offered:**
- Custom Software Development
- Mobile App Development  
- Cloud Solutions
- AI & Machine Learning
- Cybersecurity & VAPT
- Digital Forensics
- IT Consulting & Audit
- Blockchain Solutions

---

## ✨ Features

### **Frontend Features**
- 🎨 Premium dark theme with glassmorphism effects
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Lightning-fast performance with Vite
- ✨ Smooth animations and transitions
- 🎯 Interactive UI elements
- 📧 **Contact form** with real-time validation
- 💼 **Job applications** with resume upload
- 📬 **Newsletter subscription**

### **Backend Features**
- 🔒 Secure REST API with Helmet & CORS
- 📧 **Email integration** (Nodemailer + SMTP)
- 📤 **File upload** handling (Multer)
- ✅ Input validation (express-validator)
- ⏱️ Rate limiting for API protection
- 📨 Beautiful HTML email templates
- 🔔 Admin notifications for all submissions

---

## 🛠️ Tech Stack

### **Frontend**
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI Library |
| Vite | 7.2.4 | Build Tool & Dev Server |
| CSS3 | - | Styling |

### **Backend**
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18+ | Runtime |
| Express | 4.18.2 | Web Framework |
| Nodemailer | 6.9.7 | Email Service |
| Multer | 1.4.5 | File Upload |
| Helmet | 7.1.0 | Security |
| express-validator | 7.0.1 | Validation |

---

## 📁 Project Structure

```
ANR-Pvt-Ltd/
├── frontend/                  # React + Vite Application
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Contact.jsx    # ✅ API integrated
│   │   │   ├── Careers.jsx    # ✅ API + file upload
│   │   │   ├── Footer.jsx     # ✅ Newsletter API
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.service.js # API communication layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── .env                   # Frontend config
│   ├── package.json
│   └── vite.config.js
│
├── backend/                   # Express.js API Server
│   ├── src/
│   │   ├── config/
│   │   │   ├── email.config.js    # Nodemailer setup
│   │   │   └── upload.config.js   # Multer config
│   │   ├── controllers/
│   │   │   ├── contact.controller.js
│   │   │   ├── career.controller.js
│   │   │   └── newsletter.controller.js
│   │   ├── routes/
│   │   │   ├── contact.routes.js
│   │   │   ├── career.routes.js
│   │   │   └── newsletter.routes.js
│   │   ├── utils/
│   │   │   └── validator.js
│   │   └── uploads/           # Resume storage
│   ├── .env                   # Backend config (NOT in Git)
│   ├── .env.example           # Template
│   ├── package.json
│   ├── server.js              # Entry point
│   └── README.md              # Backend docs
│
├── .gitignore                 # Git ignore rules
├── README.md                  # This file
├── CONFIRMATION.md            # Upload verification
├── REMAINING.md               # Deployment roadmap
└── EMAIL_SETUP.md             # Email configuration guide
```

---

## 🚀 Getting Started

### **Prerequisites**

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **npm** v9+
- **Git** ([Download](https://git-scm.com/))
- **Gmail account** (for email functionality)

### **Installation**

1. **Clone the repository**:
   ```bash
   git clone https://github.com/anrpvtltd/ANR-Pvt-Ltd.git
   cd ANR-Pvt-Ltd
   ```

2. **Install Frontend dependencies**:
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend dependencies**:
   ```bash
   cd ../backend
   npm install
   ```

4. **Configure Email** (See [EMAIL_SETUP.md](EMAIL_SETUP.md)):
   ```bash
   # Edit backend/.env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ADMIN_EMAIL=info@anrpvtltd.com
   ```

---

## 💻 Development

### **Start Both Servers**

**Terminal 1 - Backend**:
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### **Access the Application**

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

---

## 📡 API Documentation

### **Base URL**: `http://localhost:5000/api`

### **Endpoints**

#### **1. Health Check**
```http
GET /api/health
```

**Response**:
```json
{
  "success": true,
  "message": "ANR PVT LTD API is running",
  "timestamp": "2026-02-13T14:00:00.000Z"
}
```

---

#### **2. Contact Form**
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "details": "Project inquiry message..."
}
```

**Features**:
- ✅ Sends email to admin
- ✅ Sends auto-reply to user
- ✅ Input validation
- ✅ Rate limiting

---

#### **3. Job Application**
```http
POST /api/careers/apply
Content-Type: multipart/form-data

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+91 1234567890",
  "jobTitle": "Senior Full Stack Developer",
  "coverLetter": "I am interested in...",
  "resume": [file]  // PDF/DOC/DOCX, max 5MB
}
```

**Features**:
- ✅ File upload (resume)
- ✅ Email with resume attachment to admin
- ✅ Confirmation email to applicant
- ✅ File type validation (PDF, DOC, DOCX)
- ✅ File size limit (5MB)

---

#### **4. Newsletter Subscription**
```http
POST /api/newsletter/subscribe
Content-Type: application/json

{
  "email": "subscriber@example.com"
}
```

**Features**:
- ✅ Welcome email to subscriber
- ✅ Notification to admin
- ✅ Email validation

---

For detailed API documentation, see [backend/README.md](backend/README.md)

---

## 🏗️ Deployment

### **Frontend Deployment (Vercel)**

```bash
cd frontend
npm run build
vercel --prod
```

### **Backend Deployment**

#### **Option 1: Render**
1. Push to GitHub
2. Connect repository to Render
3. Add environment variables
4. Deploy

#### **Option 2: Heroku**
```bash
cd backend
heroku create anr-backend
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASSWORD=your-app-password
git push heroku main
```

#### **Option 3: DigitalOcean/AWS**
- Use PM2 for process management
- Setup Nginx as reverse proxy
- Configure SSL with Let's Encrypt

---

## 📧 Email Configuration

See **[EMAIL_SETUP.md](EMAIL_SETUP.md)** for detailed instructions on:

1. Enabling Gmail 2-Factor Authentication
2. Generating App Password
3. Configuring backend/.env
4. Testing email functionality
5. Alternative email services (SendGrid, Mailgun)

**Quick Setup**:
```bash
# 1. Get Gmail App Password from:
# https://myaccount.google.com/apppasswords

# 2. Update backend/.env:
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
ADMIN_EMAIL=info@anrpvtltd.com

# 3. Restart backend server
cd backend
npm run dev
```

---

## 🔒 Security

- ✅ Helmet.js for HTTP headers security
- ✅ CORS configuration for frontend
- ✅ Rate limiting (100 req/15min per IP)
- ✅ Input validation and sanitization
- ✅ File upload restrictions
- ✅ Environment variables for secrets

---

## 🧪 Testing

### **Test Backend APIs**:
```bash
# Health Check
curl http://localhost:5000/api/health

# Contact Form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","details":"Test message"}'
```

### **Frontend Testing**:
1. Fill out contact form
2. Submit job application with resume
3. Subscribe to newsletter
4. Check email inbox (including spam folder)

---

## 📝 Available Scripts

### **Frontend** (`frontend/`)
| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

### **Backend** (`backend/`)
| Command | Description |
|---------|-------------|
| `npm run dev` | Start with nodemon (auto-restart) |
| `npm start` | Start production server |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

---

## 📄 License

Copyright © 2026 ANR PVT LTD. All rights reserved.

---

## 👥 Team

Built with ❤️ by the ANR PVT LTD Development Team

**GitHub**: [@anrpvtltd](https://github.com/anrpvtltd)

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Full-Stack: React + Vite + Express + Nodemailer

</div>
