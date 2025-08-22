# Implementation Patterns - Enhanced Technical Specification

## 🎯 Critical Implementation Patterns for Developers

This document **enhances** the existing `technical-spec.md` with concrete implementation patterns, error handling strategies, and proven architectural approaches based on our research.

## 🏗️ Stage Function Implementation Patterns

### Core Stage Function Template (Enhanced)
```typescript
// src/pipeline/stages/stage-template.ts
import { StageFunction, PipelineContext } from '../context';
import { logger } from '../../utils/logger';
import { SmartRetryHandler, classifyError } from '../../utils/retryHandler';
import { validateStageInput, validateStageOutput } from '../../utils/validation';

export const createStageFunction = (
  stageName: string,
  implementation: (context: PipelineContext, config: any) => Promise<Partial<PipelineContext>>
): StageFunction => {
  return async (context: PipelineContext, config?: any): Promise<PipelineContext> => {
    const startTime = Date.now();
    const stageId = stageName.toLowerCase().replace(/\s+/g, '-');
    
    try {
      // Input validation
      validateStageInput(context, stageId);
      
      logger.stageStart(stageName, `Processing ${context.rawData?.events?.length || 0} items`);
      
      // Execute stage with retry logic
      const retryHandler = new SmartRetryHandler();
      const stageResult = await retryHandler.executeWithRetry(
        () => implementation(context, config),
        {
          maxAttempts: config?.retry?.maxAttempts || 3,
          baseDelayMs: config?.retry?.baseDelayMs || 1000,
          maxDelayMs: config?.retry?.maxDelayMs || 10000,
          backoffMultiplier: config?.retry?.backoffMultiplier || 2
        },
        classifyError
      );
      
      // Create immutable context update
      const updatedContext: PipelineContext = {
        ...context,
        ...stageResult,
        meta: {
          ...context.meta,
          history: [...context.meta.history, `${stageName} completed`],
          timestamps: {
            ...context.meta.timestamps,
            [`${stageId}_started`]: new Date(startTime).toISOString(),
            [`${stageId}_completed`]: new Date().toISOString()
          }
        }
      };
      
      // Output validation
      validateStageOutput(updatedContext, stageId);
      
      const duration = (Date.now() - startTime) / 1000;
      logger.stageSuccess(`${stageName} completed successfully`, duration);
      
      return updatedContext;
      
    } catch (error) {
      const duration = (Date.now() - startTime) / 1000;
      
      if (error instanceof FallbackRequiredError) {
        logger.stageWarn(`${stageName} failed, using fallback: ${error.message}`, duration);
        return await handleFallback(context, stageId, error.originalError);
      }
      
      logger.stageError(`${stageName} failed: ${error.message}`, duration);
      throw new StageExecutionError(stageName, error);
    }
  };
};
```

### Pipeline Context State Management
```typescript
// src/pipeline/context.ts
export class PipelineContextManager {
  static createInitialContext(config: any): PipelineContext {
    return {
      rawData: { page: '', element: '', events: [] },
      insights: [],
      solutionIdeas: [],
      components: [],
      mockups: [],
      meta: {
        history: ['Pipeline initialized'],
        timestamps: {
          pipeline_started: new Date().toISOString()
        },
        stageConfigs: config.stages || [],
        runId: generateRunId()
      }
    };
  }
  
  static updateContext(
    current: PipelineContext, 
    updates: Partial<PipelineContext>
  ): PipelineContext {
    // Deep merge with immutability
    return {
      ...current,
      ...updates,
      meta: {
        ...current.meta,
        ...updates.meta,
        history: updates.meta?.history 
          ? [...current.meta.history, ...updates.meta.history]
          : current.meta.history,
        timestamps: {
          ...current.meta.timestamps,
          ...updates.meta?.timestamps
        }
      }
    };
  }
  
  static saveContext(context: PipelineContext, filepath: string): void {
    const serializable = this.makeSerializable(context);
    fs.writeFileSync(filepath, JSON.stringify(serializable, null, 2));
  }
  
  static loadContext(filepath: string): PipelineContext {
    const data = JSON.parse(fs.readFileSync(filepath, 'utf8'));
    return this.validateAndRestoreContext(data);
  }
}
```

## 🌐 Enhanced API Client Patterns

### Circuit Breaker Implementation
```typescript
// src/utils/circuitBreaker.ts
export class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  
  constructor(
    private failureThreshold: number = 5,
    private recoveryTimeMs: number = 60000
  ) {}
  
  async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime > this.recoveryTimeMs) {
        this.state = 'HALF_OPEN';
      } else {
        throw new CircuitBreakerOpenError('Circuit breaker is OPEN');
      }
    }
    
    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  private onSuccess(): void {
    this.failures = 0;
    this.state = 'CLOSED';
  }
  
  private onFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();
    
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
    }
  }
}
```

