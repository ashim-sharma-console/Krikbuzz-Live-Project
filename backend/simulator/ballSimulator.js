
import Match from "../models/Match.js";
import Ball from "../models/Ball.js";
import { broadcastBall } from "../sockets/websocket.js";

const random = (arr) => {
    return arr[Math.floor(Math.random() * arr.length)];
};

const generateBall = async () => {

    const match = await Match.findOne({
        matchId: "demo",
        status: "live"
    });

    if (!match) return;

    const legal = Math.random() > 0.08;

    const extraType = legal
        ? "none"
        : random(["wide", "no-ball"]);

    const batsmanRuns = random([0, 0, 1, 1, 2, 3, 4, 4, 6]);

    const extras = legal ? 0 : 1;

    const totalRuns = batsmanRuns + extras;

    const wicket = legal && Math.random() < 0.06;

    // Sequence Number continues forever
    const seq = match.lastSeq + 1;

    const currentOver = Math.floor(match.legalBalls / 6);
    const currentBall = (match.legalBalls % 6) + 1;

    let commentary = "";

    if (wicket) {
        commentary = "OUT! The batter has been dismissed!";
    } else if (batsmanRuns === 6) {
        commentary = "SIX! A massive hit over the boundary!";
    } else if (batsmanRuns === 4) {
        commentary = "FOUR! Beautiful boundary!";
    } else if (!legal) {
        commentary = `${extraType.toUpperCase()}! Extra run awarded.`;
    } else if (batsmanRuns === 0) {
        commentary = "Dot ball! Good bowling.";
    } else {
        commentary = `${totalRuns} run(s) taken by the batting team.`;
    }

    const ballData = {
        matchId: "demo",
        seq,
        innings: match.innings,
        over: currentOver,
        ball: currentBall,
        batsman: "Virat Kohli",
        bowler: "Pat Cummins",
        runs: totalRuns,
        extras,
        extraType,
        wicket,
        legal,
        commentary
    };

    // Save delivery
    const ball = await Ball.create(ballData);

    // Update scoreboard
    match.runs += totalRuns;

    if (wicket) {
        match.wickets += 1;
    }

    if (legal) {
        match.legalBalls += 1;
    }

    // Sequence number never resets
    match.lastSeq = seq;

    await match.save();

    // Broadcast live ball
    broadcastBall("demo", ball.toObject());

//    // console.log(
//         `Ball ${seq} | Innings: ${match.innings} | Score: ${match.runs}/${match.wickets}`
//     );
};

let simulatorTimer = null;
let running = false;
let processing = false;

export const startSimulator = async () => {

    if (running) return;

    running = true;

    try {

        let match = await Match.findOne({
            matchId: "demo"
        });

        if (!match) {

            match = await Match.create({
                matchId: "demo",
                teamA: "India",
                teamB: "Australia",
                format: "T20",
                tournament: "Krikbuzz Live Demo",
                venue: "Eden Gardens, Kolkata",
                runs: 0,
                wickets: 0,
                legalBalls: 0,
                innings: 1,
                lastSeq: 0,
                status: "live"
            });

        }

        // One delivery every 3 seconds
        simulatorTimer = setInterval(async () => {

            if (processing) return;

            processing = true;

            try {

                const currentMatch = await Match.findOne({
                    matchId: "demo"
                });

                if (
                    !currentMatch ||
                    currentMatch.status !== "live"
                ) {
                    return;
                }

                // End of 20 overs
                if (currentMatch.legalBalls >= 120) {

                    // Switch innings
                    if (currentMatch.innings === 1) {
                        currentMatch.firstInningsRuns = currentMatch.runs;
                        currentMatch.firstInningsWickets = currentMatch.wickets;
                        currentMatch.innings = 2;
                    } else {
                        currentMatch.innings = 1;
                        currentMatch.firstInningsRuns = null;
                        currentMatch.firstInningsWickets = null;
                    }

                    // Reset innings scoreboard
                    currentMatch.runs = 0;
                    currentMatch.wickets = 0;
                    currentMatch.legalBalls = 0;

                    // IMPORTANT: Do not reset lastSeq

                    await currentMatch.save();

                    // console.log(
                    //     `New innings started! Innings ${currentMatch.innings}`
                    // );

                    return;
                }

                await generateBall();

            } catch (error) {

                console.error("Simulator error:", error);

            } finally {

                processing = false;

            }

        }, 3000);

    } catch (error) {

        running = false;
        throw error;

    }
};

export const stopSimulator = () => {

    if (simulatorTimer) {

        clearInterval(simulatorTimer);
        simulatorTimer = null;

    }

    running = false;
    processing = false;

    // console.log("Simulator stopped");

};
