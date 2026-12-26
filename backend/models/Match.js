import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({

    matchId: {
        type: String,
        required: true,
        unique: true
    },

    teamA: {
        type: String,
        default: "India"
    },

    teamB: {
        type: String,
        default: "Australia"
    },

    runs: {
        type: Number,
        default: 0
    },

    wickets: {
        type: Number,
        default: 0
    },

    legalBalls: {
        type: Number,
        default: 0
    },

    innings: {
        type: Number,
        default: 1
    },

    status: {
        type: String,
        enum: ["live", "completed", "upcoming"],
        default: "live"
    },

    lastSeq: {
        type: Number,
        default: 0
    }

}, { timestamps: true });

const Match = mongoose.model("Match", matchSchema);

export default Match;