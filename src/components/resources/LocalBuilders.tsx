import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "./CopyButton";
import { inputClass } from "./ResourceLayout";
import {
  buildPrompt,
  buildAdBrief,
  storyboardColumns,
  formatStoryboard,
  type StoryboardRow,
} from "@/content/resources/builders";

function BriefBuilder({
  title,
  labels,
  format,
}: {
  title: string;
  labels: string[];
  format: (fields: Record<string, string>) => string;
}) {
  const [fields, setFields] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const firstLabel = labels[0] ?? "Goal";
  return (
    <div className="rounded-lg border border-border bg-card p-5 md:p-7">
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Private to this browser session. Nothing is sent to an external service or saved by
        Diglizer.
      </p>
      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (!fields[firstLabel]?.trim()) {
            setError(`Please complete ${firstLabel.toLowerCase()}.`);
            return;
          }
          setError("");
          setOutput(format(Object.fromEntries(labels.map((label) => [label, fields[label] ?? ""]))));
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {labels.map((label) => (
            <label key={label} className="text-sm font-medium">
              {label}
              <textarea
                rows={2}
                className={inputClass}
                value={fields[label] || ""}
                onChange={(e) => setFields({ ...fields, [label]: e.target.value })}
                required={label === labels[0]}
              />
            </label>
          ))}
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="submit" className="min-h-11">
            Generate {title === "Build My Prompt" ? "Prompt" : "Brief"}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              setFields({});
              setOutput("");
              setError("");
            }}
          >
            Clear
          </Button>
        </div>
      </form>
      {output && (
        <div className="mt-6">
          <p role="status" className="mb-3 text-sm font-semibold">
            Your {title === "Build My Prompt" ? "prompt" : "brief"} is ready for review.
          </p>
          <CopyButton text={output} tone="light" label="Copy Result" />
          <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm leading-relaxed">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
export function PromptBuilder() {
  return (
    <BriefBuilder
      title="Build My Prompt"
      labels={[
        "What are you trying to achieve?",
        "Who is the audience?",
        "What context should the AI know?",
        "Preferred tone",
        "Desired output format",
        "Constraints",
        "Example or reference",
        "What must the AI avoid?",
      ]}
      format={buildPrompt}
    />
  );
}
export function AdBriefBuilder() {
  return (
    <BriefBuilder
      title="Campaign Brief Builder"
      labels={[
        "Business type",
        "Product or service",
        "Campaign objective",
        "Audience",
        "Offer and key message",
        "Budget and currency",
        "Date range",
        "Conversion event",
        "Attribution setting",
        "Target CPA, CPL or ROAS",
        "Creative assets",
        "Review owner",
      ]}
      format={buildAdBrief}
    />
  );
}
const blankRow = () =>
  Object.fromEntries(storyboardColumns.map((k) => [k, k === "Approval status" ? "Draft" : ""]));
export function StoryboardBuilder() {
  const [rows, setRows] = useState<StoryboardRow[]>([blankRow()]);
  return (
    <div className="rounded-lg border border-border bg-card p-5 md:p-7">
      <h3 className="font-display text-xl font-bold">Storyboard builder</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Plan only — no footage uploads and no external requests. Your entries disappear when you
        leave or reload this page.
      </p>
      <div className="mt-6 space-y-8">
        {rows.map((row, i) => (
          <fieldset key={i} className="border-t border-border pt-5">
            <legend className="px-2 font-semibold">Scene {i + 1}</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {storyboardColumns.map((k) => (
                <label key={k} className="text-xs font-medium">
                  {k}
                  {k === "Approval status" ? (
                    <select
                      className={inputClass}
                      value={row[k]}
                      onChange={(e) =>
                        setRows(rows.map((r, j) => (j === i ? { ...r, [k]: e.target.value } : r)))
                      }
                    >
                      {["Draft", "Needs review", "Approved"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={row[k]}
                      onChange={(e) =>
                        setRows(rows.map((r, j) => (j === i ? { ...r, [k]: e.target.value } : r)))
                      }
                    />
                  )}
                </label>
              ))}
            </div>
            <Button
              className="mt-3 min-h-11"
              variant="outline"
              disabled={rows.length === 1}
              onClick={() => setRows(rows.filter((_, j) => j !== i))}
            >
              <Trash2 aria-hidden="true" />
              Remove scene {i + 1}
            </Button>
          </fieldset>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button className="min-h-11" onClick={() => setRows([...rows, blankRow()])}>
          <Plus aria-hidden="true" />
          Add scene
        </Button>
        <CopyButton tone="light" label="Copy Storyboard" text={formatStoryboard(rows)} />
        <Button variant="outline" className="min-h-11" onClick={() => setRows([blankRow()])}>
          Clear Storyboard
        </Button>
      </div>
    </div>
  );
}
