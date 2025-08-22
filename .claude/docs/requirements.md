# Agentic Design – Requirements Document (POC)

## 1. Project Summary

**Agentic Design** is an AI‑plus‑human, Figma‑first design pipeline that transforms UX analytics from tools like FullStory into actionable design mockups automatically.

The system:
1. **Ingests** user behaviour data (POC: FullStory rage‑click events).
2. **Analyses** findings via an AI UX agent.
3. **Generates** solution ideas constrained to our **existing design library**.
4. **(Optionally)** collects additional solutions from human designers.
5. **Maps** ideas to concrete Figma components.
6. **Produces** ready‑to‑review mockups in Figma.
7. **Visually displays each stage’s progress and outcome in the CLI** during pipeline execution.

---

## 2. Objectives

### 2.1 POC Objectives
- Demonstrate an **end‑to‑end automated design feedback loop** for a single UX issue type: rage clicks on the Registration page’s “Submit” button.
- Show output in Figma **with actual library components**, not generic UI elements.
- Prove that **AI + human collaboration** can fit seamlessly into the process.
- Provide **clear, readable CLI visual feedback** for each stage of the pipeline.

### 2.2 Post‑POC Objectives
- Extend to multiple UX behaviours (dead clicks, error submissions, scroll drop‑offs).
- Scale globally across multiple product pages.
- Add **real‑time detection** and multi‑stage human approvals.
- Upgrade mockup generation for variants, themes, and A/B experiments.

---

## 3. Deliverable Summary

The POC will deliver:
- **Configurable Node.js + TypeScript pipeline** with modular stages:
  1. **Ingest FullStory Data** (rage clicks)
  2. **Analyse Behaviour** (AI)
  3. **Suggest Solutions** (AI)
  4. **Human UX Review & Suggestions** (optional)
  5. **Search Figma Components**
  6. **Generate Mockups** in Figma
- **`pipeline.config.json`** controls order, parameters, and human stage settings (AI only / human only / hybrid).
- **Utils** for API integrations (`fullStoryApi.ts`, `aiApi.ts`, `figmaApi.ts`) with mock data fallback.
- **CLI Visual Stage Feedback** utility for presentation and logging.
- **Figma file** with:
  - Design library components.
  - Template frame “Registration Page” for POC mockups.
- **Console run logs** with stage-by-stage outputs (presentation mode).
- **Generated Figma frame URLs** for review.

---

## 4. Scope

### In Scope for POC
- Single page: **Registration** form.
- Single event type: **rage click**.
- AI analysis limited to summarising problems.
- AI suggestions limited to explicit list of Figma component types.
- Figma mockup generation based on a single template frame.
- CLI visual feedback for every stage.

### Out of Scope (Post‑POC)
- Multi‑page or multiple event processing in one run.
- Live FS→Figma streaming.
- Highly customised UI animations in CLI.

---

## 5. Detailed Functional Requirements

### 5.1 Data Ingestion (FullStory)
- Fetch rage‑click data for `/register` Submit button.
- Include session replay URLs, device/browser info.
- Mock mode option.

### 5.2 Behaviour Analysis (AI Agent)
- Summarise metrics.
- Generate `Insight[]` with `issue` and `evidence`.

### 5.3 Solution Suggestions (AI Agent)
- Input: insights + allowed components.
- Output: `SolutionIdea[]` with valid `componentType` from allowed list.

### 5.4 Human UX Review & Suggestions
- Configurable: AI only / human only / hybrid.
- Multiple participants possible, with merge/vote/first-come options.

### 5.5 Component Mapping (Figma API)
- Retrieve design library component list.
- Map `componentType` from ideas to component IDs.

### 5.6 Mockup Generation (Figma API)
- Duplicate a template frame.
- Insert/replace components.
- Create new frames named after their source idea.

---

## 6. Detailed Non‑Functional Requirements

- **Configurable:** Pipeline stages editable in JSON config.
- **Type-safe:** All data contracts implemented as TypeScript interfaces.
- **Stateless:** Each run independent.
- **Abstracted APIs:** FS, AI, and Figma calls isolated in util modules.
- **Logs & metadata:** Record stage times, outputs, source data links.

---

### CLI Visual Feedback (New Requirement)

**Purpose:** For POC usability and demo clarity, the CLI must show each stage's progress and status with clear visual indicators and brand personality.

**Must-have features:**
- Stage start: bold stage name + short description.
- Live progress indicator (spinner) while running.
- Stage completion: ✓ for success, ⚠️ for warnings, ✗ for errors.
- Execution time per stage.
- Indented sub-logs for actions inside a stage.
- Colour coding: green (success), yellow (warn), red (error), cyan (in progress).
- Branding: Add tasteful "Agentic Design" header with emoji/icon.
- Toggle between `"presentation"` (rich output) and `"quiet"` (minimal).

**Example CLI Output:**
```plaintext
🚀 Agentic Design Pipeline
--------------------------
[ STAGE 01: Ingest FullStory Data ]
→ Fetching rage-click events...
✓ Completed in 0.42s: 12 events

[ STAGE 02: Analyse User Behaviour (AI) ]
→ Summarising...
✓ Completed in 1.32s: 2 insights found

[ STAGE 03: Suggest Solutions (AI) ]
→ Restricting to allowed Figma components...
✓ Completed in 0.87s: 3 solutions generated

[ STAGE 03a: Human UX Review & Suggestions ]
→ Waiting for human input (2 participants)...
⚠️ Skipped: No participants responded in time.

[ STAGE 04: Search Figma Components ]
→ Fetching library metadata...
✓ Completed in 0.64s: 2 components mapped

[ STAGE 05: Generate Figma Mockups ]
→ Cloning template frame...
✓ Completed in 1.06s: 2 mockups generated

--------------------------------------
✨ Pipeline Complete in 4.31s
📂 Mockups ready in: https://figma.com/file/XYZ...