import { PipelineContext, StageFunction, Decision, EnvironmentConfig } from '../../types';
import { logger } from '../../utils/logger';

export interface DecisionCriteria {
  minimumConfidence: number;
  businessImpactWeight: number;
  userSatisfactionWeight: number;
  implementationComplexityWeight: number;
  successRateThreshold: number;
}

/**
 * UXR Decision Agent Stage
 * 
 * Decision Summary & Recommendation Score that consolidates reports from
 * Insight → Design → Prototype → Validation agents. Reviews FullStory data,
 * generated UI variants, and user testing results to provide final recommendations.
 * 
 * Report Process:
 * - Consolidate all agent reports (Insight → Design → Prototype → Validation)
 * - Review complete process using internal design libraries, AI-generated variants, and real player feedback
 * - Analyze what worked: UX friction identification → Quick Links design exploration → variant testing
 * - Calculate confidence score based on user testing results
 * 
 * Key Findings Example:
 * - Process identified UX friction from real player behavior in FullStory
 * - New Quick Links design using scrollable, themed, promotional tiles
 * - Three homepage variants tested with players strongly preferring Variant 2
 * - 70% success rate within 5 seconds, higher relevance scores
 * 
 * Final Output:
 * - Proceed with Variant 2 as default
 * - Set up A/B testing live to compare against current design
 * - Add analytics tracking for link engagement and scroll-through
 * - Feed learnings back into design system documentation
 * - Recommendation Score: XX/100 - Strong signal to implement
 */
