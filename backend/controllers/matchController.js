import Match from "../models/Match.js";
import Ball from "../models/Ball.js";

// Get all matches
export const getMatches = async (req, res) => {
    try {
        const matches = await Match.find().sort({ updatedAt: -1 });

        res.status(200).json({
            success: true,
            matches
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get ball history
export const getMatchBalls = async (req, res) => {
    try {
        const since = Math.max(0, Number(req.query.since) || 0);

        const balls = await Ball.find({
            matchId: req.params.id,
            seq: { $gt: since }
        })
        .sort({ seq: 1 })
        .limit(500);

        res.status(200).json({
            success: true,
            balls
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};