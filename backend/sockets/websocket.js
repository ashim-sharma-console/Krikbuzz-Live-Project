
import { WebSocketServer, WebSocket } from "ws";
import Ball from "../models/Ball.js";

const clients = new Set();

const getRoomOnlineCount = (roomId) =>
    [...clients].filter(
        (client) =>
            client.roomId === roomId &&
            client.ws.readyState === WebSocket.OPEN
    ).length;

const broadcastRoomPresence = (roomId) => {
    const payload = JSON.stringify({
        type: "chat:presence",
        roomId,
        onlineCount: getRoomOnlineCount(roomId)
    });

    for (const client of clients) {
        if (
            client.roomId === roomId &&
            client.ws.readyState === WebSocket.OPEN
        ) {
            client.ws.send(payload);
        }
    }
};

const removeClient = (client) => {
    if (clients.delete(client) && client.roomId) {
        broadcastRoomPresence(client.roomId);
    }
};

export const setupWebSocket = (server) => {

    const wss = new WebSocketServer({
        noServer: true
    });

    server.on("upgrade", (request, socket, head) => {

        const url = new URL(
            request.url,
            `http://${request.headers.host}`
        );

        if (url.pathname !== "/ws") {
            socket.destroy();
            return;
        }

        wss.handleUpgrade(request, socket, head, (ws) => {
            wss.emit("connection", ws, request);
        });
    });

    wss.on("connection", async (ws, request) => {

        const url = new URL(
            request.url,
            `http://${request.headers.host}`
        );

        const roomId = url.searchParams.get("roomId");

        if (roomId && /^[a-z0-9][a-z0-9-]{0,39}$/.test(roomId)) {
            const client = {
                ws,
                roomId,
                replaying: false,
                pending: []
            };

            clients.add(client);
            ws.send(JSON.stringify({
                type: "chat:connected",
                roomId,
                onlineCount: getRoomOnlineCount(roomId)
            }));
            broadcastRoomPresence(roomId);

            ws.on("close", () => removeClient(client));
            ws.on("error", () => removeClient(client));
            return;
        }

        const matchId = url.searchParams.get("matchId");

        const since = Math.max(
            0,
            Number(url.searchParams.get("since")) || 0
        );

        if (!matchId) {
            ws.close(1008, "Match ID required");
            return;
        }

        const client = {
            ws,
            matchId,
            replaying: true,
            pending: []
        };

        // Register before replay
        clients.add(client);

        try {

            const missedBalls = await Ball.find({
                matchId,
                seq: { $gt: since }
            }).sort({ seq: 1 });

            if (ws.readyState !== WebSocket.OPEN) {
                clients.delete(client);
                return;
            }

            let lastSentSeq = since;

            // Send missed balls
            for (const ball of missedBalls) {

                if (ws.readyState !== WebSocket.OPEN) break;

                ws.send(JSON.stringify({
                    type: "ball",
                    ...ball.toObject()
                }));

                lastSentSeq = ball.seq;
            }

            // Send live balls received during replay
            client.pending.sort((a, b) => a.seq - b.seq);

            client.replaying = false;

            for (const ball of client.pending) {

                if (ball.seq <= lastSentSeq) continue;

                if (ws.readyState !== WebSocket.OPEN) break;

                ws.send(JSON.stringify({
                    type: "ball",
                    ...ball
                }));

                lastSentSeq = ball.seq;
            }

            client.pending = [];

            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({
                    type: "connected",
                    matchId,
                    lastSeq: lastSentSeq
                }));
            }

        } catch (error) {

            console.error("WebSocket replay error:", error);

            ws.close(1011, "Replay failed");

            clients.delete(client);
        }

        ws.on("close", () => {
            clients.delete(client);
        });

        ws.on("error", () => {
            clients.delete(client);
        });

    });

    return wss;
};

// Broadcast ball to all fans
export const broadcastBall = (matchId, ball) => {

    const message = {
        type: "ball",
        ...ball
    };

    for (const client of clients) {

        if (client.matchId !== matchId) continue;

        if (client.ws.readyState !== WebSocket.OPEN) continue;

        if (client.replaying) {
            client.pending.push(ball);
            continue;
        }

        client.ws.send(JSON.stringify(message));
    }
};

export const broadcastChat = (roomId, message) => {
    const payload = JSON.stringify({
        type: "chat",
        ...message,
        room: roomId
    });

    for (const client of clients) {
        if (client.roomId !== roomId || client.ws.readyState !== WebSocket.OPEN) {
            continue;
        }

        client.ws.send(payload);
    }
};
