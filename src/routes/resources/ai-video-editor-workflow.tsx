import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { getResource } from "@/content/resources/registry";
import {
  toolSources,
  setupChecks,
  videoSteps,
  folders,
  styleFields,
  qualityChecks,
} from "@/content/resources/video-guides";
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
} from "@/components/resources/ResourceLayout";
import { CopyButton } from "@/components/resources/CopyButton";
import { StoryboardBuilder } from "@/components/resources/LocalBuilders";
import { absoluteUrl } from "@/config/site";
const R = getResource("ai-video-editor-workflow");
export const Route = createFileRoute("/resources/ai-video-editor-workflow")({
  head: () => resourceHead(R),
  component: VideoGuide,
});
const toc = [
  { id: "workflow", label: "17-step workflow" },
  { id: "folders", label: "Folder structure" },
  { id: "tools", label: "Tools and verification" },
  { id: "style", label: "Original style sheet" },
  { id: "storyboard", label: "Storyboard builder" },
  { id: "quality", label: "Quality-control checklist" },
  { id: "sources", label: "Official documentation" },
  { id: "related", label: "Related resources" },
  { id: "author", label: "About Sahil" },
];
function VideoGuide() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(resourceCrumbs(R)),
          articleSchema(R, "TechArticle"),
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: R.title,
            description: R.description,
            step: videoSteps.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              name: s.title,
              text: s.copy,
              url: `${absoluteUrl(R.path)}#${s.id}`,
            })),
          },
        ]}
      />
      <ResourceHero
        r={R}
        eyebrow="Video and Motion · Human-reviewed workflow"
        h1="Build a Repeatable AI-Assisted Video Editing Workflow"
        intro="Organise footage, transcribe dialogue, plan the edit and review final exports with AI assistance. This is a repeatable production workflow — not a promise that an AI tool becomes a complete professional editor."
        actions={[
          { href: "#workflow", label: "Explore the Workflow" },
          { href: "#storyboard", label: "Plan a Storyboard" },
        ]}
      />
      <ResourceBody toc={toc}>
        <Callout tone="warn" title="Human review remains necessary">
          AI transcription can contain errors. Reference analysis should guide general principles,
          not copy another creator. Final exports need visual and audio checks. Tool availability
          and installation requirements can change. This page never uploads footage or sends your
          storyboard to a service.
        </Callout>
        <Section id="workflow" title="From brief to archive: seventeen deliberate steps">
          <ol className="space-y-6">
            {videoSteps.map((s, i) => (
              <li
                key={s.id}
                id={s.id}
                className="scroll-mt-28 grid gap-3 border-t border-border pt-5 sm:grid-cols-[3rem_1fr]"
              >
                <p className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <CopyButton
              tone="light"
              label="Copy Workflow Checklist"
              text={videoSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.copy}`).join("\n\n")}
            />
          </div>
        </Section>
        <Section
          id="folders"
          title="Keep originals, working files and exports separate"
          intro="Create this structure for your own project. Do not overwrite original footage; version working files and keep a second backup."
        >
          <pre className="whitespace-pre-wrap break-words rounded-lg bg-muted p-5 text-sm">
            {"AI Video Project/\n" +
              folders
                .map((f, i) => `${i === folders.length - 1 ? "└" : "├"}── ${f[0]}/`)
                .join("\n")}
          </pre>
          <dl className="mt-6 space-y-3 text-sm">
            {folders.map(([folder, purpose]) => (
              <div key={folder}>
                <dt className="break-words font-mono font-semibold">{folder}/</dt>
                <dd className="mt-1 text-muted-foreground">{purpose}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section
          id="tools"
          title="Tools: roles, requirements and limits"
          intro="Choose only what your project needs. Follow current official installation instructions for your system; copied setup commands can become outdated."
        >
          <dl className="grid gap-5 md:grid-cols-2">
            {[
              ["HyperFrames", "Motion graphics and deterministic HTML-based animation."],
              [
                "FFmpeg",
                "Cutting, transcoding, combining and exporting media; encoder support depends on the installed build.",
              ],
              [
                "Whisper",
                "Speech transcription. Check names, numbers and uncertain phrases against the audio.",
              ],
              [
                "yt-dlp",
                "Downloading media only where you have permission and platform rules allow it.",
              ],
              [
                "AI coding assistant",
                "Planning, coding and coordinating the workflow — with review before commands execute.",
              ],
            ].map(([tool, role]) => (
              <div key={tool} className="border-t border-border pt-4">
                <dt className="font-semibold">{tool}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{role}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Callout tone="warn" title="Safe setup">
              Review every command; do not share API keys or install unknown software. Stop at
              unexpected administrator permission requests. FFmpeg is a separate requirement for
              Whisper, not something its Python package automatically provides.
            </Callout>
          </div>
          <div className="mt-6 space-y-4">
            {setupChecks
              .filter((s) => ["FFmpeg", "Whisper", "yt-dlp"].includes(s.title))
              .map((s) => (
                <div key={s.title}>
                  <h3 className="font-semibold">Verify {s.title}</h3>
                  <pre className="my-3 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm">
                    {s.command}
                  </pre>
                  <p className="mb-3 text-xs text-muted-foreground">{s.note}</p>
                  <CopyButton tone="light" text={s.command} label="Copy Verification Commands" />
                </div>
              ))}
          </div>
        </Section>
        <Section
          id="style"
          title="Create an original editing style sheet"
          intro="Study references to understand general principles such as pacing, caption hierarchy, shot duration, colour, transitions and sound. Combine those observations with your own brand system to create an original editing direction."
        >
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            {styleFields.map((f) => (
              <li key={f} className="border-t border-border py-3 font-semibold">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <CopyButton
              tone="light"
              label="Copy Style-Sheet Template"
              text={styleFields.map((f) => `${f}: ___`).join("\n")}
            />
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Do not use another creator’s personal examples, protected graphics or signature
            sequences as your own. Record source permissions and distinguish inspiration from direct
            reuse.
          </p>
        </Section>
        <Section
          id="storyboard"
          title="Plan and review your storyboard"
          intro="Each scene records time, spoken line, main visual, B-roll, caption, motion graphic, sound, review note and approval status. This builder only organises a plan."
        >
          <StoryboardBuilder />
        </Section>
        <Section
          id="quality"
          title="Review the actual export — not only the timeline"
          intro="Keep a timecoded issue list. Correct factual and technical problems before preference-based changes, then inspect the final delivery file once more."
        >
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(qualityChecks).map(([category, checks]) => (
              <div key={category}>
                <h3 className="font-display text-xl font-bold">{category}</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {checks.map((c) => (
                    <li key={c} className="border-t border-border pt-3">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <CopyButton
              tone="light"
              label="Copy Quality Checklist"
              text={Object.entries(qualityChecks)
                .map(
                  ([c, items]) => `${c.toUpperCase()}\n${items.map((x) => `[ ] ${x}`).join("\n")}`,
                )
                .join("\n\n")}
            />
          </div>
        </Section>
        <SourcesList
          sources={toolSources}
          acknowledgement="Original workflow and templates written for Diglizer. Tool explanations use official documentation. Established techniques and tools are not claimed as Sahil’s inventions; no source PDF or Word file is published."
        />
        <RelatedResources r={R} />
        <AuthorBlock />
      </ResourceBody>
      <ServicesCta r={R} />
    </>
  );
}
