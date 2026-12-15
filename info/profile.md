# Portfolio Info — Manpreet Singh

> Extracted from existing portfolio codebase and `resume.pdf` before clean slate reset.

---

## 1. Personal Identity & Contact

- **Full Name**: Manpreet Singh
- **Alias / Handle**: `MannuVilasara` / `Mannu Vilasara` / `mannu`
- **Role / Tagline**: Full Stack Developer & Designer | Platform Engineer | DevOps | Backend Development
- **Availability**: Available for select engineering opportunities
- **Location**: Punjab, India
- **Timezone**: IST (`UTC+5:30`, `Asia/Kolkata`)
- **Website / Domain**: `https://mannu.tech`
- **Email**: `mannuvilasara@gmail.com`
- **Phone**: `+91 9478715271`
- **NPX Business Card**: `npx hello-mannu`

### Socials & Profiles
- **GitHub**: `https://github.com/MannuVilasara` (`@MannuVilasara`, portfolio repo: `MannuVilasara/me`)
- **LinkedIn**: `https://linkedin.com/in/mannuvilasara`
- **Twitter / X**: `@dev_mannuu` (`https://twitter.com/dev_mannuu`)
- **Instagram**: `@dev_mannuu` (`https://instagram.com/dev_mannuu`)
- **Discord**:
  - Username: `dev_mannu`
  - User ID (Lanyard / Home / Footer): `786926252811485186`
  - User ID (CommandMenu link): `743850255332188200`
- **Keybase**: `https://keybase.io/mannuvilasara` (PGP Fingerprint: `2D89 E69E 94B8 BA85 C8FF 325B F364 67BC 76F9 46B6`)

### Domain Verification Files (preserved in `info/assets/.well-known/`)
- `.well-known/discord`: `dh=a1423320e93bbdf0868b5ebcd7bf13e3fdde4370`
- `.well-known/keybase.txt`: Signed Keybase proof for `https://mannu.tech`

---

## 2. Bio, Engineering Principles & Interests

### Summary / Positioning
- Full-stack engineer building tactile interfaces and deterministic platform systems.
- Cares about software that feels honest and deliberate—from the natural weight of a micro-interaction to the silent predictability of a deployment pipeline.
- Started with client-side web experiments (font sizing, layout stability, easing curves), then expanded into backend & platform systems: container lifecycles, automated testing matrices, CI/CD pipelines, and data storage.

### Core Principles
- **Tactile Restraint**: Interfaces should not scream for attention. Good design reduces friction, avoids layout shift, and respects natural user flow.
- **Deterministic Automation**: If a manual step can fail in deployment, automate it. Workflows should be testable, repeatable, and documented in code.

### Outside of Code / Interests
- Reading fantasy web serials (currently/favorites: *Lord of the Mysteries*)
- Experimenting with Linux window managers (Arch Linux)
- Listening to ambient instrumental music
- Exploring distributed consensus

---

## 3. Education, Certifications & Achievements

### Education
- **Baba Farid College of Engineering and Technology**
  - **Degree**: B.Tech in Computer Science Engineering
  - **Duration**: 2024 – 2028

### Certifications
- **GitHub Foundations Certification** (June 2025 – June 2028)

### Achievements
- **First Runner-Up** in a college hackathon as part of a 4-member team, receiving a share of the INR 31,000 prize pool.
- **Merged Open-Source Contributions** to Forem and p5.js, including test fixes and CI workflow improvements.

### Open Source Contributions
- **Forem**: Diagnosed and fixed failing test cases introduced by upstream code changes.
- **p5.js**: Resolved CI workflow configuration issues and improved repository automation reliability.
- **Linux Desktop Ecosystem**: Contributed fixes and enhancements to Linux desktop ecosystem projects including Noctalia Shell and related plugins.

---

## 4. Technical Skills & Stack

*(Combined from `src/data/techstack.tsx`, `CraftWorkbench.tsx`, `FloatingTerminal.tsx`, and `resume.pdf` — ready to expand with additional skills)*

