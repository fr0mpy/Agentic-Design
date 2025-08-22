# Agentic Design - Backend Architecture Specification

## Introduction

This document provides a comprehensive backend architecture specification for the **Agentic Design** system, a Node.js + TypeScript pipeline that processes UX analytics data into actionable design mockups. This architecture focuses on the terminal-based POC implementation while ensuring scalability for future enhancements.

**Project Analysis Summary:**
Based on analysis of the existing project documentation and requirements, this is a **greenfield backend system** implementing a specialized **6-stage processing pipeline** with rich CLI feedback. The architecture prioritizes developer experience, API reliability, and clear separation of concerns.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|---------|
| 2025-08-21 | 1.0 | Initial backend architecture | Winston (Architect) |

## Backend System Overview

### Technical Summary

The **Agentic Design backend** is a **command-line application** built on Node.js + TypeScript that orchestrates a configurable pipeline for processing UX data through AI analysis to design generation. The system emphasizes:

- **Pipeline-based architecture** with immutable state passing
- **External API integration** with robust error handling and fallbacks
- **Rich CLI feedback** for transparent processing visualization
- **Configuration-driven behavior** for flexibility and testing
- **Mock/live mode switching** for development and production

### Backend Responsibilities

1. **Pipeline Orchestration**: Manage execution flow through 6 configurable stages
2. **External API Integration**: Coordinate with FullStory, AI providers, and Figma APIs
3. **State Management**: Maintain immutable pipeline context across stages
4. **Error Handling**: Provide resilient operation with fallback strategies
5. **CLI Presentation**: Deliver rich terminal feedback during processing
6. **Configuration Management**: Support environment-aware and JSON-driven configuration

## Technology Stack (Backend Focus)

| Category | Technology | Version | Purpose | Backend Role |
|----------|------------|---------|---------|--------------|
| **Runtime** | Node.js | 18+ | JavaScript execution | Core runtime environment |
| **Language** | TypeScript | 5.0+ | Type safety | Compile-time safety and developer experience |
| **Process Management** | Custom Pipeline | - | Stage orchestration | Core business logic execution |
| **HTTP Client** | axios | 1.5+ | External API calls | All external service communication |
| **CLI Framework** | chalk + ora | Latest | Terminal interface | User interaction and feedback |
| **Configuration** | JSON + dotenv | - | Settings management | Runtime behavior control |
| **Error Handling** | Custom hierarchy | - | Resilient operation | Circuit breakers and retry logic |
| **Testing** | Jest | 29+ | Quality assurance | Unit and integration testing |
| **Build System** | TypeScript Compiler | - | Code compilation | Development and production builds |

## Backend Architecture Patterns

### Pipeline Architecture Pattern

**Core Pattern**: Chain of Responsibility with Immutable State
```typescript
type StageFunction = (context: PipelineContext, config?: any) => Promise<PipelineContext>
```

**Key Characteristics**:
- **Immutable Updates**: Each stage returns new context rather than mutating
- **Error Boundaries**: Each stage handles its own errors with fallback strategies
- **Configurable Flow**: Stage order and parameters driven by JSON configuration
- **Progress Tracking**: Rich CLI feedback integrated into stage execution

### External API Integration Pattern

**Three-Layer Architecture**:
1. **API Client Layer**: Raw HTTP communication with external services
2. **Service Layer**: Business logic integration with retry and circuit breaker
3. **Pipeline Stage Layer**: Integration point with pipeline context

**Resilience Patterns**:
- **Circuit Breaker**: Prevent cascading failures from external service outages
- **Exponential Backoff**: Smart retry logic for transient failures
- **Mock Fallback**: Seamless development experience with mock data
- **Rate Limiting**: Respect external API constraints

### State Management Pattern

**Immutable Context Flow**:
```typescript
interface PipelineContext {
  rawData: { page: string; element: string; events: UXEvent[] };
  insights: Insight[];
  solutionIdeas: SolutionIdea[];
  components: FigmaComponent[];
  mockups: Mockup[];
  meta: { history: string[]; timestamps: Record<string, string> };
}
```

**Benefits**:
- **Debugging**: Complete audit trail of pipeline execution
- **Testing**: Predictable state transformations
- **Recovery**: Ability to resume from any stage
- **Monitoring**: Performance tracking across stages

## Backend Components Architecture

### Core Pipeline Components

