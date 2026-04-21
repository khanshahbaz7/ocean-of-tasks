# 🌊 Deep Sea Tasks

Deep Sea Tasks is a unique, immersive task management application that transforms your to-do list into a vibrant underwater ecosystem. Built with the MERN stack (MongoDB, Express, React, Node.js), it offers a visually engaging way to track your productivity.

## 🐠 What is this project about?

In Deep Sea Tasks, every task you create is represented by a colorful fish swimming in a digital ocean. The goal is to move away from boring, static lists and provide a dynamic environment where:
- **Tasks come to life:** Your "to-do" items are no longer just text; they are part of a living reef.
- **Visual Status Tracking:** Monitor your progress through an interactive canvas and a sleek sidebar overview.
- **Immersive Design:** Features glassmorphism UI, smooth animations, and ocean-themed aesthetics to make productivity feel less like a chore.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ocean-task.git
cd ocean-task
```

### 2. Backend Setup
Navigate to the `backend` directory:
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
The app should now be running at `http://localhost:5173`.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, Vanilla CSS (Glassmorphism), Canvas API for animations.
- **Backend:** Node.js, Express.
- **Database:** MongoDB with Mongoose.
- **State Management:** React Context API.

---

## ⚠️ Current Issues & Limitations
- **No Authentication:** Currently, all tasks are shared/global. There is no user login system.
- **Basic Fish Logic:** Fish animations are randomized and don't yet fully reflect task priority or deadlines visually.
- **Mobile Optimization:** The canvas view is best experienced on desktop; mobile responsiveness needs improvement.

---

## 🔮 Future Plans & Features

We aim to turn this into a fully functional productivity gamification tool:
- **🔒 User Accounts:** Individual accounts with private oceans.
- **🐡 Species Variety:** Assign different fish species based on task categories (e.g., Sharks for high priority, Jellyfish for recurring tasks).
- **🪸 Coral Growth:** Successfully completing tasks helps grow a coral reef in the background.
- **🎵 Ambient Soundscape:** Add optional relaxing ocean sounds and bubble effects.
- **📱 Mobile App:** A dedicated mobile version using React Native or improved PWA support.
- **🔔 Smart Notifications:** Get reminded of deadlines with "bubbling" alerts.

---

## 🤝 Contributing
Feel free to fork this project, open issues, or submit pull requests. Let's build the most relaxing task manager together!

---
*Designed to make managing your tasks a more enjoyable experience.*
