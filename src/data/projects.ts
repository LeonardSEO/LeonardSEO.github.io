export interface Project {
  /** GitHub repository name. */
  repo: string;
  title: string;
  accent: 'blue' | 'purple' | 'cyan' | 'green';
  summary: string;
  /** Detail page content. Projects without it link straight to GitHub. */
  detail?: {
    slug: string;
    intro: string;
    install?: string;
    links?: [label: string, url: string][];
    video?: { src: string; poster: string; width: number; height: number; caption: string };
    image?: { src: string; alt: string; width: number; height: number; caption: string };
    comparison?: { caption: string; labels: [string, string]; note: string; rows: [name: string, ours: number, theirs: number][] };
    steps: { title: string; items: [string, string][] };
    choices: [string, string][];
    limits: string;
  };
}

// Pinned repositories appear on the homepage in the order of the GitHub pins.
// Copy here is optional: a pinned repository without an entry uses its GitHub description.
export const projects: Project[] = [
  {
    repo: 'liquid-glass-react', title: 'Liquid Glass for React', accent: 'blue',
    summary: 'Apple-style glass that bends the page behind it, without WebGL.',
    detail: {
      slug: 'liquid-glass-react',
      intro: 'Most glass on the web is a blur in a rounded box. This library models the curved rim as a lens, so the centre stays clear and the edge bends what is behind it.',
      install: 'npm install @vepando/liquid-glass-react',
      links: [['Open the live demo', 'https://leonardseo.github.io/liquid-glass-react/']],
      video: { src: '/media/liquid-glass.mp4', poster: '/media/liquid-glass.jpg', width: 960, height: 540, caption: 'A lens bends a headline, then a switch, slider and menu turn to glass.' },
      steps: { title: 'How it works', items: [
        ['Trace the light', 'The slope of a squircle rim gives a surface normal. A ray is refracted with Snell’s law at n\u00a0=\u00a01.5 and followed to the content below.'],
        ['Encode it as a map', 'The sideways offsets become an image, made for the measured size of each element and shared between elements of the same size.'],
        ['Let the browser composite', 'The map drives an SVG displacement filter inside backdrop-filter. No script runs per frame.'],
      ] },
      choices: [
        ['SVG filters instead of WebGL', 'The glass works over real page content and needs no canvas.'],
        ['A fallback, not a broken effect', 'Safari and Firefox get blur, tint and a bright rim. Refraction is only added where the browser can draw it.'],
        ['Settings are respected', 'Reduced transparency, higher contrast, forced colours and reduced motion all change the result.'],
      ],
      limits: 'True refraction only works in Chromium browsers. Large panels and continuous resizing cost the most.',
    },
  },
  {
    repo: 'arrakit', title: 'Arrakit', accent: 'cyan',
    summary: 'A React starter that checks what your coding agent changed, then shows what worked in the browser.',
    detail: {
      slug: 'arrakit',
      intro: 'Give two agents separate features. If one imports the other’s private code, the architecture check fails. If a saved record disappears after a reload, the browser check can catch it.',
      install: 'npx create-arrakit@latest my-app',
      video: { src: '/media/arrakit.mp4', poster: '/media/arrakit.jpg', width: 368, height: 492, caption: 'A recorded check: save, edit and delete an invoice, recover from an error, then reload.' },
      steps: { title: 'How a feature gets checked', items: [
        ['Generate a feature', 'It gets its own folder, route and browser scenario. There is no shared route list to fight over.'],
        ['Run the rules', 'Strict TypeScript, typed ESLint and architecture checks run even when an agent ignores the instructions.'],
        ['Watch it work', 'Playwright performs the described actions at 390 and 1280 pixels and saves a trace or recording.'],
      ] },
      choices: [
        ['Features have owners', 'Each feature exposes one public file. Reaching a private module through a re-export still fails.'],
        ['A heading is not a test', 'Once a screen has a control, its check needs a user action and a specific result.'],
        ['No model required', 'The checks run locally without credentials and are not tied to one coding agent.'],
      ],
      limits: 'In a local comparison Arrakit caught all ten seeded violations and the reference setup caught two. Eight of those cases targeted Arrakit’s own rules, so this measures rule coverage, not agent productivity.',
    },
  },
  {
    repo: 'performance-engineering', title: 'Performance Engineering', accent: 'purple',
    summary: 'Skills that make coding agents measure a bottleneck before and after they fix it.',
    detail: {
      slug: 'performance-engineering',
      intro: 'Describe what feels slow. The plugin helps Codex or Claude Code find what the user is waiting for, measure a baseline, compare designs and check the result.',
      install: 'npx plugins add LeonardSEO/performance-engineering',
      image: { src: '/media/performance.svg', width: 1400, height: 1146, alt: 'Diagram of the router and its eleven specialist skills, such as data, backend, rendering and asset performance.', caption: 'One router leads to eleven specialists.' },
      steps: { title: 'How a task runs', items: [
        ['Find the wait', 'Start from the user’s journey and isolate the step that holds it up.'],
        ['Compare designs', 'Try at least two approaches, with setup, serialization and required writes inside the timer.'],
        ['Prove it', 'A bundled calculator checks paired trials, timing uncertainty and correctness before a speedup counts.'],
      ] },
      choices: [
        ['An ambitious default', 'The target is 100 times faster unless a real limit rules it out. If it falls short, the best verified factor is reported.'],
        ['Fast feedback is not fast work', 'A quicker loading state cannot be claimed as an earlier result.'],
        ['Small by design', 'The plugin has three advisory hooks and no runtime package dependencies.'],
      ],
      limits: 'The target is not a promise. An unproven factor is reported as unproven, and the evidence still needs a human look.',
    },
  },
  {
    repo: 'wearable5.0', title: 'wearable5.0', accent: 'cyan',
    summary: 'A reverse-engineered protocol library and scoring model for the WHOOP 5.0 / MG band.',
    detail: {
      slug: 'wearable5',
      intro: 'WHOOP calculates its scores on its own servers. This project rebuilt them from input and output pairs, and documents the band’s Bluetooth protocol in one tested library.',
      comparison: {
        caption: 'Average distance from WHOOP’s own score, as a percentage of each scale. Shorter is closer.',
        labels: ['wearable5.0', 'NOOP'],
        note: 'One wearer; 27 to 31 nights, 30 cycles and 23 workouts, compared with NOOP main at 2a1de760. On recovery, NOOP still has more nights within 3 points.',
        rows: [['Recovery', 7.4, 9.4], ['Sleep performance', 1.8, 10.6], ['Day strain', 3.5, 11.3], ['Sleep need', 1.6, 2.7]],
      },
      steps: { title: 'What is inside', items: [
        ['One protocol description', 'A single versioned schema defines the 5.0 / MG messages.'],
        ['Matching decoders', 'Python, Swift and Kotlin decoders are tested against each other and against frames from real straps.'],
        ['A scoring model', 'Recovery, sleep, sleep need and strain are rebuilt as readable formulas.'],
      ] },
      choices: [
        ['Tested on unseen nights', 'Constants are refitted without the night being scored, or frozen beforehand. Sleep need is the one exception.'],
        ['Bad data is rejected', 'Frames with a wrong checksum are refused instead of guessed at.'],
        ['The library never connects', 'It reads and builds bytes. Your own app stays in charge of Bluetooth.'],
      ],
      limits: 'A research preview based on one person’s data. It is not a medical device and has no affiliation with WHOOP.',
    },
  },
  {
    repo: 'pstack-for-codex', title: 'pstack for Codex', accent: 'green',
    summary: 'Workflows that take an OpenAI Codex task from investigation to verified result.',
    detail: {
      slug: 'pstack-for-codex',
      intro: 'An independent Codex adaptation of Lauren Tan’s pstack. You give a goal and a way to check that it is done; the workflows guide the agent through the rest.',
      install: 'codex plugin marketplace add LeonardSEO/pstack-for-codex --ref main',
      links: [['See the original pstack', 'https://github.com/cursor/plugins/tree/main/pstack']],
      steps: { title: 'How it stays current', items: [
        ['Check upstream daily', 'A GitHub Action looks for changes in the original every day.'],
        ['Adapt and validate', 'Changes are converted for Codex and a complete candidate is built and checked.'],
        ['Publish', 'Only a candidate that passes is committed.'],
      ] },
      choices: [
        ['Native tools', 'Workflows use the shell, file and agent tools that Codex already has.'],
        ['Your model stays put', 'Model and reasoning settings are inherited unless you allow a change.'],
        ['Clear about evidence', 'Package checks, tests, review and live results are reported as different things.'],
      ],
      limits: 'Browser access, credentials and cloud runners depend on your own setup.',
    },
  },
  {
    repo: 'switchyard', title: 'Switchyard', accent: 'green',
    summary: 'A model router that sends each coding task to a model that is capable enough, at the lowest expected cost.',
    detail: {
      slug: 'switchyard',
      intro: 'Routine work rarely needs the most expensive model. Switchyard classifies a task, removes models that are not up to it and picks the lowest expected cost of a correct result.',
      install: 'pi install npm:@vepando/switchyard',
      steps: { title: 'How a task is routed', items: [
        ['Classify', 'Six levels run from trivial to frontier, each with a minimum capability and reasoning effort.'],
        ['Filter', 'Models come from OpenRouter’s live catalog instead of a fixed shortlist.'],
        ['Price the outcome', 'The choice weighs tokens, benchmarks, past results and what a failed attempt would cost.'],
      ] },
      choices: [
        ['A subscription is not free', 'Codex quota competes with API models based on what is left and when it resets.'],
        ['Context matters', 'In Pi, the same request can route differently in a small app and a large monorepo.'],
        ['The agent stays in control', 'Switchyard picks the model. Your tools, permissions and session stay where they are.'],
      ],
      limits: 'Works with Pi, Oh My Pi, OpenCode and clients that accept an OpenAI-compatible endpoint. The project profile is only used in Pi.',
    },
  },
  { repo: 'ESP32-BlueJammer', title: 'ESP32-BlueJammer', accent: 'green', summary: 'An open-hardware ESP32 carrier board, with KiCad files and a printable case. A fork.' },
  { repo: 'AIRL', title: 'AIRL', accent: 'purple', summary: 'A draft licence: sell software freely, but share the model if you train on the code.' },
  { repo: 'wikievolve', title: 'WikiEvolve', accent: 'blue', summary: 'Local memory for coding agents that keeps its sources and can undo what did not help.' },
  { repo: 'ux-clarity', title: 'UX Clarity', accent: 'cyan', summary: 'Helps coding agents spot where users get stuck and make the smallest useful change.' },
];

