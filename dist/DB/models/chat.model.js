import { model, Schema, Types } from "mongoose";
const messageSchema = new Schema({
    content: {
        type: String,
        required: true
    },
    createdBy: {
        type: Types.ObjectId,
        required: true,
        ref: "User",
    },
}, { timestamps: true });
const schema = new Schema({
    messages: { type: [messageSchema] },
    participants: {
        type: [Types.ObjectId],
        ref: "User",
        required: true
    },
    isGroup: {
        type: Boolean,
        default: false
    },
    roomId: {
        type: String,
        required: function () {
            return this.isGroup ?? false;
        }
    }
}, {});
export const ChatModel = model("Chat", schema);
