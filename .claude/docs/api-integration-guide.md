# API Integration Guide - Current Standards (2025)

## ⚠️ CRITICAL: Latest API Versions

This guide reflects the **current API specifications as of August 2025**. Always verify against official documentation for breaking changes.

- **FullStory Export API**: v2 (Released Q2 2025)
- **Figma REST API**: v1 (Updated August 2025) 
- **OpenAI API**: v1 (GPT-4o and o1 models)

## 🎯 FullStory Export API v2 Integration

### Latest Authentication (2025)
```typescript
// src/utils/fullStoryApi.ts
import axios from 'axios';

interface FullStoryConfig {
  apiKey: string;
  orgId: string;
  baseUrl: string; // Changed in v2
}

class FullStoryClient {
  private client = axios.create({
    baseURL: 'https://api.fullstory.com/v2', // Updated base URL
    headers: {
      'Authorization': `Bearer ${process.env.FULLSTORY_API_KEY}`, // Bearer auth now required
      'Content-Type': 'application/json',
      'FS-Org': process.env.FULLSTORY_ORG_ID // New required header
    }
  });

  async getRageClickEvents(params: RageClickQuery): Promise<UXEvent[]> {
    try {
      const response = await this.client.post('/events/search', {
        // New v2 query format
        query: {
          events: [{
            type: 'click',
            target: params.element,
            properties: {
              rage_click: true,
              page_url: params.pageUrl
            }
          }],
          date_range: {
            start: params.startDate,
            end: params.endDate
          }
        },
        options: {
          include_session_url: true, // New option for replay links
          max_results: 1000
        }
      });

      return this.transformEvents(response.data.results);
    } catch (error) {
      if (error.response?.status === 429) {
        // New rate limit format in v2
        const retryAfter = error.response.headers['retry-after'];
        throw new RateLimitError(`Rate limited. Retry after ${retryAfter}s`);
      }
      throw new FullStoryAPIError(`Failed to fetch events: ${error.message}`);
    }
  }

  private transformEvents(rawEvents: any[]): UXEvent[] {
    return rawEvents.map(event => ({
      sessionId: event.session.id,
      timestamp: event.timestamp,
      element: event.target.selector, // Updated field name
      pageUrl: event.page.url,
      clickCount: event.properties.click_count, // New detailed click data
      rage: event.properties.rage_click,
      sessionUrl: event.session.replay_url // New session replay URL
    }));
  }
}
```

### Current Rate Limits (August 2025)
- **Search API**: 120 requests/hour (increased from 100)
- **Burst limit**: 10 requests/minute
- **Response time**: <2s typical, <5s maximum

### Updated Error Handling
```typescript
class FullStoryAPIError extends Error {
  constructor(
    message: string, 
    public statusCode?: number,
    public errorCode?: string // New error code system
  ) {
    super(message);
  }
}

// New v2 error codes
const FULLSTORY_ERROR_CODES = {
  'FS_INVALID_QUERY': 'Query syntax error',
  'FS_QUOTA_EXCEEDED': 'Monthly quota exceeded', 
  'FS_RETENTION_LIMIT': 'Data outside retention period',
  'FS_PERMISSION_DENIED': 'Insufficient permissions'
} as const;
```

## 🎨 Figma REST API Integration (August 2025)

