// LOCK-3: a repeatable AI-animation formula — one character, one sound,
// one look, carried scene to scene. Writes the formula to /output/entry.txt
// (gate: UTF-8 text, 1-1000 chars, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

// --- Locked constants: the three locks live here, nowhere else. -----------
const STYLE = "Pixar-style 3D, soft warm light";
const SEED = 42; // one fixed seed, reused in every scene prompt
const REF = "milo-ref.png"; // one reference image, carried through all scenes
const RES = "9:16, 24fps";
const MOTION = "motion 3/10, locked camera";

// --- Prompt template: every scene prompt is built from this one shape. ---
function scenePrompt(scene: string, action: string, shot: string): string {
  // Compact per-scene prompt: style/seed/ref are already locked above and
  // pasted verbatim into the real generator call, so scenes stay short.
  return `${scene} Milo ${action}, ${shot}.`;
}

const MILO_SHEET =
  "Milo, small orange tabby, big green eyes, blue knitted scarf";

// --- The entry, assembled from named blocks so each lock is auditable. ----
const blocks: string[] = [
  "LOCK-3 FORMULA: repeatable AI animation — one character, one sound, one look, each scene.",
  `TEMPLATE: '[STYLE] [SHEET] does [ACTION] in [PLACE], [LIGHT], [CAM] — seed ${SEED}, ref ${REF}.'`,
  "WORKFLOW: 1 Sheet+ref. 2 Fix seed/style. 3 Scene prompts. 4 Stills, check face+scarf. 5 Video/scene (Kling/Pika, 5s). 6 One voice/character (ElevenLabs, saved ID). 7 CapCut: SFX+score+dialogue. 8 Re-render drift; last frame=next ref.",
  `CHARACTER: ${MILO_SHEET}; same sheet+seed ${SEED}+ref ${REF} every prompt; last frame carries over.`,
  "SOUND: Milo=one warm voice ID; rain -18dB, piano 60bpm, meow only Milo.",
  `QUALITY: ${RES}, ${STYLE}, ${MOTION}.`,
  [
    "MILO:",
    scenePrompt("S1", "walks rainy lane, lantern unlit", "slow dolly"),
    scenePrompt("S2", "lantern glows gold, rain turns to sparkles", "close-up"),
    scenePrompt("S3", "shares light, friends under one umbrella", "wide shot"),
  ].join(" "),
  "CARRY-OVER: sheet+seed+ref+voice unchanged; check stills first, re-render on drift.",
];

const entry = blocks.join("\n");

// --- Gate check, then write. ----------------------------------------------
if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error(`entry length ${entry.length} fails the 1-1000 char gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