#### 1. Pipeline Executor (`src/pipeline/executor.ts`)
**Responsibility**: Orchestrate stage execution and manage pipeline lifecycle
```typescript
class PipelineExecutor {
  async execute(config: PipelineConfig): Promise<PipelineContext>
  private async executeStage(stage: StageFunction, context: PipelineContext): Promise<PipelineContext>
  private handleStageError(error: Error, stageName: string): Promise<PipelineContext>
}
```

**Key Features**:
- Dynamic stage loading based on configuration
- Error recovery and fallback coordination
- Performance monitoring and logging
- Context validation between stages

#### 2. Stage Implementation Pattern
**Template**: All stages follow consistent implementation pattern
```typescript
export const stageXX: StageFunction = async (context, config) => {
  const startTime = Date.now();
  
  try {
    logger.stageStart('STAGE XX: Description');
    
    // Core processing logic
    const result = await processStageLogic(context, config);
    
    // Immutable context update
    return {
      ...context,
      newData: result,
      meta: updateMetadata(context.meta, 'stage-xx', startTime)
    };
  } catch (error) {
    await handleStageError(error, 'stage-xx');
  }
};
```

#### 3. Configuration Manager (`src/config/configManager.ts`)
**Responsibility**: Centralized configuration management with environment awareness
```typescript
class ConfigurationManager {
  loadPipelineConfig(): PipelineConfiguration
  getStageConfig(stageId: string): StageConfig
  resolveEnvironmentOverrides(): EnvironmentConfig
}
```

### External API Integration Components

#### 1. FullStory API Client (`src/utils/fullStoryApi.ts`)
**Responsibility**: FullStory Export API v2 integration for rage-click data
```typescript
class FullStoryClient extends BaseAPIClient {
  async getRageClickEvents(query: RageClickQuery): Promise<UXEvent[]>
  private transformEvents(rawEvents: any[]): UXEvent[]
}
```

**Integration Features**:
- Bearer token authentication
- Rate limit compliance (120 req/hour)
- Automatic retry with exponential backoff
- Mock data fallback for development

#### 2. AI API Client (`src/utils/aiApi.ts`)
**Responsibility**: AI provider integration (OpenAI GPT-4o) for analysis and suggestions
```typescript
class AIClient extends BaseAPIClient {
  async analyzeUserBehavior(events: UXEvent[]): Promise<Insight[]>
  async generateSolutions(insights: Insight[], components: string[]): Promise<SolutionIdea[]>
}
```

**AI Integration Features**:
- Function calling for structured outputs
- Prompt template management
- Response validation and parsing
- Token usage optimization

#### 3. Figma API Client (`src/utils/figmaApi.ts`)
**Responsibility**: Figma REST API integration for component search and mockup generation
```typescript
class FigmaClient extends BaseAPIClient {
  async getComponents(fileKey: string): Promise<FigmaComponent[]>
  async generateMockup(params: MockupParams): Promise<Mockup>
}
```

**Figma Integration Features**:
- Component search and mapping
- Template frame duplication
- Batch node operations
- Shareable URL generation

### Infrastructure Components

#### 1. Smart Retry Handler (`src/utils/retryHandler.ts`)
**Responsibility**: Intelligent retry logic for external API calls
```typescript
class SmartRetryHandler {
  async executeWithRetry<T>(
    operation: () => Promise<T>,
    config: RetryConfig,
    classifier: ErrorClassifier
  ): Promise<T>
}
```

#### 2. Circuit Breaker (`src/utils/circuitBreaker.ts`)
**Responsibility**: Prevent cascading failures from external service outages
```typescript
class CircuitBreaker {
  async execute<T>(operation: () => Promise<T>): Promise<T>
  private onSuccess(): void
  private onFailure(): void
}
```

#### 3. CLI Logger (`src/utils/logger.ts`)
**Responsibility**: Rich terminal feedback with progress tracking
```typescript
class Logger {
  stageStart(stage: string, description?: string): void
  stageSuccess(message: string, duration: number): void
  stageError(message: string, duration: number): void
  subLog(message: string): void
}
```

## Data Flow Architecture

### Pipeline Data Transformation Flow

