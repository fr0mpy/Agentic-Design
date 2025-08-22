# Agentic Design - Comprehensive Project Documentation

## Document Scope & Purpose

This document provides comprehensive documentation for the **Agentic Design** project optimized for AI development agents. It captures the complete project context, focusing on the **Node.js + TypeScript pipeline** that processes **FullStory → AI → Figma** workflows.

**Scope**: Complete system documentation focused on the POC requirements for rage-click analysis and mockup generation.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|---------|
| 2025-08-21 | 1.0 | Initial comprehensive documentation | Winston (Architect) |

## Quick Reference - Key Files and Entry Points

### Critical Files for Understanding the System

- **Main Entry**: `src/index.ts` - CLI application entry point
- **Pipeline Executor**: `src/pipeline/executor.ts` - Core pipeline orchestration
- **Configuration**: `config/pipeline.config.json`, `.env.example`
- **Stage Implementations**: `src/pipeline/stages/` - Individual stage functions
- **API Utilities**: `src/utils/` - External service integrations
- **Type Definitions**: `src/types/index.ts` - All TypeScript interfaces
- **CLI Logger**: `src/utils/logger.ts` - Rich terminal feedback

### Key Configuration Files

- **Pipeline Config**: `config/pipeline.config.json` - Stage order and human review settings
- **Mock Data**: `config/mock-data/` - Development API responses
- **Component Mapping**: `config/component-mapping.json` - Figma component mappings
- **Environment Template**: `.env.example` - Required API keys and settings

## High Level Architecture Summary

### Technical Overview

**Agentic Design** is a specialized **6-stage pipeline** that transforms UX analytics into design mockups:

1. **Ingest FullStory Data** → Fetch rage-click events
2. **AI Analysis** → Generate UX insights 
3. **AI Solutions** → Create design suggestions
4. **Human Review** (optional) → Augment with human input
5. **Component Search** → Map to Figma components
6. **Generate Mockups** → Create Figma frames

**Core Principles**:
- **Terminal-first** with rich CLI feedback
- **Mock/live mode** switching for development
- **Immutable state** passing through `PipelineContext`
- **Configurable stages** via JSON configuration

### Current Tech Stack (Actual)

| Category | Technology | Version | Purpose | Notes |
|----------|------------|---------|---------|-------|
| Runtime | Node.js | 18+ | JavaScript execution | Required for latest features |
| Language | TypeScript | 5.0+ | Type safety | Strict mode enabled |
| CLI Framework | Custom | - | Terminal interface | Uses chalk + ora for rich output |
| HTTP Client | axios | 1.5+ | API requests | With retry and circuit breaker |
| Configuration | JSON + dotenv | - | Settings management | Environment-aware |
| Testing | Jest | 29+ | Unit/integration tests | TypeScript support |
| Build | tsc + npm | - | Compilation | Standard TypeScript build |

### Repository Structure

**Type**: Single repository with modular structure
**Package Manager**: npm
**Build System**: TypeScript compiler with npm scripts

## Source Tree and Module Organization

### Project Structure (Designed)

```text
agentic-design/
├── src/
│   ├── pipeline/              # Core pipeline implementation
│   │   ├── stages/            # Individual stage implementations
│   │   │   ├── 01-ingest-fullstory.ts
│   │   │   ├── 02-analyze-user-behavior-ai.ts
│   │   │   ├── 03-suggest-solutions-ai.ts
│   │   │   ├── 03a-human-ux-review.ts
│   │   │   ├── 04-search-figma-components.ts
│   │   │   └── 05-generate-mockups.ts
│   │   ├── context.ts         # PipelineContext management
│   │   ├── executor.ts        # Pipeline orchestration
│   │   └── config.ts          # Configuration loading
│   ├── utils/                 # External service integrations
│   │   ├── logger.ts          # CLI visual feedback system
│   │   ├── fullStoryApi.ts    # FullStory Export API client
│   │   ├── aiApi.ts           # AI provider integration
│   │   ├── figmaApi.ts        # Figma REST API client
│   │   ├── retryHandler.ts    # Smart retry logic
│   │   └── circuitBreaker.ts  # Circuit breaker pattern
│   ├── types/                 # TypeScript definitions
│   │   └── index.ts           # All interface exports
│   └── index.ts               # CLI entry point
├── config/                    # Configuration files
│   ├── pipeline.config.json   # Pipeline stage configuration
│   ├── mock-data/             # Mock API responses for development
│   │   ├── fullstory-events.json
│   │   ├── ai-insights.json
│   │   └── figma-components.json
│   └── component-mapping.json # Figma component type mappings
├── tests/                     # Test suites
│   ├── unit/                  # Unit tests
│   ├── integration/           # API integration tests
│   └── fixtures/              # Test data
├── docs/                      # Documentation
│   ├── requirements.md        # POC requirements
│   ├── technical-spec.md      # Implementation specification
│   ├── architecture.md        # System architecture
│   ├── developer-guide.md     # Development workflow
│   └── api-integration-guide.md # Latest API standards
├── scripts/                   # Build and utility scripts
├── .env.example              # Environment variable template
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project overview
```

