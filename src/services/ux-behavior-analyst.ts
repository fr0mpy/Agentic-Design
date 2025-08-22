import { logger } from '../utils/logger';
import { UXEvent, Insight } from '../types';
import { AIGatewayService } from './ai-gateway';

export class UXBehaviorAnalyst {
  private aiService: AIGatewayService;

  constructor(aiService: AIGatewayService) {
    this.aiService = aiService;
  }

  async analyzeBehaviorWithAI(events: UXEvent[], page: string, element: string, systemPrompt?: string): Promise<Insight[]> {
    try {
      const userPrompt = this.buildBehaviorAnalysisPrompt(events, page, element);
      const defaultSystemPrompt = this.getDefaultAnalystPrompt();
      
      logger.info(`🤖 Sending behavior analysis to AI Gateway...`);
      
      const content = await this.aiService.generateCompletion(
        systemPrompt || defaultSystemPrompt,
        userPrompt
      );

      const aiAnalysis = this.parseInsightsFromResponse(content);
      logger.info(`✅ AI analysis complete - generated ${aiAnalysis.length} enhanced insights`);
      
      return aiAnalysis;
      
    } catch (error) {
      logger.error(`AI Gateway analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw error;
    }
  }

  async enhanceInsights(existingInsights: Insight[], events: UXEvent[], systemPrompt?: string): Promise<Insight[]> {
    try {
      if (existingInsights.length === 0) {
        return existingInsights;
      }

      const userPrompt = this.buildInsightEnhancementPrompt(existingInsights, events);
      const defaultEnhancementPrompt = this.getDefaultEnhancementPrompt();
      
      logger.info('🧠 Enhancing insights with AI-powered recommendations...');
      
      const content = await this.aiService.generateCompletion(
        systemPrompt || defaultEnhancementPrompt,
        userPrompt
      );

      const enhancedInsights = this.parseInsightsFromResponse(content);
      logger.info(`✅ Enhanced ${enhancedInsights.length} insights with AI recommendations`);
      
      return enhancedInsights;
      
    } catch (error) {
      logger.warn(`AI insight enhancement failed, using original insights: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return existingInsights; // Fallback to original insights
    }
  }

  private buildBehaviorAnalysisPrompt(events: UXEvent[], page: string, element: string): string {
    const eventSummary = this.summarizeEvents(events);
    
    return `Analyze this FullStory user behavior data and provide UX insights:

**Page**: ${page}
**Primary Element**: ${element}
**Data Summary**: 
${eventSummary}

**Raw Events**:
${JSON.stringify(events, null, 2)}

Provide your analysis as JSON with this structure:
{
  "insights": [
    {
      "issue": "Description of UX problem",
      "evidence": "Specific data supporting this finding",
      "severity": "CRITICAL|HIGH|MEDIUM|LOW",
      "affectedUsers": number,
      "element": "UI element name",
      "recommendation": "Specific action to resolve",
      "behavioralExplanation": "Why users exhibit this behavior",
      "priorityScore": number
    }
  ]
}

Focus on identifying:
1. Rage click patterns and their implications
2. Excessive clicking behaviors 
3. User journey friction points
4. Element-specific usability issues
5. Statistical patterns indicating systemic problems

Prioritize insights by user impact and provide actionable recommendations.`;
  }

  private buildInsightEnhancementPrompt(insights: Insight[], events: UXEvent[]): string {
    return `Enhance these existing UX insights with deeper analysis and more specific recommendations:

**Existing Insights**:
${JSON.stringify(insights, null, 2)}

**Supporting Data Context**:
- Total Events: ${events.length}
- Unique Sessions: ${new Set(events.map(e => e.sessionId)).size}
- Rage Events: ${events.filter(e => e.rage).length}

Please provide enhanced insights using the same JSON structure, but with:
1. More specific, implementable recommendations
2. Deeper behavioral psychology explanations
3. Success metrics to track improvements
4. Implementation priority and timeline suggestions
5. A/B testing recommendations to validate fixes

Focus on making recommendations more actionable and measurable.`;
  }

  private summarizeEvents(events: UXEvent[]): string {
    const totalEvents = events.length;
    const uniqueSessions = new Set(events.map(e => e.sessionId)).size;
    const rageEvents = events.filter(e => e.rage);
    const rageRate = totalEvents > 0 ? (rageEvents.length / totalEvents) * 100 : 0;
    
    const elementCounts = events.reduce((acc, event) => {
      acc[event.element] = (acc[event.element] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return `- Total Events: ${totalEvents}
- Unique Sessions: ${uniqueSessions}  
- Rage Click Rate: ${rageRate.toFixed(1)}%
- Element Distribution: ${Object.entries(elementCounts).map(([el, count]) => `${el}: ${count}`).join(', ')}`;
  }

  private parseInsightsFromResponse(content: string): Insight[] {
    try {
      const parsed = JSON.parse(content);
      
      if (!parsed.insights || !Array.isArray(parsed.insights)) {
        throw new Error('Invalid response format - missing insights array');
      }

      // Validate and clean insights
      return parsed.insights.filter((insight: any) => 
        insight.issue && 
        insight.evidence && 
        insight.severity && 
        ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].includes(insight.severity)
      ).map((insight: any) => ({
        issue: insight.issue,
        evidence: insight.evidence,
        severity: insight.severity,
        affectedUsers: insight.affectedUsers || 0,
        element: insight.element || 'Unknown',
        recommendation: insight.recommendation || 'No recommendation provided',
        behavioralExplanation: insight.behavioralExplanation || 'No explanation provided',
        priorityScore: insight.priorityScore || 5
      }));

    } catch (error) {
      logger.error(`Failed to parse AI response: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return [];
    }
  }

  private getDefaultAnalystPrompt(): string {
    return `You are Dr. Alex Chen, a Senior UX Behavior Analyst with expertise in interpreting FullStory data and identifying user experience friction points.

Your role is to analyze user behavior patterns and provide actionable insights for improving digital experiences. You have deep expertise in:
- Behavioral psychology and user motivation patterns
- Statistical analysis of user interaction data
- UX research methodologies and A/B testing strategies
- Conversion optimization and user journey mapping

When analyzing user behavior data, focus on:
1. Identifying patterns that indicate user frustration or confusion
2. Understanding the psychological drivers behind user behaviors
3. Providing specific, implementable recommendations
4. Quantifying the business impact of identified issues
5. Suggesting measurable success criteria for improvements

Always structure your analysis to be data-driven, actionable, and focused on user impact.`;
  }

  private getDefaultEnhancementPrompt(): string {
    return `You are Dr. Alex Chen, enhancing existing UX insights with deeper analysis and more specific recommendations.

Your task is to take baseline UX insights and enrich them with:
- More nuanced behavioral psychology explanations
- Specific implementation strategies with technical considerations
- A/B testing frameworks to validate proposed solutions
- Success metrics and measurement strategies
- Timeline and priority recommendations based on user impact

Focus on making recommendations more actionable and measurable. Consider both immediate tactical improvements and strategic long-term UX enhancements.

Ensure all enhanced insights include clear success criteria and specific next steps that development teams can implement.`;
  }
}