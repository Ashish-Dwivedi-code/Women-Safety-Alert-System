let io;

const initializeSocket = (socketServer) => {

    io = socketServer;

    io.on("connection", (socket) => {

        console.log(` User Connected: ${socket.id}`);

        socket.on("join-room", (trackingId) => {

            socket.join(trackingId);

            console.log(
                `Tracking Room Joined: ${trackingId}`
            );
        });

        socket.on("share-location", (data) => {

            console.log(
                " Location Received:",
                data
            );

            io.to(data.trackingId).emit(
                "receive-location",
                data
            );
        });

        socket.on("sos-triggered", (data) => {

            console.log(
                " SOS Triggered:",
                data
            );

            io.emit(
                "new-sos-alert",
                data
            );
        });

        socket.on("disconnect", () => {

            console.log(
                ` User Disconnected: ${socket.id}`
            );
        });

        
    });
};

const getIO = () => {

    if (!io) {
        throw new Error(
            "Socket.IO not initialized"
        );
    }

    return io;
};

export {
    initializeSocket,
    getIO
};