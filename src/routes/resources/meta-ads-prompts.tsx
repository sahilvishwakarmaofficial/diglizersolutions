import { validateResourceSearch } from "@/content/resources/search";
import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { getResource } from "@/content/resources/registry";
import {
  metaPrompts,
  metaCategories,
  auditAreas,
  benchmarkNote,
  organiserStages,
} from "@/content/resources/meta-ads-prompts";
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
  Tags,
} from "@/components/resources/ResourceLayout";
import { CopyButton } from "@/components/resources/CopyButton";
import { LibraryControls } from "@/components/resources/LibraryControls";
import { AdBriefBuilder } from "@/components/resources/LocalBuilders";
const R = getResource("meta-ads-prompts");
export const Route = createFileRoute("/resources/meta-ads-prompts")({
  validateSearch: validateResourceSearch,
  head: () => resourceHead(R),
  component: MetaAdsResource,
});
const toc = [
  { id: "library", label: "40 Meta Ads prompts" },
  { id: "benchmarks", label: "Reading metrics safely" },
  { id: "audit", label: "Advanced audit framework" },
  { id: "organiser", label: "Campaign organiser" },
  { id: "brief-builder", label: "Local brief builder" },
  { id: "sources", label: "Official sources" },
  { id: "related", label: "Related resources" },
  { id: "author", label: "About Sahil" },
];
function MetaAdsResource() {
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
  const visible = metaPrompts.filter(
    (p) =>
      (!category || p.category === category) &&
      (!difficulty || p.difficulty === difficulty) &&
      (!query ||
        `${p.title} ${p.prompt} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())),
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
            metaPrompts.map((p) => ({ name: p.title, anchor: p.id })),
          ),
        ]}
      />
      <ResourceHero
        r={R}
        eyebrow="Performance Marketing · Free framework"
        h1="40 Meta Ads Prompts to Audit and Optimise Smarter"
        intro="Turn campaign exports into clearer reports, evidence-led reviews and practical plans. These prompts help you ask better questions; they never operate your ad account."
        actions={[
          { href: "#library", label: "Explore the 40 Prompts" },
          { href: "#brief-builder", label: "Build an Ad Brief" },
        ]}
      />
      <ResourceBody toc={toc}>
        <Callout tone="warn" title="Review only — no automatic account actions">
          Nothing is automatically created, changed or activated in a Meta Ads account. No prompt
          activates or publishes campaigns, pauses ads, increases budgets, changes billing or
          permissions, deletes assets, downloads leads or contacts customers. A person reviews every
          recommendation and applies any approved change manually.
        </Callout>
        <Section
          id="library"
          title="40 prompts for careful campaign decisions"
          intro="Replace bracketed placeholders with your context. Supply anonymised exports, not account passwords or customer records. Every analytical prompt separates facts, calculations, inferences, recommendations and missing data."
        >
          <LibraryControls
            query={query}
            onQuery={setQuery}
            category={category}
            onCategory={setCategory}
            categories={metaCategories}
            difficulty={difficulty}
            onDifficulty={setDifficulty}
            count={visible.length}
            total={40}
            onClear={clearFilters}
          />
          <div className="space-y-12">
            {metaCategories.map((cat) => {
              const entries = visible.filter((p) => p.category === cat);
              return entries.length ? (
                <section key={cat} aria-label={cat}>
                  <h3 className="mb-5 font-display text-xl font-bold">{cat}</h3>
                  <div className="space-y-6">
                    {entries.map((p) => (
                      <article
                        id={p.id}
                        key={p.id}
                        className="scroll-mt-28 rounded-lg border border-border bg-card p-5 md:p-7"
                      >
                        <header className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-semibold text-primary">
                              {String(p.n).padStart(2, "0")} · {p.category} · {p.difficulty}
                            </p>
                            <h4 className="mt-2 font-display text-xl font-bold">{p.title}</h4>
                          </div>
                          <CopyButton text={p.prompt} tone="light" />
                        </header>
                        <dl className="mt-4 space-y-2 text-sm">
                          <div>
                            <dt className="inline font-semibold">Purpose: </dt>
                            <dd className="inline text-muted-foreground">{p.purpose}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold">When to use: </dt>
                            <dd className="inline text-muted-foreground">{p.whenToUse}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">Required data</dt>
                            <dd>
                              <ul className="ml-5 list-disc text-muted-foreground">
                                {p.requiredData.map((d) => (
                                  <li key={d}>{d}</li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold">Editable placeholders: </dt>
                            <dd className="inline break-words font-mono text-xs text-muted-foreground">
                              {p.placeholders.join(" · ")} · [BUSINESS TYPE] · [CAMPAIGN OBJECTIVE]
                              · [CURRENCY] · [PRODUCT OR SERVICE] · [CONVERSION EVENT] ·
                              [ATTRIBUTION SETTING]
                            </dd>
                          </div>
                        </dl>
                        <pre className="my-5 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 font-mono text-sm leading-relaxed">
                          {p.prompt}
                        </pre>
                        <Tags items={p.tags} />
                        {p.safety && (
                          <p className="mt-4 text-sm text-muted-foreground">
                            <strong>Safety note: </strong>
                            {p.safety}
                          </p>
                        )}
                        <p className="mt-4 text-xs text-muted-foreground">
                          Related prompts:{" "}
                          {p.related.map((n, i) => (
                            <span key={n}>
                              {i > 0 ? " · " : ""}
                              <a
                                href={`#prompt-${n}`}
                                className="font-semibold text-primary underline underline-offset-4"
                                onClick={() => {
                                  clearFilters();
                                }}
                              >
                                {n}. {metaPrompts.find((x) => x.n === n)?.title}
                              </a>
                            </span>
                          ))}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null;
            })}
          </div>
          {visible.length === 0 && (
            <p className="py-8 text-muted-foreground">
              No prompts match these filters. Try another term or clear the filters.
            </p>
          )}
        </Section>
        <Section id="benchmarks" title="Read metrics in context" intro={benchmarkNote}>
          <Callout title="Diagnostic reference only">
            There are no universal benchmark ranges in this guide. Build a reference range from
            comparable periods in your own account. A higher CTR is not automatically better if
            click quality or qualified conversions fall.
          </Callout>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="mb-3 text-left font-semibold">
                Core metric definitions and limitations
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-3">
                    Metric
                  </th>
                  <th scope="col" className="p-3">
                    Calculation
                  </th>
                  <th scope="col" className="p-3">
                    Read alongside
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["CPM", "Spend ÷ impressions × 1,000", "Audience, season and placement"],
                  [
                    "Link CTR",
                    "Link clicks ÷ impressions × 100",
                    "Landing-page views and conversions",
                  ],
                  [
                    "CPA / CPL",
                    "Spend ÷ conversions or leads",
                    "Quality, margin and event definition",
                  ],
                  ["ROAS", "Attributed revenue ÷ spend", "Margin, returns and attribution"],
                  ["Hook rate", "3-second views ÷ impressions × 100", "Video length and placement"],
                  [
                    "Hold rate",
                    "ThruPlays ÷ 3-second views × 100",
                    "Video length; ThruPlay means completion for short videos or at least 15 seconds",
                  ],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-border">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th scope="row" key={cell} className="p-3 font-semibold">
                          {cell}
                        </th>
                      ) : (
                        <td key={cell} className="p-3 text-muted-foreground">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <Section
          id="audit"
          title="Advanced Meta Ads audit framework"
          intro="Work from business context to measurement, delivery and economics before proposing changes. Record the evidence, confidence, owner and review date for each area."
        >
          <ol className="grid gap-5 md:grid-cols-2">
            {auditAreas.map((a, i) => (
              <li key={a.area} className="border-t border-border pt-4">
                <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-semibold">{a.area}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.check}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <CopyButton
              tone="light"
              label="Copy Audit Checklist"
              text={auditAreas
                .map(
                  (a, i) =>
                    `${i + 1}. ${a.area}: ${a.check}\nEvidence: ___ | Confidence: ___ | Owner: ___ | Review date: ___`,
                )
                .join("\n\n")}
            />
          </div>
        </Section>
        <Section id="organiser" title="Campaign organiser: four human-reviewed stages">
          <ol className="grid gap-6 md:grid-cols-2">
            {organiserStages.map((s, i) => (
              <li key={s.title}>
                <p className="text-sm font-semibold text-primary">Stage {i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.copy}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-semibold">
            Nothing is automatically created, changed or activated in a Meta Ads account.
          </p>
        </Section>
        <Section id="brief-builder" title="Build a campaign brief locally">
          <AdBriefBuilder />
        </Section>
        <SourcesList
          sources={[
            {
              label: "Meta Advertising Standards",
              href: "https://transparency.meta.com/policies/ad-standards/",
            },
            { label: "Meta Business Help Centre", href: "https://www.facebook.com/business/help" },
            {
              label: "Meta Conversions API documentation",
              href: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
            },
          ]}
          acknowledgement="Written independently for Diglizer. Platform terminology follows official Meta documentation; this is not a Meta-endorsed tool or an account integration."
        />
        <RelatedResources r={R} />
        <AuthorBlock />
      </ResourceBody>
      <ServicesCta r={R} />
    </>
  );
}
