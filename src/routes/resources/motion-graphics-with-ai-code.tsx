import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { getResource } from "@/content/resources/registry";
import {
  toolSources,
  setupChecks,
  motionMoves,
  motionSystems,
  motionPrompts,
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
  itemListSchema,
} from "@/components/resources/ResourceLayout";
import { CopyButton } from "@/components/resources/CopyButton";
import { MotionDemo } from "@/components/resources/MotionDemo";
const R = getResource("motion-graphics-with-ai-code");
export const Route = createFileRoute("/resources/motion-graphics-with-ai-code")({
  head: () => resourceHead(R),
  component: MotionGuide,
});
const toc = [
  { id: "what", label: "What AI-coded motion is" },
  { id: "pipeline", label: "Rendering pipeline" },
  { id: "tools", label: "Tools and safe setup" },
  { id: "first-animation", label: "First test animation" },
  { id: "moves", label: "Ten animation moves" },
  { id: "styles", label: "Four visual systems" },
  { id: "workflows", label: "Copyable workflows" },
  { id: "sound", label: "Sound design" },
  { id: "export", label: "Rendering and transparency" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "safe-areas", label: "Mobile-safe areas" },
  { id: "quality", label: "Quality checklist" },
  { id: "sources", label: "Official documentation" },
  { id: "related", label: "Related resources" },
  { id: "author", label: "About Sahil" },
];
function MotionGuide() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(resourceCrumbs(R)),
          articleSchema(R, "TechArticle"),
          itemListSchema(
            "Original motion workflows",
            R.path,
            motionPrompts.map((p, i) => ({ name: p.title, anchor: `workflow-${i + 1}` })),
          ),
        ]}
      />
      <ResourceHero
        r={R}
        eyebrow="Video and Motion · Step-by-step guide"
        h1="Create Motion Graphics by Describing What You Want"
        intro="Plan original motion graphics, ask a coding assistant to build them with web technologies, then review and render the result. Creative direction and human quality control remain essential."
        actions={[
          { href: "#first-animation", label: "Try the First Animation" },
          { href: "#workflows", label: "Explore Workflow Prompts" },
        ]}
      />
      <ResourceBody toc={toc}>
        <Section
          id="what"
          title="What AI-coded motion graphics are"
          intro="A coding assistant helps translate a creative brief into HTML, CSS, SVG and JavaScript. A timeline controls where each element appears at a given time; a renderer captures frames and combines them into a video. This is a coded composition, not a guarantee that every generated idea will be correct."
        >
          <p className="leading-relaxed text-muted-foreground">
            Claude Code, Codex and other compatible agents can help write or revise the composition.
            HyperFrames supports an agent-friendly HTML-video workflow. The assistant is not a
            substitute for design judgement, licensed assets or export inspection.
          </p>
        </Section>
        <Section id="pipeline" title="How the rendering pipeline works">
          <ol className="grid gap-5 md:grid-cols-2">
            {[
              [
                "Brief",
                "Define message, duration, resolution, frame rate, asset rights and safe areas.",
              ],
              [
                "Composition",
                "Build the layout and timeline with explicit timing. Use pinned dependencies, local assets and stable inputs.",
              ],
              [
                "Preview and check",
                "Inspect key moments, missing assets, type, motion and alignment. Run checks offered by the installed tool.",
              ],
              [
                "Render and inspect",
                "Capture frames, encode with suitable settings, then inspect the actual exported file in the target player or editor.",
              ],
            ].map(([title, copy], i) => (
              <li key={title} className="border-t border-border pt-4">
                <p className="font-mono text-xs text-primary">0{i + 1}</p>
                <h3 className="mt-2 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{copy}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <Callout title="Deterministic does not mean identical everywhere">
              Avoid wall-clock timing and unseeded randomness. Pin fonts, assets and dependencies.
              Different environments or encoder builds can still produce differences; verify the
              intended toolchain.
            </Callout>
          </div>
        </Section>
        <Section
          id="tools"
          title="Current tools and safe installation"
          intro="Choose an AI coding assistant, HyperFrames for HTML animation and FFmpeg for media inspection or encoding. Tool requirements change: use official instructions for your operating system, not copied commands from an old PDF."
        >
          <Callout tone="warn" title="Review commands before executing them">
            Do not share API keys, install unknown packages or grant unexpected administrator
            permission. Stop and investigate permission requests. Keep project backups, verify asset
            licences, label spec work and avoid misleading imitation of another creator or brand.
          </Callout>
          <div className="mt-6 space-y-5">
            {setupChecks.slice(0, 3).map((s) => (
              <div key={s.title} className="border-t border-border pt-4">
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.note}</p>
                <pre className="my-3 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm">
                  {s.command}
                </pre>
                <CopyButton tone="light" text={s.command} label="Copy Verification Commands" />
              </div>
            ))}
          </div>
        </Section>
        <Section
          id="first-animation"
          title="Your first six-second animation"
          intro="Create a 1920×1080 composition with a soft off-white background, restrained purple gradient, central performance card, counter from 0 to 100 and a pink indicator. All numbers in this exercise are fictional."
        >
          <MotionDemo />
          <div className="mt-6">
            <CopyButton
              tone="light"
              text={motionPrompts[0]?.text ?? ""}
              label="Copy First Render Prompt"
            />
            <pre className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm leading-relaxed">
              {motionPrompts[0]?.text}
            </pre>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            First get one stable still frame. Add the counter, check the start and final hold, and
            only then introduce supporting movement.
          </p>
        </Section>
        <Section
          id="moves"
          title="Ten essential animation movements"
          intro="Timing suggestions are starting points, not rules. Adjust to the text, screen size and audience. Avoid making every element move."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {motionMoves.map((m) => (
              <article key={m.name} className="border-t border-border pt-4">
                <h3 className="font-display text-xl font-bold">{m.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{m.what}</p>
                <dl className="mt-3 space-y-2 text-sm">
                  {[
                    ["When to use", m.use],
                    ["When not to use", m.avoid],
                    ["Timing suggestion", m.timing],
                    ["Accessibility", m.access],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="inline font-semibold">{k}: </dt>
                      <dd className="inline text-muted-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Section>
        <Section id="styles" title="Four original Diglizer visual systems">
          <div className="space-y-6">
            {motionSystems.map((s) => (
              <article key={s.name} className="rounded-lg border border-border bg-card p-5 md:p-7">
                <h3 className="font-display text-xl font-bold">{s.name}</h3>
                <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                  {[
                    ["Typography", s.typography],
                    ["Colour", s.colour],
                    ["Surface treatment", s.surface],
                    ["Motion behaviour", s.motion],
                    ["Transition behaviour", s.transition],
                    ["Best use", s.best],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold">{k}</dt>
                      <dd className="mt-1 text-muted-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
                <pre className="my-5 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm leading-relaxed">
                  {s.prompt}
                </pre>
                <CopyButton tone="light" label="Copy Style Prompt" text={s.prompt} />
              </article>
            ))}
          </div>
        </Section>
        <Section
          id="workflows"
          title="Original copyable motion workflows"
          intro="Plan before coding. Adapt each prompt to your approved script, available assets and installed tool version."
        >
          <div className="space-y-6">
            {motionPrompts.map((p, i) => (
              <article
                key={p.title}
                id={`workflow-${i + 1}`}
                className="scroll-mt-28 border-t border-border pt-5"
              >
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <pre className="my-4 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm leading-relaxed">
                  {p.text}
                </pre>
                <CopyButton tone="light" text={p.text} />
              </article>
            ))}
          </div>
        </Section>
        <Section
          id="sound"
          title="Sound design that supports the message"
          intro="Use sound to reinforce an important beat, not to decorate every movement. Keep speech intelligible, use only licensed music and effects, and check the mix on headphones and a phone speaker."
        >
          <p className="text-sm text-muted-foreground">
            Mark cues on a timecoded sheet. Leave deliberate quiet where the viewer needs to read.
            Avoid clipped peaks and repeated startling effects. Captions or text should carry
            essential meaning when audio is muted.
          </p>
        </Section>
        <Section
          id="export"
          title="Rendering, export and transparent overlays"
          intro="Use the installed HyperFrames render help to confirm options. Check target resolution, frame rate and available encoders; do not assume settings from another version apply."
        >
          <Callout title="Transparent output needs a compatible codec">
            HyperFrames documents alpha rendering with suitable ProRes or VP9/WebM output. H.264 MP4
            generally does not retain alpha. Verify the export over both light and dark backgrounds
            in the intended editor; codec, pixel format and player support all matter.
          </Callout>
          <p className="mt-5 text-sm text-muted-foreground">
            Inspect the actual file for duration, dimensions, dropped frames, audio sync and missing
            assets. Maintain a high-quality master and create platform-specific delivery copies from
            it.
          </p>
        </Section>
        <Section id="troubleshooting" title="Troubleshoot the category, not one frame">
          <dl className="space-y-5">
            {[
              [
                "Blank render",
                "Check entry composition, asset paths, browser errors and installed-version syntax.",
              ],
              [
                "Font or image mismatch",
                "Use local licensed assets, explicit dimensions and a consistent toolchain. Wait for assets before capture.",
              ],
              [
                "Jittering movement",
                "Remove wall-clock timing and randomness. Calculate state from timeline time and inspect easing.",
              ],
              [
                "Unreadable text",
                "Reduce copy, increase contrast and hold time, then check a phone-sized preview.",
              ],
              [
                "Alpha looks black",
                "Confirm codec and pixel format, then test in a compositor rather than a player without transparency support.",
              ],
              [
                "Audio drifts",
                "Check source and export frame rates, stream timestamps and the actual encoded output.",
              ],
            ].map(([q, a]) => (
              <div key={q} className="border-t border-border pt-4">
                <dt className="font-semibold">{q}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{a}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section
          id="safe-areas"
          title="Design for mobile-safe areas"
          intro="Platform overlays differ and change. Check the current publishing preview for the intended placement. Keep essential titles, captions and CTAs away from interface controls, crop edges and faces."
        >
          <p className="text-sm text-muted-foreground">
            Use a 9:16 adaptation for vertical placements rather than cropping a landscape
            composition blindly. Inspect the full sequence at phone size; a legible still does not
            guarantee readable motion.
          </p>
        </Section>
        <Section id="quality" title="Motion quality-control checklist">
          <ul className="ml-5 list-disc space-y-2 text-sm text-muted-foreground">
            {[
              "Message is accurate; fictional data is labelled.",
              "Fonts and assets are licensed and locally available.",
              "Resolution, aspect ratio and frame rate match the delivery brief.",
              "All timeline moments render without blank frames or missing assets.",
              "Text has clear contrast and enough reading time.",
              "Motion is purposeful; no flashing or repeated aggressive zoom.",
              "Captions and graphics stay clear of faces and platform overlays.",
              "Audio is licensed, intelligible and synchronised.",
              "Alpha, if used, is tested in the target editor.",
              "A static alternative and approved final hold exist.",
            ].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Section>
        <SourcesList
          sources={toolSources.slice(0, 5)}
          acknowledgement="Original Diglizer examples and style systems. Tool capabilities and installation guidance are linked to official documentation; no affiliation with Anthropic, OpenAI, HeyGen or HyperFrames is claimed."
        />
        <RelatedResources r={R} />
        <AuthorBlock />
      </ResourceBody>
      <ServicesCta r={R} />
    </>
  );
}
