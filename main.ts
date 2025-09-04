import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { resolve } from "node:path";

const app = Fastify({ logger: true });
const kv = await Deno.openKv();

app.register(fastifyStatic, {
  root: resolve(import.meta.dirname!, "./src"),
});

app.get("/messages", async () => {
  const messages = [];
  for await (
    const entry of kv.list({ prefix: ["messages"] }, { reverse: true })
  ) {
    messages.push({
      id: entry.key[1],
      ...(entry.value as object),
    });
  }
  return messages;
});

app.post("/messages", async (request) => {
  const { content, author } = request.body as {
    content: string;
    author: string;
  };
  const timestamp = Date.now();
  const messageId = crypto.randomUUID();

  await kv.set(["messages", timestamp, messageId], {
    content,
    author,
    timestamp,
    id: messageId,
  });

  return { success: true, id: messageId };
});

app.listen({ port: 3000 });
