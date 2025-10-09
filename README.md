# 🧠 Personal AI Assistant – Full Stack Chat Application

This is a full-stack chat application that serves as a **personal AI assistant** focused on **travel planning** and **gift recommendations**.  
The project is divided into two main parts:
- **Client (Frontend)** – React + TypeScript + MUI  
- **Server (Backend)** – Node.js + Express + Socket.IO
- 
## 🧩 Features

### 💬 Chat Assistant
- Real-time messaging powered by **Socket.IO**
- AI-generated responses with live streaming
- Typewriter animation for smooth AI replies
- “Thinking” indicator for AI processing state
- Local message history persistence using `localStorage`
- At the end of the conversation, you can ask to summarize the conversation from the bot itself

### 🌗 UI/UX
- Responsive, modern design
- Dark & light theme support
- Smooth scroll and auto-scroll to latest messages
- Timestamp for each message
- Typing animation and avatars for both user & assistant

### ⚙️ Backend
- WebSocket-based real-time streaming API
- Conversation tracking using `conversationId`
- Modular architecture for easy scalability

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Frontend** | React, TypeScript, Material UI, Socket.IO Client |
| **Backend** | Node.js, Express.js, Socket.IO, OpenAI SDK |
| **Deployment** | Netlify (Frontend), Railway / Render (Backend) |
| **Version Control** | Git & GitHub |

---

## 🧰 Installation & Setup

### 🖥️ Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
🧩 Setup the Server
bash
Copy code
cd server
npm install
Create a .env file inside the server/ directory:

ini
Copy code
PORT=5000
OPENAI_API_KEY=your_openai_api_key
Then start the backend:

bash
Copy code
npm run dev
By default, the server runs at:
➡️ http://localhost:5000

💻 Setup the Client
bash
Copy code
cd ../client
npm install
Create a .env file inside client/ directory:

ini
Copy code
VITE_SERVER_URL=http://localhost:5000
Run the frontend:

bash
Copy code
npm run dev
Frontend runs at:
➡️ http://localhost:5173

🧪 Build Commands
Frontend
bash
Copy code
cd client
npm run build
Backend
bash
Copy code
cd server
npm run build
