#!/usr/bin/env node

/**
 * Agentic Design CLI - Main Entry Point
 * 
 * AI-plus-human, Figma-first design pipeline that transforms UX analytics
 * into actionable design mockups through automated agent workflows.
 * 
 * Architecture Overview:
 * ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
 * │   FullStory     │────│   AI Analysis   │────│     Figma       │
 * │   Analytics     │    │   & Insights    │    │   Prototypes    │
 * └─────────────────┘    └──────────────────┘    └─────────────────┘
 * 
 * Pipeline Stages:
 * 1. UXR Insight Agent      - Extract FullStory behavioral data
 * 2. UXR Insight Analysis   - AI-powered friction point analysis  
 * 3. Design Agent           - Generate solutions using design system
 * 4. Output Design Agent    - Create Figma prototypes & variants
 * 5. UXR Survey Agent       - Validate designs via Maze testing
 * 6. UXR Decision Agent     - Final recommendations & scoring
 * 
 * Usage Examples:
 * - npm run dev                          # Run full pipeline (mock mode)
 * - npm run dev -- --mode quiet         # Run without presentation mode
 * - npm run dev stage list              # List all available stages
 * - npm run dev stage run design-agent  # Run single stage
 * - npm run dev stage run-all --mock    # Run all stages with mock data
 * 
 * Environment Setup:
 * Required: FULLSTORY_API_KEY, FULLSTORY_ORG_ID, AI_GATEWAY_API_KEY, FIGMA_ACCESS_TOKEN
 * Optional: FULLSTORY_SEGMENT_ID, AI_GATEWAY_BASE_URL, FIGMA_FILE_KEY
 */

import { Command } from 'commander';
import { getEnvironmentConfig, validateEnvironmentConfig } from './config/environment';
import { StageRunner } from './services/stage-runner';
import { logger } from './utils/logger';

const program = new Command();

program
  .name('agentic-design')
  .description('AI-plus-human, Figma-first design pipeline')
  .version('1.0.0');

// Main pipeline execution command
program
  .command('run')
  .description('Run the complete Agentic Design pipeline from FullStory data to Figma prototypes')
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

// Pipeline setup test command
program
  .command('test')
  .description('Test pipeline setup and verify environment configuration')
  .action(async () => {
    logger.header();
    logger.info('Testing Agentic Design pipeline setup...');
    
    logger.stageStart('STAGE 00: Pipeline Test', 'Verifying setup...');
    
    // Test environment configuration
    const envConfig = getEnvironmentConfig();
    const validation = validateEnvironmentConfig(envConfig, false);
    
    if (validation.warnings.length > 0) {
      validation.warnings.forEach(warning => logger.warn(warning));
    }
    
    // Test stage registry
    const runner = new StageRunner();
    const stages = runner.getAllStages();
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    logger.stageSuccess(`Pipeline setup verified - ${stages.length} stages available`, 1.0);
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
      const stageIds = runner.getAllStages();
      
      console.log(`\n🚀 Running pipeline with ${stageIds.length} stages...\n`);
      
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
      const allStageIds = runner.getAllStages();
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

/**
 * Execute the complete Agentic Design pipeline
 * Uses StageRunner for consistent execution across all commands
 */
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

  // Execute pipeline using StageRunner architecture
  const runner = new StageRunner();
  const allStageIds = runner.getAllStages();
  
  console.log(`\n🚀 Running Agentic Design Pipeline with ${allStageIds.length} stages...\n`);
  
  try {
    // Run all stages with presentation-mode logging
    await runner.runStages(allStageIds, { mock: options.mock, verbose: false });
    
    const totalDuration = (Date.now() - startTime) / 1000;
    const finalContext = runner.getContext();
    
    // Generate output URL based on final context
    let outputUrl = 'Pipeline completed successfully';
    if (finalContext.prototypes.length > 0) {
      outputUrl = finalContext.prototypes[0].figmaUrl;
    }
    
    pipelineLogger.complete(totalDuration, outputUrl);
    
  } catch (error) {
    const totalDuration = (Date.now() - startTime) / 1000;
    pipelineLogger.stageError(`Pipeline failed: ${error instanceof Error ? error.message : 'Unknown error'}`, totalDuration);
    throw error;
  }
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