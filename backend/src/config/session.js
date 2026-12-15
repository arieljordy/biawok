import session from "express-session";
import { RedisStore } from "connect-redis";
import { createClient } from "redis";

let redisClient;

async function createRedisClient() {
  redisClient = createClient({
    url: `redis://${process.env.REDIS_HOST || "localhost"}:${process.env.REDIS_PORT || 6379}`
  });
  
  redisClient.on("error", (err) => console.error("Redis Client Error", err));
  await redisClient.connect();
  
  return redisClient;
}

async function initSession(store = null) {
  if (!store && redisClient) {
    store = new RedisStore({ client: redisClient });
  }

  return session({
    store: store,
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24
    }
  });
}

export { createRedisClient, initSession, redisClient };