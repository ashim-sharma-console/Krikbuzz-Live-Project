
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";

import { setupWebSocket } from "./sockets/websocket.js";
import { startSimulator } from "./simulator/ballSimulator.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// Health Check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "Server is running"
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);

// WebSocket
setupWebSocket(server);

// Start Server
const PORT = process.env.PORT || 8000;

const startServer = async () => {
    try {
        await connectDB();

        // await startSimulator();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("WebSocket ready at /ws");
            // console.log("Demo simulator started");
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
