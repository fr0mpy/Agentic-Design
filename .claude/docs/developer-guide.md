# Agentic Design - Developer Guide

## 🚀 Quick Start

### Prerequisites
```bash
# Required versions
node --version  # >= 18.0.0
npm --version   # >= 8.0.0
```

### Initial Setup
```bash
# Clone and install
git clone <repository-url>
cd agentic-design
npm install

# Environment setup
cp .env.example .env
# Edit .env with your API keys (see Environment Configuration below)

# Verify setup
npm run dev:check
```

### Start Development
```bash
# Full pipeline with mock data
npm run dev

# Individual stage testing
npm run dev:stage -- 01-ingest-fullstory
npm run dev:stage -- 02-analyze-user-behavior-ai

# Run with real APIs (requires .env setup)
npm run dev:live
```

## 📁 Project Structure

```
agentic-design/
├── src/
│   ├── pipeline/           # Core pipeline implementation
│   │   ├── stages/         # Individual stage implementations
│   │   │   ├── 01-ingest-fullstory.ts
│   │   │   ├── 02-analyze-user-behavior-ai.ts
│   │   │   ├── 03-suggest-solutions-ai.ts
│   │   │   ├── 03a-human-ux-review.ts
│   │   │   ├── 04-search-figma-components.ts
│   │   │   └── 05-generate-mockups.ts
│   │   ├── context.ts      # PipelineContext types & utilities
│   │   ├── executor.ts     # Pipeline execution engine
│   │   └── config.ts       # Configuration management
│   ├── utils/              # Shared utilities
│   │   ├── logger.ts       # CLI visual feedback
│   │   ├── fullStoryApi.ts # FullStory integration
│   │   ├── aiApi.ts        # AI provider integration  
│   │   └── figmaApi.ts     # Figma API integration
│   ├── types/              # TypeScript definitions
│   │   └── index.ts        # All interface exports
│   └── index.ts            # CLI entry point
├── config/
│   ├── pipeline.config.json    # Pipeline configuration
│   ├── mock-data/             # Mock API responses
│   └── component-mapping.json # Figma component mappings
├── tests/                     # Test files
└── docs/                      # Documentation
```

## 🔧 Development Workflow

### 1. Mock-First Development
**Always start with mock data to avoid API rate limits and dependencies.**

```bash
# Mock mode (default)
npm run dev

# Check mock data
ls config/mock-data/
# fullstory-events.json, ai-insights.json, figma-components.json
```

### 2. Stage-by-Stage Development
**Develop and test individual stages before full pipeline testing.**

```bash
# Test specific stage with mock data
npm run dev:stage -- 02-analyze-user-behavior-ai

# Debug stage with verbose logging
DEBUG=stage:02 npm run dev:stage -- 02-analyze-user-behavior-ai
```

### 3. Integration Testing
**Test API integrations one by one.**

```bash
# Test FullStory integration only
npm run test:fullstory

# Test AI integration only  
npm run test:ai

# Test Figma integration only
npm run test:figma
```

### 4. Full Pipeline Testing
**Run complete pipeline once individual stages work.**

```bash
# Full pipeline with mixed mock/live data
npm run dev:hybrid

# Full pipeline with live APIs
npm run dev:live
```

## 🎯 Stage Implementation Patterns

### Stage Function Template
Every stage follows this pattern:

```typescript
// src/pipeline/stages/xx-stage-name.ts
import { StageFunction, PipelineContext } from '../context';
import { logger } from '../../utils/logger';

export const stageXX: StageFunction = async (context: PipelineContext, config?: any): Promise<PipelineContext> => {
  const startTime = Date.now();
  
  try {
    logger.stageStart('STAGE XX: Stage Name', 'Brief description of what this stage does');
    
    // Stage-specific logic here
    const result = await processStageLogic(context, config);
    
    // Update context immutably
    const updatedContext = {
      ...context,
      // Add stage results
      newField: result,
      meta: {
        ...context.meta,
        history: [...context.meta.history, 'Stage XX completed'],
        timestamps: {
          ...context.meta.timestamps,
          [`stage_xx_completed`]: new Date().toISOString()
        }
      }
    };
    
    const duration = (Date.now() - startTime) / 1000;
    logger.stageSuccess(`Stage completed: ${result.length} items processed`, duration);
    
    return updatedContext;
    
  } catch (error) {
    const duration = (Date.now() - startTime) / 1000;
    logger.stageError(`Stage failed: ${error.message}`, duration);
    throw error;
  }
};

async function processStageLogic(context: PipelineContext, config: any) {
  // Your stage implementation here
  logger.subLog('Processing step 1...');
  // ... implementation
  logger.subLog('Processing step 2...');
  // ... return results
}
```

