# 🏏 Krikbuzz Live – System Architecture

## 1. Project Overview

Krikbuzz Live is a real-time cricket match dashboard designed to deliver live scores, ball-by-ball commentary, and instant match updates.

The application follows a MERN-based architecture with WebSocket communication for real-time data delivery.

## 2. Architecture Overview

```text
                USER / BROWSER
                      |
                      v
              REACT FRONTEND
                      |
             HTTP REST API
                      |
                      v
              EXPRESS SERVER
                /         \
               /           \
              v             v
        API ROUTES       WEBSOCKET
              |             |
              v             v
        CONTROLLERS     LIVE CLIENTS
              |
              v
          MONGODB
              ^
              |
        BALL SIMULATOR
```

## 3. Technology Stack

### Frontend
- React.js
- Vite
- CSS
- Axios
- WebSocket Client

### Backend
- Node.js
- Express.js
- REST API
- WebSocket (`ws`)

### Database
- MongoDB
- Mongoose

## 4. Frontend Architecture

The frontend is responsible for displaying match information and receiving live updates.

Main components:

- **Dashboard:** Main application layout.
- **FeaturedMatch:** Displays live match score.
- **Commentary:** Displays ball-by-ball commentary.
- **Leaderboard:** Displays player rankings.
- **Prediction:** Displays match predictions.
- **Chat:** Provides the fan discussion interface.
- **Ask the Match:** Provides a match-related question interface.

### Data Flow

1. React loads initial match data using REST APIs.
2. The frontend connects to the WebSocket server.
3. New ball updates arrive in real time.
4. React updates the scoreboard and commentary.

## 5. Backend Architecture

The backend handles API requests, database operations, and real-time communication.

Main modules:

- **Routes:** Define API endpoints.
- **Controllers:** Handle business logic.
- **Models:** Define MongoDB schemas.
- **Sockets:** Manage WebSocket connections.
- **Simulator:** Generates demo match deliveries.

## 6. Database Architecture

### Match Collection

Stores match information.

Example fields:

```javascript
{
  matchId: "demo",
  teamA: "India",
  teamB: "Australia",
  runs: 120,
  wickets: 3,
  legalBalls: 85,
  innings: 1,
  lastSeq: 85,
  status: "live"
}
```

### Ball Collection

Stores ball-by-ball information.

```javascript
{
  matchId: "demo",
  seq: 1,
  innings: 1,
  over: 0,
  ball: 1,
  batsman: "Virat Kohli",
  bowler: "Pat Cummins",
  runs: 4,
  wicket: false,
  legal: true,
  commentary: "A boundary!"
}
```

## 7. Real-Time WebSocket Architecture

WebSocket provides a persistent connection between the frontend and backend.

Connection endpoint:

```text
ws://localhost:8000/ws?matchId=demo&since=0
```

When a new ball is generated:

1. The simulator creates a ball record.
2. The