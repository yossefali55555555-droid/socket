import { model, Schema, Types } from "mongoose";
import type { IChat, Imessage } from "../../modules/chatmodule/chat.types.js";
const messageSchema = new Schema<Imessage>({
    content: {
        type: String,
        required: true
    },
    createdBy: {
        type: Types.ObjectId,
        required: true,
        ref: "User",
    },
}, { timestamps: true })

const schema = new Schema<IChat>({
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
        required: function (this) {
            return this.isGroup ?? false
        }
    }
}, {})
export const ChatModel = model<IChat>("Chat", schema)