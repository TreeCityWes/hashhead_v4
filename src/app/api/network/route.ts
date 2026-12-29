export const dynamic = "force-dynamic";

// XenBlocks only publishes difficulty over plain HTTP, so browsers on this
// HTTPS site can't read it directly.
const SOURCE = "http://xenblocks.io/difficulty";

async function readDifficulty(): Promise<number | null> {
  try {
    const res = await fetch(SOURCE, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { difficulty?: unknown };
    const value = Number(body.difficulty);
    return Number.isInteger(value) && value > 0 && value < 1e9 ? value : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const difficulty = await readDifficulty();
  return Response.json(
    { difficulty },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30" } },
  );
}
