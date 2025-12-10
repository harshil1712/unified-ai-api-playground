import { Hono } from "hono";
import {
  useAIGateway,
  ProviderAuth,
} from "@cloudflare/ai-gateway/experimental";
import { createAnthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/message", (c) => {
  return c.text("Hello Hono!");
});

app.post("/vibe/text", async (c) => {
  const { text }: { text: string } = await c.req.json();

  console.log(ProviderAuth.unifiedBilling());

  const anthropic = createAnthropic({
    apiKey: ProviderAuth.unifiedBilling(),
  });

  try {
    useAIGateway({ binding: c.env.AI, gateway: "fun-demo" });
  } catch (e) {
    console.error("HELLLO", e);
  }

  const result = await generateText({
    model: anthropic.chat("claude-sonnet-4-5"),
    system: "You are a helpful assistant",
    prompt: text,
  });

  return c.json({
    result,
  });
});

export default app;
