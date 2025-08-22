// Core data contracts for the Agentic Design pipeline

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