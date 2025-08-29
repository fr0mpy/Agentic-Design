# Multi-Agent Stage Architecture Summary

Based on the analyzed screenshots, the agentic design pipeline should be restructured to use a multi-agent approach where each stage contains multiple specialized agents working collaboratively.

## Pipeline Architecture Overview

The pipeline demonstrates a complete UX improvement workflow with 5 distinct agent types, each producing reports and feeding forward to the next stage:

### Stage Flow
1. **UXR Insight Agent** → 2. **Design Agent** → 3. **Output Design Agent** → 4. **UXR Survey Agent** → 5. **UXR Decision Agent**

## Agent Specifications

### 1. UXR Insight Agent Report
**Purpose**: FullStory behavioral analysis and insight generation

**Jobs/Tasks**:
- Observe FullStory session data in real-time
- Focus analysis on specific page sections (e.g., Sportsbook > Home Page > Featured Matches Section)
- Perform rage click analysis + scroll depth heatmaps on mobile devices
- Generate behavioral findings and recommendations

**Output Format**: Structured report containing:
- Report Outline (data source, focus area, technique used)
- Report Findings (behavioral issues identified)
- Report Recommendations (actionable UX improvements)
- Prompt for Next Agent (Design Agent) with specific implementation instructions

**Example Output**: 
- Finding: "Players repeatedly tapped the 'In-Play' quick link, but it failed to respond"
- Recommendation: "Replace with visually distinct, seasonally themed navigation tiles"
- Next Agent Prompt: "Redesign the top 'Quick Links' section on the Sportsbook homepage to improve tap response and visual clarity"

### 2. Design Agent Report
**Purpose**: Design system interpretation and component ideation

