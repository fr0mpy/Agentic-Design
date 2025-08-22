/**
 * 📚 RULES INDEX - TypeScript Entry Point for All IDE Agent Rules
 * 
 * This file provides a TypeScript export interface to all rule files.
 * 
 * 🚀 AGENT ENTRY POINTS:
 * - Claude agents: Use `.claude/CLAUDE.md` 
 * - Cursor agents: Use `.claude/rules/index.mdc`
 * - Both reference the same shared rules in `.claude/rules/`
 */

// Critical Rules (MUST READ FIRST)
export * as CriticalRules from './critical-rules';
export * as SafetyRules from './safety-rules';

// Navigation & Organization
export * as TaskToRulesMap from './task-to-rules-map';
export * as CodebasePaths from './codebase-paths';
export * as RulesMap from './rules-map';

// Implementation Guides
export * as ComponentRules from './component-rules';
// Styling rules split into focused files (Cursor best practice: <500 lines per file)
export * as BrandTheming from './brand-theming';
export * as ComponentStyling from './component-styling';
export * as ResponsiveDesign from './responsive-design';
export * as ReduxRules from './redux-rules';
export * as GraphQLRules from './graphql-rules';
export * as QualityRules from './quality-rules';

// Process & Verification
export * as ImplementationChecklists from './implementation-checklists';
export * as AgentFeedback from './agent-feedback';

/**
 * 🚨 MANDATORY READING ORDER
 * Every agent MUST read these in order before starting work
 */
export const MANDATORY_READING_ORDER = [
	{
		file: 'critical-rules.ts',
		title: '🚨 Critical Rules',
		description: 'Absolute prohibitions and mandatory requirements',
		required: true,
		estimatedTime: '5-10 minutes'
	},
	{
		file: 'safety-rules.ts',
		title: '🛡️ Safety Rules',
		description: 'What you can/cannot modify and safety protocols',
		required: true,
		estimatedTime: '5-10 minutes'
	},
	{
		file: 'task-to-rules-map.ts',
		title: '🎯 Task-to-Rules Map',
		description: 'Find which additional rules apply to your task',
		required: true,
		estimatedTime: '2-5 minutes'
	}
] as const;

/**
 * 🎯 TASK-SPECIFIC RULE GROUPS
 * Use these groups based on your specific task type
 */
export const TASK_RULE_GROUPS = {

	COMPONENT_DEVELOPMENT: [
		'critical-rules.ts',
		'safety-rules.ts',
		'component-rules.ts',
		'component-styling.ts',
		'brand-theming.ts',
		'responsive-design.ts',
		'codebase-paths.ts',
		'implementation-checklists.ts'
	],

	STATE_MANAGEMENT: [
		'critical-rules.ts',
		'safety-rules.ts',
		'redux-rules.ts',
		'component-rules.ts',
		'implementation-checklists.ts'
	],

	API_INTEGRATION: [
		'critical-rules.ts',
		'safety-rules.ts',
		'graphql-rules.ts',
		'quality-rules.ts',
		'implementation-checklists.ts'
	],

	STYLING_WORK: [
		'critical-rules.ts',
		'safety-rules.ts',
		'brand-theming.ts',
		'component-styling.ts',
		'responsive-design.ts',
		'component-rules.ts',
		'implementation-checklists.ts'
	],

	BUG_FIXES: [
		'critical-rules.ts',
		'safety-rules.ts',
		'quality-rules.ts',
		'codebase-paths.ts',
		'implementation-checklists.ts'
	],

	GENERAL_DEVELOPMENT: [
		'critical-rules.ts',
		'safety-rules.ts',
		'quality-rules.ts',
		'codebase-paths.ts',
		'implementation-checklists.ts'
	]
} as const;

/**
 * ✅ AGENT READINESS CHECKLIST
 * Agent must confirm each item before proceeding
 */
