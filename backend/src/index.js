import "./env.js";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./db/index.js";
import { app } from "./app.js";

import { initializeSocket } from "./socket/socket.js";

connectDB()
.then(() => {

    const PORT = process.env.PORT || 8000;

    // Create HTTP Server
    const server = http.createServer(app);

    // Create Socket.IO Server
    const io = new Server(server, {
        cors: {
            origin: process.env.CORS_ORIGIN || "http://localhost:5173",
            credentials: true
        }
    });

    // Initialize Socket Events
    initializeSocket(io);

    // Start Server
    server.listen(PORT, () => {
        console.log(
            `Server is running on port : ${PORT}`
        );
    });

})
.catch((err) => {
    console.log(
        "MONGODB connection failed !!! and error is -> ",
        err
    );
});