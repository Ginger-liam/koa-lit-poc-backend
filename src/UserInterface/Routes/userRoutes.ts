import Router from "@koa/router";
import { UserController } from "../Controllers/userController";

const router = new Router({ prefix: "/users" });

router.get("/", UserController.getAll);
router.post("/", UserController.create);

export default router;