### Key Modules and Their Purpose

- **Pipeline Executor** (`src/pipeline/executor.ts`): Orchestrates stage execution, manages context flow
- **Stage Functions** (`src/pipeline/stages/`): Individual processing stages following `StageFunction` pattern
- **CLI Logger** (`src/utils/logger.ts`): Rich terminal feedback with spinners and color coding
- **API Clients** (`src/utils/*Api.ts`): External service integrations with retry logic and fallbacks
- **Type System** (`src/types/index.ts`): Comprehensive TypeScript interfaces for all data contracts

## Data Models and API Contracts

### Core Data Interfaces

All data contracts are defined in `src/types/index.ts`:

**Primary Interfaces**:
- `UXEvent` - FullStory event data structure
- `Insight` - AI-generated UX analysis
- `SolutionIdea` - Design suggestions (AI + human)
- `FigmaComponent` - Figma component metadata
- `Mockup` - Generated Figma frame information
- `PipelineContext` - Immutable state container

**Key Pattern**: `StageFunction = (context: PipelineContext, config?: any) => Promise<PipelineContext>`

### API Integration Points

**External APIs**:
- **FullStory Export API v2**: Rage-click event retrieval
- **AI Provider APIs**: OpenAI GPT-4o for analysis and suggestions
- **Figma REST API v1**: Component search and mockup generation

**API Documentation**: See `docs/api-integration-guide.md` for latest 2025 standards

## Configuration Management

### Pipeline Configuration (`config/pipeline.config.json`)

**Key Settings**:
- **stages**: Ordered array of stage names to execute
- **humanStage**: Human review mode (AI_ONLY, HUMAN_ONLY, AI_AND_HUMAN)
- **cli**: Terminal output mode (presentation vs quiet)

**Pattern**: Environment variables override JSON config values

### Environment Configuration

**Required Environment Variables** (see `.env.example`):
```bash
# External API Keys
FULLSTORY_API_KEY=your_fullstory_key
FIGMA_ACCESS_TOKEN=your_figma_token  
OPENAI_API_KEY=your_openai_key

# Development Settings
NODE_ENV=development
CLI_MODE=presentation
LOG_LEVEL=info
```

## Development Workflow

### Local Development Setup

**Prerequisites**: Node.js 18+, npm 8+

**Setup Commands**:
```bash
npm install
cp .env.example .env
# Edit .env with API keys
npm run dev:check  # Verify setup
```

**Development Modes**:
- `npm run dev` - Full pipeline with mock data
- `npm run dev:stage -- stage-name` - Test individual stages
- `npm run dev:live` - Use real APIs (requires .env setup)

### Testing Strategy

**Test Organization**:
- **Unit Tests**: Individual function testing
- **Integration Tests**: API client testing with mocks
- **Pipeline Tests**: End-to-end with mock data

**Test Commands**:
```bash
npm test              # All tests
npm run test:unit     # Unit tests only
npm run test:integration  # Integration tests
```

### Build and Deployment

**Build Process**:
- TypeScript compilation to `dist/`
- Environment-specific configuration bundling
- Docker containerization for production

**Deployment Options**:
- Local execution (development)
- Docker containers (staging/production)
- AWS Lambda (serverless option)
- Railway/Render (simple cloud deployment)

