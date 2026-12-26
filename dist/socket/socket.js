import { Server } from "socket.io";
import { Server as httpServer } from "http";
import { redisconn } from "../DB/redis.connection.js";
import { decodetoken } from "../middleware/auth.middleware.js";
import { userSocketsKey } from "../utils/redis-services.js";
// let users: Map<string, string[]> = new Map()
let io;
export const initIo = (httpServer) => {
    io = new Server(httpServer, {
        cors: { origin: "*" }
    });
    onconnection(io); // <- ابعت io
};
// 2) حفظ socket.id لكل يوزر
const addUserSocket = async (socketId, userSockets, userId) => {
    userSockets.push(socketId);
    await redisconn.set(userSocketsKey(userId), JSON.stringify(userSockets));
};
const removeUserSocket = async (socketId, userSockets, userId) => {
    userSockets = userSockets.filter(ele => ele != socketId);
    await redisconn.set(userSocketsKey(userId), JSON.stringify(userSockets));
};
const onconnection = (io) => {
    io.use(async (socket, next) => {
        try {
            const { user } = await decodetoken(socket.handshake.auth.authorization);
            socket.data.user = user;
            next();
        }
        catch (error) {
            next(new Error(error.message));
        }
    });
    io.on("connection", async (socket) => {
        const userId = socket.data.user.id;
        const userSockets = JSON.parse(await redisconn.get(userSocketsKey(userId)) || "[]");
        addUserSocket(socket.id, userSockets, userId);
        socket.on("disconnect", () => {
            removeUserSocket(socket.id, userSockets, userId);
        });
    });
};
// io.on("connection",(socket)=>{
//     console.log("new tab connected")
//     console.log(socket.id)
//     // io.emit("hello","sdf") كله بيا 
//     // socket.broadcast.emit("hello","broad") // كله ماعدا انا 
//     socket.join("101")
//     socket.to("101").emit("hello from back to from")
//     socket.on("disconnect",()=>{
//         console.log("the dis "+socket.id)
//     })
// }) //io كل ما يخص socket server  ----  بيانات الي داخلي socket
