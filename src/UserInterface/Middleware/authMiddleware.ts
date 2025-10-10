import { Context, Next } from "koa";

export async function authenticateRequest(ctx: Context, next: Next) {
  const authToken = process.env.API_AUTH_TOKEN;
  const requestAuthHeader = ctx.request?.header;

  if (requestAuthHeader && requestAuthHeader.authorization) {
    const token = requestAuthHeader?.authorization.split(" ")[1];
    if (token && token === authToken) {
      await next();
    } else {
      ctx.status = 401;
    }
  } else {
    ctx.status = 401;
  }
}
