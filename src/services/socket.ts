import { io } from "socket.io-client";

export const socket = io(
  "https://1h3vps6n-5000.inc1.devtunnels.ms",
  {
    transports: ["websocket"],
  }
);
