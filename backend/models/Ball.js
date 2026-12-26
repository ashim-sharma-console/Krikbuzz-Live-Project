import mongoose from "mongoose";

const ballSchema = new mongoose.Schema({

    matchId: {
        type: String,
        required: true,
        index: true
    },

    seq: {
        type: Number,
        required: true
    },

    innings: Number,

    over: Number,

    ball: Number,

    batsman: String,

    bowler: String,

    runs: {
        type: Number,
        default: 0
    },

    extras: {
        type: Number,
        default: 0
    },

    extraType: {
        type: String,
        enum: ["none", "wide", "no-ball", "bye", "leg-bye"],
        default: "none"
    },

    wicket: {
        type: Boolean,
        default: false
    },

    legal: {
        type: Boolean,
        default: true
    },

    commentary: {
        type: String,
        default: ""
    }

}, { timestamps: true });

ballSchema.index(
    { matchId: 1, seq: 1 },
    { unique: true }
);

const Ball = mongoose.model("Ball", ballSchema);

export default Ball;