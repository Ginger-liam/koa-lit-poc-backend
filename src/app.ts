import Koa from "koa";
import bodyParser from "koa-bodyparser";
import dotenv from "dotenv";
import cors from "@koa/cors";
import userRoutes from "./UserInterface/Routes/userRoutes";
import vkmRoutes from "./UserInterface/Routes/vkmRoutes";
import { authenticateRequest } from "./UserInterface/Middleware/authMiddleware";
import { connectDatabase } from "./Infrastructure/Database/mongoose";

dotenv.config();

const app = new Koa();

const allowedOrigin =
  process.env.CORS_ALLOWED_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    allowHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(bodyParser());
app.use(authenticateRequest);

// User routes
app.use(userRoutes.routes());
app.use(userRoutes.allowedMethods());

// Vkm routes
app.use(vkmRoutes.routes());
app.use(vkmRoutes.allowedMethods());

const PORT = process.env.PORT || 3000;

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
