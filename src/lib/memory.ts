import { memwal } from "@/lib/memwal";

export async function saveLedgerMemory(memory: unknown) {
  const memoryText = JSON.stringify(
    {
      type: "business_transaction",
      recordedAt: new Date().toISOString(),
      data: memory,
    },
    null,
    2
  );

  const result = await memwal.rememberAndWait(
    memoryText,
    undefined,
    {
      timeoutMs: 30_000,
    }
  );

  return result;
}