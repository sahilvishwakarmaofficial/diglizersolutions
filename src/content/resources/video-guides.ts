/** Original editorial guides. Official setup links and commands are kept editable here. */
export const toolSources = [
  {
    label: "HyperFrames CLI documentation",
    href: "https://hyperframes.heygen.com/packages/cli",
    note: "Authoring, preview, checks and rendering; installed-version help is authoritative.",
  },
  {
    label: "HyperFrames alpha rendering",
    href: "https://hyperframes.video/docs/reference/cli/render",
    note: "Alpha requires an appropriate ProRes or VP9/WebM export and verification in the target editor.",
  },
  {
    label: "Claude Code quickstart",
    href: "https://code.claude.com/docs/en/quickstart",
    note: "Current installation and account requirements.",
  },
  {
    label: "OpenAI Codex CLI",
    href: "https://developers.openai.com/codex/cli/",
    note: "Coding assistance, installation and usage.",
  },
  {
    label: "FFmpeg documentation",
    href: "https://ffmpeg.org/ffmpeg.html",
    note: "Media commands, stream selection and encoding.",
  },
  {
    label: "OpenAI Whisper",
    href: "https://github.com/openai/whisper",
    note: "Transcription requirements; FFmpeg is a separate system dependency.",
  },
  {
    label: "yt-dlp official repository",
    href: "https://github.com/yt-dlp/yt-dlp",
    note: "Installation, dependencies and supported options.",
  },
];
export const setupChecks = [
  {
    title: "HyperFrames",
    command: "npx hyperframes --help\nnpx hyperframes render --help",
    note: "npx may download and execute a package. Confirm the official package and review the command before running; use the installed version’s help for flags.",
  },
  {
    title: "Claude Code",
    command: "claude --version",
    note: "Install only using the official quickstart for your operating system. A supported account or sign-in route is required.",
  },
  {
    title: "FFmpeg",
    command: "ffmpeg -version\nffmpeg -encoders",
    note: "Inspect the installed build; available codecs depend on how it was compiled.",
  },
  {
    title: "Whisper",
    command: "whisper --help",
    note: "Check the current README for Python and hardware guidance. FFmpeg must be available separately; models may require downloads and significant memory.",
  },
  {
    title: "yt-dlp",
    command: "yt-dlp --help",
    note: "Use only for content you are permitted to access and download, within platform rules. Do not bypass access controls.",
  },
];
export const motionMoves = [
  {
    name: "Rise",
    what: "Move an element upward a short distance as it becomes visible.",
    use: "Introduce a headline or caption.",
    avoid: "Repeated on every line or while the reader is already reading.",
    timing: "300–500 ms",
    access: "Use a static reveal for reduced-motion viewers.",
  },
  {
    name: "Pop",
    what: "Scale gently from slightly smaller to its final size.",
    use: "Highlight a single important point.",
    avoid: "Large elastic bounces or repeated pulsing.",
    timing: "200–350 ms",
    access: "Avoid rapid flashing or strong zoom.",
  },
  {
    name: "Count up",
    what: "Interpolate a numeric value over a fixed duration.",
    use: "Illustrate a verified number, or a clearly labelled fictional demonstration.",
    avoid: "Invented results presented as proof.",
    timing: "800–1,500 ms",
    access: "Keep the final value readable and available in a static frame.",
  },
  {
    name: "Checklist reveal",
    what: "Reveal one item at a time in a stable list.",
    use: "A process or three concise benefits.",
    avoid: "Too many items or a fast reading pace.",
    timing: "400–700 ms per item",
    access: "Allow enough hold time to read the whole list.",
  },
  {
    name: "Typewriter",
    what: "Reveal characters progressively.",
    use: "A short phrase with deliberate pacing.",
    avoid: "Long paragraphs and essential captions.",
    timing: "40–80 ms per character",
    access: "Static complete text is preferable for longer content.",
  },
  {
    name: "Slide",
    what: "Move an element into position along one axis.",
    use: "Switch panels or introduce a product.",
    avoid: "Large lateral movement behind dense text.",
    timing: "350–600 ms",
    access: "Keep the final position stable.",
  },
  {
    name: "Blur reveal",
    what: "Reduce a mild blur as opacity rises.",
    use: "A short atmospheric transition.",
    avoid: "Small text or details the viewer must inspect.",
    timing: "300–500 ms",
    access: "Do not keep important content blurred.",
  },
  {
    name: "Punch in",
    what: "Make a small camera or composition scale change.",
    use: "A single emphasis beat.",
    avoid: "Rapid repeated zooms.",
    timing: "250–450 ms",
    access: "Keep scale change modest; provide a static alternative.",
  },
  {
    name: "Reframe",
    what: "Shift focus from one part of a layout to another.",
    use: "A walkthrough with multiple areas.",
    avoid: "Moving focus while new text appears.",
    timing: "500–800 ms",
    access: "Retain context and avoid disorienting cuts.",
  },
  {
    name: "Progress fill",
    what: "Fill a bar or path from a defined start to end.",
    use: "Show process progression.",
    avoid: "Pretending to display real data without a source.",
    timing: "700–1,200 ms",
    access: "Label progress in text, not colour alone.",
  },
];
export const motionSystems = [
  {
    name: "Diglizer Editorial",
    typography: "Existing Poppins body and Montserrat headings; short statements.",
    colour: "Off-white, Diglizer purple and a selective pink accent.",
    surface: "Flat editorial panels with subtle borders.",
    motion: "Small rises, staged text and stable holds.",
    transition: "Brief cuts or understated slides.",
    best: "Educational explainers and agency stories.",
    prompt:
      "Create an original editorial motion system using off-white surfaces, purple headings and one pink accent. Use concise Montserrat headings with Poppins supporting text. Reveal one thought at a time with small rises and generous readable holds. Keep composition uncluttered; use only licensed fonts and assets.",
  },
  {
    name: "Clean Product UI",
    typography: "Clear interface typography with a consistent size hierarchy.",
    colour: "Neutral background, purple interaction cues, pink only for focus.",
    surface: "Crisp cards and restrained depth.",
    motion: "Panel reveals and small focus changes.",
    transition: "Stable match cuts between interface states.",
    best: "Product introductions and SaaS explanations.",
    prompt:
      "Design an original product-interface explainer with neutral surfaces and purple focus cues. Use readable labels and deterministic panel transitions. Show fictional interface data as demonstration only. Keep pointer movement purposeful and avoid copying another product’s protected interface assets.",
  },
  {
    name: "High-Energy Social",
    typography: "Large brief headlines; readable captions.",
    colour: "Purple and pink accents balanced against off-white or dark neutral space.",
    surface: "Bold blocks with minimal embellishment.",
    motion: "One strong beat followed by calm reading time.",
    transition: "Short purposeful cuts; no flashing.",
    best: "Short social announcements and launch hooks.",
    prompt:
      "Build a high-energy original vertical social composition with a strong first-frame headline, purple and pink accents and no flashing. Use brief pop or slide moves followed by readable holds. Keep captions inside safe areas and leave the central subject unobstructed.",
  },
  {
    name: "Cinematic Technology",
    typography: "Sparse title cards and clear supporting labels.",
    colour: "Dark neutral base, restrained purple highlights and a single pink signal.",
    surface: "Controlled depth and soft light, not dense neon decoration.",
    motion: "Slow reframing and subtle depth changes.",
    transition: "Calm fades with clear continuity.",
    best: "Technology storytelling and product atmosphere.",
    prompt:
      "Create a restrained technology narrative with a dark neutral base and limited purple light. Keep titles crisp and use slow reframing rather than constant camera motion. Add one pink signal for emphasis. Avoid imitation of another brand’s signature visuals and keep each key message readable.",
  },
];
export const motionPrompts = [
  {
    title: "First render",
    text: "Build a six-second 1920×1080 HTML composition at 30 fps. Use a soft off-white background, a restrained Diglizer-purple gradient, one central performance card, a deterministic counter from 0 to 100, a small “Built with Creative Direction” label and one pink accent indicator. Clearly label the numeric value “Fictional demonstration”. Animate from explicit timeline time, not random values or wall-clock time. Finish on a legible static hold. Use locally available licensed fonts and assets. Provide preview, validation and render steps compatible with the installed HyperFrames version.",
  },
  {
    title: "Text-only video",
    text: "Create an original [DURATION]-second text-only composition for [ASPECT RATIO]. Use this approved script: [SCRIPT]. Divide it into short readable beats, specify the timing of each beat and preserve all factual qualifications. Use restrained typography motion with no flashing. Include a static final frame and a reduced-motion version.",
  },
  {
    title: "Product launch",
    text: "Plan an original product-launch composition for [PRODUCT]. Use only these verified features: [FEATURES] and approved assets: [ASSETS]. Structure the sequence as introduction, two useful details and a clear CTA. Keep the product accurately represented; do not invent features or results. Provide a timecoded plan before code.",
  },
  {
    title: "SaaS walkthrough",
    text: "Create a [DURATION]-second walkthrough of [WORKFLOW] using [APPROVED UI ASSETS]. Show one action per beat with stable labels. Mark mock data as fictional. Do not expose private customer details or copy another company’s interface. Provide a storyboard and a deterministic animation timeline.",
  },
  {
    title: "Motion graphics over footage",
    text: "Design overlay graphics for [FOOTAGE DESCRIPTION] at [RESOLUTION] and [FRAME RATE]. Place [TEXT] away from faces, captions and key action. Use minimal motion and clear contrast. Provide a timing sheet and an alpha-capable export plan for review; do not modify the original footage.",
  },
  {
    title: "Fix one moment",
    text: "Change only the interval [START]–[END] in this composition. Problem: [OBSERVED ISSUE]. Desired result: [CHANGE]. Preserve approved timings and visuals elsewhere. Explain the proposed change, then provide a focused code edit and a check for regressions.",
  },
  {
    title: "Restrained sound effects",
    text: "Review this timeline: [TIMELINE]. Suggest at most one purposeful sound cue for each important visual beat. Keep dialogue dominant, avoid continuous effects and use only licensed audio. Provide cue time, purpose, relative level and a silence-safe alternative. Do not invent audio assets.",
  },
  {
    title: "Transparent export",
    text: "Prepare a transparent overlay export for [TARGET EDITOR]. Inspect the installed render help and choose a supported alpha-capable codec/container such as suitable ProRes or VP9/WebM. Do not assume H.264 MP4 preserves alpha. Provide output inspection and compositing checks against both light and dark backgrounds.",
  },
  {
    title: "Render-quality review",
    text: "Review [EXPORT SPECS] and [OBSERVED PREVIEW NOTES]. Check dimensions, frame rate, missing assets, type legibility, safe areas, motion continuity, audio and alpha if applicable. Separate observed defects from assumptions and provide a prioritised correction list. Do not declare the export passed without inspecting it.",
  },
];
export const videoSteps = [
  [
    "Plan the project",
    "Define the audience, platform, message, duration, deliverables and approval owner. Agree what must not appear in public.",
  ],
  [
    "Organise the folders",
    "Separate originals, working files and exports. Use clear file names and back up the originals before any edits.",
  ],
  [
    "Install and verify tools",
    "Read current official instructions for your operating system. Verify versions, package identity, available encoders and permissions; stop at unexpected administrator requests.",
  ],
  [
    "Prepare source footage",
    "Inspect resolution, frame rate, audio tracks and orientation. Work on copies and flag damaged or missing clips.",
  ],
  [
    "Analyse reference styles responsibly",
    "Study pacing, caption hierarchy, shot duration, colour, transitions and sound as general principles, not a template to reproduce.",
  ],
  [
    "Create an original style sheet",
    "Combine observations with your own brand system. Define typography, safe areas, colour, motion, music and accessibility rules.",
  ],
  [
    "Transcribe dialogue",
    "Use Whisper or a suitable transcription tool on authorised media. Verify names, numbers, language and punctuation against the recording.",
  ],
  [
    "Create an edit plan",
    "Map the approved message to source clips. Decide what to cut, keep or record again, and list assets needed.",
  ],
  [
    "Approve the storyboard",
    "Review the timeline, claims, visual choices and CTA before intensive editing. Record approval status per scene.",
  ],
  [
    "Cut the footage",
    "Apply the approved plan using your chosen editor or carefully reviewed FFmpeg commands. Preserve original media and check audio sync after each significant cut.",
  ],
  [
    "Add captions",
    "Correct transcription errors, break lines at natural phrases and place captions within platform-safe areas. Test them on a phone.",
  ],
  [
    "Add motion graphics",
    "Use restrained overlays that support meaning. Keep faces, products and captions unobstructed. Check alpha compositing where needed.",
  ],
  [
    "Add music and sound",
    "Use licensed audio, keep dialogue intelligible and control peaks. Avoid effects that compete with the story.",
  ],
  [
    "Render a low-resolution preview",
    "Export a small review copy before the final encode. Label its status clearly and include a timecode if useful.",
  ],
  [
    "Review quality",
    "Run the video, audio and content checklist. Collect timecoded feedback and correct objective errors before stylistic changes.",
  ],
  [
    "Render the final export",
    "Confirm dimensions, frame rate, codec, audio and platform requirements. Inspect the delivered file, not just the project preview.",
  ],
  [
    "Archive the project",
    "Keep approved exports, editable files, licences, transcripts and approval notes. Remove private material from public copies and preserve backups.",
  ],
].map(([title, copy], i) => ({ title: title ?? "", copy: copy ?? "", id: `step-${i + 1}` }));
export const folders = [
  ["01-source-footage", "Original camera files; keep unchanged."],
  ["02-audio", "Dialogue recordings, licensed music and sound effects."],
  ["03-references", "Authorised reference notes and links; not copied final assets."],
  ["04-brand-assets", "Approved logos, fonts, colour rules and graphics."],
  ["05-transcripts", "Raw and corrected transcripts with uncertainty notes."],
  ["06-motion", "Original HTML motion compositions and overlay renders."],
  ["07-project-files", "Editable timelines, scripts and versioned working files."],
  ["08-previews", "Clearly labelled low-resolution review exports."],
  ["09-final-exports", "Approved delivery files only."],
];
export const styleFields = [
  "Audience",
  "Platform",
  "Aspect ratio",
  "Resolution",
  "Frame rate",
  "Hook structure",
  "Average shot length",
  "Caption font",
  "Caption size",
  "Caption position",
  "Highlight colour",
  "Safe areas",
  "Transition rules",
  "Motion-graphic rules",
  "B-roll rules",
  "Music level",
  "Sound-effect rules",
  "Colour treatment",
  "Brand restrictions",
  "Accessibility requirements",
];
export const qualityChecks = {
  Video: [
    "Correct resolution",
    "Correct aspect ratio",
    "Correct frame rate",
    "No black frames",
    "No unintended cropping",
    "No missing footage",
    "Captions inside safe areas",
    "Text legible on mobile",
    "Consistent colour",
    "Graphics do not cover faces",
  ],
  Audio: [
    "Dialogue intelligible",
    "No clipped peaks",
    "Music below dialogue",
    "Sound effects controlled",
    "No unexpected silence",
    "Audio synchronised",
  ],
  Content: [
    "Hook works immediately",
    "Repetition removed",
    "Claims verified",
    "Brand names correct",
    "CTA correct",
    "Licensed assets only",
    "No private information visible",
  ],
};