### Languages
- JavaScript
- TypeScript
- Python
- Go *(used in ActionScope / GitHub Actions Visualizer; noted as learning/building concurrent systems)*
- Bash

### Frontend & UI
- React (React 19)
- Next.js (App Router, Turbopack, Server Components, ISR)
- Tailwind CSS (v4, OKLCH)
- Framer Motion
- shadcn/ui & Radix UI
- Vite
- Electron

### Backend & APIs
- Node.js
- Express.js
- Flask (Python)
- Gin (Go)
- Socket.io
- REST APIs
- NextAuth.js
- Zod & React Hook Form
- SWR

### Databases & ORMs
- PostgreSQL
- MongoDB
- Redis (pub/sub, caching, Vercel KV)
- Prisma
- Drizzle ORM
- Mongoose

### DevOps, Cloud & Infrastructure
- Linux (Arch Linux)
- Docker & Docker Compose
- GitHub Actions & CI/CD
- Nginx
- DigitalOcean
- AWS
- Vercel
- Apache Kafka
- Turborepo

### Tools & Other Tech
- Git, GitHub, GitLab
- VS Code
- Postman
- Streamlit
- Gemini API

---

## 5. Projects & Products

> Full structured dataset also saved in `info/projects.json`. Below includes both the portfolio project catalog and `resume.pdf` bullet details.

### 1. GitHub Actions Visualizer / ActionScope
- **Status / Date**: May 2026 / In Development (Flagship, Featured)
- **Category**: Platform & Infra
- **Tagline**: Real-time workflow execution telemetry and step-latency waterfall analysis.
- **Links**: `https://github.com/MannuVilasara`
- **Stack**: Next.js, Go, PostgreSQL, Redis, GitHub Apps, Tailwind CSS
- **Summary**:
  - Observability and telemetry platform that monitors GitHub Actions workflows as they run.
  - Converts multi-step CI/CD jobs into an interactive waterfall trace, helping engineers pinpoint slow build steps, network lag, and flaky stages.
  - Event-driven architecture for webhook ingestion, workflow tracking, worker queues, and execution trace generation.
  - Go event worker daemon processing GitHub webhook payloads, Redis pub/sub channels for SSE browser streaming, Next.js canvas-based timeline scrubbing.

### 2. CyberSuite
- **Date**: Nov 2025 (Featured)
- **Category**: Platform & Infra
- **Tagline**: Monorepo security operations platform and containerized infrastructure.
- **Links**: `https://github.com/MannuVilasara/cybersuite`
- **Stack**: Turborepo, Next.js, Docker, PostgreSQL, Redis
- **Image**: `info/assets/projects/secureauth.jpg`
- **Summary**:
  - Consolidated security platform bringing vulnerability scanning, authentication governance, and threat telemetry under a unified control plane.
  - Turborepo microservices behind a centralized API Gateway, multi-stage Docker builds with network isolation, and immutable PostgreSQL audit trails.

### 3. Educlinic Campus (and Alumni Management Platform / Healthcare Platform)
- **Portfolio Project — Educlinic Campus** (`Oct 2024`, Web Apps):
  - **Live**: `https://campus.educlinic.org/`
  - **Image**: `info/assets/projects/educlinic.png`
  - **Tagline**: Real-time student & alumni communication and event platform.
  - **Stack**: React, Next.js, Node.js, MongoDB, Socket.io, Tailwind CSS
  - **Summary**: Responsive campus networking platform with Socket.io real-time chat rooms, campus event board & RSVPs, and verified alumni/student directory.
- **Resume Project — Alumni Management Platform**:
  - Developing a self-hosted alumni networking platform using Next.js, Express, and PostgreSQL.
  - Responsible for backend services, database design, deployment architecture, and CI/CD workflows.
- **Resume Project — Healthcare Platform (Hackathon)**:
  - Collaborated in a 4-member team during a 36-hour hackathon to build a healthcare platform connecting doctors and patients.
  - Designed MongoDB schemas, implemented authentication systems, and developed backend services.

