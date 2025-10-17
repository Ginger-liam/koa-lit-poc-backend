import { Context } from "koa";
import { MongoVkmRepository } from "../../Infrastructure/Repositories/mongoVkmRepository";
import { VkmService } from "../../ApplicationServices/vkmService";

const vkmService = new VkmService(MongoVkmRepository);

export class VkmController {
  static async getAll(ctx: Context) {
    ctx.body = await vkmService.listUsers();
  }
}
