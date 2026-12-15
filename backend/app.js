import express from "express";
import dotenv from "dotenv";
import cors from "./src/config/cors.js";
import helmet from "./src/config/helmet.js";
import rateLimit from "./src/config/rateLimit.js";
import { initSession } from "./src/config/session.js";

dotenv.config();

const app = express();

const sessionMiddleware = await initSession();

app.use(helmet);
app.use(cors);
app.use(rateLimit);
app.use(sessionMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;
export { sessionMiddleware };