### 4. Personal Portfolio & Craft Workbench
- **Date**: Jun 2025
- **Category**: Web Apps
- **Tagline**: Tactile portfolio, interactive physics workbench, and real-time telemetry.
- **Links**: `https://github.com/MannuVilasara/me` | `https://mannu.tech`
- **Stack**: Next.js, TypeScript, Tailwind CSS, Framer Motion
- **Image**: `info/assets/projects/portfolio.png`
- **Summary**: Warm peach & basalt dark OKLCH themes with dot-matrix grid, interactive spring physics workbench, live DevOps diagnostic runner, and real-time Discord/Spotify/IST telemetry.

### 5. Campus Kiosk / College Kiosk Platform
- **Date**: Feb 2026
- **Category**: CLI & Tooling
- **Tagline**: Offline-resilient campus directory and 360-degree interactive navigation.
- **Links**: `https://github.com/MannuVilasara`
- **Stack**: Electron, React, Express, Vite, Node.js, Auto-Updater (SQLite/local cache)
- **Summary**: Touch-first desktop kiosk application for university hardware featuring staff directories, timetables, 360° interactive campus tours, backend APIs, content delivery workflows, and automated GitHub Releases background auto-updating.

### 6. git-auto
- **Date**: Jul 2025
- **Category**: CLI & Tooling
- **Tagline**: Deterministic CLI for semantic commit formatting and synchronized branch pushes.
- **Links**: `https://github.com/MannuVilasara/git-auto`
- **Stack**: TypeScript, Node.js, Git, CLI
- **Summary**: Lightweight terminal utility enforcing Conventional Commits syntax with interactive scope/type prompts, diff inspection, and atomic commit-and-push execution.

### 7. Auto-Labeler
- **Date**: Jul 2025
- **Category**: Platform & Infra
- **Tagline**: Filepath-driven pull request triage and automated labeling GitHub Action.
- **Links**: `https://github.com/MannuVilasara/auto-labeler`
- **Stack**: TypeScript, GitHub Actions, Node.js (`@actions/core`, `@actions/github`)
- **Summary**: Reusable GitHub Action analyzing PR file diffs against `.github/labeler.yml` glob rules and applying semantic labels via Octokit REST API.

### 8. Fit-Ai (`disease-detector`)
- **Date**: Jun 2025
- **Category**: CLI & Tooling
- **Tagline**: Symptom analysis prototype powered by machine learning and Gemini API.
- **Links**: `https://github.com/MannuVilasara/disease-detector`
- **Stack**: Python, Streamlit, Gemini API, Machine Learning
- **Summary**: Exploratory healthcare triage interface translating symptom descriptions into probable condition assessments and advisory next steps via structured prompts.

---

## 6. Previous Integrations & Features (for reference in redesign)

- **Live Telemetry**:
  - Discord presence via Lanyard API (`https://api.lanyard.rest/v1/users/786926252811485186`)
  - Spotify Now Playing (`SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`) with Last.fm fallback (`LASTFM_API_KEY`, `LASTFM_USERNAME`)
  - Latest Commit & Diff modal via GitHub API (`MannuVilasara/me`, optional `GITHUB_TOKEN`)
  - Live IST (`Asia/Kolkata`) clock
- **GitHub & Coding Stats**:
  - WakaTime 7-day coding stats (`WAKATIME_API_KEY`)
  - GitHub Contributions API (`https://github-contributions.vercel.app/api/v1/MannuVilasara`)
  - `react-github-calendar` & `pacman-contribution-graph`
- **Contact & Guestbook**:
  - Direct message form -> Discord Webhook (`DISCORD_WEBHOOK_URL`)
  - Guestbook -> GitHub OAuth (`GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`) + Redis (`REDIS_URL`), with `MannuVilasara` as admin (pin/delete)
- **Interactive Extras**:
  - Command Menu (`⌘K`)
  - Floating Terminal (`MannuShell`)
  - Oneko desktop cat (`info/assets/oneko/oneko.gif`)
  - MDX Blog (`info/blog/`)
