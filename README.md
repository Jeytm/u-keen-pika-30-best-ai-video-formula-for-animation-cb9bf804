# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Jeytm/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Jeytm/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Entry for the [make.fun bounty](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804): a compact, repeatable formula for AI animation video that locks one character, one sound, and one look across every scene — applied scene by scene to "Milo the Orange Cat and the Rain Lantern".

## Run

```sh
npx tsx main.ts
# or: node --experimental-strip-types main.ts
```

Writes the formula to `/output/entry.txt` (UTF-8, 1–1000 characters, per the gate).

## The formula (LOCK-3)

- **Template:** `[STYLE] [SHEET] does [ACTION] in [PLACE], [LIGHT], [CAM] — seed {S}, ref {R}.`
- **Workflow:** character sheet + ref image → fix seed + style → scene prompts → stills check → video per scene → one voice per character → edit with SFX bed + score → re-render drifters, last frame becomes the next ref.
- **Character lock:** same sheet, seed 42, and reference image in every prompt; last frame carries into the next scene.
- **Sound lock:** one saved voice ID per character (Milo = one warm voice), rain loop at −18 dB, piano at 60 bpm, meow only from Milo.
- **Quality lock:** 9:16, 24 fps, Pixar-style 3D, soft warm light, motion 3/10, locked camera, no shake.
