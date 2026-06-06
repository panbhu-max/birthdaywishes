# 🌟 Manifested — The Story of Panbhu & Ranjitha

> *"What began as a song became a story. What began as a dream became reality."*

---

## 🎂 Special Dedication

This project is built as a **birthday gift** for **Ranjitha Prabha** — turning **20 on June 7, 2026**.

A love story told through code, music, and memory.

---

## 💡 What Is This?

**Manifested** is a cinematic, emotionally immersive love-story website — part movie, part memory book, part interactive journey.

It tells the true story of how **Panbhu** silently manifested a future with **Ranjitha** — from the moment he heard her name echo like a song, to the moment she made his dream real.

---

## 🗂️ Project Structure

```
manifested/
├── public/
│   ├── assets/
│   │   ├── music/
│   │   │   ├── ranjithame.mp3          # Opening theme
│   │   │   ├── una-nenachan.mp3        # Falling in love chapter
│   │   │   └── oorum-blood.mp3        # Her World section
│   │   ├── images/
│   │   │   ├── topaz-date.jpg         # First date photograph
│   │   │   ├── whatsapp-screenshot.png # The message - Aug 30
│   │   │   ├── ranjitha-3d-portrait.png # 3D portrait for Her World
│   │   │   ├── couple-photo-1.jpg
│   │   │   └── couple-photo-2.jpg
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── page.tsx                   # Entry point
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Opening/
│   │   │   ├── OpeningScene.tsx       # Dark screen + particles + quote
│   │   │   └── StartButton.tsx
│   │   ├── Chapters/
│   │   │   ├── Chapter1_TheSong.tsx
│   │   │   ├── Chapter2_TheIntrovert.tsx
│   │   │   ├── Chapter3_ChemistryLab.tsx
│   │   │   ├── Chapter4_Manifestation.tsx
│   │   │   ├── Chapter5_TheMessage.tsx
│   │   │   ├── Chapter6_Journey.tsx
│   │   │   ├── Chapter7_FallingInLove.tsx
│   │   │   ├── Chapter8_TopazDate.tsx
│   │   │   ├── Chapter9_Proposal.tsx
│   │   │   ├── Chapter10_Storms.tsx
│   │   │   ├── Chapter11_Reunion.tsx
│   │   │   └── Chapter12_HerWorld.tsx
│   │   ├── Finale/
│   │   │   └── GrandFinale.tsx        # Constellation scene
│   │   └── shared/
│   │       ├── AudioController.tsx
│   │       ├── ParticleField.tsx
│   │       └── ChapterTransition.tsx
│   ├── hooks/
│   │   ├── useAudio.ts
│   │   ├── useScrollProgress.ts
│   │   └── useParticles.ts
│   ├── lib/
│   │   ├── gsap.ts                    # GSAP setup
│   │   └── three-utils.ts            # Three.js helpers
│   └── styles/
│       └── cinematic.css
├── package.json
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## 🎬 Story Chapters

| # | Chapter | Scene | Music |
|---|---------|-------|-------|
| 0 | **Opening** | Dark screen, ambient particles, cinematic quote | Ranjithame (instrumental) |
| 1 | **The Song** | Vinyl record, floating notes, Varisu era | Ranjithame |
| 2 | **The Introvert** | Phone screen, unsent messages, blinking cursor | Ambient |
| 3 | **Chemistry Lab** | 3D lab, glass reflections, first conversation | Soft piano |
| 4 | **Manifestation** | Night sky, stars, future timeline | Ambient stars |
| 5 | **The Message** | WhatsApp animation, August 30 reveal | Notification chime |
| 6 | **Journey Between Cities** | Chennai → Dindigul map (Train / Bus / Flight) | Travel ambience |
| 7 | **Falling in Love** | Polaroids, floating hearts, couple photos | Una Nenachan |
| 8 | **Topaz Date** | Restaurant scene, candle light, glass frame | Soft romantic |
| 9 | **Proposal** | Cinematic peak, golden particles, "She said yes" | Orchestral |
| 10 | **Storms** | Rain, broken messages, fading memories | Rain sounds |
| 11 | **Finding Each Other Again** | Sunlight, paths merging, broken pieces reunite | Hopeful piano |
| 12 | **Her World** | 3D portrait, rotating gallery, info cards | Oorum Blood |
| ∞ | **Grand Finale** | Constellation: PANBHU ❤️ RANJITHA | Una Nenachan (soft) |

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 14** | App framework with App Router |
| **React 18** | Component architecture |
| **Tailwind CSS** | Styling system |
| **Framer Motion** | Scroll animations & transitions |
| **GSAP** | Timeline animations, text reveals, scroll triggers |
| **Three.js** | 3D chemistry lab, night sky, Her World gallery |
| **Howler.js** | Audio management across chapters |
| **Lenis** | Ultra-smooth scroll |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/panbhu/manifested.git
cd manifested

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🎵 Adding Your Assets

Place your files in `public/assets/` exactly as named in the structure above:

```
public/assets/music/ranjithame.mp3
public/assets/music/una-nenachan.mp3
public/assets/music/oorum-blood.mp3
public/assets/images/topaz-date.jpg
public/assets/images/whatsapp-screenshot.png
public/assets/images/ranjitha-3d-portrait.png
public/assets/images/couple-photo-1.jpg
public/assets/images/couple-photo-2.jpg
```

> ⚠️ Asset files are not included in the repository. Add them manually before running.

---

## 🎨 Design Philosophy

The aesthetic is **cinematic noir meets warm memory** — dark, dramatic scenes that suddenly bloom into golden warmth. Think: the color grading of *Interstellar* meets the emotional warmth of a Tamil love film.

- **Primary palette**: Deep navy / midnight black → warm gold / rose gold
- **Typography**: Serif display fonts for chapter titles, clean sans for body
- **Motion principle**: Everything breathes — nothing is static
- **Sound design**: Music crossfades gently between chapters, never jarring

---

## 💌 About This Project

This website was built as a **birthday surprise** for **Ranjitha Prabha** on **June 7, 2026** — her 20th birthday.

It is a love letter written in code.

Every animation, every particle, every frame was designed with one intention:

> *To make her feel, just for a moment, how extraordinary she is — and how real this story has always been.*

---

## 🌙 Timeline of Us

```
August 2023        → College begins. Ranjithame plays everywhere.
                     He hears her name. The manifestation begins.

Chemistry Lab      → First conversation. Small but unforgettable.

August 30          → The WhatsApp message that changed everything.

Months later       → Friendship becomes love.

October 2025       → She proposes. The dream becomes real.

June 7, 2026       → Her 20th birthday. This website goes live. 🎂
```

---

## ❤️ Made With

- 10,000 lines of love
- 2 years of manifestation
- 1 name that sounded like a song
- And everything that happened after

---

*For Ranjitha — Happy Birthday. You are the story I always wanted to tell.*

**— Panbhu**