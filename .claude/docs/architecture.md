# Agentic Design - System Architecture

## Overview

**Agentic Design** is a configurable **Node.js + TypeScript pipeline** that transforms UX analytics data into actionable design mockups through AI analysis and Figma integration. The system processes FullStory rage-click events through a 6-stage pipeline, culminating in ready-to-review Figma mockups.

**Key Characteristics:**
- **Terminal-first application** with rich CLI feedback
- **Modular stage-based architecture** for extensibility  
- **Immutable pipeline state** with `PipelineContext` passing
- **Mock/live mode support** for development flexibility
- **Future-ready design** for web interface expansion

## High-Level Architecture

```mermaid
graph TB
    CLI[CLI Entry Point] --> PE[Pipeline Executor]
    PE --> S1[Stage 01: Ingest FullStory]
    PE --> S2[Stage 02: AI Analysis] 
    PE --> S3[Stage 03: AI Solutions]
    PE --> S3A[Stage 03a: Human Review]
    PE --> S4[Stage 04: Component Search]
    PE --> S5[Stage 05: Generate Mockups]
    
    S1 --> FSA[FullStory API]
    S2 --> AIA[AI Provider API]
    S3 --> AIA
    S4 --> FA[Figma API]
    S5 --> FA
    
    PE --> Logger[CLI Logger]
    Logger --> Terminal[Rich Terminal Output]
    
    Config[Pipeline Config] --> PE
    MockData[Mock Data] --> PE
```

## Data Flow Architecture

### Core Data Contracts
The pipeline operates on a strongly-typed `PipelineContext` that flows through all stages:

```typescript
interface PipelineContext {
  rawData: {
    page: string;           // "Registration"  
    element: string;        // "Submit button"
    events: UXEvent[];      // Rage click events from FullStory
  };
  insights: Insight[];      // AI-generated problem analysis
  solutionIdeas: SolutionIdea[]; // AI + human design suggestions
  components: FigmaComponent[];  // Mapped Figma components
  mockups: Mockup[];       // Generated Figma frame URLs
  meta: {
    history: string[];     // Audit trail of stage completions
    timestamps: Record<string, string>; // Performance tracking
  };
}
```

### Stage Data Transformations
```
UXEvent[] (FullStory) 
    ↓ Stage 01: Ingest
PipelineContext.rawData
    ↓ Stage 02: AI Analysis  
PipelineContext.insights (Insight[])
    ↓ Stage 03: AI Solutions
PipelineContext.solutionIdeas (SolutionIdea[])
    ↓ Stage 03a: Human Review (optional)
PipelineContext.solutionIdeas (enhanced)
    ↓ Stage 04: Component Search
PipelineContext.components (FigmaComponent[])
    ↓ Stage 05: Generate Mockups
PipelineContext.mockups (Mockup[])
```

## Component Architecture

### Pipeline Executor
**Responsibility:** Orchestrates stage execution, manages configuration, handles errors
- Loads and validates `pipeline.config.json`
- Executes stages in configured order
- Manages pipeline context state
- Coordinates CLI feedback through Logger

### Stage Functions
**Pattern:** `(context: PipelineContext, config?: any) => Promise<PipelineContext>`
- **Immutable updates**: Each stage returns new context
- **Error boundaries**: Isolated failure handling per stage
- **Progress tracking**: CLI feedback integration
- **Configurable behavior**: JSON-driven parameters

### External API Utilities
**Abstraction Layer:** Isolates HTTP clients from business logic
- **Mock/live mode switching** for development
- **Retry logic with exponential backoff**
- **Rate limiting and circuit breaker patterns**
- **Structured error handling**

### CLI Logger
**Rich Terminal Interface:** Branded visual feedback system
- **Stage progress tracking** with spinners and completion status
- **Presentation vs quiet modes** for different contexts  
- **Color-coded output** with graceful TTY degradation
- **Sub-action logging** for detailed stage feedback

## Technology Stack

| Category | Technology | Purpose | Rationale |
|----------|------------|---------|-----------|
| Runtime | Node.js 18+ | JavaScript runtime | Mature ecosystem, excellent API integration |
| Language | TypeScript | Type safety | Prevents runtime errors in complex pipeline |
| CLI Framework | Custom | Terminal interface | Full control over UX, specialized requirements |
| CLI Styling | chalk + ora | Colors and spinners | Industry standard, reliable TTY handling |
| HTTP Client | axios | API requests | Robust error handling, interceptor support |
| Configuration | JSON + dotenv | Settings management | Simple, readable, environment-aware |
| Testing | Jest | Unit/integration tests | TypeScript support, good mocking capabilities |

## External API Integration

