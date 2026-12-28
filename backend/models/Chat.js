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

chatSchema.index({ matchId: 1, createdAt: -1 });

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;