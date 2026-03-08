# 🚫 Toxic Word Detection System

[![ML-Powered](https://img.shields.io/badge/ML-Powered-blue.svg)](https://tensorflow.org)
[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61dafb.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933.svg)](https://nodejs.org/)
[![Flask](https://img.shields.io/badge/ML%20Server-Flask-black.svg)](https://flask.palletsprojects.com/)

An advanced Machine Learning solution to detect and categorize cyberbullying, toxicity, and sarcasm in public digital spaces.

## 🌟 Overview

**Toxic Word** is a full-stack application that leverages Deep Learning to monitor public discourse. Unlike traditional filters that work on simple keyword blacklists, this system analyzes the **intent** and **severity** of comments, allowing for a nuanced approach to community moderation.

---

## 🏗️ Project Architecture

The system is composed of three primary modules:

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, TailwindCSS | User Interface & Dashboards |
| **Backend** | Node.js, Express, MongoDB | Orchestration, User Management & Persistence |
| **ML Server** | Python, Flask, Keras | Toxicity Inference & Classification |

---

## 🔄 Core Application Flow (Intelligence)

The application does not block blindly; it uses a sophisticated multi-stage validation process.

### 1. New Post Lifecycle
- **Submission**: User submits a post.
- **Inference**: Backend sends content to the ML Server (Port 5001).
- **Categorization**: ML model predicts scores for `toxic`, `insult`, `obscene`, `threat`, and `identity_hate`.
- **Validation**: 
  - If scores are low, the post is marked `verified: true` and goes live.
  - If high, it is marked `verified: false` and sent to the **Super User Review Queue**.

### 2. Comment Lifecycle (Inline Protection)
- Comments are analyzed in real-time.
- If the ML score exceeds a specific threshold (toxic > 0.1), the comment is **rejected immediately** and never stored.

---

## 🚀 Execution & Setup Guide

### Prerequisites
- Node.js (v16+)
- Python 3.8+
- MongoDB

### Step 1: ML Server (The Brain)
```bash
cd miniproject/miniproject/ml-server
pip install -r requirements.txt
flask run --port=5001
```

### Step 2: Backend (The Heart)
1. Navigate to `miniproject/miniproject/backend-mini-project`.
2. `npm install`
3. Setup `.env` (Use `.env.example` as a template).
4. `node server.js` (Runs on Port 5000).

### Step 3: Frontend (The Face)
1. Navigate to `miniproject/miniproject/frontend-mini-project`.
2. `npm install`
3. `npm run dev` (Runs on Port 5173).

---

## 🔒 Security & Optimization

To ensure a production-ready repository, the following enhancements were implemented:

- **Secret Masking**: All sensitive credentials removed from Git history.
- **Optimized Repository**: Excluded heavy `node_modules`, `mlenv`, and `.zip` files via a robust `.gitignore`.
- **Environment Templates**: Provided `.env.example` for secure deployment.
- **Clean Git History**: Consolidted nested repositories into a single unified workspace.

---

## 👤 Super User Access

Accounts with the type `Core` have access to the **Review Dashboard**, where they can manually override ML decisions to ensure 100% moderation accuracy.

Developed by **[Manikandan](https://github.com/manikandans007)**
