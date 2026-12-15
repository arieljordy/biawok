export default function setupChatEvents(io) {
  io.on("connection", (socket) => {
    socket.on("chat:message", (data) => {
      io.emit("chat:message", data);
    });

    socket.on("chat:join", (room) => {
      socket.join(room);
    });

    socket.on("chat:leave", (room) => {
      socket.leave(room);
    });
  });
}