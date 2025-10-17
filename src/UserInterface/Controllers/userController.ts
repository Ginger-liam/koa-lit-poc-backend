import { Context } from "koa";
import { MongoUserRepository } from "../../Infrastructure/Repositories/mongoUserRepository";
import { UserService } from "../../ApplicationServices/userService";

const userService = new UserService(MongoUserRepository);

const toUserResponse = (user: {
  id: number | undefined;
  name: string;
  favorites: string[];
}) => ({
  id: user.id,
  name: user.name,
  favorites: user.favorites,
});

export class UserController {
  static async getAll(ctx: Context) {
    ctx.body = await userService.listUsers();
  }

  static async getById(ctx: Context) {
    const { id } = ctx.params as { id: string };
    const numericId = Number(id);

    try {
      const user = await userService.getUserById(numericId);
      ctx.status = 200;
      ctx.body = toUserResponse(user);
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

  static async updateFavorites(ctx: Context) {
    const { id } = ctx.params as { id: string };
    const numericId = Number(id);
    const body = (ctx.request.body ?? {}) as { favorites?: unknown };

    if (!Array.isArray(body.favorites)) {
      ctx.status = 400;
      ctx.body = { error: "favorites must be an array of strings" };
      return;
    }

    const normalizedFavorites = body.favorites.map((value) =>
      typeof value === "string" ? value.trim() : value
    );
    const hasInvalid = normalizedFavorites.some(
      (value) => typeof value !== "string" || value.length === 0
    );

    if (hasInvalid) {
      ctx.status = 400;
      ctx.body = { error: "favorites must contain only non-empty strings" };
      return;
    }

    try {
      const user = await userService.updateUserFavorites(
        numericId,
        normalizedFavorites
      );
      ctx.status = 200;
      ctx.body = toUserResponse(user);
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

  static async create(ctx: Context) {
    // Safely read values from the body and perform runtime validation.
    const body = (ctx.request.body ?? {}) as any;
    const name = typeof body.name === "string" ? body.name.trim() : undefined;
    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : undefined;

    if (!name || !email) {
      ctx.status = 400;
      ctx.body = { error: "name and email are required and must be strings" };
      return;
    }

    // Basic email format check (lightweight, no external libs)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      ctx.status = 400;
      ctx.body = { error: "email is not a valid email address" };
      return;
    }

    try {
      const user = await userService.createUser(name, email);
      ctx.status = 201;
      ctx.body = user;
    } catch (err: any) {
      // If your service throws structured errors you can map them here.
      if (err && typeof err.status === "number") {
        ctx.status = err.status;
        ctx.body = { error: err.message };
      } else {
        ctx.status = 500;
        ctx.body = { error: "Internal server error" };
        // Keep the error in the server logs for debugging
        // (avoid leaking internal details to clients)
        // eslint-disable-next-line no-console
        console.error(err);
      }
    }
  }
}
