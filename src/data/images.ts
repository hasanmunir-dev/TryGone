import type { ImageAsset } from "@/types/content";

/**
 * Photo library. Files live in /public/images/photos (sources in CREDITS.md).
 * These are illustrative stock photographs: nothing pictured is TryGone's team,
 * office or equipment, so alt text must only describe the picture.
 */
const photo = (file: string, alt: string, width = 1600, height = 1067): ImageAsset => ({
  src: `/images/photos/${file}.jpg`,
  alt,
  width,
  height,
});

export const photos = {
  heroTeam: photo("hero-engineering-team", "People collaborating on laptops around a shared wooden table", 2400, 1601),
  heroCircuit: photo("hero-circuit-board", "Close-up of processors and components on a circuit board", 2400, 1600),
  heroServers: photo("hero-server-racks", "Network cabling and status lights inside server racks", 2400, 1347),
  heroCode: photo("hero-source-code", "Source code on a laptop screen in low light", 2400, 1600),
  developers: photo("developers-at-desks", "Two developers working at their desks in a bright room"),
  sketches: photo("engineering-sketches", "Someone annotating technical drawings spread across a workbench"),
  codeCloseup: photo("code-closeup", "Angled close-up of colour-highlighted source code"),
  laptopGlow: photo("laptop-glow", "A half-open laptop casting coloured light in a dark room", 1600, 1133),
  storage: photo("storage-platter", "The exposed platter and read head of a hard drive"),
  circuitTraces: photo("circuit-traces", "Illuminated circuit pathways traced across a board"),
  editorDark: photo("editor-dark", "A code editor open on a monitor against a dark background"),
  workspace: photo("laptop-workspace", "A laptop showing code on a tidy white desk"),
  earth: photo("earth-at-night", "City lights across the Earth at night seen from orbit"),
  deviceTesting: photo("device-testing", "Hands using a tablet computer at a small round table"),
  patchPanel: photo("patch-panel", "Network cables plugged into a numbered patch panel"),
  hardwareLab: photo("hardware-lab", "An engineer working on a laptop in a hardware lab"),
  pairProgramming: photo("pair-programming", "Two people pair programming and pointing at code on a monitor"),
  mentoring: photo("mentor-conversation", "Two people in conversation across a desk with a laptop"),
  workshop: photo("workshop-discussion", "A group seated in a circle during a lively discussion"),
  studyGroup: photo("study-group", "Three people laughing together around laptops at a wooden table"),
  planning: photo("sticky-notes-session", "A planning session with sticky notes on a whiteboard"),
} satisfies Record<string, ImageAsset>;