### Error Handling Pattern
```typescript
// Always wrap external API calls
try {
  const response = await apiCall();
  return response.data;
} catch (error) {
  if (error.response?.status === 429) {
    // Rate limit - implement retry logic
    logger.subLog('Rate limited, retrying in 60s...');
    await sleep(60000);
    return await apiCall(); // Retry once
  }
  
  if (error.code === 'NETWORK_ERROR') {
    // Network issue - check if mock fallback available
    logger.subLog('Network error, falling back to mock data...');
    return getMockData();
  }
  
  throw error; // Re-throw other errors
}
```

## 🌐 Environment Configuration

### Required Environment Variables
```bash
# .env file
# FullStory API
FULLSTORY_API_KEY=your_fullstory_api_key
FULLSTORY_ORG_ID=your_org_id

# AI Provider (OpenAI example)
OPENAI_API_KEY=your_openai_api_key
AI_PROVIDER=openai  # or anthropic, google, etc.

# Figma API
FIGMA_ACCESS_TOKEN=your_figma_token
FIGMA_FILE_KEY=your_figma_file_key
FIGMA_TEMPLATE_FRAME_ID=frame_id_for_registration_template

# Development
NODE_ENV=development
LOG_LEVEL=info
CLI_MODE=presentation  # or quiet
```

### Configuration Management
```typescript
// Access config through config objects, never process.env directly
import { getConfig } from './config';

const config = getConfig();
const apiKey = config.fullstory.apiKey; // ✅ Good
const apiKey = process.env.FULLSTORY_API_KEY; // ❌ Don't do this
```

## 🧪 Testing Strategy

### Unit Tests
```bash
# Test individual functions
npm run test:unit

# Test specific stage
npm run test:unit -- stages/02-analyze
```

### Integration Tests  
```bash
# Test API integrations with mock data
npm run test:integration

# Test full pipeline with mock data
npm run test:pipeline
```

### Manual Testing Scripts
```bash
# Quick pipeline test with sample data
npm run test:sample

# Test CLI output formatting
npm run test:cli-output

# Test error scenarios
npm run test:error-cases
```

## 🐛 Debugging Guide

### Debug Logging
```bash
# Enable debug logging for specific modules
DEBUG=pipeline:*,api:* npm run dev

# Debug specific stage
DEBUG=stage:02 npm run dev:stage -- 02-analyze-user-behavior-ai

# Debug API calls only
DEBUG=api:* npm run dev
```

### Common Issues & Solutions

**Issue**: "Stage 02 AI analysis failing"
```bash
# Check AI API connectivity
npm run test:ai-connection

# Verify prompt templates
cat config/prompts/analyze-behavior.txt

# Test with simpler prompt
DEBUG=ai:* npm run dev:stage -- 02-analyze-user-behavior-ai
```

**Issue**: "Figma component mapping not found"
```bash
# List available components
npm run figma:list-components

# Update component mapping
npm run figma:update-mapping

# Check mapping file
cat config/component-mapping.json
```

**Issue**: "CLI output not showing colors"
```bash
# Force color output
FORCE_COLOR=1 npm run dev

# Check terminal compatibility
npm run test:cli-support
```

### Pipeline State Debugging
```bash
# Dump pipeline context at any stage
DEBUG=context npm run dev

# Save context to file for inspection
npm run dev -- --save-context context.json

# Resume from saved context
npm run dev -- --resume-from context.json --start-stage 04
```

## 📦 Adding New Features

### Adding a New Stage
1. Create stage file: `src/pipeline/stages/XX-new-stage.ts`
2. Follow stage function template above
3. Add to pipeline config: `config/pipeline.config.json`
4. Add tests: `tests/stages/XX-new-stage.test.ts`
5. Update this documentation

### Adding New External API
1. Create API utility: `src/utils/newApi.ts`
2. Add environment variables to `.env.example`
3. Create mock data: `config/mock-data/new-api-response.json`
4. Add integration tests
5. Update external-deps.md

### Modifying Data Contracts
1. Update interfaces in `src/types/index.ts`
2. Update mock data in `config/mock-data/`
3. Run type check: `npm run typecheck`
4. Update tests to match new types

## 🚀 Production Readiness Checklist

Before deploying:
- [ ] All tests passing: `npm run test`
- [ ] Type checking clean: `npm run typecheck`
- [ ] Linting clean: `npm run lint`
- [ ] Error handling tested: `npm run test:error-cases`
- [ ] API rate limits configured
- [ ] Mock data fallbacks implemented
- [ ] CLI output tested in various terminals
- [ ] Environment variables documented
- [ ] Monitoring and logging configured

## 🔗 Related Documentation
- [Requirements](./requirements.md) - Project objectives and scope
- [Technical Specification](./technical-spec.md) - Implementation details
- [External Dependencies](./external-deps.md) - API integrations
- [Architecture](./architecture.md) - System design overview