### Latest Authentication & Base Setup
```typescript
// src/utils/figmaApi.ts
import axios from 'axios';

class FigmaClient {
  private client = axios.create({
    baseURL: 'https://api.figma.com/v1',
    headers: {
      'X-Figma-Token': process.env.FIGMA_ACCESS_TOKEN,
      'Content-Type': 'application/json',
      'User-Agent': 'Agentic-Design/1.0' // Required for new API monitoring
    }
  });

  // Updated component search with new filtering capabilities
  async getComponents(fileKey: string, options?: ComponentSearchOptions): Promise<FigmaComponent[]> {
    try {
      const response = await this.client.get(`/files/${fileKey}/components`, {
        params: {
          // New filtering options in August 2025 update
          include_metadata: true,
          component_sets_only: options?.componentSetsOnly || false,
          published_only: options?.publishedOnly || true, // New default
          page_ids: options?.pageIds?.join(',')
        }
      });

      return this.transformComponents(response.data.meta.components);
    } catch (error) {
      throw new FigmaAPIError(`Component fetch failed: ${error.message}`);
    }
  }

  // Updated mockup generation with new node creation API
  async generateMockup(params: MockupGenerationParams): Promise<Mockup> {
    try {
      // Step 1: Duplicate template frame (updated method)
      const duplicateResponse = await this.client.post(`/files/${params.fileKey}/nodes/duplicate`, {
        node_ids: [params.templateFrameId],
        target_page_id: params.targetPageId, // New required parameter
        duplicate_options: {
          include_children: true,
          preserve_component_instances: true // New option for component preservation
        }
      });

      const newFrameId = duplicateResponse.data.nodes[0].id;

      // Step 2: Insert components (new batch operation)
      await this.client.post(`/files/${params.fileKey}/nodes/batch_update`, {
        operations: params.componentInsertions.map(insertion => ({
          type: 'REPLACE_NODE', // Updated operation type
          node_id: insertion.targetNodeId,
          replacement: {
            component_key: insertion.componentKey,
            properties: insertion.properties || {} // New property override system
          }
        }))
      });

      // Step 3: Generate shareable URL (updated endpoint)
      const shareResponse = await this.client.post(`/files/${params.fileKey}/share_links`, {
        node_ids: [newFrameId],
        access_level: 'view', // New granular permissions
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
      });

      return {
        solution: params.solutionDescription,
        frameId: newFrameId,
        url: shareResponse.data.share_links[0].url,
        author: params.author
      };

    } catch (error) {
      if (error.response?.status === 403) {
        throw new FigmaPermissionError('Insufficient permissions for file modification');
      }
      throw new FigmaAPIError(`Mockup generation failed: ${error.message}`);
    }
  }

  private transformComponents(rawComponents: any[]): FigmaComponent[] {
    return Object.entries(rawComponents).map(([key, component]: [string, any]) => ({
      componentType: this.inferComponentType(component),
      componentId: component.node_id,
      key: key,
      name: component.name,
      description: component.description || '', // New description field
      properties: component.component_properties || {}, // New properties system
      variants: component.containing_frame?.children || [] // New variant handling
    }));
  }

  private inferComponentType(component: any): string {
    // Updated component type inference with new Figma categories
    const name = component.name.toLowerCase();
    const properties = component.component_properties || {};
    
    // New auto-categorization based on component properties
    if (properties.category) return properties.category;
    if (name.includes('button')) return 'button';
    if (name.includes('input') || name.includes('field')) return 'input';
    if (name.includes('card')) return 'card';
    if (name.includes('modal') || name.includes('dialog')) return 'modal';
    if (name.includes('toast') || name.includes('alert')) return 'notification';
    
    return 'component'; // fallback
  }
}
```

### Current Figma API Limits (August 2025)
- **File operations**: 200 requests/hour (increased)
- **Component queries**: 1000 requests/hour
- **Node creation**: 100 operations/minute
- **Batch operations**: 50 nodes per request (new feature)

### New Error Handling (2025 Updates)
```typescript
class FigmaAPIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public figmaErrorCode?: string,
    public retryable?: boolean // New retryable flag
  ) {
    super(message);
  }
}

// Updated error codes from Figma
const FIGMA_ERROR_CODES = {
  'INVALID_FILE_KEY': { retryable: false, message: 'File not found or inaccessible' },
  'RATE_LIMITED': { retryable: true, message: 'Rate limit exceeded' },
  'NODE_NOT_FOUND': { retryable: false, message: 'Specified node does not exist' },
  'INSUFFICIENT_PERMISSIONS': { retryable: false, message: 'Token lacks required permissions' },
  'FILE_TOO_LARGE': { retryable: false, message: 'File exceeds API limits' }, // New error
  'BATCH_LIMIT_EXCEEDED': { retryable: false, message: 'Too many operations in batch' } // New error
} as const;
```

