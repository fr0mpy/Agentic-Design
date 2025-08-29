import { AIGatewayService } from '../../services/ai-gateway';
import { FigmaService } from '../../services/figma';
import { EnvironmentConfig, FigmaComponent, PipelineContext, SolutionIdea, StageFunction } from '../../types';
import { logger } from '../../utils/logger';

/**
 * Design Agent Report Stage
 *
 * Design System Interpretation Report that receives UX issue summary from Insight Agent
 * and uses Bally's Native Design System (2-1 - Home (Native) Figma library) to create
 * solutions. Focuses on Quick Links component and Featured Matches module improvements.
 *
 * Report Process:
 * - Analyze UX issues from Insight Agent
 * - Access Figma design system components
 * - Test design ideas using component library
 * - Generate themed variations (seasonal, promotional)
 * - Provide specific implementation recommendations
 *
 * Report Output:
 * - Component analysis and recommendations
 * - Design system interpretation
 * - Tested design solutions with rationale
 * - Next steps for prototype creation
 */
export const runDesignAgent: StageFunction = async (context: PipelineContext, config?: EnvironmentConfig, _options?: any): Promise<PipelineContext> => {
  const startTime = Date.now();

  try {
    logger.info('🎨 Generating design solutions based on UX insights...');

    const insights = context.insights;
    const page = context.rawData.page;

    if (insights.length === 0) {
      logger.warn('No insights available for design generation. Using fallback approach.');
      return generateFallbackDesigns(context);
    }

    logger.info(`Processing ${insights.length} insights for design solution generation`);

    let solutionIdeas: SolutionIdea[] = [];
    let components: FigmaComponent[] = [];

    // Generate AI-powered solutions if configured
    if (config?.ai?.apiKey && config.ai.baseUrl) {
      logger.info('🤖 Using AI Gateway for intelligent design solution generation...');

      const aiService = new AIGatewayService({
        apiKey: config.ai.apiKey,
        baseUrl: config.ai.baseUrl,
        model: config.ai.model || 'eit_claudesonnet4'
      });

      try {
        solutionIdeas = await generateAISolutions(aiService, insights, page);
        logger.info(`✅ Generated ${solutionIdeas.length} AI-powered design solutions`);
      } catch (aiError) {
        logger.warn(`AI solution generation failed, using baseline approach: ${aiError instanceof Error ? aiError.message : 'Unknown error'}`);
        solutionIdeas = await generateBaselineSolutions(insights, page);
      }
    } else {
      logger.info('🔍 Using baseline design solution generation...');
      solutionIdeas = await generateBaselineSolutions(insights, page);
    }

    // Search for relevant Figma components if configured
    if (config?.figma?.accessToken && config.figma.fileKey) {
      logger.info('🔍 Searching Figma design system for relevant components...');

      const figmaService = new FigmaService({
        accessToken: config.figma.accessToken,
        fileKey: config.figma.fileKey,
        templateFrameId: config.figma.templateFrameId
      });

      try {
        components = await searchRelevantComponents(figmaService, solutionIdeas, insights);
        logger.info(`✅ Found ${components.length} relevant Figma components`);
      } catch (figmaError) {
        logger.warn(`Figma component search failed: ${figmaError instanceof Error ? figmaError.message : 'Unknown error'}`);
        components = generateMockComponents(solutionIdeas);
      }
    } else {
      logger.info('🔧 Using mock Figma components (no Figma access configured)');
      components = generateMockComponents(solutionIdeas);
    }

    const duration = (Date.now() - startTime) / 1000;
    logger.info(`✅ Generated ${solutionIdeas.length} design solutions with ${components.length} components in ${duration.toFixed(2)}s`);

    // Log solution summary
    const aiSolutions = solutionIdeas.filter(s => s.source === 'AI').length;
    const humanSolutions = solutionIdeas.filter(s => s.source === 'Human').length;

    if (aiSolutions > 0) {
      logger.info(`🤖 AI Solutions: ${aiSolutions}`);
    }
    if (humanSolutions > 0) {
      logger.info(`👤 Human Solutions: ${humanSolutions}`);
    }

    return {
      ...context,
      solutionIdeas,
      components,
      meta: {
        ...context.meta,
        history: [...context.meta.history, `Generated ${solutionIdeas.length} design solutions`],
        timestamps: {
          ...context.meta.timestamps,
          design_generation_completed: new Date().toISOString()
        }
      }
    };

  } catch (error) {
    logger.error(`Design generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    throw error;
  }
};

async function generateAISolutions(aiService: AIGatewayService, insights: any[], page: string): Promise<SolutionIdea[]> {
  const systemPrompt = `You are a UX designer specializing in conversion optimization and user experience improvements.
Your task is to analyze UX insights and generate specific, actionable design solutions.

Focus on:
- Immediate usability improvements
- Conversion rate optimization
- User friction reduction
- Clear visual hierarchy
- Interactive feedback enhancement

Format your response as a JSON array of solutions with this structure:
[
  {
    "solution": "Specific design solution description",
    "componentType": "button|form|navigation|modal|card|layout",
    "priority": "critical|high|medium|low",
    "reasoning": "Why this solution addresses the UX issue"
  }
]`;

  const userPrompt = `Page: ${page}

UX Insights to Address:
${insights.map((insight, i) => `${i + 1}. ${insight.issue} - ${insight.evidence}`).join('\n')}

Generate 3-5 specific design solutions that directly address these UX issues. Focus on practical, implementable changes.`;

  try {
    const response = await aiService.generateCompletion(systemPrompt, userPrompt, {
      temperature: 0.3,
      maxTokens: 1500
    });

    // Parse AI response
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const aiSolutions = JSON.parse(jsonMatch[0]);
      return aiSolutions.map((sol: any) => ({
        solution: sol.solution,
        componentType: sol.componentType || 'component',
        source: 'AI' as const,
        author: 'AI Designer',
        priority: sol.priority,
        reasoning: sol.reasoning
      }));
    }
  } catch (error) {
    logger.warn(`Failed to parse AI solutions: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  return [];
}

async function generateBaselineSolutions(insights: any[], _page: string): Promise<SolutionIdea[]> {
  logger.info('🔧 Generating baseline design solutions based on UX patterns...');

  const solutions: SolutionIdea[] = [];

  // Generate solutions based on common UX issues
  insights.forEach(insight => {
    const issue = insight.issue?.toLowerCase() || '';
    const element = insight.element?.toLowerCase() || '';

    if (issue.includes('rage click') || issue.includes('multiple clicks')) {
      solutions.push({
        solution: 'Add loading states and visual feedback to buttons and interactive elements',
        componentType: 'button',
        source: 'Human',
        author: 'UX Pattern Library',
        priority: 'critical',
        reasoning: 'Prevents user frustration from unclear interaction states'
      });

      solutions.push({
        solution: 'Implement button disable state after first click to prevent multiple submissions',
        componentType: 'button',
        source: 'Human',
        author: 'UX Pattern Library',
        priority: 'high',
        reasoning: 'Eliminates accidental multiple submissions'
      });
    }

    if (issue.includes('form') || element.includes('submit')) {
      solutions.push({
        solution: 'Add real-time form validation with clear error messaging',
        componentType: 'form',
        source: 'Human',
        author: 'UX Pattern Library',
        priority: 'high',
        reasoning: 'Reduces form submission errors and user confusion'
      });
    }

    if (issue.includes('navigation') || issue.includes('unclear')) {
      solutions.push({
        solution: 'Improve visual hierarchy with better contrast and spacing',
        componentType: 'navigation',
        source: 'Human',
        author: 'UX Pattern Library',
        priority: 'medium',
        reasoning: 'Enhances discoverability and user orientation'
      });
    }
  });

  // Add general improvements if no specific solutions found
  if (solutions.length === 0) {
    solutions.push(
      {
        solution: 'Enhance button visual feedback with hover and active states',
        componentType: 'button',
        source: 'Human',
        author: 'UX Pattern Library',
        priority: 'medium',
        reasoning: 'Improves overall interaction clarity'
      },
      {
        solution: 'Add progress indicators for multi-step processes',
        componentType: 'layout',
        source: 'Human',
        author: 'UX Pattern Library',
        priority: 'medium',
        reasoning: 'Helps users understand their progress and reduces abandonment'
      }
    );
  }

  return solutions.slice(0, 5); // Limit to 5 solutions
}

async function searchRelevantComponents(figmaService: FigmaService, solutions: SolutionIdea[], _insights: any[]): Promise<FigmaComponent[]> {
  const componentTypes = [...new Set(solutions.map(s => s.componentType))];
  const allComponents: FigmaComponent[] = [];

  for (const componentType of componentTypes) {
    try {
      const components = await figmaService.getComponentsByType(componentType);
      allComponents.push(...components);
    } catch (error) {
      logger.warn(`Failed to search for ${componentType} components: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  return allComponents;
}

function generateMockComponents(solutions: SolutionIdea[]): FigmaComponent[] {
  const componentTypes = [...new Set(solutions.map(s => s.componentType))];

  return componentTypes.map(type => ({
    componentType: type,
    componentId: `mock_${type}_${Date.now()}`,
    key: `mock-key-${type}`,
    name: `${type.charAt(0).toUpperCase() + type.slice(1)} Component`
  }));
}

function generateFallbackDesigns(context: PipelineContext): PipelineContext {
  logger.info('🔄 Generating fallback design solutions...');

  const fallbackSolutions: SolutionIdea[] = [
    {
      solution: 'Improve button feedback with loading states and visual confirmation',
      componentType: 'button',
      source: 'Human',
      author: 'Fallback Pattern',
      priority: 'high',
      reasoning: 'Common UX improvement for better user feedback'
    },
    {
      solution: 'Enhance form validation with real-time feedback',
      componentType: 'form',
      source: 'Human',
      author: 'Fallback Pattern',
      priority: 'medium',
      reasoning: 'Reduces form completion errors'
    }
  ];

  const fallbackComponents: FigmaComponent[] = [
    {
      componentType: 'button',
      componentId: 'fallback_button_001',
      key: 'fallback-button',
      name: 'Enhanced Button Component'
    },
    {
      componentType: 'form',
      componentId: 'fallback_form_001',
      key: 'fallback-form',
      name: 'Validated Form Component'
    }
  ];

  return {
    ...context,
    solutionIdeas: fallbackSolutions,
    components: fallbackComponents,
    meta: {
      ...context.meta,
      history: [...context.meta.history, 'Generated fallback design solutions'],
      timestamps: {
        ...context.meta.timestamps,
        design_generation_completed: new Date().toISOString()
      }
    }
  };
}

// Extend SolutionIdea interface to include additional fields
declare module '../../types' {
  interface SolutionIdea {
    priority?: 'critical' | 'high' | 'medium' | 'low';
    reasoning?: string;
  }
}
