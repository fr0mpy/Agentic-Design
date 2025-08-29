import { StageFunction } from '../types';
import { runDesignAgent } from './stages/design-agent';
import { runOutputDesignAgent } from './stages/output-design-agent';
import { runUxrDecisionAgent } from './stages/uxr-decision-agent';
import { runUxrInsightAnalysis } from './stages/uxr-insight-analysis';
import { runUxrInsightReport } from './stages/uxr-insight-report';
import { runUxrSurveyAgent } from './stages/uxr-survey-agent';

export interface StageDefinition {
  id: string;
  name: string;
  description: string;
  handler: StageFunction;
  requiresAuth?: boolean;
  dependencies?: string[];
  parallel?: boolean; // Can run in parallel with other stages
}

export const STAGES: Record<string, StageDefinition> = {
  // Agentic Design Pipeline Stages (Based on Official AD Stage Plan)
  'uxr-insight-report': {
    id: 'uxr-insight-report',
    name: 'STAGE 01: UXR Insight Agent Report',
    description: 'Observe FullStory session data and analyze user behavior patterns using rage click analysis and scroll depth heatmaps',
    handler: runUxrInsightReport,
    requiresAuth: true
  },
  'uxr-insight-analysis': {
    id: 'uxr-insight-analysis',
    name: 'STAGE 01B: UXR Insight Analysis',
    description: 'AI-powered analysis of behavioral data to identify UX friction points and generate actionable insights',
    handler: runUxrInsightAnalysis,
    dependencies: ['uxr-insight-report']
  },
  'design-agent': {
    id: 'design-agent',
    name: 'STAGE 02: Design Agent Report',
    description: 'Design System Interpretation using Figma library components to address UX issues identified by Insight Agent',
    handler: runDesignAgent,
    dependencies: ['uxr-insight-analysis']
  },
  'output-design-agent': {
    id: 'output-design-agent',
    name: 'STAGE 03: Output Design Agent Report',
    description: 'Build interactive Figma prototypes with multiple themed variants (Seasonal, Trending, Visual) ready for user testing',
    handler: runOutputDesignAgent,
    dependencies: ['design-agent'],
    parallel: true
  },
  'uxr-survey-agent': {
    id: 'uxr-survey-agent',
    name: 'STAGE 04: UXR Survey Agent Report',
    description: 'Validation & Testing via Maze with real users to compare design variants and gather preference data',
    handler: runUxrSurveyAgent,
    dependencies: ['output-design-agent']
  },
  'uxr-decision-agent': {
    id: 'uxr-decision-agent',
    name: 'STAGE 05: UXR Decision Agent',
    description: 'Decision Summary & Recommendation Score - Consolidate all reports and provide final implementation recommendations',
    handler: runUxrDecisionAgent,
    dependencies: ['uxr-survey-agent']
  }
};
