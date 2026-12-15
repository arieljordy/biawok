const MODE = process.env.REACT_APP_ENV || "DEV";
const PORT = 1234;
const LOCAL_IP = process.env.REACT_APP_LOCAL_IP || "192.168.1.100";
const PROD_DOMAIN = process.env.REACT_APP_PROD_DOMAIN || "localhost";

const baseConfig = {
  port: PORT,
};

const configs = {
  DEV: {
    ...baseConfig,
    environment: "dev",
    protocol: "http",
    host: "localhost",
    domain: process.env.REACT_APP_API_DEV || `http://localhost:${PORT}`,
    wsProtocol: "ws",
    isSecure: false,
  },

  TEST: {
    ...baseConfig,
    environment: "test",
    protocol: "https",
    host: LOCAL_IP,
    domain: `https://${LOCAL_IP}:${PORT}`,
    wsProtocol: "wss",
    isSecure: true,
  },

  PROD: {
    ...baseConfig,
    environment: "prod",
    protocol: "https",
    host: PROD_DOMAIN,
    domain:
      process.env.REACT_APP_PROD_DOMAIN || `https://${PROD_DOMAIN}:${PORT}`,
    wsProtocol: "wss",
    isSecure: true,
  },
};

export const env = configs[MODE] || configs.DEV;

if (MODE === "dev") {
  console.log(`[CONFIG] Mode: ${env.environment}`);
  console.log(`[CONFIG] API: ${env.domain}`);
}

export const getTurnServers = () => {
  if (MODE === "prod") {
    return null;
  }
  return env.turnServers;
};
