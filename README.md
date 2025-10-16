# 🩺 Healthcare Symptom Checker AI

A web-based healthcare symptom checker powered by **Google Gemini AI**.  
It allows users to chat about their symptoms and receive structured health insights such as possible conditions, risk levels, and medical recommendations.

---

## 🚀 Features
- 💬 Conversational chatbot interface for entering symptoms  
- 🤖 Google Gemini AI integration for healthcare-focused responses  
- 📋 Structured AI replies with conditions, risk level & advice  
- 🎨 Modern React UI with glassmorphism and healthcare-themed design  
- ☁️ Ready for deployment on **Vercel** (Frontend + Backend)

---

## 🏗️ Project Structure
```
healthcare-symptom-checker/
│
├── frontend/   → React app (UI + Chat interface)
└── backend/    → Node.js + Express server (Gemini AI integration)
```

---

## ⚙️ Prerequisites
- Node.js (v16 or higher)  
- NPM or Yarn  
- Google Cloud account with **Gemini API access**  
- API key from Google AI Studio  
- Git & GitHub account  

---

## 🔧 Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/healthcare-symptom-checker.git
cd healthcare-symptom-checker
```

### 2️⃣ Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:
```
GEMINI_API_KEY=your_api_key_here
PORT=4000
```

Run the backend:
```bash
node index.js
```

### 3️⃣ Setup Frontend
```bash
cd ../frontend
npm install
```

(Optional) Create `.env` in the frontend folder:
```
REACT_APP_BACKEND_URL=http://localhost:4000
```

Run the frontend:
```bash
npm start
```

---

## 🌐 Deployment (Vercel)
1. Push the code to your GitHub repository.  
2. Go to [Vercel](https://vercel.com/) and import the project.  
3. Deploy **frontend** and **backend** separately:
   - **Frontend:** Root `/frontend`, Build Command → `npm run build`, Output → `build`
   - **Backend:** Root `/backend`, Start Command → `npm start`
4. Add environment variables in Vercel:
   ```
   GEMINI_API_KEY=your_api_key_here
   REACT_APP_BACKEND_URL=https://your-backend.vercel.app
   ```

---

## 🧠 How It Works
1. User enters symptoms via chat.  
2. Backend sends a request to **Gemini AI** with a healthcare-specific prompt.  
3. Gemini returns a structured JSON-like response (conditions, risk, advice).  
4. Frontend formats and displays the results clearly.  

> ⚠️ **Disclaimer:** This app is for educational/demo purposes only and not a substitute for professional medical advice.

---

## 🧩 Tech Stack
- **Frontend:** React, Tailwind CSS, Framer Motion  
- **Backend:** Node.js, Express.js  
- **AI:** Google Gemini API  
- **Deployment:** Vercel  

---

## 📜 License
This project is licensed under the **MIT License**.

---

## 🙌 Acknowledgments
- Google Gemini AI — for intelligent language generation  
- React, Tailwind, and Framer Motion — for the clean, modern UI  

---

### 💙 Created with passion by Bhavesh L
