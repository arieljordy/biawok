const MODE = process.env.NODE_ENV || "dev";
const PORT = process.env.PORT || 1234;
const LOCAL_IP = process.env.LOCAL_IP || "192.168.1.74";
const PROD_DOMAIN =
  process.env.PROD_DOMAIN ||
  `https://${process.env.IP_PUBLIC}:${PORT}` ||
  "localhost:1234";

const baseConfig = {
  port: PORT,
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
};

const configs = {
  dev: {
    ...baseConfig,
    environment: "dev",
    protocol: "http",
    host: "localhost",
    domain: `http://localhost:${PORT}`,
    networkContext: "localhost",
    mediasoup: {
      announcedAddress: null,
      internalIp: "127.0.0.1",
    },
    wsProtocol: "ws",
    isSecure: false,
  },

  test: {
    ...baseConfig,
    environment: "test",
    protocol: "https",
    host: LOCAL_IP,
    domain: process.env.API_TEST_PROD || `https://${LOCAL_IP}:${PORT}`,
    wsProtocol: "wss",
    isSecure: true,
    networkContext: "lan",
    mediasoup: {
      announcedAddress: LOCAL_IP,
      internalIp: process.env.MEDIASOUP_INTERNAL_IP_SERVER || "0.0.0.0",
    },
  },

  prod: {
    ...baseConfig,
    environment: "prod",
    protocol: "https",
    host: PROD_DOMAIN,
    domain: process.env.API_PROD || `https://${PROD_DOMAIN}:${PORT}`,
    wsProtocol: "wss",
    isSecure: true,
    networkContext: "wan",
    mediasoup: {
      announcedAddress: PROD_DOMAIN || IP_PUBLIC,
      internalIp: process.env.MEDIASOUP_INTERNAL_IP_SERVER || "0.0.0.0",
    },
  },
};

export const env = configs[MODE] || configs.dev;

if (MODE === "dev") {
  console.log(`[CONFIG] Mode: ${env.environment}`);
  console.log(`[CONFIG] API: ${env.domain}`);
}
