import dotenv from 'dotenv';
import { BallysAIModel, EnvironmentConfig } from '../types';

// Load environment variables
dotenv.config();

export function getEnvironmentConfig(): EnvironmentConfig {
  const config: EnvironmentConfig = {
    fullstory: {
      apiKey: process.env.FULLSTORY_API_KEY || '',
      orgId: process.env.FULLSTORY_ORG_ID || '',
      ...(process.env.FULLSTORY_SEGMENT_ID && { segmentId: process.env.FULLSTORY_SEGMENT_ID })
    },
    ai: {
      provider: process.env.AI_PROVIDER || 'ballys-gateway',
      apiKey: process.env.AI_API_KEY || process.env.OPENAI_API_KEY || '',
      baseUrl: process.env.AI_BASE_URL || 'https://genaigateway.ballys.tech',
      model: process.env.AI_MODEL as BallysAIModel || 'eit_claudesonnet4' // Default to GPT 4.1 Nano for better compatibility
    },
    figma: {
      accessToken: process.env.FIGMA_ACCESS_TOKEN || '',
      fileKey: process.env.FIGMA_FILE_KEY || '',
      templateFrameId: process.env.FIGMA_TEMPLATE_FRAME_ID || ''
    },
    development: {
      nodeEnv: process.env.NODE_ENV || 'development',
      logLevel: process.env.LOG_LEVEL || 'info',
      cliMode: process.env.CLI_MODE || 'presentation'
    }
  };

  return config;
}

export function validateEnvironmentConfig(config: EnvironmentConfig, requireAll: boolean = false): { valid: boolean; missing: string[]; warnings: string[] } {
  const missing: string[] = [];
  const warnings: string[] = [];

  // Check FullStory configuration
  if (!config.fullstory.apiKey) {
    missing.push('FULLSTORY_API_KEY');
  }
  if (!config.fullstory.orgId || config.fullstory.orgId === 'your_organization_id') {
    if (config.fullstory.orgId === 'your_organization_id') {
      warnings.push('FULLSTORY_ORG_ID is still set to placeholder value');
    } else {
      missing.push('FULLSTORY_ORG_ID');
    }
  }

  // Check AI configuration only if requireAll is true
  if (requireAll) {
    if (!config.ai.apiKey) missing.push('AI_API_KEY or OPENAI_API_KEY');

    // Check Figma configuration
    if (!config.figma.accessToken || config.figma.accessToken === 'your_figma_personal_access_token') {
      if (config.figma.accessToken === 'your_figma_personal_access_token') {
        warnings.push('FIGMA_ACCESS_TOKEN is still set to placeholder value');
      } else {
        missing.push('FIGMA_ACCESS_TOKEN');
      }
    }
    if (!config.figma.fileKey || config.figma.fileKey === 'your_figma_file_key') {
      if (config.figma.fileKey === 'your_figma_file_key') {
        warnings.push('FIGMA_FILE_KEY is still set to placeholder value');
      } else {
        missing.push('FIGMA_FILE_KEY');
      }
    }
  }

  return {
    valid: missing.length === 0,
    missing,
    warnings
  };
}