```mermaid
graph TB
    Input[User Input] --> Config[Load Configuration]
    Config --> Init[Initialize Context]
    
    Init --> S1[Stage 01: Ingest FullStory]
    S1 --> S2[Stage 02: AI Analysis]
    S2 --> S3[Stage 03: AI Solutions]
    S3 --> S3A[Stage 03a: Human Review]
    S3A --> S4[Stage 04: Component Search]
    S4 --> S5[Stage 05: Generate Mockups]
    
    S1 --> FSApi[FullStory API]
    S2 --> AIApi[AI Provider API]
    S3 --> AIApi
    S4 --> FigmaApi[Figma API]
    S5 --> FigmaApi
    
    S5 --> Output[Pipeline Results]
    
    subgraph "Error Handling"
        EH[Error Handler]
        CB[Circuit Breaker]
        Retry[Retry Logic]
        Mock[Mock Fallback]
    end
    
    FSApi --> EH
    AIApi --> EH
    FigmaApi --> EH
```

### Context State Evolution

```typescript
// Stage 01: FullStory Ingestion
context.rawData = {
  page: "Registration",
  element: "Submit Button",
  events: [UXEvent[]]
}

// Stage 02: AI Analysis
context.insights = [
  { issue: "High rage clicks on submit", evidence: "5+ clicks in 12 sessions" }
]

// Stage 03: AI Solutions
context.solutionIdeas = [
  { solution: "Add loading indicator", componentType: "spinner", source: "AI" }
]

// Stage 04: Component Search
context.components = [
  { componentType: "spinner", componentId: "comp_123", key: "spinner_v2" }
]

// Stage 05: Mockup Generation
context.mockups = [
  { solution: "Loading indicator", frameId: "frame_456", url: "https://figma.com/..." }
]
```

## Backend Error Handling Strategy

### Error Classification System

```typescript
interface ErrorClassification {
  'retry': boolean;    // Should operation be retried?
  'fallback': boolean; // Should fallback to mock data?
  'fail': boolean;     // Should pipeline stop execution?
}

// Classification rules:
// - Rate limits (429) → retry
// - Network issues → fallback
// - Auth issues (401/403) → fail
// - Server errors (5xx) → retry
// - Client errors (4xx) → fail
```

### Recovery Strategies

1. **Stage-Level Recovery**: Each stage can fallback to mock data or cached results
2. **Pipeline-Level Recovery**: Executor can skip optional stages or use alternative flows
3. **System-Level Recovery**: Global error handler ensures graceful termination

### Error Propagation

```typescript
try {
  const result = await pipelineExecutor.execute(config);
} catch (error) {
  if (error instanceof StageExecutionError) {
    // Handle stage-specific failure
    logger.stageError(`${error.stageName} failed: ${error.message}`);
  } else if (error instanceof ExternalAPIError) {
    // Handle external service failure
    logger.error(`External service error: ${error.service} - ${error.message}`);
  } else {
    // Handle unexpected errors
    logger.error(`Unexpected error: ${error.message}`);
  }
  
  process.exit(1);
}
```

## Backend Performance Architecture

### Optimization Strategies

#### 1. API Request Optimization
- **Connection Pooling**: Reuse HTTP connections for external APIs
- **Request Batching**: Combine multiple API calls where supported
- **Response Caching**: Cache AI responses and Figma component queries
- **Parallel Processing**: Execute independent API calls concurrently

#### 2. Memory Management
- **Streaming Processing**: Handle large datasets without loading into memory
- **Context Cleanup**: Remove unnecessary data from context between stages
- **Garbage Collection**: Optimize object lifecycle management

#### 3. CPU Optimization
- **Async/Await**: Non-blocking I/O for all external operations
- **Worker Threads**: Offload CPU-intensive tasks (if needed)
- **Efficient Parsing**: Optimize JSON parsing and validation

### Performance Monitoring

```typescript
interface PerformanceMetrics {
  pipeline_duration_ms: number;
  stage_durations: Record<string, number>;
  api_response_times: Record<string, number>;
  memory_usage_mb: number;
  cpu_usage_percent: number;
}
```

## Backend Security Architecture

### API Security

#### 1. Authentication Management
```typescript
class APIKeyManager {
  private keys: Map<string, string> = new Map();
  
  getKey(service: string): string {
    const key = this.keys.get(service);
    if (!key) throw new Error(`API key not found for ${service}`);
    return key;
  }
}
```

#### 2. Request Security
- **HTTPS Enforcement**: All external API calls use HTTPS
- **Token Rotation**: Support for API key rotation without downtime
- **Request Signing**: Implement request signing where supported
- **Rate Limiting**: Respect and enforce API rate limits

