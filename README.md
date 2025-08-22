# 🚀 Agentic Design

**AI-plus-human, Figma-first design pipeline that transforms UX analytics into actionable design mockups**

Agentic Design processes FullStory rage-click events through a 6-stage pipeline, using AI analysis and Figma integration to automatically generate ready-to-review mockups.

## ⚡ Quick Start

### Prerequisites
- **Node.js** >= 18.0.0
- **npm** >= 8.0.0

### Setup & Run
```bash
# Clone and install
git clone <repository-url>
cd agentic-design
npm install

# Test the setup
npm run dev test

# Run the pipeline simulation
npm run dev run
```

## 🎯 Pipeline Overview

The system processes UX analytics through 6 stages:

1. **📊 Ingest FullStory Data** → Fetch rage-click events
2. **🤖 AI Analysis** → Generate UX insights 
3. **💡 AI Solutions** → Create design suggestions
4. **👥 Human Review** (optional) → Augment with human input
5. **🔍 Component Search** → Map to Figma components
6. **🎨 Generate Mockups** → Create Figma frames

## 🛠️ Development Commands

### Core Commands
```bash
# Development with hot reload
npm run dev:watch

# Test pipeline setup
npm run dev test

# Run pipeline simulation
npm run dev run

# Run with specific mode
npm run dev run -- --mode quiet
npm run dev run -- --mock
```

### Build & Quality
```bash
# TypeScript compilation
npm run build

# Type checking
npm run typecheck

# Linting (when configured)
npm run lint

# Run tests (when implemented)
npm test
```

### Individual Stage Testing
```bash
# Test specific pipeline stages (future)
npm run dev:stage -- 01-ingest-fullstory
npm run dev:stage -- 02-analyze-user-behavior-ai
```

## 📁 Project Structure

```
agentic-design/
├── src/
│   ├── pipeline/              # Core pipeline implementation
│   │   ├── stages/            # Individual stage implementations
│   │   ├── executor.ts        # Pipeline orchestration
│   │   └── context.ts         # State management
│   ├── utils/                 # Shared utilities
│   │   ├── logger.ts          # CLI visual feedback ✅
│   │   ├── fullStoryApi.ts    # FullStory integration (future)
│   │   ├── aiApi.ts           # AI provider integration (future)
│   │   └── figmaApi.ts        # Figma API integration (future)
│   ├── types/                 # TypeScript definitions ✅
│   │   └── index.ts           # All interface exports
│   └── index.ts               # CLI entry point ✅
├── config/                    # Configuration files
│   ├── pipeline.config.json   # Pipeline configuration (future)
│   ├── mock-data/             # Mock API responses (future)
│   └── component-mapping.json # Figma component mappings (future)
├── tests/                     # Test suites (future)
├── docs/                      # Documentation ✅
└── .env.example               # Environment template ✅
```

## 🌐 Environment Setup

### Required Environment Variables
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your API keys:
FULLSTORY_API_KEY=your_fullstory_api_key
FULLSTORY_ORG_ID=your_organization_id
OPENAI_API_KEY=your_openai_api_key
FIGMA_ACCESS_TOKEN=your_figma_personal_access_token
FIGMA_FILE_KEY=your_figma_file_key
FIGMA_TEMPLATE_FRAME_ID=your_template_frame_id
```

### Development Settings
```bash
NODE_ENV=development
LOG_LEVEL=info
CLI_MODE=presentation  # or 'quiet' for minimal output
```

## 🎨 CLI Output Examples

### Test Command
```bash
$ npm run dev test

🚀 Agentic Design Pipeline
--------------------------
ℹ️  Testing Agentic Design pipeline setup...

[ STAGE 00: Pipeline Test ]
→ Verifying setup...
✔ Pipeline setup verified (1.00s)

--------------------------------------
✨ Pipeline Complete in 1.00s
ℹ️  ✅ Ready for pipeline development!
```

### Full Pipeline Simulation
```bash
$ npm run dev run

🚀 Agentic Design Pipeline
--------------------------

[ STAGE 01: Ingest FullStory Data ]
→ Processing...
✔ Completed successfully (1.53s)

[ STAGE 02: Analyse User Behaviour (AI) ]
→ Processing...
✔ Completed successfully (0.94s)

[ STAGE 03: Suggest Solutions (AI) ]
→ Processing...
✔ Completed successfully (1.75s)

[ STAGE 03a: Human UX Review & Suggestions ]
→ Processing...
✔ Completed successfully (1.94s)

[ STAGE 04: Search Figma Components ]
→ Processing...
✔ Completed successfully (0.68s)

[ STAGE 05: Generate Figma Mockups ]
→ Processing...
✔ Completed successfully (1.41s)

--------------------------------------
✨ Pipeline Complete in 8.26s
📂 Output ready: https://figma.com/file/mock-output...
```

## 🧪 Development Workflow

### Mock-First Development
The system is designed for **mock-first development** to avoid API rate limits:

1. **Start with mock data** for all external APIs
2. **Test individual stages** before full pipeline
3. **Switch to live APIs** only when needed

### Stage Development Pattern
Each pipeline stage follows this pattern:
```typescript
export const stageXX: StageFunction = async (context: PipelineContext, config?: any): Promise<PipelineContext> => {
  const startTime = Date.now();
  
  try {
    logger.stageStart('STAGE XX: Stage Name', 'Brief description');
    
    // Stage processing logic
    const result = await processStageLogic(context, config);
    
    // Update context immutably
    const updatedContext = { ...context, newField: result };
    
    const duration = (Date.now() - startTime) / 1000;
    logger.stageSuccess(`Stage completed: ${result.length} items`, duration);
    
    return updatedContext;
  } catch (error) {
    // Error handling with CLI feedback
  }
};
```

## 🔧 Configuration

### Pipeline Configuration
Future: `config/pipeline.config.json` will control:
- Stage execution order
- Human review settings
- CLI output modes
- API switching (mock/live)

### Component Mapping
Future: `config/component-mapping.json` will map:
- AI solution suggestions → Figma component types
- Component types → Figma component IDs

## 🚀 Next Development Steps

1. **Pipeline Configuration** - Create JSON config system
2. **Mock Data Setup** - Add sample API responses
3. **Stage Implementation** - Build individual pipeline stages:
   - [ ] 01-ingest-fullstory.ts
   - [ ] 02-analyze-user-behavior-ai.ts
   - [ ] 03-suggest-solutions-ai.ts
   - [ ] 03a-human-ux-review.ts
   - [ ] 04-search-figma-components.ts
   - [ ] 05-generate-mockups.ts
4. **API Integrations** - FullStory, OpenAI/Anthropic, Figma
5. **Testing** - Unit and integration tests

## 📚 Documentation

- [Requirements](./docs/requirements.md) - Project objectives and scope
- [Technical Specification](./docs/technical-spec.md) - Implementation details
- [Architecture](./docs/architecture.md) - System design overview
- [Developer Guide](./docs/developer-guide.md) - Development workflow

## 🐛 Troubleshooting

### TypeScript Errors
```bash
# Check types
npm run typecheck

# Common issues: ensure all imports are properly typed
```

### CLI Output Issues
```bash
# Force color output if terminal doesn't show colors
FORCE_COLOR=1 npm run dev test

# Use quiet mode for minimal output
npm run dev run -- --mode quiet
```

### Development Issues
```bash
# Enable debug logging (future)
DEBUG=pipeline:* npm run dev

# Check individual stages (future)
npm run dev:stage -- stage-name
```

## 📄 License

MIT License - see LICENSE file for details.

---

**Ready to transform UX analytics into design mockups!** 🎨✨