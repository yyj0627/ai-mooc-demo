# AI MOOC Demo Run Guide

## Mac: easiest way

1. Double-click `RUN_DEMO.command`.
2. Wait until the terminal shows `Ready`.
3. Open `http://localhost:3000/classroom/UgQWJq0Pn9` in Chrome or Safari.
4. Click the play button in the bottom control bar to start the narrated course.

## Command line

```bash
cd /path/to/ai_mooc_demo
pnpm install
pnpm dev
```

Then open:

```text
http://localhost:3000/classroom/UgQWJq0Pn9
```

The demo course includes local narration audio under `public/demo-audio`, so playback does not require a TTS API key.
