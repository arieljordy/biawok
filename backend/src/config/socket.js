import { Server } from "socket.io";
import { createRedisClient } from "./session.js";
import { registerSocketEvents } from "./socketEvents.js";
import { env } from "./context.config.js";

let io;

export async function initSocketIO(server, sessionMiddleware) {
  const redisClient = await createRedisClient();

  io = new Server(server, {
    cors: {
      origin: env.domain,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.engine.use(sessionMiddleware);

  io.use(async (socket, next) => {
    const sessionID = socket.handshake.auth.sessionID;
    if (sessionID) {
      const sessionData = await redisClient.get(`session:${sessionID}`);
      if (sessionData) {
        socket.session = JSON.parse(sessionData);
      }
    }
    next();
  });

  registerSocketEvents();

  return io;
}

export function getIO() {
  return io;
}