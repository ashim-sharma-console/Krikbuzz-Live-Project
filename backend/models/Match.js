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

    format: {
        type: String,
        enum: ["T20", "ODI", "TEST"],
        default: "T20"
    },

    tournament: {
        type: String,
        default: "Krikbuzz Live Demo"
    },

    venue: {
        type: String,
        default: "Krikbuzz Cricket Ground"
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

    firstInningsRuns: {
        type: Number,
        default: null
    },

    firstInningsWickets: {
        type: Number,
        default: null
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