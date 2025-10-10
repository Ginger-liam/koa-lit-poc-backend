import Koa from "koa";
import bodyParser from "koa-bodyparser";
import dotenv from "dotenv";
import userRoutes from "./UserInterface/Routes/userRoutes";
import { authenticateRequest } from "./UserInterface/Middleware/authMiddleware";
import { connectDatabase } from "./Infrastructure/Database/mongoose";

dotenv.config();

const app = new Koa();

app.use(bodyParser());
app.use(authenticateRequest);
app.use(userRoutes.routes());
app.use(userRoutes.allowedMethods());

const PORT = process.env.PORT || 3000;

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
