
import { useEffect, useRef, useState } from "react";
import axios from "axios";

const API = (import.meta.env.VITE_API_URL || "http://localhost:8000")
    .replace(/\/+$/, "");
const WS = import.meta.env.VITE_WS_URL;

const buildWebSocketUrl = (matchId, since) => {
    const url = new URL(WS || API);

    if (!WS) {
        url.pathname = "/ws";
        url.search = "";
    } else {
        const path = url.pathname.replace(/\/+$/, "");
        url.pathname = path.endsWith("/ws") ? path : `${path}/ws`;
    }

    if (url.protocol === "http:" || url.protocol === "https:") {
        url.protocol = url.protocol === "https:" || window.location.protocol === "https:"
            ? "wss:"
            : "ws:";
    } else if (url.protocol === "ws:" && window.location.protocol === "https:") {
        url.protocol = "wss:";
    }

    url.searchParams.set("matchId", matchId);
    url.searchParams.set("since", String(since));
    return url.toString();
};

export default function useLiveMatch(matchId = "demo") {

    const [match, setMatch] = useState(null);
    const [balls, setBalls] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [connectionStatus, setConnectionStatus] = useState("connecting");

    const lastSeq = useRef(0);

    useEffect(() => {

        let socket;
        let retryTimer;
        let pollTimer;
        let polling = false;
        let cancelled = false;

        const applyBall = (data) => {
            const sequence = Number(data.seq);

            if (!Number.isFinite(sequence) || sequence <= lastSeq.current) return;

            lastSeq.current = sequence;
            setBalls(prev => [...prev, data].slice(-500));
            setMatch(prev => {
                if (!prev) return prev;

                const newInnings = data.innings !== prev.innings;

                return {
                    ...prev,
                    innings: data.innings,
                    runs: newInnings ? data.runs : prev.runs + data.runs,
                    wickets: newInnings
                        ? (data.wicket ? 1 : 0)
                        : prev.wickets + (data.wicket ? 1 : 0),
                    legalBalls: newInnings
                        ? (data.legal ? 1 : 0)
                        : prev.legalBalls + (data.legal ? 1 : 0),
                    firstInningsRuns: newInnings && data.innings === 2
                        ? prev.runs
                        : newInnings && data.innings === 1
                            ? null
                            : prev.firstInningsRuns,
                    firstInningsWickets: newInnings && data.innings === 2
                        ? prev.wickets
                        : newInnings && data.innings === 1
                            ? null
                            : prev.firstInningsWickets,
                    lastSeq: sequence
                };
            });
        };

        const pollBalls = async () => {
            if (cancelled || polling) return;

            polling = true;

            try {
                const response = await axios.get(
                    `${API}/api/matches/${matchId}/balls`,
                    {
                        params: { since: lastSeq.current },
                        timeout: 10000
                    }
                );

                if (cancelled) return;

                if (!Array.isArray(response.data.balls)) {
                    throw new Error("Invalid ball updates response");
                }

                response.data.balls.forEach(applyBall);
                setConnectionStatus("polling");
                setError("");
            } catch (err) {
                if (!cancelled) {
                    setConnectionStatus("offline");
                    setError(
                        err.response?.data?.message ||
                        err.message ||
                        "Unable to load live updates"
                    );
                }
            } finally {
                polling = false;
            }
        };

        const startPolling = () => {
            if (pollTimer) return;

            setConnectionStatus("polling");
            pollBalls();
            pollTimer = window.setInterval(pollBalls, 3000);
        };

        const stopPolling = () => {
            if (pollTimer) {
                window.clearInterval(pollTimer);
                pollTimer = null;
            }
        };

        const scheduleReconnect = () => {
            if (!cancelled && !retryTimer) {
                retryTimer = window.setTimeout(() => {
                    retryTimer = null;
                    connectSocket();
                }, 2000);
            }
        };

        const loadMatch = async () => {

            try {

                setLoading(true);
                setError("");
                setConnectionStatus("connecting");

                // Fetch match
                const matchResponse = await axios.get(
                    `${API}/api/matches`
                );

                const currentMatch =
                    matchResponse.data.matches?.find(
                        item => item.matchId === matchId
                    );

                if (!currentMatch) {
                    throw new Error("Match not found");
                }

                if (cancelled) return;

                // Fetch previous balls
                const ballResponse = await axios.get(
                    `${API}/api/matches/${matchId}/balls`,
                    {
                        params: { since: 0 }
                    }
                );

                if (cancelled) return;

                const previousBalls = ballResponse.data.balls || [];

                setBalls(previousBalls);

                lastSeq.current = currentMatch.lastSeq || 0;
                setMatch(currentMatch);

                setLoading(false);

                connectSocket();

            } catch (err) {

                if (!cancelled) {
                    setError(
                        err.response?.data?.message ||
                        err.message ||
                        "Unable to load match"
                    );

                    setLoading(false);
                }
            }
        };

        const connectSocket = () => {

            if (cancelled) return;

            setConnectionStatus("connecting");

            try {
                socket = new WebSocket(buildWebSocketUrl(matchId, lastSeq.current));

                socket.onopen = () => {
                    stopPolling();
                    setConnectionStatus("connected");
                    setError("");
                    console.log("Live WebSocket connected");
                };

                socket.onmessage = (event) => {

                    try {
                        const data = JSON.parse(event.data);

                        if (data.type !== "ball" || data.matchId && data.matchId !== matchId) return;

                        applyBall(data);
                    } catch (err) {
                        console.error("Invalid live message:", err);
                    }
                };

                socket.onerror = (err) => {
                    console.error("WebSocket error:", err);
                };

                socket.onclose = () => {
                    if (!cancelled) {
                        setConnectionStatus("reconnecting");
                        startPolling();
                        scheduleReconnect();
                    }
                };

            } catch (err) {
                console.error("Unable to create live WebSocket:", err);
                setConnectionStatus("reconnecting");
                startPolling();
                scheduleReconnect();
            }
        };

        loadMatch();

        return () => {

            cancelled = true;

            window.clearTimeout(retryTimer);
            stopPolling();

            if (socket) {
                socket.onclose = null;
                socket.close();
            }

        };

    }, [matchId]);

    const overs = match
        ? `${Math.floor(match.legalBalls / 6)}.${match.legalBalls % 6}`
        : "0.0";

    const runRate = match?.legalBalls
        ? (match.runs / (match.legalBalls / 6)).toFixed(2)
        : "0.00";

    return {
        match,
        balls,
        overs,
        runRate,
        loading,
        error,
        connectionStatus,
        lastSeq: lastSeq.current
    };
}
