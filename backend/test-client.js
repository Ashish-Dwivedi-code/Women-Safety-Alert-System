import { io } from "socket.io-client";

const socket = io(
    "http://localhost:8000"
);

socket.on(
    "connect",
    () => {

        console.log(
            "Connected:",
            socket.id
        );
    }
);

socket.on(
    "new-sos-alert",
    (data) => {

        console.log(
            "🚨 SOS RECEIVED",
            data
        );
    }
);