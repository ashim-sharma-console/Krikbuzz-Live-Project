
import { useEffect, useRef, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;
const WS = import.meta.env.VITE_WS_URL;

export default function useLiveMatch(matchId = "demo") {

    const [match, setMatch] = useState(null);
    const [balls, setBalls] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const lastSeq = useRef(0);

    useEffect(() => {

        let socket;
        let retryTimer;
        let cancelled = false;

        const loadMatch = async () => {

            try {

                setLoading(true);
                setError("");

                // Fetch match
                const matchResponse = await axios.get(
                    `${API}/api/matches`
                );

                const currentMatch =
                    matchResponse.data.matches.find(
                        item => item.matchId === matchId
                    );

                if (!currentMatch) {
                    throw new Error("Match not found");
                }

                if (cancelled) return;

                setMatch(currentMatch);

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

                lastSeq.current = previousBalls.reduce(
                    (max, ball) => Math.max(max, ball.seq),
                    0
                );

                setMatch(prev => ({
                    ...prev,
                    lastSeq: lastSeq.current
                }));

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

            socket = new WebSocket(
                `${WS}?matchId=${matchId}&since=${lastSeq.current}`
            );

            socket.onopen = () => {
                console.log("Live WebSocket connected");
            };

            socket.onmessage = (event) => {

                try {

                    const data = JSON.parse(event.data);

                    if (data.type !== "ball") return;

                    // Ignore duplicate or old balls
                    if (data.seq <= lastSeq.current) return;

                    lastSeq.current = data.seq;

                    setBalls(prev => [...prev, data]);

                    setMatch(prev => {

                        if (!prev) return prev;

                        return {
                            ...prev,
                            runs: prev.runs + data.runs,
                            wickets: prev.wickets + (data.wicket ? 1 : 0),
                            legalBalls: prev.legalBalls + (data.legal ? 1 : 0),
                            lastSeq: data.seq
                        };

                    });

                } catch (err) {
                    console.error("Invalid live message:", err);
                }
            };

            socket.onerror = (err) => {
                console.error("WebSocket error:", err);
            };

            socket.onclose = () => {

                if (!cancelled) {
                    console.log("Reconnecting WebSocket...");

                    retryTimer = setTimeout(
                        connectSocket,
                        2000
                    );
                }
            };
        };

        loadMatch();

        return () => {

            cancelled = true;

            clearTimeout(retryTimer);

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
        lastSeq: lastSeq.current
    };
}
