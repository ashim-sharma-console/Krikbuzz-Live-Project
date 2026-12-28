import express from "express";
import {
    getCommunityStats,
    getRoomMessages,
    sendRoomMessage
} from "../controllers/chatController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/community/stats", isAuthenticated, getCommunityStats);
router.get("/:roomId/messages", isAuthenticated, getRoomMessages);
router.post("/:roomId/messages", isAuthenticated, sendRoomMessage);

export default router;
