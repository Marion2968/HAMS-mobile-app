# Homework and Assignment Management System (HAMS) — Mobile Application

| Project Metadata | Details |
| :--- | :--- |
| **Project Title** | Homework and Assignment Management System (HAMS) — Mobile App |
| **Developer** | Kaladi Esther Marion |
| **Institution** | Gulu University |
| **Programme** | Bachelor of Information and Communication Technology |
| **Submission Date** | November 2026 |

---

## 1. Executive Summary

The **Homework and Assignment Management System (HAMS) Mobile Application** is a cross-platform mobile client built with **React Native** and **Expo** to extend school assignment tracking, submission monitoring, and academic announcements to mobile devices. Designed for **Primary** and **Secondary** school environments, the mobile app connects **Teachers**, **Students**, and **Parents/Guardians** on the go.

---

## 2. Core Objectives & Features

- **Mobile-First Academic Access:** Allow teachers, students, and parents/guardians to view homework, deadlines, and school notices directly from their smartphones.
- **Role-Based Navigation:** Provide tailored screens and workflows for **Teachers**, **Students**, and **Parents/Guardians**.
- **Multi-Level School Support:** Support class and subject structures across both **Primary** and **Secondary** school levels.
- **Assignment & Grading Tracking:** Enable students to view tasks and feedback while instructors monitor coursework status.
- **Relational Database Integration:** Backed by the normalized MySQL schema (`school_homework_db.sql`) for persistent storage of users, assignments, submissions, grades, and announcements.

---

## 3. System Architecture & Technology Stack

| Layer | Technology | Role in System |
| :--- | :--- | :--- |
| **Mobile Framework** | React Native & Expo | Cross-platform mobile UI components and runtime environment |
| **Navigation & Logic** | JavaScript (ES6+) | Screen routing, state management, and user interaction handlers |
| **Database Engine** | MySQL (`school_homework_db.sql`) | Relational persistence for academic records and coursework |
| **Local Server Environment** | XAMPP (Apache & phpMyAdmin) | Local MySQL database hosting and schema deployment |
| **Runtime & Package Manager** | Node.js & npm | Dependency installation and Expo Metro bundler execution |

### 3.1 Repository Directory Structure

```text
├── assets/                 # App icons, splash screens, and static media
├── src/                    # Application screens, components, navigation, and logic
├── App.js                  # Root React Native application component
├── app.json                # Expo configuration, app metadata, and platform settings
├── index.js                # Application entry point
├── package.json            # Project metadata, dependencies, and npm scripts
├── package-lock.json       # Deterministic dependency tree lockfile
├── school_homework_db.sql  # Complete MySQL database schema and initial dataset
├── .gitignore              # Version control exclusions (node_modules, .expo)
├── LICENSE                 # MIT License
└── README.md               # Project documentation and local setup instructions
```

---

## 4. Installation & Local Execution Guide

### 4.1 System Prerequisites
- **Node.js** (v18.0 or later) and **npm** installed on the host machine.
- **XAMPP** (or an equivalent local MySQL/MariaDB server with phpMyAdmin).
- **Expo Go** app installed on an Android/iOS device (optional if running in a web browser).

### 4.2 Database Setup
1. Open the **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Open `http://localhost/phpmyadmin/` in your browser.
3. Create a new database named **`school_homework_db`**.
4. Open the **Import** tab inside `school_homework_db`, choose `school_homework_db.sql` from the root of this repository, and run the import.

### 4.3 Running the Mobile Application
1. Download or clone this repository and extract it to a local folder.
2. Open a terminal inside the root project folder containing `package.json`.
3. Install all required dependencies:
   ```bash
   npm install
   ```
   > **Note for Windows PowerShell Users:** If script execution policies restrict `npm`, run `npm.cmd install` instead.
4. Start the Expo development server:
   ```bash
   npx expo start
   ```
   *(Alternatively, run `npm start` or `npm.cmd start`.)*
5. Open the app in your **web browser** by pressing **`w`** in the terminal (or scan the QR code in the terminal using **Expo Go** on a mobile device connected to the same Wi-Fi network).

---

## 5. Verification & Quality Assurance

- **Clean Dependency Resolution:** Verified that `npm install` reconstructs `node_modules` cleanly from `package.json` and `package-lock.json`.
- **Browser & Bundle Execution:** Verified that `npx expo start` and launching in the web browser (`w`) bundle and render `App.js`, `index.js`, `app.json`, `assets/`, and `src/` without missing path errors.
- **Database Schema Portability:** Verified that `school_homework_db.sql` imports cleanly into MySQL via phpMyAdmin.