export const AGENT_READINESS_CHECKLIST = [
	"✅ I have read critical-rules.ts and understand absolute prohibitions",
	"✅ I have read safety-rules.ts and know what I can/cannot modify",
	"✅ I have used task-to-rules-map.ts to identify relevant additional rules",
	"✅ I have read all task-specific rules for my work",
	"✅ I understand the implementation checklists I need to follow",
	"✅ I am ready to provide the required acknowledgment",
	"✅ I have a clear understanding of my task requirements",
	"✅ I know where to find help if issues arise"
] as const;

/**
 * 📋 QUICK START TEMPLATE
 * Use this template to get started quickly
 */
export const QUICK_START_TEMPLATE = `
# 🤖 Agent Quick Start

## 1. Mandatory Reading (REQUIRED)
- [ ] Read critical-rules.ts (5-10 min)
- [ ] Read safety-rules.ts (5-10 min)  
- [ ] Check task-to-rules-map.ts for my task type (2-5 min)

## 2. Task-Specific Reading
Based on my task: [TASK_TYPE]
Required rules: [LIST_FROM_TASK_MAP]

## 3. Ready to Proceed
I will now provide the required acknowledgment and begin implementation.
` as const;

/**
 * 🔗 RULE FILE QUICK ACCESS
 * Direct imports for easy access in other files
 */
export const RULE_FILES = {
	CRITICAL: () => import('./critical-rules'),
	SAFETY: () => import('./safety-rules'),
	TASK_MAP: () => import('./task-to-rules-map'),
	CODEBASE: () => import('./codebase-paths'),
	COMPONENT: () => import('./component-rules'),
	BRAND_THEMING: () => import('./brand-theming'),
	COMPONENT_STYLING: () => import('./component-styling'),
	RESPONSIVE_DESIGN: () => import('./responsive-design'),
	REDUX: () => import('./redux-rules'),
	GRAPHQL: () => import('./graphql-rules'),
	QUALITY: () => import('./quality-rules'),
	CHECKLISTS: () => import('./implementation-checklists'),
	FEEDBACK: () => import('./agent-feedback'),
	MAP: () => import('./rules-map')
} as const;

/**
 * 📊 RULES SUMMARY
 */
export const RULES_SUMMARY = {
	totalFiles: 12,
	mandatoryFiles: 3,
	averageReadTime: '45-60 minutes for complete understanding',
	quickStartTime: '10-15 minutes for basic safety and task-specific rules',

	coverage: {
		safety: 'Complete - covers all modification restrictions and protocols',
		technical: 'Complete - covers React, Redux, GraphQL, styling, quality',
		process: 'Complete - covers pre/during/post implementation verification',
		communication: 'Complete - covers agent response and feedback templates',
		conflicts: 'Complete - covers conflict detection and resolution protocols'
	}
} as const;

/**
 * 🚨 CONFLICT DETECTION EXAMPLE
 * How agents use the conflict detection system
 */
export const CONFLICT_DETECTION_EXAMPLE = {
	userRequest: "Modify package.json to add a new dependency",

	agentProcess: [
		"1. Check user request against safety-rules.ts",
		"2. Find package.json in RESTRICTED_MODIFICATIONS list",
		"3. Use CONFLICT_DETECTION template from agent-feedback.ts",
		"4. Provide alternatives that don't require restricted file modification",
		"5. Wait for user to choose alternative or provide explicit permission"
	],

	agentResponse: `
🚨 RULE CONFLICT DETECTED

**Your Request**: Modify package.json to add a new dependency
**Conflicting Rule**: safety-rules.ts - MODIFICATION_POLICY.RESTRICTED_MODIFICATIONS
**Conflict Details**: package.json is marked as restricted and cannot be modified without explicit permission.

**Why This Rule Exists**: Package.json changes can affect the entire build process and dependency management.

**Suggested Alternatives**:
1. Request explicit permission with justification for the dependency change
2. Use the dependency through a different approach (CDN, external service)
3. Discuss with team lead about whether this dependency is necessary

Would you like me to proceed with one of these alternatives?
`
} as const;

// Default export for main entry point
export default {
	MANDATORY_READING_ORDER,
	TASK_RULE_GROUPS,
	AGENT_READINESS_CHECKLIST,
	QUICK_START_TEMPLATE,
	RULES_SUMMARY
};