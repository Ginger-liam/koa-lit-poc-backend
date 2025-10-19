import { Context } from "koa";
import { MongoVkmRepository } from "../../Infrastructure/Repositories/mongoVkmRepository";
import { VkmService } from "../../ApplicationServices/vkmService";

const vkmService = new VkmService(MongoVkmRepository);

export class VkmController {
  static async getAll(ctx: Context) {
    ctx.body = await vkmService.listUsers();
  }

  static async create(ctx: Context) {
    const body = (ctx.request.body ?? {}) as any;
    try {
      const created = await vkmService.createVkm(body);
      ctx.status = 201;
      ctx.body = created;
    } catch (err: any) {
      if (err && typeof err.status === "number") {
        ctx.status = err.status;
        ctx.body = { error: err.message };
      } else {
        ctx.status = 500;
        ctx.body = { error: "Internal server error" };
        // eslint-disable-next-line no-console
        console.error(err);
      }
    }
  }
}
