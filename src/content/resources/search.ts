export function validateResourceSearch(raw: Record<string, unknown>): {
  q?: string;
  category?: string;
  difficulty?: string;
  type?: string;
} {
  const result: { q?: string; category?: string; difficulty?: string; type?: string } = {};
  if (typeof raw["q"] === "string" && raw["q"]) result.q = raw["q"];
  if (typeof raw["category"] === "string" && raw["category"]) result.category = raw["category"];
  if (typeof raw["difficulty"] === "string" && raw["difficulty"])
    result.difficulty = raw["difficulty"];
  if (typeof raw["type"] === "string" && raw["type"]) result.type = raw["type"];
  return result;
}
