# 🚀 ANR PVT LTD - Premium Software Solutions Website

<div align="center">

![React](https://img.shields.io/badge/React-19.2.0-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?style=for-the-badge&logo=vite)
![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)

**A modern, premium website showcasing ANR PVT LTD's software solutions and services**

[Live Demo](#) | [Documentation](#features) | [Report Bug](https://github.com/anrpvtltd/ANR-Pvt-Ltd/issues)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development](#development)
- [Build & Deployment](#build--deployment)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 About

ANR PVT LTD is a premium software solutions company offering cutting-edge services including:

- **Custom Software Development** - Tailor-made solutions for your business
- **Mobile App Development** - Native and cross-platform applications
- **Cloud Solutions** - Scalable infrastructure and management
- **AI & Machine Learning** - Intelligent automation and insights
- **Cybersecurity & VAPT** - Comprehensive security assessments
- **Digital Forensics** - Investigation and evidence recovery
- **IT Consulting & Audit** - Strategic planning and compliance
- **Blockchain Solutions** - Decentralized technologies

This website is built with **React + Vite** for optimal performance and modern user experience.

---

## ✨ Features

### **Design & UI**
- 🎨 **Premium Dark Theme** - Modern slate color palette
- 💎 **Glassmorphism Effects** - Frosted glass UI components
- 🌈 **Gradient Accents** - Eye-catching visual elements
- ✨ **Smooth Animations** - Fade-ins, floats, and transforms
- 📱 **Fully Responsive** - Mobile, tablet, and desktop optimized
- 🎯 **Interactive Elements** - Mouse-tracking hover effects

### **Sections**
- 🏠 **Hero Section** - Compelling introduction with CTAs
- 💼 **Services** - 8 service offerings with detailed descriptions
- 📊 **Process** - 4-step workflow visualization
- 🏢 **About** - Company information and values
- 🎨 **Portfolio** - 13 projects across 4 categories (filterable)
- 💼 **Careers** - Job listings with application modal
- 💬 **Testimonials** - Client reviews and feedback
- 📧 **Contact** - Contact form with validation
- 🔗 **Footer** - Newsletter, links, and social media

### **Technical Features**
- ⚡ **Fast Build** - Vite's lightning-fast HMR
- 🎯 **SEO Optimized** - Meta tags and semantic HTML
- ♿ **Accessible** - ARIA labels and keyboard navigation
- 🔧 **ESLint** - Code quality enforcement
- 📦 **Modular Components** - Reusable and maintainable

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.0 | UI Library |
| **Vite** | 7.2.4 | Build Tool & Dev Server |
| **ESLint** | 9.39.1 | Code Linting |
| **CSS3** | - | Styling |
| **Google Fonts** | - | Typography (Inter) |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

Check your versions:
```bash
node --version  # Should be v18+
npm --version   # Should be v9+
git --version
```

---

## 🚀 Installation

### **Step 1: Clone the Repository**

```bash
git clone git@github-company:anrpvtltd/ANR-Pvt-Ltd.git
# or
git clone https://github.com/anrpvtltd/ANR-Pvt-Ltd.git

cd ANR-Pvt-Ltd
```

### **Step 2: Install Dependencies**

```bash
npm install
```

This will install all required packages listed in `package.json`.

---

## 💻 Development

### **Start Development Server**

```bash
npm run dev
```

This will start the Vite development server:
- **Local URL**: http://localhost:5173/
- **Network URL**: Available if you use `--host` flag

The page will automatically reload when you make changes. ✨

### **Available Scripts**

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 🏗️ Build & Deployment

### **Step 1: Build for Production**

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### **Step 2: Test Production Build Locally**

```bash
npm run preview
```

This serves the production build at http://localhost:4173/

### **Step 3: Deploy**

You can deploy the `dist/` folder to any static hosting service:

#### **Option 1: Vercel (Recommended)** ⚡

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

#### **Option 2: Netlify** 🌐

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy --prod
   ```

#### **Option 3: GitHub Pages** 📄

1. Add to `package.json`:
   ```json
   "homepage": "https://anrpvtltd.github.io/ANR-Pvt-Ltd",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

#### **Option 4: Traditional Hosting** 🖥️

Upload the contents of `dist/` folder to your web server (Apache, Nginx, etc.)

---

## 📁 Project Structure

```
ANR-Pvt-Ltd/
├── public/                 # Static assets
│   └── vite.svg           # Favicon
├── src/
│   ├── assets/            # Images, icons, etc.
│   ├── components/        # React components
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── Process.jsx
│   │   ├── Process.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Portfolio.jsx
│   │   ├── Portfolio.css
│   │   ├── Careers.jsx
│   │   ├── Careers.css
│   │   ├── Testimonials.jsx
│   │   ├── Testimonials.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx            # Main app component
│   ├── App.css            # App styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles & design tokens
├── .gitignore             # Git ignore rules
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML template
├── package.json           # Dependencies & scripts
├── package-lock.json      # Dependency lock file
├── vite.config.js         # Vite configuration
└── README.md              # This file

```

---

## 🎨 Design System

### **Color Palette**

```css
--bg-color: #020617;        /* Slate 950 */
--surface-color: #0f172a;   /* Slate 900 */
--primary-color: #3b82f6;   /* Blue 500 */
--accent-color: #8b5cf6;    /* Violet 500 */
--text-primary: #f8fafc;    /* Slate 50 */
--text-secondary: #94a3b8;  /* Slate 400 */
```

### **Typography**

- **Font Family**: Inter (Google Fonts)
- **Heading Sizes**: 3.5rem → 1.25rem
- **Body Size**: 1rem (16px)

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### **Code Standards**

- Follow existing code style
- Run `npm run lint` before committing
- Write meaningful commit messages
- Test your changes thoroughly

---

## 🐛 Troubleshooting

### **Common Issues**

**Issue: `npm install` fails**
```bash
# Clear npm cache and try again
npm cache clean --force
npm install
```

**Issue: Port 5173 already in use**
```bash
# Kill the process or use a different port
npm run dev -- --port 3000
```

**Issue: Build fails**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📞 Support

For support, email us at:
- **General Inquiries**: info@anrpvtltd.com
- **Technical Support**: support@anrpvtltd.com
- **Careers**: careers@anrpvtltd.com

---

## 📄 License

Copyright © 2026 ANR PVT LTD. All rights reserved.

This is proprietary software. Unauthorized copying, distribution, or modification is strictly prohibited.

---

## 👥 Team

Built with ❤️ by the ANR PVT LTD Development Team

**Company Website**: [www.anrpvtltd.com](#)  
**GitHub**: [@anrpvtltd](https://github.com/anrpvtltd)  
**LinkedIn**: [ANR PVT LTD](#)

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with React + Vite • Deployed on [Platform Name]

</div>
