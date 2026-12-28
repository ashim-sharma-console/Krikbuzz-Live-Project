import express from "express";
import { getRoomMessages, sendRoomMessage } from "../controllers/chatController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:roomId/messages", isAuthenticated, getRoomMessages);
router.post("/:roomId/messages", isAuthenticated, sendRoomMessage);

export default router;
