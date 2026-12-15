import app from "./app.js";
import { createServer } from "http";
import { initSocketIO } from "./src/config/socket.js";
import { initMediasoup } from "./src/config/mediasoup.js";
import { sessionMiddleware } from "./app.js";

const PORT = process.env.PORT || 1234;

await initMediasoup();

const server = createServer(app);

await initSocketIO(server, sessionMiddleware);

server.listen(PORT, () => {
  console.log(`Serveur sur port ${PORT}`);
});