### FullStory Export API
- **Purpose:** Retrieve rage-click event data
- **Authentication:** API key + Organization ID
- **Rate Limits:** 100 requests/hour (configured retry handling)
- **Data Format:** JSON events with session replay URLs

### AI Provider API (OpenAI/Anthropic)
- **Purpose:** Analyze UX events and generate solution suggestions  
- **Authentication:** Bearer token
- **Rate Limits:** Provider-specific (circuit breaker implementation)
- **Prompt Engineering:** Template-based with variable injection

### Figma API
- **Purpose:** Component search and mockup generation
- **Authentication:** Personal access token
- **Rate Limits:** 100 requests/minute (queuing implementation)
- **Operations:** 
  - Component library queries
  - Template frame duplication
  - Component insertion/replacement

## Configuration Architecture

### Pipeline Configuration (`pipeline.config.json`)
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
    "participants": ["PersonA", "PersonB"],
    "aggregationStrategy": "MERGE"
  },
  "cli": {
    "mode": "presentation",
    "useColor": true
  }
}
```

**Benefits:**
- **Dynamic stage ordering** without code changes
- **Human stage flexibility** (AI only, human only, hybrid)
- **CLI behavior control** for different contexts
- **A/B testing capability** through configuration variants

## Error Handling Strategy

### Hierarchical Error Management
1. **Stage Level**: Each stage handles its specific errors
2. **Pipeline Level**: Executor handles stage failures and recovery
3. **API Level**: Utilities handle network and service errors
4. **Application Level**: Global error handlers for uncaught exceptions

### Error Recovery Patterns
- **Retry with backoff** for transient API failures
- **Mock data fallback** when external services unavailable
- **Graceful degradation** for non-critical features
- **Circuit breaker** to prevent cascading failures

### Error Logging
```typescript
// Structured error information for debugging
logger.stageError(`AI analysis failed: ${error.message}`, duration);
logger.subLog(`Error details: ${JSON.stringify(error.details)}`);
logger.subLog(`Falling back to mock insights...`);
```

## Scalability Architecture

### Current POC Constraints
- **Single page target** (Registration form)
- **Single event type** (rage clicks)
- **Synchronous processing** (one pipeline run at a time)
- **Local file-based configuration**

### Post-POC Scaling Strategy

#### Horizontal Scaling
- **Multi-page processing** through parallelized pipeline instances
- **Event type expansion** via pluggable stage implementations
- **Batch processing** for multiple UX issues simultaneously

#### Performance Optimization
- **Async stage execution** where dependencies allow
- **Caching layer** for AI responses and Figma component queries
- **Connection pooling** for external API clients
- **Request deduplication** for repeated API calls

#### Data Architecture Evolution
- **Database integration** for persistent pipeline state
- **Queue system** for background processing
- **Real-time event processing** for immediate feedback loops

## Security Considerations

### API Key Management
- **Environment-based configuration** (never committed to code)
- **Principle of least privilege** for API permissions
- **Key rotation procedures** documented

### Data Handling
- **No persistent storage** of sensitive user behavior data
- **Anonymized logging** for debugging purposes
- **GDPR compliance** for EU user data processing

### Network Security
- **HTTPS enforcement** for all API communications
- **Certificate validation** for external service connections
- **Request signing** where supported by APIs

## Development Workflow Architecture

### Mock-First Development
- **Complete mock data sets** for all external APIs
- **API client abstraction** enabling seamless mock/live switching
- **Deterministic behavior** for reliable testing

### Stage Isolation
- **Individual stage testing** without full pipeline execution
- **Context injection** for testing specific scenarios
- **Mocked dependencies** for unit testing

### CI/CD Pipeline
```
Code Push → Unit Tests → Integration Tests → Type Check → Lint → Build → Deploy
```

## Monitoring and Observability

### Pipeline Metrics
- **Stage execution times** for performance monitoring
- **Success/failure rates** per stage and overall
- **API response times** and error rates
- **User interaction patterns** (human stage participation)

### Logging Strategy
- **Structured JSON logs** for machine processing
- **Rich CLI output** for human development experience
- **Debug mode activation** for detailed troubleshooting
- **Audit trail preservation** in pipeline context

## Future Architecture Considerations

### Web Interface Integration
- **API service layer** extraction from CLI application
- **Shared TypeScript types** between frontend and backend
- **WebSocket integration** for real-time pipeline progress
- **Authentication system** for multi-user access

### Enterprise Features
- **Multi-tenant architecture** for multiple organizations
- **Role-based access control** for different user types
- **Integration marketplace** for third-party UX tools
- **Workflow automation** for trigger-based execution

This architecture provides a solid foundation for the POC while maintaining clear paths for future enhancement and scaling.