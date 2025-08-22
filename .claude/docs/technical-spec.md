Gotcha ✅ — you want me to send you the **complete `technical-spec.md`** as one continuous markdown file, with **no commentary from me**, so you can copy & paste it straight into your repo without it breaking up.

Here it is:

---

```markdown
# Agentic Design – Technical Specification (POC)

## 1. Overview

**Agentic Design** is a config‑driven, modular **Node.js + TypeScript** pipeline that processes UX data from FullStory, analyses it using an AI Agent, optionally collects human input, maps proposed solutions to Figma design library components, and generates ready‑to‑review mockups in Figma.

The POC is targeted at **rage click events** on the **Registration** page’s "Submit" button.

It is designed for:
- **Clarity** during live demo (rich CLI visual feedback for each stage).
- **Scalability** for post‑POC growth.
- **Extensibility** for additional analytics and stages.

---

## 2. Data Contracts

```ts
export interface UXEvent {
  sessionId: string;
  timestamp: string;
  element: string;
  pageUrl: string;
  clickCount: number;
  rage: boolean;
}

export interface Insight {
  issue: string;
  evidence: string;
}

export interface SolutionIdea {
  solution: string;
  componentType: string;
  source: 'AI' | 'Human';
  author?: string;
}

export interface FigmaComponent {
  componentType: string;
  componentId: string;
  key: string;
  name: string;
}

export interface Mockup {
  solution: string;
  frameId: string;
  url: string;
  author?: string;
}

export interface PipelineContext {
  rawData: {
    page: string;
    element: string;
    events: UXEvent[];
  };
  insights: Insight[];
  solutionIdeas: SolutionIdea[];
  components: FigmaComponent[];
  mockups: Mockup[];
  meta: {
    history: string[];
    timestamps: Record<string, string>;
  };
}

export type StageFunction = (context: PipelineContext, config?: any) => Promise<PipelineContext>;
```

---

## 3. Configuration

`pipeline.config.json`:

```json
{
  "stages": [
    "01-ingest-fullstory",
    "02-analyze-user-behavior-ai",
    "03-suggest-solutions-ai",
    "03a-human-ux-review",
    "04-search-figma-components",
    "05-generate-mockups"
  ],
  "humanStage": {
    "mode": "AI_AND_HUMAN",
    "allowedModes": ["AI_ONLY", "HUMAN_ONLY", "AI_AND_HUMAN"],
    "participants": ["PersonA", "PersonB"],
    "aggregationStrategy": "MERGE"
  },
  "cli": {
    "mode": "presentation",
    "useColor": true
  }
}
```

---

## 4. CLI Visual Feedback Implementation

**Purpose:**  
Provide clear, branded visual feedback during POC runs and demos to show exactly what the pipeline is doing at each stage.

### Logger Utility: `src/utils/logger.ts`

```ts
import chalk from 'chalk';
import ora from 'ora';

export class Logger {
  private spinner: any;

  stageStart(stage: string, description?: string) {
    console.log(chalk.cyan.bold(`\n[ ${stage} ]`));
    if (description) console.log(chalk.gray(`→ ${description}`));
    this.spinner = ora('In progress...').start();
  }

  stageSuccess(message: string, timeMs: number) {
    this.spinner.succeed(chalk.green(`${message} (${timeMs.toFixed(2)}s)`));
  }

  stageWarn(message: string, timeMs: number) {
    this.spinner.warn(chalk.yellow(`${message} (${timeMs.toFixed(2)}s)`));
  }

  stageError(message: string, timeMs: number) {
    this.spinner.fail(chalk.red(`${message} (${timeMs.toFixed(2)}s)`));
  }

  subLog(message: string) {
    console.log(chalk.gray(`   → ${message}`));
  }
}
```

- All stages **must** log with this utility.
- Presentation vs quiet mode is set from config or env.
- Colour output can be disabled for non-TTY environments.

**Example CLI Output in Presentation Mode:**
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
```

---

## 5. Stage Specifications

### Stage 01 – Ingest FullStory Data
- **Purpose:** Retrieve rage click interactions from FullStory API (or mock data).
- **Inputs:** `FULLSTORY_API_KEY`, date range, event filters.
- **Processing:** API call → normalise → `context.rawData.events`.
- **Outputs:** `PipelineContext.rawData`.

### Stage 02 – Analyse User Behaviour (AI)
- **Purpose:** Detect UX issues from raw events.
- **Inputs:** `context.rawData`.
- **Outputs:** `Insight[]`.
- **Processing:** Summarise metrics → AI prompt → parse structured JSON.

### Stage 03 – Suggest Solutions (AI)
- **Purpose:** Generate design suggestions tied to allowed Figma components.
- **Inputs:** `context.insights`, allowed components.
- **Outputs:** `SolutionIdea[]` (`source: AI`).
- **Processing:** AI maps issues → solutions, respecting allowed component list.

### Stage 03a – Human UX Review
- **Purpose:** Merge human-generated ideas.
- **Inputs:** current `SolutionIdea[]`, participant config.
- **Outputs:** Augmented `SolutionIdea[]` (`source: Human`).
- **Processing:** CLI or UI for manual entry → aggregate per config strategy.

### Stage 04 – Search Figma Components
- **Purpose:** Match `componentType` to real components in the design library.
- **Inputs:** `SolutionIdea[]`.
- **Outputs:** `FigmaComponent[]`.
- **Processing:** Figma API query → string match/mapping table.

### Stage 05 – Generate Figma Mockups
- **Purpose:** Create Figma frames incorporating chosen components.
- **Inputs:** `FigmaComponent[]`, template frame ID.
- **Outputs:** `Mockup[]` with frame URLs.
- **Processing:** Duplicate template → insert/replace components → return URLs.

---

## 6. AI Agent Specs

- Stage 02 & 03 form the **AI UX Agent**.
- Uses configurable prompt templates.
- Restricts solutions to allowed component list (from config or live Figma API).
- Ensures JSON output for parsing.
- All prompt logic implemented in `src/utils/aiApi.ts`.

---

## 7. Figma Component Mapping

- Fetch via `GET /v1/files/{FILE_KEY}/components`.
- Map exactly or via mapping table (`componentMapping.json`).
- Log matches (success) and unmatched types (warnings) in CLI.

---

## 8. Mockup Generation

- POC method: Duplicate template; replace components by node ID.
- Output: One frame per solution into "Generated Mockups" page.
- Return Figma URLs in `context.mockups`.

---

## 9. Libraries & Tools

- `chalk` — CLI colours.
- `ora` — spinners.
- `boxen` — optional stage headers in boxes.
- `cli-table3` — show tabular metrics.
- `axios` — HTTP client.
- `dotenv` — environment config.

---

## 10. Scalability Hooks

- Configurable stage order via JSON.
- Stateless stage functions using `PipelineContext`.
- Centralised logger for consistent CLI UI.
- API utils allow instant switch between mock/live modes.

---
```

---

Do you want me to now also give you the **full matching `requirements.md`** in the same single-file copy‑paste format so you have **both** documents aligned and ready in your repo?