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