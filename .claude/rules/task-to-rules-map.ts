/**
 * 🎯 TASK-BASED RULE FINDER
 * 
 * For any task, this maps directly to the rule sections you need to read.
 * Use this to quickly identify which rule files are relevant to your work.
 */

export const TASK_TO_RULES = {
	// Component Work
	"Creating new components": ["SAFETY_RULES", "COMPONENT_RULES", "COMPONENT_STYLING", "BRAND_THEMING"],
	"Building UI layouts": ["SAFETY_RULES", "COMPONENT_RULES", "COMPONENT_STYLING", "RESPONSIVE_DESIGN"],
	"Adding interactions": ["SAFETY_RULES", "COMPONENT_RULES", "EVENT_HANDLING", "ACCESSIBILITY_RULES"],
	"Component refactoring": ["SAFETY_RULES", "COMPONENT_RULES", "INTEGRATION_RULES"],

	// State Management
	"Redux integration": ["SAFETY_RULES", "REDUX_RULES", "STATE_MANAGEMENT", "INTEGRATION_RULES"],
	"Local state management": ["SAFETY_RULES", "COMPONENT_RULES", "HOOKS_RULES", "PERFORMANCE_RULES"],
	"State debugging": ["SAFETY_RULES", "REDUX_RULES", "QUALITY_RULES"],

	// API & Data Work
	"GraphQL queries": ["SAFETY_RULES", "GRAPHQL_RULES", "ERROR_HANDLING", "TYPE_SAFETY"],
	"API integration": ["SAFETY_RULES", "GRAPHQL_RULES", "ERROR_HANDLING", "LOADING_STATES"],
	"Data fetching": ["SAFETY_RULES", "GRAPHQL_RULES", "COMPONENT_RULES", "ERROR_HANDLING"],

	// Styling & UI
	"Styling/Theme work": ["SAFETY_RULES", "BRAND_THEMING", "COMPONENT_STYLING", "RESPONSIVE_DESIGN"],
	"Mobile optimization": ["SAFETY_RULES", "RESPONSIVE_DESIGN", "COMPONENT_STYLING", "PERFORMANCE_RULES"],
	"Responsive design": ["SAFETY_RULES", "RESPONSIVE_DESIGN", "COMPONENT_STYLING"],
	"Theme implementation": ["SAFETY_RULES", "BRAND_THEMING", "COMPONENT_STYLING"],

	// Quality & Testing
	"Error handling": ["SAFETY_RULES", "ERROR_HANDLING", "USER_FEEDBACK", "GRACEFUL_FAILURE"],
	"Testing": ["SAFETY_RULES", "TESTING_RULES", "QUALITY_RULES"],
	"Performance optimization": ["SAFETY_RULES", "PERFORMANCE_RULES", "OPTIMIZATION_RULES"],
	"Code review fixes": ["SAFETY_RULES", "QUALITY_RULES", "INTEGRATION_RULES"],

	// Organization & Structure
	"File structure": ["SAFETY_RULES", "CODEBASE_PATHS", "NAMING_CONVENTIONS", "ORGANIZATION_RULES"],
	"Code organization": ["SAFETY_RULES", "ARCHITECTURE_RULES", "IMPORT_RULES", "SEPARATION_OF_CONCERNS"],
	"Refactoring": ["SAFETY_RULES", "INTEGRATION_RULES", "QUALITY_RULES", "ARCHITECTURE_RULES"],

	// Integration & Features
	"Existing codebase integration": ["SAFETY_RULES", "INTEGRATION_RULES", "CODEBASE_PATHS"],
	"Translation/i18n": ["SAFETY_RULES", "TRANSLATION_RULES", "INTEGRATION_RULES"],
	"New feature development": ["SAFETY_RULES", "COMPONENT_RULES", "INTEGRATION_RULES", "QUALITY_RULES", "FEATURE_DOCUMENTATION"],

	// Specific Feature Implementation
	"Betslip feature work": ["SAFETY_RULES", "BETSLIP_FEATURE_RULES", "COMPONENT_RULES", "COMPONENT_STYLING", "BRAND_THEMING", "RESPONSIVE_DESIGN", "FEATURE_DOCUMENTATION"],
	"QuickBetslip implementation": ["SAFETY_RULES", "BETSLIP_FEATURE_RULES", "COMPONENT_RULES", "COMPONENT_STYLING", "BRAND_THEMING", "RESPONSIVE_DESIGN", "QUICKBETSLIP_PRD", "FEATURE_DOCUMENTATION"],

	// Debugging & Maintenance
	"Bug fixes": ["SAFETY_RULES", "QUALITY_RULES", "ERROR_HANDLING", "INTEGRATION_RULES"],
	"Performance issues": ["SAFETY_RULES", "PERFORMANCE_RULES", "OPTIMIZATION_RULES"],
	"Accessibility fixes": ["SAFETY_RULES", "ACCESSIBILITY_RULES", "COMPONENT_RULES"],
	
	// Debugging & Logging
	"Debug console logs": ["SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "QUALITY_RULES"],
	"Add logging": ["SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "QUALITY_RULES"],
	"Debug interaction flow": ["SAFETY_RULES", "DEBUGGING_RULES", "COMPONENT_RULES", "STATE_MANAGEMENT"],
	"Track user input": ["SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "EVENT_HANDLING"],
	"Debug state changes": ["SAFETY_RULES", "DEBUGGING_RULES", "REDUX_RULES", "STATE_MANAGEMENT"],
	"Console debugging": ["SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "QUALITY_RULES"],
	"Debug button interactions": ["SAFETY_RULES", "DEBUGGING_RULES", "COMPONENT_RULES", "EVENT_HANDLING"],
	"Log function calls": ["SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "QUALITY_RULES"],

	// Configuration & Setup
	"Configuration changes": ["SAFETY_RULES", "CODEBASE_PATHS", "INTEGRATION_RULES"],
	"Build/tooling": ["SAFETY_RULES", "CODEBASE_PATHS", "QUALITY_RULES"],
	"Environment setup": ["SAFETY_RULES", "CODEBASE_PATHS"]
} as const;

/**
 * 🗂️ RULE FILE MAPPING
 * Maps rule names to actual file locations
 */
export const RULE_FILES = {
	SAFETY_RULES: "safety-rules.ts",
	COMPONENT_RULES: "component-rules.ts",
	// Styling split into focused files (instead of styling-rules.ts)
	BRAND_THEMING: "brand-theming.ts",
	COMPONENT_STYLING: "component-styling.ts",
	RESPONSIVE_DESIGN: "responsive-design.ts",
	REDUX_RULES: "redux-rules.ts",
	GRAPHQL_RULES: "graphql-rules.ts",
	QUALITY_RULES: "quality-rules.ts",
	CODEBASE_PATHS: "codebase-paths.ts",
	IMPLEMENTATION_CHECKLISTS: "implementation-checklists.ts",
	// Debugging & Logging Rules
	DEBUGGING_RULES: "debugging-rules.ts",
	LOGGING_RULES: "logging-rules.ts",
	EVENT_HANDLING: "event-handling-rules.ts",
	STATE_MANAGEMENT: "state-management-rules.ts",
	// Feature-Specific Rules
	BETSLIP_FEATURE_RULES: "betslip-feature-rules.ts",
	// Documentation Requirements (part of critical-rules.ts)
	FEATURE_DOCUMENTATION: "critical-rules.ts#FEATURE_DOCUMENTATION_REQUIREMENTS",
	// Project Documentation
	QUICKBETSLIP_PRD: "../docs/quickbetslip-prd.md",
	// Agent Entry Points
	CLAUDE_ENTRY_POINT: "../CLAUDE.md",
	CURSOR_ENTRY_POINT: "./index.mdc"
} as const;

/**
 * 🔍 QUICK LOOKUP HELPER
 * Get rule files for a specific task type
 */
export function getRulesForTask(taskDescription: string): string[] {
	// Find matching task patterns
	const matchingTasks = Object.keys(TASK_TO_RULES).filter(task =>
		taskDescription.toLowerCase().includes(task.toLowerCase()) ||
		task.toLowerCase().includes(taskDescription.toLowerCase())
	);

	if (matchingTasks.length === 0) {
		// Default essential rules for any unmatched task
		return ["SAFETY_RULES", "CODEBASE_PATHS", "QUALITY_RULES"];
	}

	// Get unique rules from all matching tasks
	const allRules = matchingTasks.flatMap(task => TASK_TO_RULES[task as keyof typeof TASK_TO_RULES]);
	return [...new Set(allRules)];
}

/**
 * 📋 USAGE EXAMPLES
 */
export const USAGE_EXAMPLES = {
	"I need to create a betting slip component": [
		"SAFETY_RULES", "COMPONENT_RULES", "COMPONENT_STYLING", "BRAND_THEMING", "REDUX_RULES"
	],
	"Fix mobile responsive issues": [
		"SAFETY_RULES", "RESPONSIVE_DESIGN", "COMPONENT_STYLING"
	],
	"Add GraphQL query for user data": [
		"SAFETY_RULES", "GRAPHQL_RULES", "ERROR_HANDLING", "TYPE_SAFETY"
	],
	"Refactor existing component": [
		"SAFETY_RULES", "COMPONENT_RULES", "INTEGRATION_RULES", "QUALITY_RULES"
	],
	"Implement brand theming for new feature": [
		"SAFETY_RULES", "BRAND_THEMING", "COMPONENT_STYLING", "COMPONENT_RULES"
	],
	"Build QuickBetslip feature": [
		"SAFETY_RULES", "QUICKBETSLIP_PRD", "COMPONENT_RULES", "COMPONENT_STYLING", "BRAND_THEMING", "RESPONSIVE_DESIGN", "FEATURE_DOCUMENTATION"
	],
	"Add console logs to track button clicks": [
		"SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "COMPONENT_RULES"
	],
	"Debug user input flow with logging": [
		"SAFETY_RULES", "DEBUGGING_RULES", "LOGGING_RULES", "EVENT_HANDLING", "STATE_MANAGEMENT"
	],
	"Track stake button interactions": [
		"SAFETY_RULES", "DEBUGGING_RULES", "COMPONENT_RULES", "EVENT_HANDLING"
	]
} as const;