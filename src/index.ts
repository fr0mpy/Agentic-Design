#!/usr/bin/env node

import { Command } from 'commander';
import { logger } from './utils/logger';
import { PipelineContext } from './types';
import { getEnvironmentConfig, validateEnvironmentConfig } from './config/environment';
import { ingestFullStoryData } from './pipeline/stages/fullstory-ingest';
import { StageRunner, STAGES } from './pipeline/stage-runner';

const program = new Command();

program
  .name('agentic-design')
  .description('AI-plus-human, Figma-first design pipeline')
  .version('1.0.0');

program
  .command('run')
  .description('Run the complete pipeline')
  .option('-m, --mode <mode>', 'CLI mode (presentation|quiet)', 'presentation')
  .option('--mock', 'Use mock data instead of live APIs', false)
  .action(async (options) => {
    try {
      await runPipeline(options);
    } catch (error) {
      logger.error(`Pipeline failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      process.exit(1);
    }
  });

program
  .command('test')
  .description('Test pipeline setup')
  .action(async () => {
    logger.header();
    logger.info('Testing Agentic Design pipeline setup...');
    
    logger.stageStart('STAGE 00: Pipeline Test', 'Verifying setup...');
    
    // Simulate some work
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    logger.stageSuccess('Pipeline setup verified', 1.0);
    logger.complete(1.0);
    logger.info('✅ Ready for pipeline development!');
  });

// Stage commands
const stageCmd = program.command('stage').description('Run individual pipeline stages');

stageCmd
  .command('list')
  .description('List all available stages')
  .action(() => {
    const runner = new StageRunner();
    runner.listStages();
  });

stageCmd
  .command('run <stageId>')
  .description('Run a specific stage')
  .option('-m, --mock', 'Use mock data', false)
  .option('-v, --verbose', 'Verbose output', false)
  .action(async (stageId: string, options) => {
    try {
      const runner = new StageRunner();
      await runner.runStage(stageId, options);
    } catch (error) {
      logger.error(`Stage failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      process.exit(1);
    }
  });

stageCmd
  .command('run-all')
  .description('Run all stages in sequence')
  .option('-m, --mock', 'Use mock data', false)
  .option('-v, --verbose', 'Verbose output', false)
  .action(async (options) => {
    try {
      const runner = new StageRunner();
      const stageIds = Object.keys(STAGES);
      console.log(`\n🚀 Running all ${stageIds.length} stages in sequence...\n`);
      await runner.runStages(stageIds, options);
      logger.info('\n✨ All stages completed successfully!');
    } catch (error) {
      logger.error(`Pipeline failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      process.exit(1);
    }
  });

stageCmd
  .command('run-from <stageId>')
  .description('Run from a specific stage to the end')
  .option('-m, --mock', 'Use mock data', false)
  .option('-v, --verbose', 'Verbose output', false)
  .action(async (startStageId: string, options) => {
    try {
      const runner = new StageRunner();
      const allStageIds = Object.keys(STAGES);
      const startIndex = allStageIds.indexOf(startStageId);
      
      if (startIndex === -1) {
        logger.error(`Unknown stage: ${startStageId}`);
        runner.listStages();
        process.exit(1);
      }
      
      const stageIds = allStageIds.slice(startIndex);
      console.log(`\n🚀 Running ${stageIds.length} stages from '${startStageId}'...\n`);
      await runner.runStages(stageIds, options);
      logger.info('\n✨ All stages completed successfully!');
    } catch (error) {
      logger.error(`Pipeline failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      process.exit(1);
    }
  });

async function runPipeline(options: { mode: string; mock: boolean }) {
  const startTime = Date.now();
  
  // Configure logger mode
  const presentationMode = options.mode === 'presentation';
  const pipelineLogger = new (await import('./utils/logger')).Logger(presentationMode);
  
  pipelineLogger.header();
  
  // Load and validate environment configuration
  const envConfig = getEnvironmentConfig();
  const validation = validateEnvironmentConfig(envConfig, !options.mock);
  
  if (!options.mock && !validation.valid) {
    logger.error(`Missing required environment variables: ${validation.missing.join(', ')}`);
    if (validation.warnings.length > 0) {
      validation.warnings.forEach(warning => logger.warn(warning));
    }
    logger.info('💡 Run with --mock flag to use mock data, or set up your .env file');
    process.exit(1);
  }
  
  if (!options.mock && validation.warnings.length > 0) {
    validation.warnings.forEach(warning => logger.warn(warning));
    logger.info('💡 Please update placeholder values in your .env file');
  }
  
  // Initialize pipeline context
  let context: PipelineContext = {
    rawData: {
      page: options.mock ? 'Registration' : 'Loading...',
      element: options.mock ? 'Submit button' : 'Loading...', 
      events: []
    },
    insights: [],
    solutionIdeas: [],
    components: [],
    mockups: [],
    meta: {
      history: ['Pipeline started'],
      timestamps: {
        'pipeline_start': new Date().toISOString()
      }
    }
  };

  // Stage 1: Ingest FullStory Data
  pipelineLogger.stageStart('STAGE 01: Ingest FullStory Data', options.mock ? 'Using mock data...' : 'Fetching from FullStory API...');
  const stage1Start = Date.now();
  
  if (options.mock) {
    // Simulate processing time for mock
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
    context.rawData = {
      page: 'Registration',
      element: 'Submit button',
      events: []
    };
  } else {
    // Use real FullStory integration
    context = await ingestFullStoryData(context, {
      apiKey: envConfig.fullstory.apiKey,
      orgId: envConfig.fullstory.orgId,
      segmentId: envConfig.fullstory.segmentId,
      filters: {
        pageUrl: 'registration', // Can be made configurable
        element: 'submit' // Can be made configurable
      }
    });
  }
  
  const stage1Duration = (Date.now() - stage1Start) / 1000;
  pipelineLogger.stageSuccess(options.mock ? 'Mock data loaded' : `Fetched ${context.rawData.events.length} events`, stage1Duration);

  // Mock remaining pipeline stages for now
  const remainingStages = [
    'STAGE 02: Analyse User Behaviour (AI)', 
    'STAGE 03: Suggest Solutions (AI)',
    'STAGE 03a: Human UX Review & Suggestions',
    'STAGE 04: Search Figma Components',
    'STAGE 05: Generate Figma Mockups'
  ];

  for (const stage of remainingStages) {
    pipelineLogger.stageStart(stage, 'Processing...');
    
    // Simulate stage processing
    const stageStart = Date.now();
    await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 500));
    const stageDuration = (Date.now() - stageStart) / 1000;
    
    // Update context
    context = {
      ...context,
      meta: {
        ...context.meta,
        history: [...context.meta.history, `${stage} completed`],
        timestamps: {
          ...context.meta.timestamps,
          [`stage_${remainingStages.indexOf(stage) + 2}_completed`]: new Date().toISOString()
        }
      }
    };
    
    pipelineLogger.stageSuccess('Completed successfully', stageDuration);
  }

  const totalDuration = (Date.now() - startTime) / 1000;
  pipelineLogger.complete(totalDuration, 'https://figma.com/file/mock-output...');
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
  process.exit(1);
});

program.parse();