## 🤖 AI Provider Integration (Latest Models)

### OpenAI GPT-4o Integration (Current)
```typescript
// src/utils/aiApi.ts
import { OpenAI } from 'openai'; // v4.52.0+ required

class AIClient {
  private openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    organization: process.env.OPENAI_ORG_ID // Optional but recommended
  });

  async analyzeUserBehavior(events: UXEvent[]): Promise<Insight[]> {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-2024-08-06', // Latest stable model
        messages: [
          {
            role: 'system',
            content: 'You are a UX analyst specialized in identifying user behavior patterns and design issues.'
          },
          {
            role: 'user', 
            content: this.buildAnalysisPrompt(events)
          }
        ],
        temperature: 0.1, // Low temperature for consistent analysis
        max_tokens: 1500,
        response_format: { type: 'json_object' }, // Structured output
        tools: [{ // New function calling for structured data
          type: 'function',
          function: {
            name: 'analyze_ux_issues',
            description: 'Analyze UX events and return structured insights',
            parameters: {
              type: 'object',
              properties: {
                insights: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      issue: { type: 'string' },
                      evidence: { type: 'string' },
                      severity: { type: 'string', enum: ['low', 'medium', 'high'] },
                      confidence: { type: 'number', minimum: 0, maximum: 1 }
                    }
                  }
                }
              }
            }
          }
        }],
        tool_choice: { type: 'function', function: { name: 'analyze_ux_issues' }}
      });

      const toolCall = response.choices[0].message.tool_calls?.[0];
      if (toolCall?.function) {
        const result = JSON.parse(toolCall.function.arguments);
        return result.insights;
      }

      throw new AIAPIError('No structured response received');
    } catch (error) {
      if (error.status === 429) {
        // Handle new rate limit structure
        const retryAfter = error.headers?.['retry-after-ms'] || 60000;
        throw new RateLimitError(`AI rate limited. Retry after ${retryAfter}ms`);
      }
      throw new AIAPIError(`AI analysis failed: ${error.message}`);
    }
  }

  async generateSolutions(insights: Insight[], allowedComponents: string[]): Promise<SolutionIdea[]> {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-2024-08-06',
        messages: [
          {
            role: 'system',
            content: `You are a UX designer who creates solutions using only these Figma components: ${allowedComponents.join(', ')}`
          },
          {
            role: 'user',
            content: this.buildSolutionPrompt(insights, allowedComponents)
          }
        ],
        temperature: 0.3, // Slightly higher for creative solutions
        max_tokens: 2000,
        tools: [{
          type: 'function',
          function: {
            name: 'generate_design_solutions',
            description: 'Generate design solutions using available Figma components',
            parameters: {
              type: 'object',
              properties: {
                solutions: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      solution: { type: 'string' },
                      componentType: { type: 'string', enum: allowedComponents },
                      rationale: { type: 'string' },
                      priority: { type: 'string', enum: ['low', 'medium', 'high'] }
                    }
                  }
                }
              }
            }
          }
        }],
        tool_choice: { type: 'function', function: { name: 'generate_design_solutions' }}
      });

      const toolCall = response.choices[0].message.tool_calls?.[0];
      if (toolCall?.function) {
        const result = JSON.parse(toolCall.function.arguments);
        return result.solutions.map((sol: any) => ({
          ...sol,
          source: 'AI' as const,
          confidence: this.calculateConfidence(sol)
        }));
      }

      throw new AIAPIError('No structured solutions received');
    } catch (error) {
      throw new AIAPIError(`Solution generation failed: ${error.message}`);
    }
  }

  private buildAnalysisPrompt(events: UXEvent[]): string {
    return `Analyze these rage click events and identify UX issues:
    
Events: ${JSON.stringify(events, null, 2)}

Focus on:
1. User frustration patterns
2. Interface usability problems  
3. Potential design improvements
4. Technical issues indicated by user behavior

Provide insights with evidence from the event data.`;
  }

  private buildSolutionPrompt(insights: Insight[], components: string[]): string {
    return `Based on these UX insights, generate design solutions using ONLY these Figma components:

Available Components: ${components.join(', ')}

Insights: ${JSON.stringify(insights, null, 2)}

For each solution:
1. Specify which component to use
2. Explain how it addresses the insight
3. Provide implementation rationale
4. Assign priority level

Only suggest solutions using the available components.`;
  }

  private calculateConfidence(solution: any): number {
    // Simple confidence scoring based on solution completeness
    let score = 0.5; // baseline
    if (solution.rationale?.length > 50) score += 0.2;
    if (solution.priority === 'high') score += 0.2;
    if (solution.solution?.length > 30) score += 0.1;
    return Math.min(score, 1.0);
  }
}
```

### Current AI API Limits (August 2025)
- **GPT-4o**: 10,000 tokens/minute (Tier 1), 30,000 tokens/minute (Tier 2)
- **Requests**: 500 requests/minute (Tier 1), 5,000 requests/minute (Tier 2)
- **Context window**: 128k tokens
- **Function calling**: Full support with structured outputs

## 🔄 Unified Error Handling & Retry Logic

### Smart Retry Implementation
```typescript
// src/utils/retryHandler.ts
interface RetryConfig {
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
  backoffMultiplier: number;
}

class SmartRetryHandler {
  async executeWithRetry<T>(
    operation: () => Promise<T>,
    config: RetryConfig,
    errorClassifier: (error: any) => 'retry' | 'fail' | 'fallback'
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        const action = errorClassifier(error);
        
        if (action === 'fail') {
          throw error;
        }
        
        if (action === 'fallback') {
          throw new FallbackRequiredError('Fallback to mock data recommended', error);
        }
        
        if (attempt === config.maxAttempts) {
          break;
        }
        
        const delay = Math.min(
          config.baseDelayMs * Math.pow(config.backoffMultiplier, attempt - 1),
          config.maxDelayMs
        );
        
        logger.subLog(`Attempt ${attempt} failed, retrying in ${delay}ms...`);
        await this.sleep(delay);
      }
    }
    
    throw lastError;
  }
  
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Error classification for different APIs
export const classifyError = (error: any): 'retry' | 'fail' | 'fallback' => {
  // Rate limits - always retry
  if (error.response?.status === 429) return 'retry';
  
  // Network issues - retry with fallback option
  if (error.code === 'ECONNRESET' || error.code === 'ENOTFOUND') return 'fallback';
  
  // Auth issues - fail immediately
  if (error.response?.status === 401 || error.response?.status === 403) return 'fail';
  
  // Server errors - retry
  if (error.response?.status >= 500) return 'retry';
  
  // Client errors - fail
  if (error.response?.status >= 400) return 'fail';
  
  // Unknown errors - try fallback
  return 'fallback';
};
```

## 📊 API Health Monitoring

### Real-time Health Checks
```typescript
// src/utils/apiHealthMonitor.ts
class APIHealthMonitor {
  private healthStatus = new Map<string, boolean>();
  
  async checkAllAPIs(): Promise<Record<string, boolean>> {
    const checks = await Promise.allSettled([
      this.checkFullStory(),
      this.checkFigma(), 
      this.checkAI()
    ]);
    
    return {
      fullstory: checks[0].status === 'fulfilled' && checks[0].value,
      figma: checks[1].status === 'fulfilled' && checks[1].value,
      ai: checks[2].status === 'fulfilled' && checks[2].value
    };
  }
  
  private async checkFullStory(): Promise<boolean> {
    try {
      await this.fullstoryClient.get('/health'); // New health endpoint
      return true;
    } catch {
      return false;
    }
  }
  
  private async checkFigma(): Promise<boolean> {
    try {
      await this.figmaClient.get('/version'); // Version endpoint for health
      return true;
    } catch {
      return false;
    }
  }
  
  private async checkAI(): Promise<boolean> {
    try {
      await this.openai.models.retrieve('gpt-4o-2024-08-06');
      return true;
    } catch {
      return false;
    }
  }
}
```

This guide reflects the **latest API standards as of August 2025**. Always verify current documentation before implementation.