### Data Security

#### 1. Sensitive Data Handling
- **No Persistent Storage**: Sensitive user behavior data not stored
- **Memory Cleanup**: Clear sensitive data from memory after processing
- **Anonymized Logging**: Log processing events without user data

#### 2. Configuration Security
- **Environment Variables**: Secure API key management
- **Configuration Validation**: Validate all configuration inputs
- **Least Privilege**: Minimal required permissions for API access

## Backend Testing Architecture

### Testing Strategy

#### 1. Unit Testing
**Target**: Individual functions and components
```typescript
describe('FullStoryClient', () => {
  it('should transform raw events to UXEvent format', () => {
    const rawEvents = [/* mock data */];
    const transformed = client.transformEvents(rawEvents);
    expect(transformed).toMatchSnapshot();
  });
});
```

#### 2. Integration Testing
**Target**: External API interactions with mock services
```typescript
describe('Pipeline Integration', () => {
  it('should complete full pipeline with mock data', async () => {
    const context = await pipelineExecutor.execute(mockConfig);
    expect(context.mockups).toHaveLength(2);
    expect(context.meta.history).toContain('Pipeline completed');
  });
});
```

#### 3. Error Handling Testing
**Target**: Resilience and recovery mechanisms
```typescript
describe('Error Recovery', () => {
  it('should fallback to mock data when API fails', async () => {
    mockAPI.mockRejectedValue(new Error('Network error'));
    const context = await stage01(initialContext);
    expect(context.rawData.events).toEqual(mockEvents);
  });
});
```

### Test Data Management

#### Mock Data Strategy
- **Realistic Data**: Mock responses mirror actual API structures
- **Edge Cases**: Include error conditions and edge cases
- **Versioning**: Keep mock data synchronized with API versions
- **Isolation**: Each test uses independent mock data

## Backend Deployment Architecture

### Build Strategy

#### 1. TypeScript Compilation
```bash
# Development build with source maps
npm run build:dev

# Production build optimized
npm run build:prod
```

#### 2. Dependency Management
- **Production Dependencies**: Only essential runtime dependencies
- **Development Dependencies**: Testing and build tools excluded
- **Security Scanning**: Automated vulnerability scanning

### Container Strategy

#### Dockerfile Optimization
```dockerfile
# Multi-stage build for minimal runtime image
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:18-alpine as runtime
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/config ./config
CMD ["node", "dist/index.js"]
```

### Environment Configuration

#### Production Settings
```typescript
interface ProductionConfig {
  logging: {
    level: 'info' | 'warn' | 'error';
    format: 'json';
    destination: 'stdout';
  };
  performance: {
    maxConcurrentPipelines: 3;
    apiTimeoutMs: 30000;
    circuitBreakerThreshold: 5;
  };
  monitoring: {
    enableMetrics: true;
    healthCheckPort: 3001;
  };
}
```

## Backend Monitoring & Observability

### Health Checks

#### Application Health
```typescript
class HealthChecker {
  async checkHealth(): Promise<HealthStatus> {
    const checks = await Promise.allSettled([
      this.checkAPIConnectivity(),
      this.checkMemoryUsage(),
      this.validateConfiguration()
    ]);
    
    return {
      healthy: checks.every(check => check.status === 'fulfilled'),
      checks: this.processCheckResults(checks),
      timestamp: new Date().toISOString()
    };
  }
}
```

#### External Service Health
```typescript
class APIHealthMonitor {
  async checkAllAPIs(): Promise<Record<string, boolean>> {
    return {
      fullstory: await this.pingFullStory(),
      ai_provider: await this.pingAI(),
      figma: await this.pingFigma()
    };
  }
}
```

### Metrics Collection

#### Performance Metrics
```typescript
interface BackendMetrics {
  pipeline_executions_total: number;
  pipeline_duration_seconds: number;
  stage_duration_seconds: Record<string, number>;
  api_requests_total: Record<string, number>;
  api_errors_total: Record<string, number>;
  memory_usage_bytes: number;
}
```

#### Business Metrics
```typescript
interface BusinessMetrics {
  insights_generated_total: number;
  solutions_created_total: number;
  mockups_generated_total: number;
  human_reviews_completed_total: number;
}
```

This backend architecture provides a solid foundation for the Agentic Design system, emphasizing reliability, maintainability, and developer experience while ensuring scalability for future enhancements.