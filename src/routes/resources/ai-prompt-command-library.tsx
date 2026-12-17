import { validateResourceSearch } from "@/content/resources/search";
import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { getResource } from "@/content/resources/registry";
import { commandPrompts, promptCategories } from "@/content/resources/ai-prompt-command-library";
import {
  ResourceHero,
  ResourceBody,
  Section,
  Callout,
  AuthorBlock,
  RelatedResources,
  ServicesCta,
  SourcesList,
  resourceHead,
  resourceCrumbs,
  articleSchema,
  itemListSchema,
} from "@/components/resources/ResourceLayout";
import { CopyButton } from "@/components/resources/CopyButton";
import { LibraryControls } from "@/components/resources/LibraryControls";
import { PromptBuilder } from "@/components/resources/LocalBuilders";
const R = getResource("ai-prompt-command-library");
export const Route = createFileRoute("/resources/ai-prompt-command-library")({
  validateSearch: validateResourceSearch,
  head: () => resourceHead(R),
  component: PromptLibrary,
});
const toc = [
  { id: "library", label: "80 original prompts" },
  { id: "build-prompt", label: "Build My Prompt" },
  { id: "better-results", label: "Get better results" },
  { id: "sources", label: "Sources" },
  { id: "related", label: "Related resources" },
  { id: "author", label: "About Sahil" },
];
function PromptLibrary() {
  const { q: query = "", category = "", difficulty = "", type = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (key: "q" | "category" | "difficulty" | "type", value: string) => {
    void navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  };
  const setQuery = (v: string) => update("q", v),
    setCategory = (v: string) => update("category", v),
    setDifficulty = (v: string) => update("difficulty", v),
    setType = (v: string) => update("type", v);
  const clearFilters = () => {
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  };
  const entries = commandPrompts.filter(
    (p) =>
      (!category || p.category === category) &&
      (!difficulty || p.difficulty === difficulty) &&
      (!query || `${p.title} ${p.command} ${p.prompt}`.toLowerCase().includes(query.toLowerCase())),
  );
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(resourceCrumbs(R)),
          articleSchema(R),
          itemListSchema(
            R.title,
            R.path,
            commandPrompts.map((p) => ({ name: p.title, anchor: p.id })),
          ),
        ]}
      />
      <ResourceHero
        r={R}
        eyebrow="AI and Prompting · Original prompt library"
        h1="AI Prompt Commands for Everyday Creative and Business Work"
        intro="Eighty independently written templates for strategy, content, video, writing, design and business. Start with a real task, add your context and review the result — these are reusable instructions, not magic shortcuts."
        actions={[
          { href: "#library", label: "Browse 80 Prompts" },
          { href: "#build-prompt", label: "Build My Prompt" },
        ]}
      />
      <ResourceBody toc={toc}>
        <Callout title="Command names are labels, not software commands">
          Paste the complete prompt into the AI tool you choose. The slash labels organise this
          library; they do not install anything or trigger tool actions. Keep passwords, private
          customer data and confidential assets out of public AI services.
        </Callout>
        <Section
          id="library"
          title="Eight categories. Ten original prompts each."
          intro="Replace [AUDIENCE], [CONTEXT], [TONE] and [CONSTRAINTS]. The example use is a suggested scenario, not a client result or a claim about Diglizer's work."
        >
          <LibraryControls
            query={query}
            onQuery={setQuery}
            category={category}
            onCategory={setCategory}
            categories={promptCategories}
            difficulty={difficulty}
            onDifficulty={setDifficulty}
            count={entries.length}
            total={80}
            onClear={clearFilters}
          />
          <div className="space-y-12">
            {promptCategories.map((cat) => {
              const group = entries.filter((p) => p.category === cat);
              return group.length ? (
                <section key={cat}>
                  <h3 className="mb-5 font-display text-xl font-bold">{cat}</h3>
                  <div className="space-y-6">
                    {group.map((p) => (
                      <article
                        key={p.id}
                        id={p.id}
                        className="scroll-mt-28 rounded-lg border border-border bg-card p-5 md:p-7"
                      >
                        <header className="flex flex-wrap justify-between gap-3">
                          <div>
                            <p className="break-words font-mono text-xs font-semibold text-primary">
                              {p.command} · {p.difficulty}
                            </p>
                            <h4 className="mt-2 font-display text-xl font-bold">{p.title}</h4>
                          </div>
                          <CopyButton tone="light" text={p.prompt} />
                        </header>
                        <dl className="mt-4 space-y-2 text-sm">
                          <div>
                            <dt className="inline font-semibold">Best for: </dt>
                            <dd className="inline text-muted-foreground">{p.bestFor}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold">Input required: </dt>
                            <dd className="inline text-muted-foreground">{p.requiredInputs}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold">Example use: </dt>
                            <dd className="inline text-muted-foreground">{p.example}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold">Expected output: </dt>
                            <dd className="inline text-muted-foreground">{p.expectedOutput}</dd>
                          </div>
                        </dl>
                        <pre className="mt-5 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm leading-relaxed">
                          {p.prompt}
                        </pre>
                        <p className="mt-4 text-xs">
                          Application note: provide real context, check the output against the
                          stated format and verify claims before use.
                        </p>
                        <p className="mt-3 text-xs">
                          Related command:{" "}
                          <a
                            href={`#${p.related}`}
                            className="break-words font-semibold text-primary underline underline-offset-4"
                            onClick={() => {
                              clearFilters();
                            }}
                          >
                            {commandPrompts.find((x) => x.id === p.related)?.title}
                          </a>
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null;
            })}
          </div>
          {!entries.length && (
            <p className="py-8 text-muted-foreground">
              No prompts match. Try another search or clear the filters.
            </p>
          )}
        </Section>
        <Section
          id="build-prompt"
          title="Build My Prompt"
          intro="Create a structured instruction from your goal, audience and constraints. The result is assembled locally — no AI service receives what you enter."
        >
          <PromptBuilder />
        </Section>
        <Section
          id="better-results"
          title="Clarify → Generate → Challenge → Refine → Verify"
          intro="Better results come from specific context and deliberate review, not a longer list of adjectives."
        >
          <ol className="space-y-5">
            {[
              [
                "Clarify",
                "Replace placeholders, add specific context, provide examples and define the output format. State constraints and what the AI must avoid.",
              ],
              [
                "Generate",
                "Ask for assumptions to be labelled and request genuinely different alternatives. Keep the first draft exploratory.",
              ],
              [
                "Challenge",
                "Critique the first draft against your brief: accuracy, usefulness, tone, accessibility and missing information.",
              ],
              [
                "Refine",
                "Revise one weak part at a time. Preserve what already works and use a concrete example of the desired improvement.",
              ],
              [
                "Verify",
                "Verify facts against authoritative sources, review permissions and protect private information before publishing or making decisions.",
              ],
            ].map(([title, copy], i) => (
              <li key={title} className="border-t border-border pt-4">
                <h3 className="font-display text-xl font-bold">
                  <span className="mr-3 font-mono text-sm text-primary">0{i + 1}</span>
                  {title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{copy}</p>
              </li>
            ))}
          </ol>
        </Section>
        <SourcesList
          sources={[
            {
              label: "OpenAI prompting documentation",
              href: "https://platform.openai.com/docs/guides/prompt-engineering",
            },
            {
              label: "Anthropic prompting guidance",
              href: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
            },
            {
              label: "Google Gemini prompt design",
              href: "https://ai.google.dev/gemini-api/docs/prompting-strategies",
            },
          ]}
          acknowledgement="All command names, wording, examples and structures in this library were written independently for Diglizer. No third-party prompt collection or source PDF is reproduced or offered for download."
        />
        <RelatedResources r={R} />
        <AuthorBlock />
      </ResourceBody>
      <ServicesCta r={R} />
    </>
  );
}
