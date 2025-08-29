// Core data contracts for the Agentic Design pipeline

// Available AI models from Ballys Gateway
export type BallysAIModel = 
  | 'eit_gpto3' | 'eit_gpto4mini' | 'eit_gpto3mini' | 'eit_gpto1' | 'eit_gpt5' 
  | 'eit_gpt5chat' | 'eit_gpt5mini' | 'eit_gpt5nano' | 'eit_gpt41' | 'eit_gpt41nano' 
  | 'eit_gpt41mini' | 'eit_gpt4omini' | 'eit_gpt4o' | 'eit_claudesonnet4' 
  | 'eit_claudesonnet4nothinking' | 'eit_gemini25pro' | 'eit_geminiflash25';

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
  // Enhanced properties for behavioral analysis
  element?: string;
  severity?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  affectedUsers?: number;
  rageClickRate?: number;
  recommendation?: string;
  priorityScore?: number;
}

export interface SolutionIdea {
  solution: string;
  componentType: string;
  source: 'AI' | 'Human';
  author?: string;
  // Enhanced properties for design generation
  priority?: 'critical' | 'high' | 'medium' | 'low';
  figmaComponent?: string;
  confidence?: number;
  implementationEffort?: number;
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

// Multi-agent architecture interfaces
export interface AgentReport {
  agentId: string;
  stageId: string;
  timestamp: string;
  findings: Record<string, any>;
  recommendations: Record<string, any>;
  nextAgentPrompt?: string;
  confidence: number;
  metadata: AgentMetadata;
}

export interface AgentMetadata {
  agentId: string;
  agentType: string;
  version: string;
  model?: string;
  executionTime: number;
  confidence: number;
}

export interface DesignVariant {
  variantId: string;
  name: string;
  description: string;
  figmaFrameId?: string;
  components: FigmaComponent[];
  theme: 'seasonal' | 'trending' | 'visual' | 'custom';
  confidence: number;
}

export interface Prototype {
  prototypeId: string;
  name: string;
  description: string;
  figmaUrl: string;
  variants: DesignVariant[];
  testingUrl?: string;
}

export interface ValidationResult {
  testId: string;
  testType: 'maze' | 'usertesting' | 'a_b_test';
  variants: string[];
  metrics: {
    successRate: number;
    completionTime: number;
    userSatisfaction: number;
    taskCompletionRate?: number;
    errorRate?: number;
    timeToFirstClick?: number;
    [key: string]: number;
  };
  feedback: string[];
  recommendation: string;
}

export interface Decision {
  decisionId: string;
  title: string;
  description: string;
  recommendedAction: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  implementationPriority: number;
  metrics: Record<string, any>;
}

export interface PipelineContext {
  // Core data remains consistent
  rawData: {
    page: string;
    element: string;
    events: UXEvent[];
  };
  
  // Legacy data structures (for backward compatibility)
  insights: Insight[];
  solutionIdeas: SolutionIdea[];
  components: FigmaComponent[];
  mockups: Mockup[];
  
  // Advanced pipeline data structures for complete workflow
  agentReports?: Map<string, AgentReport>;
  designVariants: DesignVariant[];
  prototypes: Prototype[];
  validationResults: ValidationResult[];
  decisions: Decision[];
  recommendationScore: number;
  
  meta: {
    history: string[];
    timestamps: Record<string, string>;
  };
}

export interface StageOptions {
  mock?: boolean;
  verbose?: boolean;
}

export type StageFunction = (
  context: PipelineContext, 
  config?: any, 
  options?: StageOptions
) => Promise<PipelineContext>;

// Configuration interfaces
export interface PipelineConfig {
  stages: string[];
  humanStage: {
    mode: 'AI_ONLY' | 'HUMAN_ONLY' | 'AI_AND_HUMAN';
    participants?: string[];
    aggregationStrategy?: 'MERGE' | 'VOTE' | 'FIRST_COME';
  };
  cli: {
    mode: 'presentation' | 'quiet';
    useColor: boolean;
  };
}

// Environment configuration
export interface EnvironmentConfig {
  fullstory: {
    apiKey: string;
    orgId: string;
    segmentId?: string;
  };
  ai: {
    provider: string;
    apiKey: string;
    baseUrl?: string;
    model?: BallysAIModel;
  };
  figma: {
    accessToken: string;
    fileKey: string;
    templateFrameId: string;
  };
  development: {
    nodeEnv: string;
    logLevel: string;
    cliMode: string;
  };
}