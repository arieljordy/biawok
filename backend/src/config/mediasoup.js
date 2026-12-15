import mediasoup from "mediasoup";
import { env } from "./context.config.js";

const networkContext = env.networkContext;

export const mediaCodecs = [
  {
    kind: "audio",
    mimeType: "audio/opus",
    clockRate: 48000,
    channels: 2,
  },
  {
    kind: "video",
    mimeType: "video/VP8",
    clockRate: 90000,
    parameters: { "x-google-start-bitrate": 1000 },
  },
  {
    kind: "video",
    mimeType: "video/VP9",
    clockRate: 90000,
    parameters: {
      "profile-id": 2,
      "x-google-start-bitrate": 1000,
    },
  },
  {
    kind: "video",
    mimeType: "video/h264",
    clockRate: 90000,
    parameters: {
      "packetization-mode": 1,
      "profile-level-id": "42e01f",
      "level-asymmetry-allowed": 1,
      "x-google-start-bitrate": 1000,
    },
  },
  {
    kind: "video",
    mimeType: "video/h264",
    clockRate: 90000,
    parameters: {
      "packetization-mode": 1,
      "profile-level-id": "4d0032",
      "level-asymmetry-allowed": 1,
      "x-google-start-bitrate": 1000,
    },
  },
];

const isLocal = networkContext === "localhost" || networkContext === "lan";
const portRange = {
  min: parseInt(process.env.MEDIASOUP_MIN_PORT) || 40000,
  max: parseInt(process.env.MEDIASOUP_MAX_PORT) || 49999,
};

export const webRtcTransportOptions = {
  listenInfos: [
    {
      protocol: "udp",
      ip: env.mediasoup.internalIp,
      announcedAddress: env.mediasoup.announcedAddress,
      portRange,
    },
    {
      protocol: "tcp",
      ip: env.mediasoup.internalIp,
      announcedAddress: env.mediasoup.announcedAddress,
      portRange,
    },
  ],
  enableUdp: !isLocal,
  enableTcp: true,
  preferUdp: !isLocal,
  preferTcp: isLocal,
  enableSctp: true,
  initialAvailableOutgoingBitrate: 1000000,
  minimumAvailableOutgoingBitrate: 600000,
  maxSctpMessageSize: 262144,
  maxIncomingBitrate: 1500000,
  appData: {},
};

export const mediasoupWorkerOptions = {
  logLevel: "warn",
  logTags: [
    "info",
    "ice",
    "dtls",
    "rtp",
    "srtp",
    "rtcp",
    "rtx",
    "bwe",
    "score",
    "simulcast",
    "svc",
    "sctp",
    "message",
  ],
};

let worker;
let router;

export async function initMediasoup() {
  worker = await mediasoup.createWorker(mediasoupWorkerOptions);

  router = await worker.createRouter({
    mediaCodecs,
  });

  console.log("[Mediasoup] Worker and Router created");

  return { worker, router };
}

export function getRouter() {
  return router;
}

export function getRtpCapabilities() {
  return router.rtpCapabilities;
}
