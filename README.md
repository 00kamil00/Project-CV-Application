# 📄 CV Application

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://project-cv-application-kohl.vercel.app)
[![The Odin Project](https://img.shields.io/badge/The_Odin_Project-React_Course-cc9543?style=for-the-badge&logo=theodinproject&logoColor=white)](https://www.theodinproject.com/)

A sleek, real-time CV/résumé builder built with **React** and **Vite** as part of [The Odin Project](https://www.theodinproject.com/) curriculum. Enter your details on the left, watch your formatted résumé update live on the right, and export a clean, print-ready PDF with a single click.

🔗 **Live Preview:** [project-cv-application-kohl.vercel.app](https://project-cv-application-kohl.vercel.app)

---

## ✨ Key Features

- **Real-Time Live Preview:** Every keystroke immediately updates the formatted document preview side-by-side.
- **Complete Résumé Sections:** Dedicated forms for **Contact Info**, **Professional Summary**, **Work Experience**, **Education**, **Projects**, and **Skills**.
- **Multi-Entry Support & Validation:** Save multiple entries for Experience, Education, and Projects while preventing accidental empty submissions.
- **Seamless Edit Mode:** Click **Edit** on any saved entry in the preview to pull its data straight back into the form for quick revisions.
- **Print-Ready PDF Export:** Built-in `@media print` styling hides UI controls and buttons so you can save or print a clean, professional PDF directly from your browser.

---

## 🛠️ Built With

- **React** (Hooks: `useState`, controlled inputs, lifted state architecture)
- **Vite** (Fast development server & production bundler)
- **CSS3** (Custom dark-mode editor UI, responsive layout & `@media print` stylesheet)
- **JavaScript (ES6+)**

---

## 🎯 Project Milestones

- [x] **Project Setup:** Initialize React + Vite application structure.
- [x] **Core Sections:** Implement controlled forms for Contact, Summary, Experience, Education, Projects, and Skills.
- [x] **Live Preview & PDF Export:** Real-time document rendering and `@media print` PDF export.
- [x] **Multi-Entry & Edit Workflow:** Support multiple saved entries with empty-form validation and one-click editing.
- [x] **Deployment:** Deployed live on Vercel.

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── Contact.jsx       # Personal & contact details form
│   ├── Summary.jsx       # Professional summary input
│   ├── Experience.jsx    # Work history form with save trigger
│   ├── Education.jsx     # Academic background form
│   ├── Project.jsx       # Portfolio projects form
│   ├── Skills.jsx        # Technical & soft skills input
│   └── CVPreview.jsx     # Live formatted résumé & PDF print trigger
├── styles/               # Modular component & print stylesheets
├── App.jsx               # Centralized state management & edit/save handlers
└── main.jsx              # Application entry point
```

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/00kamil00/Project-CV-Application.git](https://github.com/00kamil00/Project-CV-Application.git)
   cd Project-CV-Application
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```