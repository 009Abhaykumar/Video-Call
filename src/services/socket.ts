import { io } from "socket.io-client";

export const socket = io(
  "https://0r52svm1-5000.inc1.devtunnels.ms",
  {
    transports: ["websocket"],
    autoConnect: false,
  }
);


