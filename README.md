# CareerForge – AI-Powered Career Readiness Platform

CareerForge is a full-stack **AI-driven SaaS platform** designed to guide students from *classroom learning to offer letter*.  
It integrates **resume optimization, skills assessment, mock interviews, personalized course recommendations, and job matching** into one unified system.

This project provides students with an end-to-end preparation ecosystem through:

- AI-powered resume analysis  
- ATS-score improvement suggestions  
- Mock interview sessions (speech + facial analysis)  
- Personalized learning path  
- Skill-based job recommendations  
- Dashboard tracking and analytics  

CareerForge aims to reduce chaos during placement preparation by providing **a single platform for everything** a student needs.

---

## 🚀 Key Features

### 📝 AI Resume Analyzer
- Extracts skills, keywords, strengths, and missing areas  
- Computes ATS-compatibility score  
- Suggests improvements based on target job role  
- Uses NLP and keyword-matching techniques

### 🎯 Personalized Job Recommendations
- Matches user skills with live/saved job data  
- Semantic job similarity algorithm using embeddings  
- Filters by role, skills, experience, and tech stack

### 🧠 AI Interview Preparation
- HR & technical mock interview sessions  
- Webcam + microphone-based evaluation  
- Speech clarity, pace, confidence scoring  
- Facial-expression & engagement detection  
- Interview history + improvement tracking

### 📚 AI-Based Course Recommendations
- Detects skill gaps from resume and test scores  
- Suggests curated learning paths  
- Helps user gradually upskill for the target role

### 📊 Student Dashboard
- View progress, analytics, job suggestions, interviews, resume score  
- Clean UI with modern components built using **Next.js + Tailwind**

---

## 🛠️ Tech Stack

### Frontend
- Next.js 14  
- React  
- TypeScript  
- Tailwind CSS  
- ShadCN/UI components  

### Backend
- Node.js / Next.js API Routes  
- Python (AI microservices)  
- FastAPI / Flask  

### AI & ML Modules
- NLP for resume scoring  
- Embeddings for job similarity  
- OpenCV, MediaPipe for face analysis  
- TensorFlow / PyTorch for models  
- Speech analysis (ASR, prosody)

### Database
- PostgreSQL / MySQL  
- MongoDB / Firebase  

### Deployment
- Vercel  
- AWS / Firebase  

---

## 🧩 System Architecture Overview

```
Frontend (Next.js UI)
       |
       v
API Gateway (Node.js / Next.js API Routes)
       |
       v
-----------------------------------------
|          AI Microservices             |
| ------------------------------------- |
| Resume Analyzer (NLP)                 |
| Job Matching Engine (Embeddings)      |
| Course Recommender (ML)               |
| Interview Engine (CV + Speech)        |
-----------------------------------------
       |
       v
Database Layer (PostgreSQL + MongoDB)
```

---

## 📂 Folder Structure

```
CareerForge/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── jobs/
│   │   ├── analyze/
│   │   ├── interviews/
│   │   └── api/
│   ├── components/
│   └── lib/
│
├── backend/
│   ├── resume_analyzer/
│   ├── job_matcher/
│   ├── interview_engine/
│   └── requirements.txt
│
├── public/
│
├── package.json
├── next.config.js
├── README.md
└── tsconfig.json
```

---

## ⚙️ Local Development Setup

### 1. Clone the repository
```
git clone https://github.com/SGCODEX/CareerForge
cd CareerForge
```

### 2. Install frontend dependencies
```
npm install
```

### 3. Run the development server
```
npm run dev
```

### 4. Setup Backend (Python AI services)
```
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## 🔌 API Endpoints (Sample)

| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/resume/score | POST | Score résumé + suggestions |
| /api/jobs/recommend | GET | Job recommendations |
| /api/interview/start | POST | Initialize mock interview |
| /api/interview/evaluate | POST | Evaluate video/audio |

---

## 🖼️ Screenshots
*(Add your screenshots in /public/screenshots and link below)*

```
![Dashboard](./screenshots/dashboard.png)
![Resume Analyzer](./screenshots/resume.png)
![Jobs](./screenshots/jobs.png)
![Interview](./screenshots/interview.png)
```

---

## 🤝 Contributing

1. Fork the repo  
2. Create a feature branch  
3. Submit a PR  

---

## 📄 License

MIT License

---

## 🙌 Authors & Maintainers

**Shivam Gupta**  
**Shital Kashyap**  
Linktree: https://linktr.ee/SGCODEX
