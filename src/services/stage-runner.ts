import { getEnvironmentConfig } from '../config/environment';
import { STAGES, StageDefinition } from '../pipeline/stages-registry';
import { PipelineContext } from '../types';
import { logger } from '../utils/logger';

export { STAGES, StageDefinition };

/**
 * StageRunner - Pipeline Orchestration Service
 * 
 * Manages execution of pipeline stages with dependency checking, context management,
 * and flexible stage configuration through dependency injection.
 * 
 * Benefits of injected stages:
 * - Testing: Easy to inject mock stages for unit tests
 * - Flexibility: Support multiple pipeline configurations
 * - Modularity: Decoupled from specific stage definitions
 * - Customization: Different environments can use different stage sets
 */
export class StageRunner {
  private envConfig = getEnvironmentConfig();
  private context: PipelineContext;
  private stages: Record<string, StageDefinition>;

  /**
   * Initialize StageRunner with configurable stages and context
   * 
   * @param stages - Stage definitions to use (defaults to standard STAGES registry)
   * @param initialContext - Optional initial pipeline context
   * 
   * @example
   * // Standard usage
   * const runner = new StageRunner();
   * 
   * @example
   * // Testing with mock stages
   * const mockStages = { 'test-stage': { ... } };
   * const runner = new StageRunner(mockStages);
   * 
   * @example
   * // Custom pipeline configuration
   * const customStages = { ...STAGES, 'custom-stage': { ... } };
   * const runner = new StageRunner(customStages);
   */
  constructor(
    stages: Record<string, StageDefinition> = STAGES,
    initialContext?: Partial<PipelineContext>
  ) {
    this.stages = stages;
    this.context = {
      rawData: { page: 'Test page', element: 'Test element', events: [] },
      insights: [],
      solutionIdeas: [],
      components: [],
      mockups: [],
      // Initialize required pipeline properties
      designVariants: [],
      prototypes: [],
      validationResults: [],
      decisions: [],
      recommendationScore: 0,
      meta: {
        history: ['Stage runner initialized'],
        timestamps: { initialized: new Date().toISOString() }
      },
      ...initialContext
    };
  }

  async runStage(stageId: string, options: { mock?: boolean; verbose?: boolean } = {}): Promise<PipelineContext> {
    const stage = this.stages[stageId];
    if (!stage) {
      throw new Error(`Unknown stage: ${stageId}. Available stages: ${Object.keys(this.stages).join(', ')}`);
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

    // Use enhanced stage logging with beautiful ASCII art
    const description = options.mock ? `${stage.description} [MOCK MODE]` : stage.description;
    logger.stageStart(stage.name, description);
    
    const startTime = Date.now();

    try {
      // All stages receive the environment configuration and execution options
      // Individual stages handle their own mock vs real logic
      this.context = await stage.handler(this.context, this.envConfig, options);

      // Update context with stage completion
      this.context.meta.history.push(`${stage.id} completed`);
      this.context.meta.timestamps[`${stage.id}_completed`] = new Date().toISOString();

      const duration = (Date.now() - startTime) / 1000;
      logger.stageSuccess(
        options.mock ? 'Mock execution completed' : 'Stage completed successfully',
        duration
      );

      if (options.verbose) {
        this.printContextSummary();
      }

      return this.context;
    } catch (error) {
      const duration = (Date.now() - startTime) / 1000;
      logger.stageError(`Stage failed: ${error instanceof Error ? error.message : 'Unknown error'}`, duration);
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
    const stages = Object.values(this.stages);

    logger.info(`\n📋 Available Pipeline Stages:\n`);

    stages.forEach(stage => {
      const parallelIndicator = stage.parallel ? '⚡' : '🔧';
      logger.info(`   ${parallelIndicator} ${stage.id}`);
      logger.info(`   ├─ Name: ${stage.name}`);
      logger.info(`   ├─ Description: ${stage.description}`);
      if (stage.dependencies?.length) {
        logger.info(`   ├─ Dependencies: ${stage.dependencies.join(', ')}`);
      }
      if (stage.requiresAuth) {
        logger.info(`   ├─ Requires Authentication: Yes`);
      }
      if (stage.parallel) {
        logger.info(`   ├─ Execution: Can run in parallel`);
      }
      logger.info(`   └─`);
    });

    logger.info(`\n📊 Summary: ${stages.length} total stages`);
  }

  getAllStages(): string[] {
    return Object.keys(this.stages);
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
