const { Server } = require("socket.io");

function initSocket(server) {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    socket.on("join-room", ({ roomId }) => {
      socket.join(roomId);
      console.log(`📞 Joined room: ${roomId}`);

      socket.to(roomId).emit("incoming-call", { roomId });
    });

    socket.on("accept-call", ({ roomId }) => {
      socket.to(roomId).emit("call-accepted", { roomId });
    });

    socket.on("disconnect", () => {
      console.log("🔴 User disconnected:", socket.id);
    });
  });
}

module.exports = { initSocket };
