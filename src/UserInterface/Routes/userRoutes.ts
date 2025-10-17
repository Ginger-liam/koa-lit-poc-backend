import Router from "@koa/router";
import { UserController } from "../Controllers/userController";

const router = new Router({ prefix: "/users" });

router.get("/", UserController.getAll);
router.get("/:id", UserController.getById);
router.post("/", UserController.create);
router.patch("/:id", UserController.updateFavorites);

export default router;
