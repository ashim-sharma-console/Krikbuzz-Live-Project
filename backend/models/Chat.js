import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({

    matchId: {
        type: String,
        required: true
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: String,

    text: {
        type: String,
        required: true,
        maxlength: 500
    }

}, { timestamps: true });

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;