### Enhanced API Client Base Class
```typescript
// src/utils/baseApiClient.ts
export abstract class BaseAPIClient {
  protected circuitBreaker: CircuitBreaker;
  protected retryHandler: SmartRetryHandler;
  
  constructor(
    protected baseURL: string,
    protected defaultHeaders: Record<string, string> = {}
  ) {
    this.circuitBreaker = new CircuitBreaker();
    this.retryHandler = new SmartRetryHandler();
  }
  
  protected async makeRequest<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    data?: any,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.circuitBreaker.execute(async () => {
      return this.retryHandler.executeWithRetry(
        async () => {
          const response = await axios({
            method,
            url: `${this.baseURL}${endpoint}`,
            data,
            headers: { ...this.defaultHeaders, ...headers },
            timeout: 30000
          });
          
          return response.data;
        },
        this.getRetryConfig(),
        this.classifyError.bind(this)
      );
    });
  }
  
  protected abstract getRetryConfig(): RetryConfig;
  protected abstract classifyError(error: any): 'retry' | 'fail' | 'fallback';
}
```

## 🔄 Error Handling & Recovery Patterns

### Comprehensive Error Hierarchy
```typescript
// src/utils/errors.ts
export abstract class PipelineError extends Error {
  abstract readonly code: string;
  abstract readonly retryable: boolean;
  abstract readonly severity: 'low' | 'medium' | 'high';
  
  constructor(
    message: string,
    public readonly context?: Record<string, any>
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class StageExecutionError extends PipelineError {
  readonly code = 'STAGE_EXECUTION_ERROR';
  readonly retryable = false;
  readonly severity = 'high';
  
  constructor(
    public readonly stageName: string,
    public readonly originalError: Error
  ) {
    super(`Stage ${stageName} failed: ${originalError.message}`);
  }
}

export class ExternalAPIError extends PipelineError {
  readonly retryable: boolean;
  readonly severity = 'medium';
  
  constructor(
    public readonly code: string,
    message: string,
    public readonly statusCode?: number,
    retryable = false
  ) {
    super(message);
    this.retryable = retryable;
  }
}

export class FallbackRequiredError extends PipelineError {
  readonly code = 'FALLBACK_REQUIRED';
  readonly retryable = false;
  readonly severity = 'low';
  
  constructor(
    message: string,
    public readonly originalError: Error
  ) {
    super(message);
  }
}
```

### Mock Data Fallback Strategy
```typescript
// src/utils/mockFallback.ts
export class MockFallbackManager {
  private mockData = new Map<string, any>();
  
  constructor(private mockDataPath: string) {
    this.loadMockData();
  }
  
  async handleFallback(
    apiName: string,
    operation: string,
    params?: any
  ): Promise<any> {
    const key = `${apiName}_${operation}`;
    
    if (this.mockData.has(key)) {
      logger.subLog(`Using mock data for ${apiName}.${operation}`);
      const mockResponse = this.mockData.get(key);
      
      // Simulate realistic delay
      await this.simulateDelay(500, 1500);
      
      // Apply parameter-based filtering if needed
      return this.filterMockData(mockResponse, params);
    }
    
    throw new Error(`No mock data available for ${apiName}.${operation}`);
  }
  
  private async simulateDelay(minMs: number, maxMs: number): Promise<void> {
    const delay = Math.random() * (maxMs - minMs) + minMs;
    return new Promise(resolve => setTimeout(resolve, delay));
  }
  
  private filterMockData(mockData: any, params?: any): any {
    if (!params) return mockData;
    
    // Apply basic filtering based on parameters
    if (Array.isArray(mockData) && params.filter) {
      return mockData.filter(item => 
        Object.entries(params.filter).every(([key, value]) => 
          item[key] === value
        )
      );
    }
    
    return mockData;
  }
}
```

## 🧪 Testing Implementation Patterns

### Stage Testing Framework
```typescript
// tests/utils/stageTestUtils.ts
export class StageTestRunner {
  static async testStage(
    stageFunction: StageFunction,
    inputContext: PipelineContext,
    expectedOutput: Partial<PipelineContext>,
    config?: any
  ): Promise<void> {
    const result = await stageFunction(inputContext, config);
    
    // Validate structure
    expect(result).toHaveProperty('rawData');
    expect(result).toHaveProperty('meta');
    expect(result.meta.history).toContain(expect.stringMatching(/completed/));
    
    // Validate specific outputs
    Object.entries(expectedOutput).forEach(([key, value]) => {
      if (key !== 'meta') {
        expect(result[key]).toEqual(value);
      }
    });
  }
  
  static createMockContext(overrides: Partial<PipelineContext> = {}): PipelineContext {
    return {
      rawData: { page: 'test', element: 'test', events: [] },
      insights: [],
      solutionIdeas: [],
      components: [],
      mockups: [],
      meta: { history: [], timestamps: {} },
      ...overrides
    };
  }
}

// Example stage test
describe('Stage 02 - Analyze User Behavior', () => {
  it('should generate insights from UX events', async () => {
    const mockContext = StageTestRunner.createMockContext({
      rawData: {
        page: 'Registration',
        element: 'Submit Button', 
        events: [
          {
            sessionId: 'session1',
            timestamp: '2025-08-21T10:00:00Z',
            element: 'button[type=submit]',
            pageUrl: '/register',
            clickCount: 5,
            rage: true
          }
        ]
      }
    });
    
    await StageTestRunner.testStage(
      analyzeUserBehavior,
      mockContext,
      {
        insights: [
          expect.objectContaining({
            issue: expect.stringContaining('rage click'),
            evidence: expect.any(String)
          })
        ]
      }
    );
  });
});
```