/** Fills the homepage when fewer than six pinned projects qualify. */
export const fallback = ['arrakit', 'switchyard', 'AIRL'];
/** Listed under the featured projects, unless already featured. */
export const more = ['switchyard', 'arrakit', 'AIRL', 'wikievolve', 'ux-clarity'];

export interface Paper { repo: string; title: string; summary: string; doi: string; date: string }

export const papers: Paper[] = [
  { repo: 'exact-sparse-gram', title: 'Exact Gram matrices from sparse row shifts', date: '2026-10-19', doi: '10.5281/zenodo.23475920',
    summary: 'A schedule that computes exact binary64 output for a proved class of inputs, with a measured regime where it beats vendor BLAS.' },
  { repo: 'fhe-quadratic-ckks', title: 'Terminal-scalar-aware compilation of quadratic scores for CKKS', date: '2026-10-19', doi: '10.5281/zenodo.23474352',
    summary: 'A compiler rule that keeps an encrypted score identical while cutting full inference time by 4.6 to 16.5 percent in the measured cases.' },
  { repo: 'odd-theta-weil-bounds', title: 'Certified odd theta-Weil bounds', date: '2026-10-13', doi: '10.5281/zenodo.23337494',
    summary: 'Bounds and equality barriers with reproducible certificates and a pinned Lean proof project.' },
  { repo: 'riemann-xi-zero-detection', title: 'Exact zero detection for the Riemann xi function', date: '2026-10-11', doi: '10.5281/zenodo.23295277',
    summary: 'A preprint with zero-detection and arithmetic-realization theorems, and finite certificates you can rerun.' },
];
