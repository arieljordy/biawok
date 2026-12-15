import { getIO } from "./socket.js";
import { getRtpCapabilities, initMediasoup, getRouter, webRtcTransportOptions } from "./mediasoup.js";

const sendTransports = new Map();
const recvTransports = new Map();

export function registerSocketEvents() {
  const io = getIO();

  io.on("connection", (socket) => {
    console.clear();
    console.log(`Socket ${socket.id} connected`);

    socket.on("get_rtp_capabilities_server", async (_, callback) => {
      let rtpCapabilities = getRtpCapabilities();

      if (!rtpCapabilities) {
        console.log("[Mediasoup] Router is null, recreating...");
        await initMediasoup();
        rtpCapabilities = getRtpCapabilities();
      }

      callback(null, rtpCapabilities);
      console.log(`[Mediasoup] RTP capabilities sent to ${socket.id}`);
    });

    socket.on("create_send_transport", async (_, callback) => {
      try {
        const router = getRouter();
        if (!router) {
          callback(new Error("Router not initialized"));
          return;
        }

        const transport = await router.createWebRtcTransport(webRtcTransportOptions);
        sendTransports.set(socket.id, transport);

        const transportData = {
          id: transport.id,
          iceCandidates: transport.iceCandidates,
          iceParameters: transport.iceParameters,
          dtlsParameters: transport.dtlsParameters,
        };

        callback(null, transportData);
        console.log(`[Mediasoup] Send transport created for ${socket.id}`);
      } catch (error) {
        callback(error);
      }
    });

    socket.on("create_recv_transport", async (_, callback) => {
      try {
        const router = getRouter();
        if (!router) {
          callback(new Error("Router not initialized"));
          return;
        }

        const transport = await router.createWebRtcTransport(webRtcTransportOptions);
        recvTransports.set(socket.id, transport);

        const transportData = {
          id: transport.id,
          iceCandidates: transport.iceCandidates,
          iceParameters: transport.iceParameters,
          dtlsParameters: transport.dtlsParameters,
        };

        callback(null, transportData);
        console.log(`[Mediasoup] Recv transport created for ${socket.id}`);
      } catch (error) {
        callback(error);
      }
    });

    socket.on("connect_transport", async ({ transportId, dtlsParameters }, callback) => {
      try {
        const sendTransport = sendTransports.get(socket.id);
        const recvTransport = recvTransports.get(socket.id);
        const transport = sendTransport?.id === transportId ? sendTransport : recvTransport?.id === transportId ? recvTransport : null;

        if (transport) {
          await transport.connect({ dtlsParameters });
          callback(null);
          console.log(`[Mediasoup] Transport ${transportId} connected`);
        } else {
          callback(new Error("Transport not found"));
        }
      } catch (error) {
        callback(error);
      }
    });

    socket.on("produce", async ({ transportId, kind, rtpParameters, appData }, callback) => {
      try {
        const transport = sendTransports.get(socket.id);
        if (!transport || transport.id !== transportId) {
          callback(new Error("Send transport not found"));
          return;
        }

        const producer = await transport.produce({ kind, rtpParameters, appData });
        callback(null, { id: producer.id });
        console.log(`[Mediasoup] Producer created: ${producer.id}`);
      } catch (error) {
        callback(error);
      }
    });

    socket.on("disconnect", () => {
      sendTransports.delete(socket.id);
      recvTransports.delete(socket.id);
      console.log(`Socket ${socket.id} disconnected`);
    });
  });
}