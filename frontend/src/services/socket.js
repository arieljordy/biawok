import { io } from "socket.io-client";
import { env } from "../config/context.config";

const URL = `${env.protocol}://${env.host}:${env.port}`;

export let socket = null;

export function initSocket() {
  if (socket && socket.connected) return socket;
  if (socket) {
    socket.removeAllListeners();
    socket = null;
  }

  socket = io(URL, {
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 30000,
    withCredentials: true,
    timeout: 20000,
    forceNew: false,
    transports: ["websocket", "polling"],
  });

  socket.on("connect", () => {
    console.log("Frontend: Socket connected", socket.id);
    socket.emit("START", { msg: 202, bool: true }, (value) => {
      alert(value);
    });
    startInactivityTimer();
  });

  socket.on("disconnect", (reason) => {
    stopInactivityTimer();
    if (reason === "io server disconnect") {
      socket.connect();
    }
  });

  socket.on("reconnect_attempt", (attemptNumber) => {
    console.log(`Tentative de reconnexion #${attemptNumber}`);
  });

  socket.onAny(() => {
    stopInactivityTimer();
    startInactivityTimer();
  });

  const originalEmit = socket.emit;
  socket.emit = function (event, ...args) {
    stopInactivityTimer();
    startInactivityTimer();
    originalEmit.apply(socket, [event, ...args]);
  };

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
  }
}

let inactivityTimer;

const startInactivityTimer = () => {
  inactivityTimer = setTimeout(
    () => {
      console.log("Deconnexion automatique due a l'inactivite");
      if (socket) socket.disconnect();
    },
    1000 * 3600 * 12
  );
};

const stopInactivityTimer = () => {
  clearTimeout(inactivityTimer);
};
