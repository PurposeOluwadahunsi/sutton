import { generateObject } from "ai";
import { groq } from "@ai-sdk/groq";
import { z } from "zod";

const LedgerMemorySchema = z.object({
  debts: z.array(
    z.object({
      customer: z.string(),
      amount: z.number().nullable(),
      item: z.string().nullable(),
      dueDate: z.string().nullable(),
      status: z.enum(["pending", "paid", "overdue", "unknown"]),
    })
  ),

  inventoryChanges: z.array(
    z.object({
      item: z.string(),
      quantity: z.number(),
      unit: z.string().nullable(),
      type: z.enum(["added", "removed"]),
    })
  ),

  customerNotes: z.array(
    z.object({
      customer: z.string(),
      note: z.string(),
    })
  ),
});

export async function extractLedgerMemory(message: string) {
  const { object } = await generateObject({
    model: groq("openai/gpt-oss-120b"),
    schema: LedgerMemorySchema,

    system: `
You are Sutton's business memory extractor for informal African businesses.

Extract ONLY information explicitly stated or directly implied by the user's message.
NEVER invent information.

IMPORTANT INVENTORY RULES:

- "bought", "purchased", "added", "received", "restocked"
  → inventory type = "added"

- "sold", "sold to", "gave", "gave out", "collected", "picked up",
  "customer took", "customer collected", "removed"
  → inventory type = "removed"

When the user says something like:
"Chika collected 3 bags of rice"

extract:

{
  "item": "rice",
  "quantity": 3,
  "unit": "bags",
  "type": "removed"
}

IMPORTANT DEBT RULES:

If the user says:
"Chika collected 3 bags of rice and owes me 45000"

the debt item should be:
"3 bags of rice"

If a payment date is explicitly provided, use that date.

If the message says:
"on July 23 2026"
interpret that as the transaction date unless the context clearly indicates it is the payment due date.

For dates, return ISO format:
YYYY-MM-DD

Do not confuse the transaction date with the payment due date.

IMPORTANT ITEM RULE:

When a debt is connected to a specific item or transaction,
always include the item description.

Example:
"Chika collected 3 bags of rice and owes me 45000"

item = "3 bags of rice"

Do not return null when the item is explicitly present.

Customer notes should contain useful information about the customer
that is NOT already represented by debts or inventory.

Be precise.
`,
    prompt: message,
  });

  return object;
}