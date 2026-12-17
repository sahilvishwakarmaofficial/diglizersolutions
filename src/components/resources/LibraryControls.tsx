import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inputClass } from "./ResourceLayout";
export function LibraryControls({
  query,
  onQuery,
  category,
  onCategory,
  categories,
  difficulty,
  onDifficulty,
  count,
  total,
  onClear,
}: {
  query: string;
  onQuery: (s: string) => void;
  category: string;
  onCategory: (s: string) => void;
  categories: readonly string[];
  difficulty: string;
  onDifficulty: (s: string) => void;
  count: number;
  total: number;
  onClear: () => void;
}) {
  return (
    <div className="mb-8 border-y border-border py-5">
      <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
        <label className="text-xs font-semibold">
          <span className="inline-flex items-center gap-2">
            <Search className="h-4 w-4" aria-hidden="true" />
            Search prompts
          </span>
          <input
            type="search"
            className={inputClass}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search titles, topics and prompt text"
          />
        </label>
        <label className="text-xs font-semibold">
          Category
          <select
            className={inputClass}
            value={category}
            onChange={(e) => onCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold">
          Difficulty
          <select
            className={inputClass}
            value={difficulty}
            onChange={(e) => onDifficulty(e.target.value)}
          >
            <option value="">All difficulties</option>
            {["Beginner", "Intermediate", "Advanced"].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" role="status">
          {count} of {total} prompts
        </p>
        <Button variant="ghost" className="min-h-11" onClick={onClear}>
          Clear Filters
        </Button>
      </div>
    </div>
  );
}
