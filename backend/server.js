
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import { setupWebSocket } from "./sockets/websocket.js";
import { startSimulator } from "./simulator/ballSimulator.js";

dotenv.config();

const app = express();

// Allowed Frontend URLs
const allowedOrigins = [
    process.env.CLIENT_URL,

    "https://krikbuzz-live-project-v4ay.vercel.app",

    "https://krikbuzz-live-project-v4ay-git-main-ashimsharma49-2220.vercel.app",

    "http://localhost:5173"
].filter(Boolean);

// CORS Configuration
const corsOptions = {
    origin: (origin, callback) => {
        const isVercelPreview =
            /^https:\/\/.*\.vercel\.app$/.test(origin || "");

        if (!origin || allowedOrigins.includes(origin) || isVercelPreview) {
            return callback(null, true);
        }

        console.log("Blocked by CORS:", origin);

        return callback(new Error("Not allowed by CORS"));
    },

    credentials: true,

    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ]
};

// Middleware
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "Server is running"
    });
});

// MongoDB Connection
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
app.use("/api/chat", chatRoutes);

// Local Development WebSocket
if (!process.env.VERCEL) {
    const server = http.createServer(app);

    setupWebSocket(server);

    const PORT = process.env.PORT || 8000;

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log("WebSocket ready at /ws");

        connectDB()
            .then(() => startSimulator())
            .catch((error) => {
                console.error("Live match simulator could not start:", error);
            });
    });
}

// Export Express App for Vercel
export default app;