## 📊 Performance Monitoring Patterns

### Stage Performance Tracking
```typescript
// src/utils/performanceMonitor.ts
export class PerformanceMonitor {
  private metrics = new Map<string, number[]>();
  
  startTiming(operation: string): () => void {
    const startTime = performance.now();
    
    return () => {
      const duration = performance.now() - startTime;
      this.recordMetric(operation, duration);
    };
  }
  
  recordMetric(operation: string, duration: number): void {
    if (!this.metrics.has(operation)) {
      this.metrics.set(operation, []);
    }
    
    this.metrics.get(operation)!.push(duration);
    
    // Keep only last 100 measurements
    const measurements = this.metrics.get(operation)!;
    if (measurements.length > 100) {
      measurements.splice(0, measurements.length - 100);
    }
  }
  
  getStatistics(operation: string): PerformanceStats | null {
    const measurements = this.metrics.get(operation);
    if (!measurements || measurements.length === 0) return null;
    
    const sorted = [...measurements].sort((a, b) => a - b);
    
    return {
      count: measurements.length,
      average: measurements.reduce((a, b) => a + b) / measurements.length,
      median: sorted[Math.floor(sorted.length / 2)],
      p95: sorted[Math.floor(sorted.length * 0.95)],
      min: Math.min(...measurements),
      max: Math.max(...measurements)
    };
  }
  
  logSummary(): void {
    console.log('\n📊 Performance Summary:');
    for (const [operation, _] of this.metrics) {
      const stats = this.getStatistics(operation);
      if (stats) {
        console.log(`${operation}: avg=${stats.average.toFixed(2)}ms, p95=${stats.p95.toFixed(2)}ms`);
      }
    }
  }
}
```

## 🔧 Configuration Management Patterns

### Environment-Aware Configuration
```typescript
// src/config/configManager.ts
export class ConfigurationManager {
  private static instance: ConfigurationManager;
  private config: PipelineConfiguration;
  
  private constructor() {
    this.config = this.loadConfiguration();
  }
  
  static getInstance(): ConfigurationManager {
    if (!ConfigurationManager.instance) {
      ConfigurationManager.instance = new ConfigurationManager();
    }
    return ConfigurationManager.instance;
  }
  
  private loadConfiguration(): PipelineConfiguration {
    // Load base configuration
    const baseConfig = this.loadJsonConfig('pipeline.config.json');
    
    // Apply environment-specific overrides
    const envConfig = this.loadEnvironmentOverrides();
    
    // Merge and validate
    const merged = { ...baseConfig, ...envConfig };
    return this.validateConfiguration(merged);
  }
  
  private loadEnvironmentOverrides(): Partial<PipelineConfiguration> {
    const overrides: Partial<PipelineConfiguration> = {};
    
    // CLI mode override
    if (process.env.CLI_MODE) {
      overrides.cli = { 
        ...overrides.cli, 
        mode: process.env.CLI_MODE as 'presentation' | 'quiet' 
      };
    }
    
    // Human stage mode override  
    if (process.env.HUMAN_STAGE_MODE) {
      overrides.humanStage = {
        ...overrides.humanStage,
        mode: process.env.HUMAN_STAGE_MODE as any
      };
    }
    
    return overrides;
  }
  
  getStageConfig(stageId: string): any {
    return this.config.stageConfigs?.[stageId] || {};
  }
  
  isFeatureEnabled(feature: string): boolean {
    return this.config.features?.[feature] === true;
  }
}
```

## 🚀 Production Deployment Patterns

### Health Check Implementation
```typescript
// src/utils/healthCheck.ts
export class HealthChecker {
  async performHealthCheck(): Promise<HealthCheckResult> {
    const checks = await Promise.allSettled([
      this.checkAPIConnectivity(),
      this.checkDiskSpace(),
      this.checkMemoryUsage(),
      this.validateConfiguration()
    ]);
    
    const results = {
      api_connectivity: checks[0].status === 'fulfilled' ? checks[0].value : false,
      disk_space: checks[1].status === 'fulfilled' ? checks[1].value : false,
      memory_usage: checks[2].status === 'fulfilled' ? checks[2].value : false,
      configuration: checks[3].status === 'fulfilled' ? checks[3].value : false
    };
    
    const overall = Object.values(results).every(Boolean);
    
    return {
      healthy: overall,
      checks: results,
      timestamp: new Date().toISOString()
    };
  }
  
  private async checkAPIConnectivity(): Promise<boolean> {
    try {
      const apiMonitor = new APIHealthMonitor();
      const status = await apiMonitor.checkAllAPIs();
      return Object.values(status).some(Boolean); // At least one API working
    } catch {
      return false;
    }
  }
}
```

These patterns provide concrete, production-ready implementations that extend your existing technical specification with proven architectural approaches.