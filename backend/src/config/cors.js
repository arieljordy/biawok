import cors from "cors";
import { env } from "./context.config.js";

const corsOptions = {
  origin: env.domain,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};

export default cors(corsOptions);