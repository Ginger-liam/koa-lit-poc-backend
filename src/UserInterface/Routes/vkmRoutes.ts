import Router from "@koa/router";
import { VkmController } from "../Controllers/vkmController";

const router = new Router({ prefix: "/vkms" });

router.get("/", VkmController.getAll);
router.post("/", VkmController.create);

export default router;
