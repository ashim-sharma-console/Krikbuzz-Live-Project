import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import { setupWebSocket } from "./sockets/websocket.js";

dotenv.config();

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    process.env.CLIENT_URL,
    "https://krikbuzz-live-project-v4ay.vercel.app",
    "http://localhost:5173"
].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "Server is running"
    });
});

// MongoDB connection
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

// Local development WebSocket only
if (!process.env.VERCEL) {
    const server = http.createServer(app);

    setupWebSocket(server);

    const PORT = process.env.PORT || 8000;

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log("WebSocket ready at /ws");
    });
}

export default app;