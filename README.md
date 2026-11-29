# RobMotion

> **3D Vertical Storytelling Engine for Blocky Avatar Films**  
> *Created by Ridwan Tamami*

RobMotion is a code-driven 3D animation framework and AI Agent Skill built with **Remotion**, **React Three Fiber (R3F)**, and **Three.js**. It creates high-energy, vertical 9:16 short films (ideal for YouTube Shorts, TikTok, and Instagram Reels) featuring expressive blocky plastic avatars, cinematic camera cuts, dynamic 3D sets, audio-synced single-word captions, and deterministic animations.

---

## ✨ Features

- **Vertical 9:16 Cinematic Framing**: Designed specifically for mobile platforms (540×960 @ 30fps preview, 1080×1920 @ 60fps final broadcast render).
- **Sticker-Face Expression System**: Dynamic 2D sticker faces on 3D heads with modular eyes, mouths, and decals for wide emotional acting (angry, laughing, smirk, scared, cry, shocked, etc.).
- **Camera Work & Direction**: Hard-cut camera changes per voiceover phrase, punch-in zooms, handheld jitter, low-angle hero shots, and over-the-shoulder framing.
- **Deterministic Time-Based Animation**: Animations run strictly on deterministic math (`T`, `tl`) with seeded PRNG (`mulberry32`) — zero unpredictable drift.
- **Audio & Word-by-Word Sync**: Whisper-based transcription pipeline with customizable word-timing overrides and glowing single-word subtitle captions.
- **AI Agent Skill Ready**: Native integration with AI agents like Google Antigravity, Claude Code, Cursor, and Codex via `SKILL.md`.

---

## 📁 Repository Structure

```
robmotion/
├── faces/                  # Decals, eyes, and mouth sprite packs for avatars
│   ├── catalog.json        # Face expressions dictionary
│   └── pack.json           # Expression mapping config
├── references/             # Directing and visual style guidelines
│   ├── gaya-visual.md      # Art style, lighting, camera, and color palette
│   ├── membangun-film.md   # Step-by-step film creation workflow
│   └── qa-dan-masalah.md   # Quality assurance & troubleshooting checklist
├── template/               # Base Remotion + React Three Fiber project
│   ├── package.json        # Dependencies (React 19, Three.js, Remotion 4)
│   ├── remotion.config.ts  # Remotion rendering config
│   ├── tsconfig.json       # TypeScript configuration
│   ├── scripts/            # Utility scripts (check-env, stills, render-final, transcribe)
│   └── src/
│       ├── engine/         # 3D Avatars, faces, cameras, environments, lighting
│       ├── films/          # Film compositions and shot sequences
│       ├── Root.tsx        # Composition registration
│       └── index.ts        # Entry point
├── new-project.mjs         # CLI generator to scaffold a new RobMotion film project
└── SKILL.md                # AI Agent skill definition (Antigravity / Claude Code)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `>= 22.13.0`
- **FFmpeg**: Required for audio normalization and video remuxing
- **Python 3**: (Optional, for `scripts/transcribe.py` automated voiceover sync with Whisper)
- **GPU**: NVIDIA / AMD / Apple Silicon recommended (headless software rendering available via `GL=swangle`)

### 1. Create a New Project

Clone this repository and scaffold a new film project:

```bash
git clone https://github.com/oneraid/robmotion.git
cd robmotion

# Scaffold a new project folder
node new-project.mjs ../my-first-film
```

> **Tip:** Pass `--with-example` to include the complete sample film:
> ```bash
> node new-project.mjs ../my-first-film --with-example
> ```

### 2. Install & Verify

```bash
cd ../my-first-film
npm install
npm run check-env
npm run smoke
```

Check `out/smoke/_sheet.jpg` to verify that the 3D renderer and headless Chrome run properly.

### 3. Open Remotion Studio

To visually inspect and preview your project interactively:

```bash
npm run studio
```

---

## 🎬 Production Workflow

1. **Voiceover (VO)**: Place audio inside `public/audio/<voiceover>.mp3`. Run the transcription script:
   ```bash
   python scripts/transcribe.py public/audio/vo.mp3 src/films/<film-id>/words.json medium id
   ```
2. **Direct & Build**: Define your cast, 3D sets, camera angles, and shot sequences in `src/films/<film-id>/`.
3. **Verify Stills**:
   ```bash
   node scripts/stills.mjs <FilmId>Preview 0.5,2.0,3.5 out/qa
   ```
   Inspect the rendered frames in `out/qa/_sheet.jpg`.
4. **Fast Preview (540×960 @ 30fps)**:
   ```bash
   npx remotion render <FilmId>Preview out/preview.mp4
   ```
5. **Final Render (1080×1920 @ 60fps)**:
   ```bash
   npm run render:final -- --comp=<FilmId>Final --out=out/<film-id>_1080x1920_60fps.mp4 --vo=public/audio/<voiceover>.mp3 --offset=0.2
   ```

---

## 🤖 Using as an AI Agent Skill

RobMotion includes a comprehensive `SKILL.md` specification.

### Antigravity / Claude Code
Copy or link the `robmotion` folder into your skills directory:
- Antigravity: `~/.gemini/config/skills/robmotion` or workspace `.gemini/skills/`
- Claude Code: `~/.claude/skills/robmotion`

You can then prompt your AI agent:
> *"Bikin video pendek 3D Roblox gaya RobMotion dari naskah/audio ini..."*

---

## ⚖️ License & Credits

- **Author**: Ridwan Tamami
- **Three.js / React / React Three Fiber**: MIT License
- **Remotion**: Remotion License ([remotion.dev/license](https://remotion.dev/license))
- **Fonts**: Plus Jakarta Sans (SIL Open Font License 1.1)

---

### Community & Feedback

Contributions, issues, and feature requests are welcome! Feel free to star ⭐ the repo if you find it helpful.
