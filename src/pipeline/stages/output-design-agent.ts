import { FigmaService } from '../../services/figma';
import { DesignVariant, EnvironmentConfig, Mockup, PipelineContext, Prototype, StageFunction } from '../../types';
import { logger } from '../../utils/logger';

/**
 * Output Design Agent Report Stage
 *
 * Prototype Report that builds interactive frames in Figma based on Design Agent's
 * recommendations. Focuses on top homepage layout + scrollable quick links area,
 * injecting components from 2-1 - Home (Native) library.
 *
 * Report Process:
 * - Build interactive Figma frames from Design Agent's JSON
 * - Create three themed variants:
 *   a. Seasonal Sports (e.g. "Premier League", "Six Nations")
 *   b. Trending Now (live matches + odds boosts)
 *   c. Visual Tiles (promo-based with dynamic colours)
 * - Inject design system components (buttons, nav, tiles)
 * - Prepare prototypes for Maze testing
 *
 * Report Output:
 * - Three functional prototype variants
 * - Component integration recommendations
 * - Usability improvement suggestions
 * - Ready-to-test Maze URLs
 */
export const runOutputDesignAgent: StageFunction = async (context: PipelineContext, config?: EnvironmentConfig, _options?: any): Promise<PipelineContext> => {
  const startTime = Date.now();

  try {
    logger.info('🛠️  Creating design prototypes from solutions...');

    const solutions = context.solutionIdeas;
    const components = context.components;

    if (solutions.length === 0) {
      logger.warn('No design solutions available for prototyping. Using fallback approach.');
      return generateFallbackPrototypes(context);
    }

    logger.info(`Creating prototypes for ${solutions.length} design solutions using ${components.length} components`);

    let designVariants: DesignVariant[] = [];
    let prototypes: Prototype[] = [];
    let mockups: Mockup[] = [];

    // Create prototypes using Figma if configured
    if (config?.figma?.accessToken && config.figma.fileKey) {
      logger.info('🎨 Using Figma service for prototype creation...');

      const figmaService = new FigmaService({
        accessToken: config.figma.accessToken,
        fileKey: config.figma.fileKey,
        templateFrameId: config.figma.templateFrameId
      });

      try {
        const result = await createFigmaPrototypes(figmaService, solutions, components);
        designVariants = result.variants;
        prototypes = result.prototypes;
        mockups = result.mockups;

        logger.info(`✅ Created ${prototypes.length} Figma prototypes with ${designVariants.length} variants`);
      } catch (figmaError) {
        logger.warn(`Figma prototype creation failed: ${figmaError instanceof Error ? figmaError.message : 'Unknown error'}`);
        const mockResult = await createMockPrototypes(solutions, components);
        designVariants = mockResult.variants;
        prototypes = mockResult.prototypes;
        mockups = mockResult.mockups;
      }
    } else {
      logger.info('🔧 Creating mock prototypes (no Figma access configured)');
      const mockResult = await createMockPrototypes(solutions, components);
      designVariants = mockResult.variants;
      prototypes = mockResult.prototypes;
      mockups = mockResult.mockups;
    }

    const duration = (Date.now() - startTime) / 1000;
    logger.info(`✅ Created ${prototypes.length} prototypes with ${designVariants.length} variants in ${duration.toFixed(2)}s`);

    // Log prototype summary
    const themes = [...new Set(designVariants.map(v => v.theme))];
    logger.info(`🎨 Themes: ${themes.join(', ')}`);
    logger.info(`📱 Mockups: ${mockups.length} created`);

    return {
      ...context,
      designVariants,
      prototypes,
      mockups: [...(context.mockups || []), ...mockups],
      meta: {
        ...context.meta,
        history: [...context.meta.history, `Created ${prototypes.length} prototypes with ${designVariants.length} variants`],
        timestamps: {
          ...context.meta.timestamps,
          prototype_creation_completed: new Date().toISOString()
        }
      }
    };

  } catch (error) {
    logger.error(`Prototype creation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    throw error;
  }
};

async function createFigmaPrototypes(figmaService: FigmaService, solutions: any[], components: any[]) {
  logger.info('🎨 Creating Figma prototypes...');

  // Generate design variants for different themes
  const themes: Array<'seasonal' | 'trending' | 'visual'> = ['seasonal', 'trending', 'visual'];
  const allVariants: DesignVariant[] = [];

  for (const theme of themes) {
    const variants = await figmaService.generateVariants(components, theme);
    allVariants.push(...variants);
  }

  // Create prototype with all variants
  const prototype = await figmaService.createPrototype(allVariants);

  // Generate mockups for each variant
  const mockups: Mockup[] = allVariants.map(variant => ({
    solution: solutions.find(s => s.componentType === variant.components[0]?.componentType)?.solution || 'Design improvement',
    frameId: variant.figmaFrameId || '',
    url: `${prototype.figmaUrl}?node-id=${variant.figmaFrameId}`,
    author: 'Figma Service'
  }));

  return {
    variants: allVariants,
    prototypes: [prototype],
    mockups
  };
}

async function createMockPrototypes(solutions: any[], components: any[]) {
  logger.info('🔧 Creating mock prototypes...');

  // Simulate prototype creation delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Generate mock design variants
  const variants: DesignVariant[] = [
    {
      variantId: `variant_seasonal_${Date.now()}`,
      name: 'Seasonal Sports Focus',
      description: 'Design variant emphasizing current sports season with themed navigation and seasonal promotions',
      components: components.slice(0, 3),
      theme: 'seasonal',
      confidence: 0.85,
      figmaFrameId: `frame_seasonal_${Date.now()}`
    },
    {
      variantId: `variant_trending_${Date.now()}`,
      name: 'Live Events Priority',
      description: 'Design variant highlighting live matches, real-time odds, and trending bets',
      components: components.slice(0, 3),
      theme: 'trending',
      confidence: 0.90,
      figmaFrameId: `frame_trending_${Date.now()}`
    },
    {
      variantId: `variant_visual_${Date.now()}`,
      name: 'Enhanced Visual Hierarchy',
      description: 'Design variant with improved contrast, spacing, and interactive feedback',
      components: components.slice(0, 3),
      theme: 'visual',
      confidence: 0.88,
      figmaFrameId: `frame_visual_${Date.now()}`
    }
  ];

  // Create mock prototype
  const prototype: Prototype = {
    prototypeId: `proto_mock_${Date.now()}`,
    name: `UX Prototype - ${new Date().toISOString().split('T')[0]}`,
    description: `Interactive prototype with ${variants.length} design variants based on UX behavior analysis`,
    figmaUrl: 'https://figma.com/proto/mock-prototype-url',
    variants,
    testingUrl: 'https://maze.co/test/mock-prototype-test'
  };

  // Generate mock mockups
  const mockups: Mockup[] = variants.map((variant, index) => ({
    solution: solutions[index]?.solution || `Design solution ${index + 1}`,
    frameId: variant.figmaFrameId || '',
    url: `${prototype.figmaUrl}?variant=${variant.variantId}`,
    author: 'Mock Prototype Service'
  }));

  logger.info(`✅ Generated mock prototype with ${variants.length} variants`);

  return {
    variants,
    prototypes: [prototype],
    mockups
  };
}

function generateFallbackPrototypes(context: PipelineContext): PipelineContext {
  logger.info('🔄 Generating fallback prototypes...');

  const fallbackVariant: DesignVariant = {
    variantId: `fallback_variant_${Date.now()}`,
    name: 'Basic UX Improvements',
    description: 'Simple design improvements based on common UX patterns',
    components: [],
    theme: 'custom',
    confidence: 0.70,
    figmaFrameId: `fallback_frame_${Date.now()}`
  };

  const fallbackPrototype: Prototype = {
    prototypeId: `fallback_proto_${Date.now()}`,
    name: 'Fallback UX Prototype',
    description: 'Basic prototype with common UX improvements',
    figmaUrl: 'https://figma.com/proto/fallback-prototype',
    variants: [fallbackVariant]
  };

  const fallbackMockup: Mockup = {
    solution: 'Basic UX improvements for better user experience',
    frameId: fallbackVariant.figmaFrameId || '',
    url: fallbackPrototype.figmaUrl,
    author: 'Fallback System'
  };

  return {
    ...context,
    designVariants: [fallbackVariant],
    prototypes: [fallbackPrototype],
    mockups: [...(context.mockups || []), fallbackMockup],
    meta: {
      ...context.meta,
      history: [...context.meta.history, 'Generated fallback prototypes'],
      timestamps: {
        ...context.meta.timestamps,
        prototype_creation_completed: new Date().toISOString()
      }
    }
  };
}

// Helper function to determine optimal variant count based on solution complexity
// function getOptimalVariantCount(solutions: any[]): number {
//   const complexityScore = solutions.length + (solutions.filter(s => s.priority === 'critical').length * 2);

//   if (complexityScore > 10) return 4;
//   if (complexityScore > 5) return 3;
//   return 2;
// }

// Helper function to assign solutions to themes based on their nature
// function assignSolutionsToThemes(solutions: any[]): Record<string, any[]> {
//   const themeAssignments: Record<string, any[]> = {
//     seasonal: [],
//     trending: [],
//     visual: []
//   };

//   solutions.forEach(solution => {
//     const solutionText = solution.solution.toLowerCase();

//     if (solutionText.includes('theme') || solutionText.includes('seasonal') || solutionText.includes('holiday')) {
//       themeAssignments.seasonal.push(solution);
//     } else if (solutionText.includes('live') || solutionText.includes('real-time') || solutionText.includes('trending')) {
//       themeAssignments.trending.push(solution);
//     } else {
//       themeAssignments.visual.push(solution);
//     }
//   });

//   return themeAssignments;
// }
