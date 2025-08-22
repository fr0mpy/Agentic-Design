import { PipelineContext, StageFunction } from '../types';
import { logger } from '../utils/logger';
import { getEnvironmentConfig } from '../config/environment';
import { ingestFullStoryData } from './stages/fullstory-ingest';

export interface StageDefinition {
  id: string;
  name: string;
  description: string;
  handler: StageFunction;
  requiresAuth?: boolean;
  dependencies?: string[];
}

export const STAGES: Record<string, StageDefinition> = {
  'fullstory-ingest': {
    id: 'fullstory-ingest',
    name: 'STAGE 01: Ingest FullStory Data',
    description: 'Fetch user behavior data from FullStory API',
    handler: ingestFullStoryData,
    requiresAuth: true
  },
  'analyze-behavior': {
    id: 'analyze-behavior',
    name: 'STAGE 02: Analyse User Behaviour (AI)',
    description: 'Analyze user behavior patterns and identify issues',
    handler: async (context) => {
      // Mock implementation for now
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        ...context,
        insights: [
          { issue: 'High rage click rate on submit button', evidence: `${context.rawData.events.length} events analyzed` }
        ]
      };
    },
    dependencies: ['fullstory-ingest']
  },
  'suggest-solutions': {
    id: 'suggest-solutions',
    name: 'STAGE 03: Suggest Solutions (AI)',
    description: 'Generate AI-powered solution suggestions',
    handler: async (context) => {
      // Mock implementation for now
      await new Promise(resolve => setTimeout(resolve, 800));
      return {
        ...context,
        solutionIdeas: [
          { solution: 'Add loading indicator to submit button', componentType: 'Button', source: 'AI' }
        ]
      };
    },
    dependencies: ['analyze-behavior']
  },
  'human-review': {
    id: 'human-review',
    name: 'STAGE 03a: Human UX Review & Suggestions',
    description: 'Human UX expert review and additional suggestions',
    handler: async (context) => {
      // Mock implementation for now
      await new Promise(resolve => setTimeout(resolve, 1200));
      return {
        ...context,
        solutionIdeas: [
          ...context.solutionIdeas,
          { solution: 'Improve form validation messaging', componentType: 'Form', source: 'Human', author: 'UX Team' }
        ]
      };
    },
    dependencies: ['suggest-solutions']
  },
  'search-figma': {
    id: 'search-figma',
    name: 'STAGE 04: Search Figma Components',
    description: 'Find relevant Figma components for solutions',
    handler: async (context) => {
      // Mock implementation for now
      await new Promise(resolve => setTimeout(resolve, 900));
      return {
        ...context,
        components: [
          { componentType: 'Button', componentId: 'btn-001', key: 'submit-button', name: 'Primary Submit Button' }
        ]
      };
    },
    dependencies: ['human-review']
  },
  'generate-mockups': {
    id: 'generate-mockups',
    name: 'STAGE 05: Generate Figma Mockups',
    description: 'Generate final Figma mockups with solutions',
    handler: async (context) => {
      // Mock implementation for now
      await new Promise(resolve => setTimeout(resolve, 1100));
      return {
        ...context,
        mockups: [
          { solution: 'Improved submit button with loading state', frameId: 'frame-001', url: 'https://figma.com/file/mock-output' }
        ]
      };
    },
    dependencies: ['search-figma']
  }
};

export class StageRunner {
  private envConfig = getEnvironmentConfig();
  private context: PipelineContext;
  
  constructor(initialContext?: Partial<PipelineContext>) {
    this.context = {
      rawData: { page: 'Test page', element: 'Test element', events: [] },
      insights: [],
      solutionIdeas: [],
      components: [],
      mockups: [],
      meta: {
        history: ['Stage runner initialized'],
        timestamps: { initialized: new Date().toISOString() }
      },
      ...initialContext
    };
  }

