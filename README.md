# 🧠 AI-Driven Domain-Specific Mock Interviewer  
An advanced AI-powered interview preparation platform that conducts **domain-specific mock interviews**, evaluates your responses, and generates intelligent feedback using modern web technologies and machine learning models.

## 🚀 Overview  
This project is built with a combination of **Next.js, Firebase, Vapi AI voice agents, TailwindCSS, and a custom Machine Learning model**.  
It provides real-time AI-driven interview simulations, feedback, analytics, and an elegant UI experience.

---

## 📋 Table of Contents  
1. 🤖 [Introduction](#introduction)  
2. ⚙️ [Tech Stack](#tech-stack)  
3. 🔋 [Features](#features)  
4. 🤸 [Quick Start](#quick-start)  
5. 🧪 [Machine Learning Model](#machine-learning-model)  
6. 🕸️ [Code Snippets](#snippets)  
7. 🔗 [Assets](#assets)  
8. 🚀 [More](#more)

---

## 🤖 Introduction  
The AI-Driven Mock Interviewer helps users prepare for job interviews through interactive **AI voice agents** and **ML-based answer evaluation**.  
It simulates real interview scenarios, records responses, analyzes performance, and generates actionable insights.

---

## ⚙️ Tech Stack  
- **Next.js** – Frontend + backend logic  
- **Firebase** – Authentication & database  
- **Tailwind CSS** – UI styling  
- **Vapi AI** – Voice-based interview agent  
- **shadcn/ui** – UI components  
- **Google Gemini** – Intelligent question generation  
- **Custom ML Model** – For analyzing responses & scoring  

---

## 🔋 Features  

👉 **User Authentication**  
Secure account creation and login with Firebase.

👉 **Create Domain-Specific Interviews**  
Choose your job role & generate interview questions using AI + ML.

👉 **AI Voice-Based Interview Experience**  
Interact with a real-time Vapi AI voice agent.

👉 **ML-Based Feedback & Scoring**  
Your answers are processed by a **Machine Learning model** to generate:  
- Accuracy score  
- Confidence estimation  
- Keyword match  
- Behavioral scoring  
- Topic relevance

👉 **Dashboard**  
Track all your interviews, performance history, and feedback insights.

👉 **Responsive Modern UI/UX**  
Fully responsive and visually polished interface.

---

## 🤸 Quick Start  

### **Prerequisites**  
Install the following:  
- Git  
- Node.js  
- npm  

### **Clone the Repository**
```bash
git clone https://github.com/Sara250702/AI-Driven-Domain-Specific-Mock-Interviewer.git
cd AI-Driven-Domain-Specific-Mock-Interviewer
```

### **Install Dependencies**
```bash
npm install
```

### **Environment Variables**  
Create a `.env.local` file and add:

```env
NEXT_PUBLIC_VAPI_WEB_TOKEN=
NEXT_PUBLIC_VAPI_WORKFLOW_ID=
GOOGLE_GENERATIVE_AI_API_KEY=

NEXT_PUBLIC_BASE_URL=

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

Fill in your Firebase, Gemini, and Vapi credentials.

### **Run the Project**
```bash
npm run dev
```

Open:  
👉 http://localhost:3000

---

## 🧪 Machine Learning Model  
The interview scoring system uses a custom ML model trained on:

- Candidate response datasets  
- Domain-specific Q/A structures  
- Semantic similarity scoring  
- Behavioral sentiment mapping  

The model outputs:  
✔ Relevance Score  
✔ Tone/Sentiment  
✔ Keyword Density  
✔ Fluency Score  
✔ Final Preparedness Rating  

---

## 🕸️ Snippets  
Reusable code snippets included for:  
- Global styles  
- Utility functions  
- Interview generation prompts  
- Feedback generation logic  
- Sample dummy interviews  

---

## 🔗 Assets  
All UI assets used in this project are available here:  
(https://drive.google.com/drive/folders/1DuQ9bHH3D3ZAN_CFKfBgsaB8DEhEdnog?usp=sharing) 
---

## 🚀 More  
Continue enhancing the project with:  
- Domain-wise difficulty levels  
- Advanced ML scoring  
- Resume-based interview generation  
- Full analytics dashboard  

---

## ⭐ Show Your Support  
If you like this project, feel free to star ⭐ the repository and contribute!
