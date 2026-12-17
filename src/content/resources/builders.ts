/** Pure browser-local formatters; never send resource-builder input to a service. */
export function buildPrompt(fields: Record<string, string>) {
  return [
    "Create a useful result from this brief:",
    ...Object.entries(fields).map(
      ([key, value]) => `${key}: ${value.trim() || "Not specified — ask if needed"}`,
    ),
    "",
    "Separate supplied facts from assumptions. Ask about critical missing context. Provide the requested output, followed by limitations and verification steps. Do not invent evidence or reveal private information.",
  ].join("\n");
}
export function buildAdBrief(fields: Record<string, string>) {
  return [
    "AD BRIEF — MANUAL REVIEW ONLY",
    ...Object.entries(fields).map(([k, v]) => `${k}: ${v.trim() || "To confirm"}`),
    "",
    "Campaign Sheet: confirm naming, objective, conversion event, attribution, audience, placements, creative and budget.",
    "Manual Build Checklist: verify tracking, URLs, UTM tags, permissions, billing and asset licences.",
    "Final Review: confirm policy compliance and obtain approval before publishing.",
    "Nothing is automatically created, changed or activated in a Meta Ads account.",
  ].join("\n");
}
export const storyboardColumns = [
  "Time",
  "Spoken line",
  "Main visual",
  "B-roll",
  "Caption",
  "Motion graphic",
  "Sound",
  "Review note",
  "Approval status",
];
export type StoryboardRow = Record<string, string>;
export function formatStoryboard(rows: StoryboardRow[]) {
  return rows
    .map(
      (row, i) =>
        `Scene ${i + 1}\n${storyboardColumns.map((k) => `${k}: ${row[k]?.trim() || "Not specified"}`).join("\n")}`,
    )
    .join("\n\n");
}
