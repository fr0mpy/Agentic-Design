import { PipelineContext, Insight, StageFunction, UXEvent, EnvironmentConfig } from '../../types';
import { logger } from '../../utils/logger';
import { AIGatewayService } from '../../services/ai-gateway';

export const runUxrInsightAnalysis: StageFunction = async (context: PipelineContext, config?: EnvironmentConfig, _options?: any): Promise<PipelineContext> => {
  const startTime = Date.now();
  
  try {
    logger.info('🔬 Analyzing user behavior patterns with UX Behavior Analyst...');
    
    // Get the FullStory data
    const events = context.rawData.events;
    const page = context.rawData.page;
    const element = context.rawData.element;
    
    if (events.length === 0) {
      logger.warn('No FullStory events to analyze. Using fallback analysis.');
      return generateFallbackInsights(context);
    }
    
    logger.info(`Processing ${events.length} events from ${events.length > 0 ? new Set(events.map(e => e.sessionId)).size : 0} unique sessions`);
    
    // Perform the analysis using BMad methodology
    let insights: Insight[];
    
    if (config?.ai?.apiKey && config.ai.baseUrl) {
      // Use AI Gateway for enhanced analysis
      logger.info('🤖 Using Ballys AI Gateway for enhanced behavior analysis...');
      
      const aiService = new AIGatewayService({
        apiKey: config.ai.apiKey,
        baseUrl: config.ai.baseUrl,
        model: config.ai.model || 'eit_claudesonnet4'
      });
      
      try {
        // Get baseline analysis first
        const baselineInsights = await performBehaviorAnalysis(events, page, element);
        
        // Enhance with AI analysis
        insights = await enhanceInsightsWithAI(aiService, baselineInsights, events);
        
        // If AI enhancement fails, try direct AI analysis
        if (insights.length === 0) {
          insights = await analyzeBehaviorWithAI(aiService, events, page, element);
        }
        
        // Fallback to baseline if AI completely fails
        if (insights.length === 0) {
          insights = baselineInsights;
        }
        
      } catch (aiError) {
        logger.warn(`AI analysis failed, falling back to baseline: ${aiError instanceof Error ? aiError.message : 'Unknown error'}`);
        insights = await performBehaviorAnalysis(events, page, element);
      }
    } else {
      // Use baseline analysis only
      logger.info('🔍 Using baseline behavior analysis (no AI Gateway configured)...');
      insights = await performBehaviorAnalysis(events, page, element);
    }
    
    const duration = (Date.now() - startTime) / 1000;
    logger.info(`✅ Generated ${insights.length} behavioral insights in ${duration.toFixed(2)}s`);
    
    // Log key findings
    const criticalIssues = insights.filter(i => i.severity === 'CRITICAL');
    const highIssues = insights.filter(i => i.severity === 'HIGH');
    
    if (criticalIssues.length > 0) {
      logger.warn(`⚠️  Found ${criticalIssues.length} CRITICAL UX issues requiring immediate attention`);
    }
    if (highIssues.length > 0) {
      logger.info(`📋 Found ${highIssues.length} HIGH priority issues for next sprint`);
    }
    
    return {
      ...context,
      insights,
      meta: {
        ...context.meta,
        history: [...context.meta.history, `Analyzed ${events.length} behavioral events`],
        timestamps: {
          ...context.meta.timestamps,
          behavior_analysis_completed: new Date().toISOString()
        }
      }
    };
    
  } catch (error) {
    logger.error(`Behavior analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    throw error;
  }
};

async function performBehaviorAnalysis(events: UXEvent[], page: string, element: string): Promise<Insight[]> {
  const insights: Insight[] = [];
  
  // 1. DATA OVERVIEW ANALYSIS
  const totalEvents = events.length;
  const uniqueSessions = new Set(events.map(e => e.sessionId)).size;
  const rageEvents = events.filter(e => e.rage);
  const rageClickRate = totalEvents > 0 ? (rageEvents.length / totalEvents) * 100 : 0;
  
  logger.info(`📊 Data Overview: ${totalEvents} events, ${uniqueSessions} sessions, ${rageClickRate.toFixed(1)}% rage rate`);
  
  // 2. RAGE CLICK ANALYSIS
  if (rageEvents.length > 0) {
    const rageSessionCount = new Set(rageEvents.map(e => e.sessionId)).size;
    let severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';
    
    if (rageClickRate > 20) severity = 'CRITICAL';
    else if (rageClickRate > 10) severity = 'HIGH';
    else if (rageClickRate > 5) severity = 'MEDIUM';
    
    insights.push({
      issue: `High rage click rate detected on ${element}`,
      evidence: `${rageEvents.length} rage clicks across ${rageSessionCount} sessions (${rageClickRate.toFixed(1)}% of all clicks)`,
      severity,
      affectedUsers: rageSessionCount,
      element,
      recommendation: severity === 'CRITICAL' 
        ? 'Immediate investigation required - add loading states, improve feedback, or fix broken functionality'
        : 'Add visual feedback, loading indicators, or improve button responsiveness',
      behavioralExplanation: 'Users repeatedly click when they expect immediate feedback but don\'t receive clear confirmation that their action registered',
      priorityScore: Math.min(10, Math.floor(rageClickRate / 2) + (rageSessionCount > 5 ? 2 : 0))
    });
  }
  
  // 3. CLICK PATTERN ANALYSIS
  const elementClickCounts = events.reduce((acc, event) => {
    acc[event.element] = (acc[event.element] || 0) + event.clickCount;
    return acc;
  }, {} as Record<string, number>);
  
  const highClickElements = Object.entries(elementClickCounts)
    .filter(([, count]) => count > totalEvents * 0.3) // Elements getting >30% of clicks
    .sort(([, a], [, b]) => b - a);
  
  if (highClickElements.length > 0 && totalEvents > 10) {
    const [topElement, clickCount] = highClickElements[0];
    const clickPercentage = (clickCount / totalEvents) * 100;
    
    insights.push({
      issue: `Excessive focus on single element: ${topElement}`,
      evidence: `${clickCount} clicks (${clickPercentage.toFixed(1)}% of all clicks) concentrated on one element`,
      severity: clickPercentage > 70 ? 'HIGH' : 'MEDIUM',
      affectedUsers: uniqueSessions,
      element: topElement,
      recommendation: 'Investigate if element is broken, unclear, or if users expect different behavior',
      behavioralExplanation: 'High click concentration may indicate functionality issues or unclear user expectations',
      priorityScore: Math.min(10, Math.floor(clickPercentage / 10))
    });
  }
  
  // 4. SESSION BEHAVIOR PATTERNS
  const sessionEvents = events.reduce((acc, event) => {
    if (!acc[event.sessionId]) acc[event.sessionId] = [];
    acc[event.sessionId].push(event);
    return acc;
  }, {} as Record<string, UXEvent[]>);
  
  const multiClickSessions = Object.entries(sessionEvents)
    .filter(([, sessionEvents]) => sessionEvents.length > 3)
    .length;
  
  if (multiClickSessions > uniqueSessions * 0.4) { // >40% of sessions have excessive clicks
    insights.push({
      issue: 'Users struggling with interface - multiple attempts per session',
      evidence: `${multiClickSessions} of ${uniqueSessions} sessions (${((multiClickSessions/uniqueSessions)*100).toFixed(1)}%) required multiple interaction attempts`,
      severity: multiClickSessions > uniqueSessions * 0.6 ? 'HIGH' : 'MEDIUM',
      affectedUsers: multiClickSessions,
      element: page,
      recommendation: 'Improve interface clarity, add help text, or simplify the interaction flow',
      behavioralExplanation: 'Multiple attempts suggest users are confused about how to complete their intended action',
      priorityScore: Math.min(10, Math.floor((multiClickSessions/uniqueSessions) * 10))
    });
  }
  
  // 5. ELEMENT-SPECIFIC INSIGHTS
  const primaryElementEvents = events.filter(e => e.element.toLowerCase().includes(element.toLowerCase()));
  if (primaryElementEvents.length > 0) {
    const avgClicksPerSession = primaryElementEvents.length / uniqueSessions;
    
    if (avgClicksPerSession > 2) {
      insights.push({
        issue: `Users clicking ${element} multiple times per session`,
        evidence: `Average ${avgClicksPerSession.toFixed(1)} clicks per session on primary element`,
        severity: avgClicksPerSession > 4 ? 'HIGH' : 'MEDIUM',
        affectedUsers: uniqueSessions,
        element,
        recommendation: 'Add loading states, disable button after click, or improve feedback mechanisms',
        behavioralExplanation: 'Multiple clicks suggest users are unsure if their action was registered',
        priorityScore: Math.min(10, Math.floor(avgClicksPerSession))
      });
    }
  }
  
  // Sort insights by priority score (highest first)
  return insights
    .sort((a, b) => (b.priorityScore || 0) - (a.priorityScore || 0))
    .slice(0, 5); // Limit to top 5 insights to avoid noise
}

function generateFallbackInsights(context: PipelineContext): PipelineContext {
  logger.info('🔄 Generating fallback behavioral insights based on common UX patterns...');
  
  const fallbackInsights: Insight[] = [
    {
      issue: 'No behavioral data available for analysis',
      evidence: 'FullStory integration returned 0 events - using common UX patterns',
      severity: 'MEDIUM',
      affectedUsers: 0,
      element: context.rawData.element,
      recommendation: 'Set up FullStory segment and ensure data is being collected for this page',
      behavioralExplanation: 'Cannot analyze user behavior without interaction data',
      priorityScore: 5
    },
    {
      issue: 'Potential usability issues on submit buttons',
      evidence: 'Common pattern: Users expect immediate feedback on form submission',
      severity: 'MEDIUM',
      affectedUsers: 0,
      element: 'Submit button',
      recommendation: 'Add loading states, success/error messaging, and disable button after click',
      behavioralExplanation: 'Submit buttons are high-friction points requiring clear feedback',
      priorityScore: 4
    }
  ];
  
  return {
    ...context,
    insights: fallbackInsights,
    meta: {
      ...context.meta,
      history: [...context.meta.history, 'Generated fallback behavioral insights'],
      timestamps: {
        ...context.meta.timestamps,
        behavior_analysis_completed: new Date().toISOString()
      }
    }
  };
}

async function enhanceInsightsWithAI(aiService: AIGatewayService, baselineInsights: Insight[], events: UXEvent[]): Promise<Insight[]> {
  try {
    const prompt = `
You are Dr. Alex Chen, a senior UX behavior analyst specializing in user friction identification.

Analyze these behavioral insights and enhance them with deeper psychological understanding:

Baseline Insights:
${baselineInsights.map((insight, i) => `${i + 1}. ${insight.issue}\n   Evidence: ${insight.evidence}`).join('\n')}

Raw Events Data:
${events.slice(0, 5).map(e => `- ${e.element} (${e.clickCount} clicks, rage: ${e.rage})`).join('\n')}

Please enhance each insight with:
1. Behavioral explanation (why users are struggling)
2. Severity assessment (CRITICAL/HIGH/MEDIUM/LOW)
3. Psychological factors at play
4. Specific recommendations

Format as JSON array of enhanced insights.`;

    const response = await aiService.generateCompletion('You are Dr. Alex Chen, a senior UX behavior analyst specializing in user friction identification.', prompt);
    
    // Try to parse the response as JSON
    let enhancedInsights: any[] = [];
    try {
      enhancedInsights = JSON.parse(response);
    } catch {
      // If JSON parsing fails, return baseline insights
      return baselineInsights;
    }

    return enhancedInsights.map((enhanced, index) => ({
      ...baselineInsights[index] || { issue: 'Unknown issue', evidence: 'AI analysis' },
      severity: enhanced.severity || 'MEDIUM',
      recommendation: enhanced.recommendation,
      behavioralExplanation: enhanced.behavioralExplanation,
      priorityScore: enhanced.priorityScore || 5
    }));
    
  } catch (error) {
    logger.warn(`AI insight enhancement failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    return baselineInsights;
  }
}

async function analyzeBehaviorWithAI(aiService: AIGatewayService, events: UXEvent[], page: string, element: string): Promise<Insight[]> {
  try {
    const prompt = `
You are Dr. Alex Chen, a senior UX behavior analyst. Analyze this user behavior data for friction points:

Context: Users interacting with "${element}" on "${page}" page

Events:
${events.map(e => `- Session ${e.sessionId}: ${e.clickCount} clicks on "${e.element}" (rage: ${e.rage})`).join('\n')}

Identify specific UX friction points and provide insights in this JSON format:
[
  {
    "issue": "specific problem description",
    "evidence": "behavioral evidence from data", 
    "severity": "CRITICAL|HIGH|MEDIUM|LOW",
    "element": "problematic element",
    "affectedUsers": number,
    "recommendation": "specific improvement suggestion",
    "priorityScore": 1-10
  }
]`;

    const response = await aiService.generateCompletion('You are Dr. Alex Chen, a senior UX behavior analyst specializing in user friction identification.', prompt);
    
    try {
      const insights = JSON.parse(response);
      return insights.map((insight: any) => ({
        issue: insight.issue || 'Behavioral issue detected',
        evidence: insight.evidence || 'AI analysis of user events',
        severity: insight.severity || 'MEDIUM',
        element: insight.element || element,
        affectedUsers: insight.affectedUsers || 0,
        recommendation: insight.recommendation,
        priorityScore: insight.priorityScore || 5
      }));
    } catch {
      // Fallback to basic insight if JSON parsing fails
      return [{
        issue: 'User interaction difficulties detected',
        evidence: `Analysis of ${events.length} user events on ${page}`,
        severity: 'MEDIUM',
        element,
        affectedUsers: new Set(events.map(e => e.sessionId)).size,
        recommendation: 'Investigate user flow and interface clarity',
        priorityScore: 5
      }];
    }
    
  } catch (error) {
    logger.warn(`AI behavior analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    return [];
  }
}

// Extend the Insight interface to include additional analysis fields
declare module '../../types' {
  interface Insight {
    severity?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    affectedUsers?: number;
    element?: string;
    recommendation?: string;
    behavioralExplanation?: string;
    priorityScore?: number;
  }
}