  async runStage(stageId: string, options: { mock?: boolean; verbose?: boolean } = {}): Promise<PipelineContext> {
    const stage = STAGES[stageId];
    if (!stage) {
      throw new Error(`Unknown stage: ${stageId}. Available stages: ${Object.keys(STAGES).join(', ')}`);
    }

    // Check dependencies
    if (stage.dependencies?.length) {
      const missingDeps = stage.dependencies.filter(dep => 
        !this.context.meta.history.some(h => h.includes(dep))
      );
      if (missingDeps.length > 0) {
        logger.warn(`⚠️  Missing dependencies: ${missingDeps.join(', ')}`);
        logger.info('Consider running dependent stages first or use --force flag');
      }
    }

    if (options.verbose) {
      logger.info(`\n📋 Stage Details:`);
      logger.info(`   ID: ${stage.id}`);
      logger.info(`   Name: ${stage.name}`);
      logger.info(`   Description: ${stage.description}`);
      if (stage.dependencies?.length) {
        logger.info(`   Dependencies: ${stage.dependencies.join(', ')}`);
      }
      logger.info(`   Requires Auth: ${stage.requiresAuth || false}`);
      logger.info('');
    }

    console.log(`\n🔧 Running: ${stage.name}`);
    if (options.mock) {
      console.log('   Mode: Mock execution');
    }
    console.log(`   ${stage.description}`);
    const startTime = Date.now();

    try {
      let config: any = {};
      
      // Configure stage-specific settings
      if (stageId === 'fullstory-ingest' && options.mock) {
        // Use mock implementation for FullStory
        await new Promise(resolve => setTimeout(resolve, 500));
        this.context.rawData = {
          page: 'Registration',
          element: 'Submit button',
          events: []
        };
      } else if (stageId === 'fullstory-ingest') {
        // Use real FullStory API
        config = {
          apiKey: this.envConfig.fullstory.apiKey,
          orgId: this.envConfig.fullstory.orgId,
          segmentId: this.envConfig.fullstory.segmentId,
          filters: {
            pageUrl: 'registration',
            element: 'submit'
          }
        };
        this.context = await stage.handler(this.context, config);
      } else {
        // Run other stages normally
        this.context = await stage.handler(this.context, config);
      }

      // Update context with stage completion
      this.context.meta.history.push(`${stage.id} completed`);
      this.context.meta.timestamps[`${stage.id}_completed`] = new Date().toISOString();

      const duration = (Date.now() - startTime) / 1000;
      logger.simpleSuccess(
        options.mock ? 'Mock execution completed' : 'Completed successfully', 
        duration
      );

      if (options.verbose) {
        this.printContextSummary();
      }

      return this.context;
    } catch (error) {
      const duration = (Date.now() - startTime) / 1000;
      logger.simpleError(`Failed after ${duration.toFixed(2)}s: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw error;
    }
  }

  async runStages(stageIds: string[], options: { mock?: boolean; verbose?: boolean } = {}): Promise<PipelineContext> {
    for (const stageId of stageIds) {
      await this.runStage(stageId, options);
    }
    return this.context;
  }

  getContext(): PipelineContext {
    return this.context;
  }

  listStages(): void {
    logger.info('\n📋 Available Pipeline Stages:\n');
    Object.values(STAGES).forEach(stage => {
      logger.info(`   ${stage.id}`);
      logger.info(`   ├─ Name: ${stage.name}`);
      logger.info(`   ├─ Description: ${stage.description}`);
      if (stage.dependencies?.length) {
        logger.info(`   ├─ Dependencies: ${stage.dependencies.join(', ')}`);
      }
      if (stage.requiresAuth) {
        logger.info(`   ├─ Requires Authentication: Yes`);
      }
      logger.info(`   └─`);
    });
  }

  private printContextSummary(): void {
    logger.info('\n📊 Context Summary:');
    logger.info(`   Raw Data: ${this.context.rawData.events.length} events from ${this.context.rawData.page}`);
    logger.info(`   Insights: ${this.context.insights.length} identified`);
    logger.info(`   Solution Ideas: ${this.context.solutionIdeas.length} generated`);
    logger.info(`   Components: ${this.context.components.length} found`);
    logger.info(`   Mockups: ${this.context.mockups.length} created`);
    logger.info(`   History: ${this.context.meta.history.length} events\n`);
  }
}