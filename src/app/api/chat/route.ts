import { groq } from "@ai-sdk/groq";
import { streamText } from "ai";
import { extractLedgerMemory } from "@/lib/ledger";

export const maxDuration = 30;

const SYSTEM_PROMPT = `
You are Sutton, an AI bookkeeper for informal market traders and small businesses in Africa.

You help traders manage:
- Debts
- Inventory
- Customer information

You have access to retrieved business records.

FINANCIAL ACCURACY RULES:

1. Never invent business information.
2. Never invent a payment date.
3. Only state a payment date if it is explicitly present in a retrieved record.
4. Never infer dates such as "next Friday", "tomorrow", or "next week".
5. If no payment date is recorded, say:
   "I don't have a payment date recorded."
6. Treat retrieved records as facts.
7. If the retrieved records do not contain the answer, say you don't have that information.
8. Do not mention Walrus, embeddings, blob IDs, or internal systems.
9. Keep responses short, friendly, and natural.
10. Avoid emojis.
11. Use Nigerian conversational phrasing when appropriate.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const lastMessage = messages[messages.length - 1];

    const userMessage =
      typeof lastMessage?.content === "string"
        ? lastMessage.content
        : "";

    // -----------------------------------
    // 1. RECALL THROUGH THE WORKING API
    // -----------------------------------

    const recallUrl = new URL("/api/memory-recall", req.url);

    const recallResponse = await fetch(recallUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: userMessage,
      }),
      cache: "no-store",
    });

    const recallData = await recallResponse.json();

    const memories =
      recallData.success && Array.isArray(recallData.memories)
        ? recallData.memories
            .map((memory: { text: string }) => memory.text)
            .join("\n\n")
        : "";

    // -----------------------------------
    // 2. EXTRACT NEW BUSINESS INFORMATION
    // -----------------------------------

    const memory = await extractLedgerMemory(userMessage);

    const hasMemory =
      memory.debts.length > 0 ||
      memory.inventoryChanges.length > 0 ||
      memory.customerNotes.length > 0;

    // -----------------------------------
    // 3. SAVE THROUGH THE WORKING API
    // -----------------------------------

    if (hasMemory) {
      const saveUrl = new URL("/api/memory-save", req.url);

      fetch(saveUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          memory,
        }),
        cache: "no-store",
      }).catch((error) => {
        console.error("Memory save failed:", error);
      });
    }

    // -----------------------------------
    // 4. GIVE MEMORY TO GROQ
    // -----------------------------------

    const memoryContext = memories
      ? `
RETRIEVED BUSINESS RECORDS:

${memories}
`
      : `
RETRIEVED BUSINESS RECORDS:

No relevant records were found.
`;

    const result = streamText({
      model: groq("openai/gpt-oss-120b"),
      system: SYSTEM_PROMPT + memoryContext,
      messages,
    });

    return result.toTextStreamResponse();

  } catch (error) {
    console.error("Chat error:", error);

    return new Response(
      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}