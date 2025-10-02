import { Hono } from "hono";
import { logger } from "hono/logger";
import { serveStatic } from "hono/deno";
import { resolve } from "node:path";

const app = new Hono();
const kv = await Deno.openKv();

app.use(logger());

app.use("*", serveStatic({ root: resolve(import.meta.dirname!, "./src") }));

app.get("/messages", async (c) => {
  const messages = [];
  for await (
    const entry of kv.list({ prefix: ["messages"] }, { reverse: true })
  ) {
    messages.push({
      id: entry.key[1],
      ...(entry.value as object),
    });
  }
  return c.json(messages);
});

app.post("/messages", async (c) => {
  const { content, author } = await c.req.json();

  const timestamp = Date.now();
  const messageId = crypto.randomUUID();

  await kv.set(["messages", timestamp, messageId], {
    content,
    author,
    timestamp,
    id: messageId,
  });

  return c.json({ success: true, id: messageId });
});

export default {
  fetch: app.fetch,
};
