import { NextRequest } from "next/server";
import { SYSTEM_PROMPT } from "@/lib/prompts";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || apiKey === "your-key-here") {
    return new Response("OPENROUTER_API_KEY is not configured", { status: 500 });
  }

  let body: { messages: { role: string; content: string }[] };
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  if (!body.messages || !Array.isArray(body.messages)) {
    return new Response("messages array required", { status: 400 });
  }

  const openRouterResponse = await fetch(OPENROUTER_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
      "X-Title": "App OS",
    },
    body: JSON.stringify({
      model: "anthropic/claude-opus-4",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...body.messages,
      ],
      stream: true,
      max_tokens: 16000,
      temperature: 0.7,
    }),
  });

  if (!openRouterResponse.ok) {
    const errorText = await openRouterResponse.text();
    return new Response(
      `OpenRouter error: ${openRouterResponse.status} — ${errorText}`,
      { status: 502 }
    );
  }

  const reader = openRouterResponse.body?.getReader();
  if (!reader) {
    return new Response("No stream from OpenRouter", { status: 502 });
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            controller.enqueue(encoder.encode("data: {\"type\":\"done\"}\n\n"));
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
            break;
          }

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk
            .split("\n")
            .filter((line) => line.startsWith("data: "));

          for (const line of lines) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                const payload = JSON.stringify({
                  type: "token",
                  content,
                });
                controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
              }
            } catch {
              // Skip malformed upstream chunks
            }
          }
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Stream error";
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: "error", error: msg })}\n\n`
          )
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
