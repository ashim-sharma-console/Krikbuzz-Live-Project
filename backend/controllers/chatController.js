import mongoose from "mongoose";
import Chat from "../models/Chat.js";
import User from "../models/User.js";
import { broadcastChat } from "../sockets/websocket.js";

const ROOM_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,39}$/;
const COMMUNITY_ROOM_IDS = ["global", "india", "ipl", "t20", "test", "aus"];
const HASHTAG_PATTERN = /#([a-z0-9_]{2,30})/gi;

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

export const getCommunityStats = async (req, res) => {
    try {
        const [aggregatedStats, recentMessages] = await Promise.all([
            Chat.aggregate([
                { $match: { matchId: { $in: COMMUNITY_ROOM_IDS } } },
                {
                    $group: {
                        _id: { room: "$matchId", user: "$userId" },
                        messageCount: { $sum: 1 }
                    }
                },
                {
                    $facet: {
                        rooms: [
                            {
                                $group: {
                                    _id: "$_id.room",
                                    participants: { $sum: 1 },
                                    messages: { $sum: "$messageCount" }
                                }
                            }
                        ],
                        community: [
                            { $group: { _id: "$_id.user" } },
                            { $count: "participants" }
                        ]
                    }
                }
            ]),
            Chat.find({ matchId: { $in: COMMUNITY_ROOM_IDS } })
                .sort({ createdAt: -1 })
                .limit(500)
                .select("text")
                .lean()
        ]);

        const stats = aggregatedStats[0] || {};
        const roomStats = new Map(
            (stats.rooms || []).map((room) => [room._id, room])
        );
        const trendingCounts = new Map();

        for (const chat of recentMessages) {
            if (typeof chat.text !== "string") continue;

            const tagsInMessage = new Set(
                [...chat.text.matchAll(HASHTAG_PATTERN)]
                    .map((match) => match[1].toLowerCase())
            );

            for (const tag of tagsInMessage) {
                trendingCounts.set(tag, (trendingCounts.get(tag) || 0) + 1);
            }
        }

        const trending = [...trendingCounts.entries()]
            .sort((first, second) => second[1] - first[1])
            .slice(0, 5)
            .map(([tag, messages]) => ({ tag: `#${tag}`, messages }));

        return res.status(200).json({
            success: true,
            participants: stats.community?.[0]?.participants || 0,
            rooms: COMMUNITY_ROOM_IDS.map((id) => {
                const room = roomStats.get(id);
                return {
                    id,
                    participants: room?.participants || 0,
                    messages: room?.messages || 0
                };
            }),
            trending
        });
    } catch (error) {
        console.error("Load community stats error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to load community stats"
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