## Technical Implementation Patterns

### Stage Function Pattern

**Template Structure**:
1. Input validation
2. CLI feedback initiation
3. Core processing with retry logic
4. Immutable context update
5. Success/failure logging

**Error Handling**: Three-tier strategy:
- Stage level: Specific error handling
- Pipeline level: Recovery and fallback
- Global level: Uncaught exception handling

### API Integration Patterns

**Common Patterns**:
- Circuit breaker for external service protection
- Exponential backoff retry logic
- Mock data fallback for development
- Structured error classification

### CLI Feedback System

**Rich Terminal Output**:
- Stage progress with spinners (ora)
- Color-coded status messages (chalk)
- Execution timing and metrics
- Graceful degradation for non-TTY environments

## External Dependencies and Integration Points

### Critical External Services

| Service | Purpose | Rate Limits | Fallback Strategy |
|---------|---------|-------------|-------------------|
| FullStory Export API | Event data retrieval | 120 req/hour | Mock data available |
| OpenAI GPT-4o | AI analysis & suggestions | 10K tokens/min | Cached responses |
| Figma REST API | Component search & mockup | 200 req/hour | Component mapping table |

### Integration Considerations

**Authentication**: All APIs use token-based authentication
**Rate Limiting**: Built-in respect for API limits with queuing
**Error Recovery**: Automatic retry with fallback to mock data
**Monitoring**: Health checks for all external dependencies

## Known Constraints and Technical Considerations

### Current Limitations (POC Scope)

- **Single page target**: Registration form only
- **Single event type**: Rage clicks only
- **Synchronous processing**: One pipeline run at a time
- **Manual configuration**: JSON-based settings

### Scaling Considerations

**Post-POC Roadmap**:
- Multi-page processing capability
- Additional UX event types (dead clicks, drop-offs)
- Real-time event processing
- Web interface for broader accessibility

### Performance Characteristics

**Typical Execution**:
- Pipeline duration: 3-8 seconds (with external APIs)
- Memory usage: <100MB per run
- CPU usage: Low (IO-bound operations)

## Development Guidelines

### Code Conventions

**TypeScript Standards**:
- Strict mode enabled
- Explicit return types for public functions
- Interface-first data modeling
- No `any` types in production code

**Error Handling**:
- Custom error hierarchy with specific error types
- Structured logging for debugging
- Graceful degradation strategies

### Testing Requirements

**Coverage Targets**:
- Unit tests: >80% coverage
- Integration tests: All external API interactions
- End-to-end tests: Complete pipeline flows

### Documentation Standards

**Code Documentation**:
- JSDoc comments for public APIs
- README files for complex modules
- Architecture decision records (ADRs) for major choices

## Troubleshooting and Common Issues

### Development Issues

**Common Problems**:
- API key configuration errors
- Network connectivity to external services
- CLI output rendering in different terminals
- Mock data synchronization with real APIs

**Debug Commands**:
```bash
DEBUG=pipeline:* npm run dev    # Verbose pipeline logging
npm run test:api-connectivity   # Check external service access
npm run dev:health-check        # Verify system status
```

### Production Considerations

**Monitoring Points**:
- Pipeline success/failure rates
- External API response times
- Memory and CPU usage patterns
- Error frequency and types

**Health Checks**:
- API connectivity verification
- Configuration validation
- System resource availability

## Enhancement Impact Analysis

### Extensibility Points

**Adding New Stages**:
1. Implement `StageFunction` interface
2. Add to `config/pipeline.config.json`
3. Create corresponding test suite
4. Update documentation

**Adding New APIs**:
1. Create client in `src/utils/`
2. Implement retry and circuit breaker patterns
3. Add mock data for development
4. Include health check integration

### Future Architecture Evolution

**Web Interface Integration**:
- Extract API service layer from CLI
- Implement WebSocket for real-time updates
- Share TypeScript types between frontend/backend
- Maintain CLI as alternative interface

**Enterprise Features**:
- Multi-tenant support
- Role-based access control
- Audit logging and compliance
- Integration marketplace for third-party tools

This documentation provides AI agents with comprehensive understanding of the Agentic Design project, enabling effective contribution to development, enhancement, and maintenance tasks.