import mongoose from "mongoose";
import Chat from "../models/Chat.js";
import User from "../models/User.js";
import { broadcastChat } from "../sockets/websocket.js";

const ROOM_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,39}$/;

const toMessage = (chat) => {
    const name = chat.name || "Cricket Fan";
    const createdAt = chat.createdAt;
    const username = name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "");

    return {
        id: String(chat._id),
        room: chat.matchId,
        userId: String(chat.userId),
        name,
        username: `@${username || "fan"}`,
        avatar: name.trim().charAt(0).toUpperCase() || "F",
        message: chat.text,
        createdAt,
        time: createdAt
            ? new Date(createdAt).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
            })
            : "",
        likes: 0
    };
};

const validateRoomId = (roomId) =>
    typeof roomId === "string" && ROOM_ID_PATTERN.test(roomId);

export const getRoomMessages = async (req, res) => {
    const { roomId } = req.params;

    if (!validateRoomId(roomId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid chat room"
        });
    }

    try {
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
        const chats = await Chat.find({ matchId: roomId })
            .sort({ createdAt: -1, _id: -1 })
            .limit(limit)
            .lean();

        return res.status(200).json({
            success: true,
            messages: chats.reverse().map(toMessage)
        });
    } catch (error) {
        console.error("Load chat messages error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to load chat messages"
        });
    }
};

export const sendRoomMessage = async (req, res) => {
    const { roomId } = req.params;
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";

    if (!validateRoomId(roomId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid chat room"
        });
    }

    if (!text || text.length > 500) {
        return res.status(400).json({
            success: false,
            message: "Message must be between 1 and 500 characters"
        });
    }

    if (!mongoose.isValidObjectId(req.user?.id)) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    try {
        const user = await User.findById(req.user.id).select("name");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found"
            });
        }

        const chat = await Chat.create({
            matchId: roomId,
            userId: user._id,
            name: user.name,
            text
        });
        const message = toMessage(chat);

        broadcastChat(roomId, message);

        return res.status(201).json({
            success: true,
            message
        });
    } catch (error) {
        console.error("Send chat message error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to send chat message"
        });
    }
};