**Jobs/Tasks**:
- Receive UX issue summary from Insight Agent
- Use company design system (e.g., Bally's Native Design System "2-1 - Home (Native)" Figma library)
- Focus on specific components (Quick Links component, Featured Matches module)
- Test design ideas using various approaches (radio button groups, scrollable tags, promo-themed tiles)

**Output Format**: Design system analysis report containing:
- Report Outline (input received, design system used, focus areas)
- Report Findings (design system gaps and opportunities)
- Report Recommendations (specific design solutions)
- Prompt for Next Agent (Design Tool) with implementation specs

**Example Output**:
- Finding: "The existing button set lacks visual priority and discoverability"
- Design Ideas: Radio button groups for filter-style layout, scrollable tags with seasonal flair
- Next Agent Prompt: "Create 2-3 homepage variants with enhanced quick links using badge-style scrollable filters"

### 3. Output Design Agent Report
**Purpose**: Prototype creation and variant generation

**Jobs/Tasks**:
- Build interactive frames in Figma based on Design Agent's JSON specifications
- Focus on specific layout areas (top homepage layout + scrollable quick links area)
- Inject components from design system (2-1 - Home (Native) + buttons, nav, tiles)
- Create multiple thematic variants

**Output Format**: Prototype report containing:
- Report Outline (build specifications, focus areas, components used)
- Report Findings (variants created with different themes)
- Report Recommendations (best variant assessment and next steps)
- Prompt for Next Agent (Design Tool/Survey) with testing parameters

**Example Output**:
- Variants Created: 
  - a. Seasonal Sports (e.g. "Premier League", "Six Nations")
  - b. Trending Now (live matches + odds boosts)
  - c. Visual Tiles (promo-based with dynamic colours)
- Recommendation: "Variant 2 had best balance of clarity and brand alignment"
- Next Agent Prompt: "Generate a Maze test comparing three homepage layouts"

### 4. UXR Survey Agent Report
**Purpose**: User validation and preference testing

**Jobs/Tasks**:
- Test homepage variants via Maze with real users (e.g., 20 players)
- Ask users to complete specific tasks (find upcoming Premier League odds)
- Rate clarity and usefulness of quick links
- Include sentiment questions about layout preferences
- Measure success rates and completion times

**Output Format**: Validation & decision report containing:
- Report Outline (testing method, user count, tasks tested)
- Report Findings (performance metrics, user preferences)
- Report Recommendations (which variant to proceed with)
- Prompt for Next Agent (Design Tool/Decision) with implementation guidance

**Example Output**:
- Finding: "Variant 2 performed best (70% success rate within 5 seconds)"
- User Feedback: "Players appreciated clearer labels + live indicators"
- Preference: "Dynamic quick links tied to promotions"
- Next Agent Prompt: "Decision required: Deploy Variant 2 of homepage design"

### 5. UXR Decision Agent
**Purpose**: Final decision synthesis and implementation planning

**Jobs/Tasks**:
- Consolidate reports from Insight → Design → Prototype → Validation pipeline
- Review complete workflow using internal design libraries, AI-generated variants, and real player feedback
- Generate final recommendation score
- Plan implementation steps including A/B testing and analytics tracking

**Output Format**: Decision summary & recommendation score containing:
- Report Outline (complete pipeline summary)
- What Happened (end-to-end process description)
- Key Findings (final decisions and implementation plan)
- Recommendation Score (quantified confidence level)

**Example Output**:
- Process: "Identified UX friction from real player behaviour in FullStory → explored new Quick Links design → generated variants → tested with players"
- Key Findings: "Proceed with Variant 2, Set up A/B testing live, Add analytics tracking for link engagement"
- Recommendation Score: "82/100 - Strong signal to implement"

## Implementation Requirements

### Multi-Job Stage Structure
Each stage should support multiple jobs/agents running in parallel or sequence:
- **Input Agents**: Process raw data and external inputs
- **Analysis Agents**: Perform specialized analysis tasks
- **Generation Agents**: Create designs, prototypes, or content
- **Validation Agents**: Test and validate outputs
- **Decision Agents**: Synthesize and make final recommendations

### Inter-Agent Communication
- Each agent produces structured reports with standardized sections
- Reports include "Prompt for Next Agent" to guide workflow progression
- Agents can reference outputs from previous stages
- Pipeline maintains context across all agent interactions

### Integration Points
- **FullStory API**: Real behavioral data input
- **Figma API**: Design system component access and prototype generation
- **Maze/Testing Platform**: User validation and feedback collection
- **Analytics**: Implementation tracking and success measurement

This architecture transforms the linear pipeline into a collaborative multi-agent system where each stage can have specialized roles working together to solve complex UX challenges end-to-end.

---

## BMad Architect Analysis & Implementation Recommendations

### Architectural Patterns

#### 1. Agent Orchestration Pattern
```typescript
interface StageOrchestrator {
  stageId: string;
  agents: Agent[];
  executionMode: 'sequential' | 'parallel' | 'conditional';
  coordination: AgentCoordination;
}

interface AgentCoordination {
  handoffProtocol: HandoffProtocol;
  sharedContext: PipelineContext;
  errorHandling: ErrorRecovery;
}
```

**Recommendation**: Implement a stage orchestrator that manages multiple agents within each stage. Each stage can run agents in different modes:
- **Sequential**: UXR Insight → Design → Output Design (linear dependency)
- **Parallel**: Multiple design variants generated simultaneously
- **Conditional**: Survey Agent only triggered if prototypes meet quality threshold

#### 2. Inter-Agent Communication Architecture
```typescript
interface AgentReport {
  agentId: string;
  stageId: string;
  timestamp: string;
  findings: Record<string, any>;
  recommendations: Record<string, any>;
  nextAgentPrompt: string;
  confidence: number;
  metadata: AgentMetadata;
}

interface AgentHandoff {
  fromAgent: string;
  toAgent: string;
  payload: AgentReport;
  validationRules: ValidationRule[];
}
```

**Recommendation**: Standardize agent communication through structured reports with validation. Each agent output should be validated before handoff to ensure data quality and completeness.

#### 3. Job Distribution Within Stages
```typescript
interface StageJob {
  jobId: string;
  agentType: string;
  dependencies: string[];
  priority: number;
  retryPolicy: RetryPolicy;
  timeout: number;
}

interface StageExecution {
  stageId: string;
  jobs: StageJob[];
  executionGraph: JobDependencyGraph;
  rollbackStrategy: RollbackStrategy;
}
```

**Recommendation**: Each stage should support multiple concurrent jobs with dependency management. For example, the Design Agent stage could run multiple design explorations in parallel while maintaining dependency order.

### Implementation Architecture

#### 1. Agent Factory Pattern
```typescript
abstract class Agent {
  abstract execute(context: PipelineContext): Promise<AgentReport>;
  abstract validate(input: any): boolean;
  abstract getNextAgentPrompt(report: AgentReport): string;
}

class AgentFactory {
  static createAgent(type: AgentType, config: AgentConfig): Agent {
    switch(type) {
      case 'UXR_INSIGHT': return new UXRInsightAgent(config);
      case 'DESIGN': return new DesignAgent(config);
      case 'OUTPUT_DESIGN': return new OutputDesignAgent(config);
      case 'UXR_SURVEY': return new UXRSurveyAgent(config);
      case 'UXR_DECISION': return new UXRDecisionAgent(config);
    }
  }
}
```

#### 2. Pipeline Context Evolution
The pipeline context should evolve as it moves through agents:
```typescript
interface PipelineContext {
  // Core data remains consistent
  rawData: RawData;
  
  // Agent outputs accumulate
  agentReports: Map<string, AgentReport>;
  
  // Evolving artifacts
  insights: Insight[];
  designVariants: DesignVariant[];
  prototypes: Prototype[];
  validationResults: ValidationResult[];
  
  // Decision tracking
  decisions: Decision[];
  recommendationScore: number;
}
```

#### 3. External Integration Architecture
```typescript
interface ExternalIntegration {
  fullstoryService: FullStoryService;
  figmaService: FigmaService;
  testingService: TestingService; // Maze, UserTesting, etc.
  analyticsService: AnalyticsService;
}

// Each agent gets access to relevant integrations
class UXRInsightAgent extends Agent {
  constructor(
    private fullstoryService: FullStoryService,
    private analyticsService: AnalyticsService
  ) {}
}

class OutputDesignAgent extends Agent {
  constructor(
    private figmaService: FigmaService
  ) {}
}
```

### Stage-Specific Recommendations

#### Stage 1: UXR Insight (Multi-Job Implementation)
```typescript
// Multiple parallel analysis jobs
const insightJobs = [
  { type: 'RAGE_CLICK_ANALYSIS', priority: 1 },
  { type: 'SCROLL_DEPTH_ANALYSIS', priority: 2 },
  { type: 'SESSION_RECORDING_ANALYSIS', priority: 2 },
  { type: 'FUNNEL_ANALYSIS', priority: 3 }
];
```
**Recommendation**: Run multiple behavioral analysis jobs in parallel, then synthesize results into unified insights.

#### Stage 2: Design (Parallel Design Exploration)
```typescript
// Multiple design approaches explored simultaneously
const designJobs = [
  { type: 'COMPONENT_AUDIT', dependencies: [] },
  { type: 'DESIGN_SYSTEM_MAPPING', dependencies: ['COMPONENT_AUDIT'] },
  { type: 'VARIANT_GENERATION', dependencies: ['DESIGN_SYSTEM_MAPPING'] }
];
```
**Recommendation**: Parallel design exploration with dependency management to ensure systematic approach.

#### Stage 3: Output Design (Batch Prototype Creation)
```typescript
// Multiple prototypes generated in parallel
const prototypeJobs = [
  { type: 'SEASONAL_VARIANT', figmaTemplate: 'seasonal-sports' },
  { type: 'TRENDING_VARIANT', figmaTemplate: 'trending-now' },
  { type: 'VISUAL_VARIANT', figmaTemplate: 'visual-tiles' }
];
```
**Recommendation**: Batch prototype generation with parallel Figma API calls for efficiency.

### Quality Assurance & Validation

#### Agent Output Validation
```typescript
interface ValidationRule {
  field: string;
  required: boolean;
  validator: (value: any) => boolean;
  errorMessage: string;
}

const insightAgentValidation: ValidationRule[] = [
  { field: 'findings.rageClickRate', required: true, validator: (v) => typeof v === 'number' && v >= 0, errorMessage: 'Rage click rate must be a positive number' },
  { field: 'recommendations', required: true, validator: (v) => Array.isArray(v) && v.length > 0, errorMessage: 'Must provide at least one recommendation' }
];
```

#### Error Recovery & Fallbacks
```typescript
interface ErrorRecovery {
  retryStrategy: 'exponential-backoff' | 'immediate' | 'manual';
  fallbackAgent?: string;
  gracefulDegradation: boolean;
}
```
**Recommendation**: Implement graceful degradation where if AI-enhanced analysis fails, agents fall back to rule-based analysis.

### Monitoring & Observability

#### Agent Performance Tracking
```typescript
interface AgentMetrics {
  executionTime: number;
  confidenceScore: number;
  outputQuality: number;
  userSatisfaction?: number;
}
```

#### Pipeline Health Monitoring
```typescript
interface PipelineHealth {
  stageCompletionRates: Map<string, number>;
  averageExecutionTime: number;
  errorRates: Map<string, number>;
  qualityScores: Map<string, number>;
}
```

### Implementation Priority

1. **Phase 1**: Implement basic agent factory and orchestration
2. **Phase 2**: Add inter-agent communication and validation
3. **Phase 3**: Implement parallel job execution within stages
4. **Phase 4**: Add external integrations (Figma, testing platforms)
5. **Phase 5**: Implement monitoring and quality assurance

This architecture provides a robust foundation for scaling the agentic design pipeline while maintaining quality and reliability across all agent interactions.