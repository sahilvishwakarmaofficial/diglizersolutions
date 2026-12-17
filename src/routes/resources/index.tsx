import { validateResourceSearch } from "@/content/resources/search";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { seo, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, FinalCta } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { ResourceCard, inputClass } from "@/components/resources/ResourceLayout";
import {
  resourceRegistry,
  resourceCategories,
  resourceTypes,
  difficulties,
} from "@/content/resources/registry";
import { absoluteUrl, siteConfig } from "@/config/site";
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Resources", path: "/resources" },
];
const title = "Free Digital Marketing, AI and Creative Resources | Diglizer Solution";
const description =
  "Explore practical resources by Sahil Vishwakarma on Meta Ads, AI prompts, video editing, motion graphics and creative digital marketing.";
export const Route = createFileRoute("/resources/")({
  validateSearch: validateResourceSearch,
  head: () =>
    seo({
      title,
      description,
      path: "/resources",
      image: absoluteUrl("/media/resources/ai-prompt-command-library-og.jpg"),
    }),
  component: ResourcesHub,
});
function ResourcesHub() {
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
  const results = resourceRegistry.filter(
    (r) =>
      (!category || r.categories.some((c) => c === category)) &&
      (!difficulty || r.difficulty === difficulty) &&
      (!type || r.resourceType === type) &&
      (!query ||
        `${r.title} ${r.summary} ${r.categories.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())),
  );
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            url: absoluteUrl("/resources"),
            author: {
              "@type": "Person",
              name: siteConfig.founder.name,
              url: absoluteUrl("/founder"),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            numberOfItems: 5,
            itemListElement: resourceRegistry.map((r, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: r.title,
              url: absoluteUrl(r.path),
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${siteConfig.domain}/#organization`,
            name: siteConfig.name,
            url: siteConfig.domain,
          },
        ]}
      />
      <PageHero
        eyebrow="Resources"
        title="Practical Resources for Smarter Creative and Digital Work"
        lede="Explore practical playbooks, prompts and frameworks created to help marketers, creators and business owners plan better campaigns, produce stronger content and use emerging tools more thoughtfully."
        breadcrumbs={crumbs}
      >
        <p className="mt-6 text-sm">
          Resources by{" "}
          <Link to="/founder" className="font-semibold underline underline-offset-4">
            Sahil Vishwakarma
          </Link>
          <span className="block text-ink-muted">
            Founder &amp; Creative Director, Diglizer Solution
          </span>
        </p>
        <a
          href="#resource-library"
          className="mt-7 inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
        >
          Explore the Resources
        </a>
      </PageHero>
      <section id="resource-library" className="section-y scroll-mt-24">
        <div className="container-wide">
          <h2 className="display-3">Find your next practical resource</h2>
          <div className="mt-8 border-y border-border py-6">
            <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
              <label className="text-sm font-semibold">
                <span className="inline-flex items-center gap-2">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Resource search
                </span>
                <input
                  className={inputClass}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Meta Ads, prompts, video and more"
                />
              </label>
              <label className="text-sm font-semibold">
                Difficulty
                <select
                  className={inputClass}
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="">All difficulties</option>
                  {difficulties.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Resource type
                <select
                  className={inputClass}
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="">All resource types</option>
                  {resourceTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <fieldset className="mt-5">
              <legend className="mb-3 text-sm font-semibold">Categories</legend>
              <div className="flex flex-wrap gap-2">
                {["All categories", ...resourceCategories].map((c) => (
                  <Button
                    key={c}
                    variant={(category || "All categories") === c ? "default" : "outline"}
                    className="min-h-11 whitespace-normal"
                    aria-pressed={(category || "All categories") === c}
                    onClick={() => setCategory(c === "All categories" ? "" : c)}
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex items-center justify-between gap-3">
              <p role="status" className="text-sm text-muted-foreground">
                {results.length} of {resourceRegistry.length} resources
              </p>
              <Button
                variant="ghost"
                className="min-h-11"
                onClick={() => {
                  clearFilters();
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.map((r) => (
              <li key={r.slug}>
                <ResourceCard r={r} />
              </li>
            ))}
          </ul>
          {!results.length && (
            <p className="py-12 text-muted-foreground">
              No published resources match these filters. Try another term or clear the filters.
            </p>
          )}
        </div>
      </section>
      <FinalCta
        title="Need execution—not just the resource?"
        copy="Diglizer Solution connects strategy, creative, technology and growth to help businesses turn ideas into usable content, campaigns and digital experiences."
      />
    </>
  );
}
