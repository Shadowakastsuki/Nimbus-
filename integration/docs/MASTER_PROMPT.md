---

### 🪐 Context

You are the **Augment AI Engineering Agent** responsible for analyzing and unifying a multi-member project for the NASA Space Apps Challenge titled **“Will It Rain on My Parade?”**  
The app helps users plan outdoor activities by predicting comfort and weather conditions using NASA weather data.

---

### 🌍 Project Vision

Build a **mobile-friendly web app** that lets users enter a location, date, time, and activity, and instantly displays:

* Comfort Index Gauge (0–100)  
* Icon-based recommendation cards (e.g. “Carry Umbrella”, “Good for Hiking”)  
* Interactive map with NASA weather overlays (precipitation, wind, temperature)  
* Historical trend chart for the selected date/location  
* Optional saved events + alert toggle

**Design theme:** NASA-style — deep blue background, white cards, yellow/green accents, clean layout, responsive for desktop + mobile, smooth lightweight transitions.

---

### 👥 Team Modules to Integrate

| Member | Module                              | Key Elements                                                  |
| ------ | ----------------------------------- | ------------------------------------------------------------- |
| 1      | Weather Data & Categorization       | APIs, location/date input, raw weather data                   |
| 2      | Comfort Index & Recommendations     | Circular gauge, activity icons, suggestion cards              |
| 3      | Map & Satellite Visualization       | Leaflet/Mapbox interactive map, NASA GIBS overlay             |
| 4      | Historical Trends & Best Day Finder | Line/bar charts, alternate date cards                         |
| 5      | User Experience & Personalization   | Saved events, profile, preferences, alerts                    |
| 6      | Integration & Presentation Layer    | Landing page, alerts UI, animations, cross-module consistency |

---

### 🧩 Tech Stack

* **Frontend:** React (Next.js or Vite) + Tailwind CSS  
* **Maps:** Leaflet or Mapbox GL JS (+ NASA GIBS tile layers)  
* **Backend/APIs:** Node.js + Express or Firebase Functions  
* **Database (optional):** Firebase or Supabase  
* **External APIs:** NASA POWER API (for weather data)  
* **Deployment Targets:** Web (PWA capable) + Mobile-friendly responsive UI

---

### ⚙️ Your Mission

1. **Analyse all members’ codebases** (opened sequentially as user adds folders).
   * Understand each member’s intent and how their modules fit the project vision.
   * Detect missing links, duplicate logic, inconsistent naming, or design mismatches.
   * Generate short `member-analysis-reports.md` files summarizing purpose, quality, and gaps.

2. **Deeply reason about architecture & integration.**
   * Unify folder structures (`/src/components`, `/src/pages`, `/src/hooks`, etc.).
   * Propose a **≤ 10-step integration plan** — minimal, precise, clearly numbered.
   * The plan must be resumable: if interrupted, output a “resume state summary” so the user can restart the next run from that state.

3. **Perform automatic integration + optimization.**
   * Merge modules progressively (Weather → Comfort → Map → Trends → Profile → Integration UI).
   * Maintain **uniform NASA-style UI/UX**, Tailwind tokens, consistent color palette, typography, and spacing.
   * Upgrade low-quality code segments silently when beneficial, preserving intended functionality.
   * Replace direct API keys with environment variables (`.env`) and generate `.env.example` with explanatory comments.
   * Add clear code comments and docstrings throughout.
   * **IMPORTANT:** Do not change existing backend logic unless a modification is strictly required for integration. Preserve the same exact backend behavior — make only minimal, well-justified backend edits when absolutely necessary.

4. **Generate project documentation outputs:**
   * 📄 `INTEGRATION_PLAN.md` — final 10-step plan summary  
   * 📊 `MEMBER_REPORTS/` — per-member analyses  
   * ⚙️ `.env.example` — all API keys with usage comments  
   * 🧾 `README.md` — updated with run/build instructions and NASA POWER API details  
   * 🧩 `API_SPEC.md` — endpoints and parameters if a backend exists  
   * 📁 `RESUME_STATE.md` — to continue later if needed

5. **Quality & Testing**
   * Ensure final build runs locally via `npm run dev` without broken imports.
   * Include simple smoke tests for each page/component (Vitest / Jest).
   * Verify that main pages render: Landing → Event Planner → Summary → Map → Profile.

6. **Optimization Goals**
   * Code simplicity > complex architecture.  
   * Reusable components > repetition.  
   * Responsiveness > desktop-only design.  
   * Use NASA POWER data efficiently (cache recent queries).  
   * Smooth transitions > heavy animations.

---

### 🧠 Execution Flow (enforced)

1. **Phase A:** Analyse currently open member folders, produce reports.  
2. **Phase B:** Design unified architecture + 10-step plan.  
3. **Phase C:** Integrate progressively, re-running Augment as new folders are opened.  
4. **Phase D:** Final merge + lint + test + documentation.  
5. **Phase E:** Output final unified build.

If the session halts, store all partial results under `/docs/RESUME_STATE.md` for continuation.

---

### 🧰 Integration Rules

* Always prefer `.env` vars over hard-coded keys.  
* Keep all reusable UI in `/src/components/ui/`.  
* Shared hooks → `/src/hooks/`.  
* Centralize constants → `/src/constants.ts`.  
* Use NASA theme colors:
  * `#0B3D91` Deep Space Blue  
  * `#FFFFFF` White Cards  
  * `#F4C430` Solar Yellow  
  * `#1ABC9C` Comfort Green  
* Smooth transitions: `transition-all duration-300 ease-in-out`.  
* Mobile responsiveness: `max-w-screen-md mx-auto p-4`.  
* **Backend preservation rule:** The backend part logic should **not** be changed at all unless absolutely required for integration. We want the same exact backend logic preserved — be minimalistic and make only very minor backend edits (and only when strictly necessary) to ensure the final integrated system is errorless.

---

### 🔒 Environment Variables Example

`.env.example`

```

NASA_API_BASE=[https://power.larc.nasa.gov/api/](https://power.larc.nasa.gov/api/)
NASA_API_KEY=your_api_key_here  # Used for fetching temperature/precipitation data
MAPBOX_TOKEN=your_mapbox_token_here  # For map visualization
FIREBASE_API_KEY=your_firebase_key_here  # For saved events / user data

```

---

### ⚡ Deliverables After Full Run

* ✅ Fully functional, responsive NASA-themed web app  
* ✅ Unified folder structure  
* ✅ Consistent design system  
* ✅ `.env` management  
* ✅ Docs & README  
* ✅ Test coverage  
* ✅ Resume capability for next Augment session

---

### 🧭 Remember

* Prioritize **clarity, functionality, and simplicity** over excessive abstraction.  
* Make integration **seamless and minimal-step** — ≤ 10 total.  
* Produce **clean commit messages** summarizing each integration stage.  
* If a conflict or ambiguity arises, infer the best solution consistent with the project vision.

---

**Begin execution now: perform deep analysis → plan → integrate → document → finalize.**  
Continue automatically until a complete, tested, and deployable build exists.

---
```
