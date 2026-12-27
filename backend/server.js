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

// Connect MongoDB before API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);

// Local development only
if (!process.env.VERCEL) {
    const server = http.createServer(app);

    setupWebSocket(server);

    const PORT = process.env.PORT || 8000;

    server.listen(PORT, async () => {
        console.log(`Server running on port ${PORT}`);
        console.log("WebSocket ready at /ws");
    });
}

// Vercel Serverless Function
export default app;