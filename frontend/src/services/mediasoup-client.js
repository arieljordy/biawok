import { Device } from "mediasoup-client";
import { socket } from "./socket";

let device = null;
let sendTransport = null;
let recvTransport = null;

export async function getRtpCapabilitiesFromServer() {
  return new Promise((resolve, reject) => {
    if (!socket) {
      reject(new Error("Socket not connected"));
      return;
    }

    socket.emit("get_rtp_capabilities_server", null, (error, rtpCapabilities) => {
      if (error) {
        reject(error);
      } else {
        resolve(rtpCapabilities);
      }
    });
  });
}

export async function loadDevice(rtpCapabilities) {
  device = new Device();
  if (!rtpCapabilities) {
    throw new Error("RTP capabilities are required to load device");
  }
  await device.load({ routerRtpCapabilities: rtpCapabilities });
  console.log("[Mediasoup Client] Device loaded");
  return device;
}

export function getDevice() {
  return device;
}

export function canProduce(kind) {
  return device && device.canProduce(kind);
}

export async function createSendTransport(iceServers = []) {
  return new Promise((resolve, reject) => {
    if (!device) {
      reject(new Error("Device not loaded"));
      return;
    }

    socket.emit("create_send_transport", { iceServers }, (error, transportData) => {
      if (error) {
        reject(error);
        return;
      }

      sendTransport = device.createSendTransport(transportData);

      sendTransport.on("connect", ({ dtlsParameters }, callback) => {
        socket.emit("connect_transport", {
          transportId: sendTransport.id,
          dtlsParameters,
        }, (err) => callback(err));
      });

      sendTransport.on("produce", ({ kind, rtpParameters, appData }, callback) => {
        socket.emit("produce", {
          transportId: sendTransport.id,
          kind,
          rtpParameters,
          appData,
        }, (err, response) => {
          if (err) {
            callback(err);
          } else {
            callback(null, { id: response.id });
          }
        });
      });

      sendTransport.on("connectionstatechange", (state) => {
        console.log(`[Send Transport] Connection state: ${state}`);
      });

      resolve(sendTransport);
    });
  });
}

export async function createRecvTransport(iceServers = []) {
  return new Promise((resolve, reject) => {
    if (!device) {
      reject(new Error("Device not loaded"));
      return;
    }

    socket.emit("create_recv_transport", { iceServers }, (error, transportData) => {
      if (error) {
        reject(error);
        return;
      }

      recvTransport = device.createRecvTransport(transportData);

      recvTransport.on("connect", ({ dtlsParameters }, callback) => {
        socket.emit("connect_transport", {
          transportId: recvTransport.id,
          dtlsParameters,
        }, (err) => callback(err));
      });

      recvTransport.on("connectionstatechange", (state) => {
        console.log(`[Recv Transport] Connection state: ${state}`);
      });

      resolve(recvTransport);
    });
  });
}

export function getSendTransport() {
  return sendTransport;
}

export function getRecvTransport() {
  return recvTransport;
}