export const runUxrDecisionAgent: StageFunction = async (context: PipelineContext, _config?: EnvironmentConfig, _options?: any): Promise<PipelineContext> => {
  const startTime = Date.now();
  
  try {
    logger.info('🎯 Synthesizing final recommendations and implementation plan...');
    
    const insights = context.insights || [];
    const solutions = context.solutionIdeas || [];
    const variants = context.designVariants || [];
    const prototypes = context.prototypes || [];
    const validationResults = context.validationResults || [];
    
    if (validationResults.length === 0) {
      logger.warn('No validation results available for decision making. Using solution-based recommendations.');
      return generateSolutionBasedDecision(context);
    }
    
    logger.info(`Analyzing complete pipeline results:`);
    logger.info(`   ${insights.length} behavioral insights`);
    logger.info(`   ${solutions.length} design solutions`);
    logger.info(`   ${variants.length} design variants`);
    logger.info(`   ${prototypes.length} prototypes`);
    logger.info(`   ${validationResults.length} validation results`);
    
    // Configure decision criteria
    const criteria: DecisionCriteria = {
      minimumConfidence: 0.70,
      businessImpactWeight: 0.4,
      userSatisfactionWeight: 0.6,
      implementationComplexityWeight: 0.2,
      successRateThreshold: 0.75
    };
    
    // Analyze validation results and generate decisions
    const decisions = await analyzePipelineResults(
      insights,
      solutions,
      variants,
      validationResults,
      criteria
    );
    
    // Calculate overall recommendation score
    const recommendationScore = calculateOverallScore(validationResults, decisions, criteria);
    
    const duration = (Date.now() - startTime) / 1000;
    logger.info(`✅ Generated ${decisions.length} final recommendations with ${recommendationScore}/100 confidence in ${duration.toFixed(2)}s`);
    
    // Log decision summary
    const highPriorityDecisions = decisions.filter(d => d.impact === 'high' || d.impact === 'critical');
    const implementReady = decisions.filter(d => d.confidence >= criteria.minimumConfidence * 100);
    
    logger.info(`📊 Decision Summary:`);
    logger.info(`   High Priority: ${highPriorityDecisions.length}/${decisions.length} decisions`);
    logger.info(`   Ready to Implement: ${implementReady.length}/${decisions.length} decisions`);
    logger.info(`   Overall Confidence: ${recommendationScore}/100`);
    
    if (recommendationScore >= 80) {
      logger.info('🚀 HIGH CONFIDENCE: Strong recommendation to proceed with implementation');
    } else if (recommendationScore >= 60) {
      logger.info('⚡ MODERATE CONFIDENCE: Recommend proceeding with monitoring');
    } else {
      logger.warn('⚠️  LOW CONFIDENCE: Recommend further testing before implementation');
    }
    
    return {
      ...context,
      decisions,
      recommendationScore,
      meta: {
        ...context.meta,
        history: [...context.meta.history, `Generated ${decisions.length} final decisions with ${recommendationScore}/100 confidence`],
        timestamps: {
          ...context.meta.timestamps,
          final_decision_completed: new Date().toISOString()
        }
      }
    };
    
  } catch (error) {
    logger.error(`Final decision generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    throw error;
  }
};

async function analyzePipelineResults(
  insights: any[],
  solutions: any[],
  variants: any[],
  validationResults: any[],
  criteria: DecisionCriteria
): Promise<Decision[]> {
  logger.info('🔍 Analyzing complete pipeline for final recommendations...');
  
  const decisions: Decision[] = [];
  
  // Find the best performing variant
  const bestVariant = validationResults.reduce((best, current) => 
    current.metrics.successRate > best.metrics.successRate ? current : best
  );
  
  const worstVariant = validationResults.reduce((worst, current) => 
    current.metrics.successRate < worst.metrics.successRate ? current : worst
  );
  
  // Primary implementation decision
  const primaryDecision = generatePrimaryDecision(bestVariant, variants, criteria);
  decisions.push(primaryDecision);
  
  // Secondary recommendations based on insights
  const insightDecisions = generateInsightBasedDecisions(insights, solutions, criteria);
  decisions.push(...insightDecisions);
  
  // Performance comparison decisions
  if (validationResults.length > 1) {
    const comparisonDecision = generateVariantComparisonDecision(bestVariant, worstVariant, variants, criteria);
    decisions.push(comparisonDecision);
  }
  
  // Implementation timeline decisions
  const timelineDecisions = generateImplementationTimeline(decisions, solutions, criteria);
  decisions.push(...timelineDecisions);
  
  // Monitoring and measurement decisions
  const monitoringDecision = generateMonitoringDecision(validationResults, criteria);
  decisions.push(monitoringDecision);
  
  return decisions;
}

function generatePrimaryDecision(bestResult: any, variants: any[], criteria: DecisionCriteria): Decision {
  const variant = variants.find(v => v.variantId === bestResult.variants[0]);
  const successRate = bestResult.metrics.successRate;
  const satisfaction = bestResult.metrics.userSatisfaction;
  
  let impact: 'low' | 'medium' | 'high' | 'critical' = 'medium';
  let action = '';
  let confidence = 70;
  
  if (successRate >= criteria.successRateThreshold && satisfaction >= 4.0) {
    impact = 'high';
    action = `Implement variant "${variant?.name || 'best performing'}" immediately`;
    confidence = 85;
  } else if (successRate >= criteria.successRateThreshold * 0.9) {
    impact = 'medium';
    action = `Proceed with variant "${variant?.name || 'best performing'}" with minor refinements`;
    confidence = 75;
  } else {
    impact = 'low';
    action = `Further iterate on variant "${variant?.name || 'best performing'}" before implementation`;
    confidence = 60;
  }
  
  return {
    decisionId: `primary_implementation_${Date.now()}`,
    title: 'Primary Implementation Recommendation',
    description: `Based on user testing results with ${(successRate * 100).toFixed(1)}% success rate and ${satisfaction.toFixed(1)}/5 satisfaction`,
    recommendedAction: action,
    confidence,
    impact,
    implementationPriority: impact === 'high' ? 1 : impact === 'medium' ? 2 : 3,
    metrics: {
      successRate,
      userSatisfaction: satisfaction,
      expectedImpact: confidence / 100,
      implementationEffort: getImplementationEffort(variant)
    }
  };
}

function generateInsightBasedDecisions(insights: any[], solutions: any[], _criteria: DecisionCriteria): Decision[] {
  const decisions: Decision[] = [];
  
  // Group insights by priority
  const criticalInsights = insights.filter(i => i.severity === 'CRITICAL');
  const highInsights = insights.filter(i => i.severity === 'HIGH');
  
  // Critical issues decision
  if (criticalInsights.length > 0) {
    decisions.push({
      decisionId: `critical_fixes_${Date.now()}`,
      title: 'Critical UX Issues Resolution',
      description: `${criticalInsights.length} critical UX issues require immediate attention`,
      recommendedAction: `Implement fixes for: ${criticalInsights.map(i => i.element || 'unknown element').join(', ')}`,
      confidence: 90,
      impact: 'critical',
      implementationPriority: 1,
      metrics: {
        affectedUsers: criticalInsights.reduce((sum, i) => sum + (i.affectedUsers || 0), 0),
        severityScore: criticalInsights.length * 10,
        urgencyLevel: 10
      }
    });
  }
  
  // High priority improvements decision
  if (highInsights.length > 0) {
    const relatedSolutions = solutions.filter(s => 
      highInsights.some(i => s.componentType === getComponentTypeFromElement(i.element))
    );
    
    decisions.push({
      decisionId: `high_priority_improvements_${Date.now()}`,
      title: 'High Priority UX Improvements',
      description: `${highInsights.length} high-priority issues with available design solutions`,
      recommendedAction: `Implement ${relatedSolutions.length} design solutions for improved user experience`,
      confidence: 80,
      impact: 'high',
      implementationPriority: 2,
      metrics: {
        affectedUsers: highInsights.reduce((sum, i) => sum + (i.affectedUsers || 0), 0),
        solutionReadiness: relatedSolutions.length / highInsights.length,
        expectedImprovementRate: 0.25
      }
    });
  }
  
  return decisions;
}

function generateVariantComparisonDecision(bestResult: any, worstResult: any, variants: any[], _criteria: DecisionCriteria): Decision {
  const bestVariant = variants.find(v => v.variantId === bestResult.variants[0]);
  const worstVariant = variants.find(v => v.variantId === worstResult.variants[0]);
  
  const performanceDiff = bestResult.metrics.successRate - worstResult.metrics.successRate;
  const satisfactionDiff = bestResult.metrics.userSatisfaction - worstResult.metrics.userSatisfaction;
  
  return {
    decisionId: `variant_comparison_${Date.now()}`,
    title: 'Design Variant Performance Analysis',
    description: `Comparison between best (${bestVariant?.name}) and worst (${worstVariant?.name}) performing variants`,
    recommendedAction: `Focus on patterns from ${bestVariant?.name} variant and avoid approaches from ${worstVariant?.name}`,
    confidence: 85,
    impact: 'medium',
    implementationPriority: 3,
    metrics: {
      performanceGap: performanceDiff,
      satisfactionGap: satisfactionDiff,
      learningValue: (performanceDiff + satisfactionDiff) / 2,
      designInsights: 1
    }
  };
}

function generateImplementationTimeline(decisions: Decision[], _solutions: any[], _criteria: DecisionCriteria): Decision[] {
  const criticalDecisions = decisions.filter(d => d.impact === 'critical');
  const highDecisions = decisions.filter(d => d.impact === 'high');
  
  const timelineDecisions: Decision[] = [];
  
  // Immediate actions (0-2 weeks)
  if (criticalDecisions.length > 0 || highDecisions.length > 0) {
    timelineDecisions.push({
      decisionId: `immediate_actions_${Date.now()}`,
      title: 'Immediate Implementation Timeline',
      description: 'Critical and high-priority changes for immediate implementation',
      recommendedAction: 'Begin implementation within 1-2 weeks for maximum impact',
      confidence: 85,
      impact: 'high',
      implementationPriority: 1,
      metrics: {
        timeToImplement: 14, // days
        resourceRequirement: criticalDecisions.length + highDecisions.length,
        riskLevel: criticalDecisions.length > 0 ? 'high' : 'medium'
      }
    });
  }
  
  // Medium-term improvements (2-6 weeks)
  const mediumDecisions = decisions.filter(d => d.impact === 'medium');
  if (mediumDecisions.length > 0) {
    timelineDecisions.push({
      decisionId: `medium_term_${Date.now()}`,
      title: 'Medium-term Improvement Plan',
      description: 'Secondary improvements for sustained UX enhancement',
      recommendedAction: 'Plan implementation over 2-6 weeks following immediate fixes',
      confidence: 75,
      impact: 'medium',
      implementationPriority: 2,
      metrics: {
        timeToImplement: 42, // days
        resourceRequirement: mediumDecisions.length,
        dependsOnImmediate: true
      }
    });
  }
  
  return timelineDecisions;
}

function generateMonitoringDecision(validationResults: any[], _criteria: DecisionCriteria): Decision {
  const avgSuccessRate = validationResults.reduce((sum, r) => sum + r.metrics.successRate, 0) / validationResults.length;
  const avgSatisfaction = validationResults.reduce((sum, r) => sum + r.metrics.userSatisfaction, 0) / validationResults.length;
  
  return {
    decisionId: `monitoring_plan_${Date.now()}`,
    title: 'Post-Implementation Monitoring Plan',
    description: 'Tracking and measurement strategy for implemented changes',
    recommendedAction: 'Set up analytics tracking and A/B testing for continuous improvement',
    confidence: 95,
    impact: 'medium',
    implementationPriority: 4,
    metrics: {
      baselineSuccessRate: avgSuccessRate,
      baselineSatisfaction: avgSatisfaction,
      monitoringDuration: 30, // days
      keyMetrics: ['success_rate', 'completion_time', 'user_satisfaction', 'conversion_rate']
    }
  };
}

function calculateOverallScore(validationResults: any[], decisions: Decision[], _criteria: DecisionCriteria): number {
  if (validationResults.length === 0 || decisions.length === 0) return 50;
  
  // Base score from validation results
  const avgSuccessRate = validationResults.reduce((sum, r) => sum + r.metrics.successRate, 0) / validationResults.length;
  const avgSatisfaction = validationResults.reduce((sum, r) => sum + r.metrics.userSatisfaction, 0) / validationResults.length;
  
  const validationScore = (avgSuccessRate * 50) + ((avgSatisfaction / 5) * 30);
  
  // Decision confidence contribution
  const avgDecisionConfidence = decisions.reduce((sum, d) => sum + d.confidence, 0) / decisions.length;
  const decisionScore = (avgDecisionConfidence / 100) * 20;
  
  const totalScore = Math.round(validationScore + decisionScore);
  return Math.min(100, Math.max(0, totalScore));
}

function getImplementationEffort(variant: any): number {
  if (!variant) return 5;
  
  // Estimate based on theme and component count
  const baseEffort = 3;
  const themeMap = {
    seasonal: 1.2,
    trending: 1.1,
    visual: 1.0,
    custom: 1.3
  };
  const themeMultiplier = themeMap[variant.theme as keyof typeof themeMap] || 1.0;
  
  const componentCount = variant.components?.length || 1;
  const effort = baseEffort * themeMultiplier * Math.sqrt(componentCount);
  
  return Math.round(Math.min(10, Math.max(1, effort)));
}

function getComponentTypeFromElement(element: string): string {
  if (!element) return 'component';
  
  const elementLower = element.toLowerCase();
  if (elementLower.includes('button') || elementLower.includes('submit')) return 'button';
  if (elementLower.includes('form') || elementLower.includes('input')) return 'form';
  if (elementLower.includes('nav') || elementLower.includes('menu')) return 'navigation';
  if (elementLower.includes('modal') || elementLower.includes('dialog')) return 'modal';
  
  return 'component';
}

function generateSolutionBasedDecision(context: PipelineContext): PipelineContext {
  logger.info('🔄 Generating solution-based decisions (no validation data available)...');
  
  const solutions = context.solutionIdeas || [];
  const insights = context.insights || [];
  
  const fallbackDecision: Decision = {
    decisionId: `solution_based_${Date.now()}`,
    title: 'Design Solutions Recommendation',
    description: `Recommendations based on ${solutions.length} design solutions and ${insights.length} behavioral insights`,
    recommendedAction: solutions.length > 0 
      ? `Implement ${solutions.filter(s => s.priority === 'critical' || s.priority === 'high').length} high-priority design solutions`
      : 'Conduct user testing to validate design decisions',
    confidence: 60,
    impact: solutions.length > 0 ? 'medium' : 'low',
    implementationPriority: 2,
    metrics: {
      solutionCount: solutions.length,
      insightCount: insights.length,
      validationNeeded: true
    }
  };
  
  return {
    ...context,
    decisions: [fallbackDecision],
    recommendationScore: 60,
    meta: {
      ...context.meta,
      history: [...context.meta.history, 'Generated solution-based decisions'],
      timestamps: {
        ...context.meta.timestamps,
        final_decision_completed: new Date().toISOString()
      }
    }
  };
}