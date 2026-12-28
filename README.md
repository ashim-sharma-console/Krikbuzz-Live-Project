# Krikbuzz-Live-Project
# 🏏 Krikbuzz Live – Real-Time Cricket Dashboard

Krikbuzz Live is a real-time cricket match dashboard that provides live scores, ball-by-ball commentary, and match updates. It is built using the MERN stack with WebSocket technology.

## 🚀 Features

- Live cricket score updates
- Real-time ball-by-ball commentary
- Automatic demo match simulation
- Live overs and run rate calculation
- Responsive and mobile-friendly dashboard
- Backend API integration
- WebSocket-based live updates
- MongoDB database integration

## 🛠️ Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- WebSocket (ws)

## 📁 Project Structure

```text
Krikbuzz-Live/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── sockets/
│   ├── simulator/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Krikbuzz-Live
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8000
MONGO_URI=
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000/ws
```

Start the frontend:

```bash
npm run dev
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server status |
| GET | `/api/matches` | Get all matches |
| GET | `/api/matches/:id/balls` | Get ball-by-ball data |
| GET | `/api/chat/:roomId/messages` | Load recent room messages (Bearer token required) |
| POST | `/api/chat/:roomId/messages` | Save and broadcast a room message (Bearer token required) |
| WS | `/ws?matchId=demo&since=0` | Real-time match updates |
| WS | `/ws?roomId=global` | Real-time chat room updates |

Chat history and message sending require a signed-in user. WebSocket delivery requires the backend to run as a persistent Node.js server; serverless deployments such as Vercel do not keep WebSocket connections open.

## 🎮 Demo Match

The local backend starts an automatically running demo match after MongoDB connects. The dashboard reads scores from `/api/matches`, and ball-by-ball updates are streamed through `/ws`.

- Demo Match ID: `demo`
- Automatic ball updates
- Live score and over calculation
- Real-time commentary through WebSocket

This is simulated demo data, not a feed from a live cricket provider. The simulator needs a persistent Node.js process, so it does not run on the Vercel serverless deployment; use a long-running backend host for the demo stream.

## 🌐 Live Demo

**Frontend:** YOUR_DEPLOYED_FRONTEND_URL

**Backend:** YOUR_DEPLOYED_BACKEND_URL

## 👨‍💻 Developer

**Project Name:** Krikbuzz Live

**Project Type:** Real-Time Cricket Dashboard

**Built With:** MERN Stack

---

⭐ If you like this project, consider giving it a star on GitHub!

