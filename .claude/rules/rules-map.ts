/**
 * 🗺️ RULES MAP - Navigation Guide for All Rule Files
 * 
 * Complete directory of all rule files and their purposes.
 * Use this to quickly find the rules you need for your specific task.
 */

/**
 * 📚 RULE FILES DIRECTORY
 */
export const RULE_FILES_DIRECTORY = {

	// CRITICAL - Read First
	CRITICAL_RULES: {
		file: "critical-rules.ts",
		purpose: "Most important rules that EVERY agent must read first",
		contains: [
			"Absolute prohibitions (what NEVER to do)",
			"Mandatory requirements (what MUST be done)",
			"Safety protocols and emergency procedures",
			"Quality gates that must pass",
			"Critical acknowledgment template"
		],
		readWhen: "ALWAYS - Before any other rules"
	},

	SAFETY_RULES: {
		file: "safety-rules.ts",
		purpose: "What you can/cannot modify and safety protocols",
		contains: [
			"File modification policies",
			"Integration safety guidelines",
			"Verification requirements",
			"Common safety violations to avoid",
			"Emergency procedures and rollback strategies"
		],
		readWhen: "ALWAYS - Second priority after critical rules"
	},

	// NAVIGATION & ORGANIZATION
	TASK_TO_RULES_MAP: {
		file: "task-to-rules-map.ts",
		purpose: "Maps specific tasks to relevant rule files",
		contains: [
			"Task type to rule sections mapping",
			"Rule file location mapping",
			"Quick lookup helper functions",
			"Usage examples for different task types"
		],
		readWhen: "At start - to identify which other rules to read"
	},

	CODEBASE_PATHS: {
		file: "codebase-paths.ts",
		purpose: "File locations and project structure guide",
		contains: [
			"Project structure overview",
			"Core component locations",
			"Library and utility paths",
			"Module organization",
			"Where to put new code",
			"Restricted areas"
		],
		readWhen: "When working with files or creating new code"
	},

	// IMPLEMENTATION GUIDES
	COMPONENT_RULES: {
		file: "component-rules.ts",
		purpose: "React component development standards",
		contains: [
			"Naming conventions for components",
			"Component architecture patterns",
			"File organization strategies",
			"Hooks usage guidelines",
			"Event handling patterns",
			"Accessibility requirements",
			"Performance optimization"
		],
		readWhen: "Creating or modifying React components"
	},

	STYLING_RULES: {
		file: "styling-rules.ts",
		purpose: "Styling, theming, and responsive design standards",
		contains: [
			"Theme system usage",
			"Styled components patterns",
			"Responsive design guidelines",
			"Performance optimization",
			"Layout patterns",
			"Animation standards"
		],
		readWhen: "Working on UI, styling, or visual components"
	},

	REDUX_RULES: {
		file: "redux-rules.ts",
		purpose: "State management with Redux Toolkit",
		contains: [
			"Store structure guidelines",
			"Redux Toolkit patterns",
			"Selector creation and usage",
			"Component integration",
			"State management patterns",
			"Testing strategies",
			"Performance optimization"
		],
		readWhen: "Working with Redux state management"
	},

	GRAPHQL_RULES: {
		file: "graphql-rules.ts",
		purpose: "API integration with GraphQL",
		contains: [
			"Query and mutation patterns",
			"Hook usage guidelines",
			"Cache management",
			"Loading state handling",
			"Error handling strategies",
			"Testing patterns"
		],
		readWhen: "Working with GraphQL APIs or data fetching"
	},

	QUALITY_RULES: {
		file: "quality-rules.ts",
		purpose: "Code quality, testing, and documentation standards",
		contains: [
			"TypeScript usage guidelines",
			"Function structure standards",
			"Error handling patterns",
			"Testing strategies",
			"Documentation standards",
			"Code organization",
			"Performance standards",
			"Security guidelines"
		],
		readWhen: "For any development work - general quality standards"
	},

	// PROCESS & VERIFICATION
	IMPLEMENTATION_CHECKLISTS: {
		file: "implementation-checklists.ts",
		purpose: "Pre, during, and post-implementation verification",
		contains: [
			"Pre-implementation checklist",
			"During implementation checklist",
			"Post-implementation checklist",
			"Task-specific checklists",
			"Verification utilities",
			"Completion criteria"
		],
		readWhen: "Throughout development process for verification"
	},

	AGENT_FEEDBACK: {
		file: "agent-feedback.ts",
		purpose: "Response templates and communication standards",
		contains: [
			"Mandatory acknowledgment templates",
			"Response format examples",
			"Status indicators",
			"Task-specific acknowledgments",
			"Validation requirements",
			"Progress tracking templates"
		],
		readWhen: "When responding to users or providing status updates"
	}
} as const;

/**
 * 🎯 TASK-BASED RULE RECOMMENDATIONS
 */
export const TASK_BASED_RECOMMENDATIONS = {

	"Creating new component": [
		"critical-rules.ts",
		"safety-rules.ts",
		"component-rules.ts",
		"styling-rules.ts",
		"codebase-paths.ts",
		"implementation-checklists.ts"
	],

	"Redux/State work": [
		"critical-rules.ts",
		"safety-rules.ts",
		"redux-rules.ts",
		"component-rules.ts",
		"implementation-checklists.ts"
	],

	"API/GraphQL work": [
		"critical-rules.ts",
		"safety-rules.ts",
		"graphql-rules.ts",
		"quality-rules.ts",
		"implementation-checklists.ts"
	],

	"Styling/UI work": [
		"critical-rules.ts",
		"safety-rules.ts",
		"styling-rules.ts",
		"component-rules.ts",
		"implementation-checklists.ts"
	],

	"Bug fix": [
		"critical-rules.ts",
		"safety-rules.ts",
		"quality-rules.ts",
		"codebase-paths.ts",
		"implementation-checklists.ts"
	],

	"Refactoring": [
		"critical-rules.ts",
		"safety-rules.ts",
		"quality-rules.ts",
		"component-rules.ts",
		"implementation-checklists.ts"
	],

	"Any task": [
		"critical-rules.ts",
		"safety-rules.ts",
		"task-to-rules-map.ts",
		"implementation-checklists.ts"
	]
} as const;

/**
 * 📖 READING ORDER RECOMMENDATIONS
 */
export const READING_ORDER = {

	FIRST_TIME_AGENT: [
		"1. critical-rules.ts - Understand absolute prohibitions and requirements",
		"2. safety-rules.ts - Learn what you can/cannot modify",
		"3. task-to-rules-map.ts - Find rules specific to your task",
		"4. codebase-paths.ts - Understand project structure",
		"5. [Task-specific rules] - Based on your specific work",
		"6. implementation-checklists.ts - Verification throughout process"
	],

	EXPERIENCED_AGENT: [
		"1. critical-rules.ts - Quick safety reminder",
		"2. task-to-rules-map.ts - Identify relevant rules for current task",
		"3. [Task-specific rules] - Focus on rules for your work",
		"4. implementation-checklists.ts - Verification steps"
	],

	EMERGENCY_REFERENCE: [
		"1. critical-rules.ts - Emergency procedures",
		"2. safety-rules.ts - Rollback strategies",
		"3. implementation-checklists.ts - Verification utilities"
	]
} as const;

/**
 * 🔍 QUICK REFERENCE GUIDE
 */
export const QUICK_REFERENCE = {

	"I need to understand what I can/cannot modify": "safety-rules.ts",
	"I need to find where files are located": "codebase-paths.ts",
	"I need to create a React component": "component-rules.ts",
	"I need to add styling": "styling-rules.ts",
	"I need to work with Redux": "redux-rules.ts",
	"I need to make API calls": "graphql-rules.ts",
	"I need to ensure code quality": "quality-rules.ts",
	"I need verification checklists": "implementation-checklists.ts",
	"I need response templates": "agent-feedback.ts",
	"I don't know which rules to read": "task-to-rules-map.ts",
	"I need the most critical information": "critical-rules.ts"
} as const;

/**
 * 🚀 GETTING STARTED GUIDE
 */
export const GETTING_STARTED = `
# 🚀 Getting Started with IDE Agent Rules

## Step 1: Read Critical Rules (MANDATORY)
Start with critical-rules.ts - this contains the most important information every agent must know.

## Step 2: Understand Safety (MANDATORY)  
Read safety-rules.ts to understand what you can and cannot modify.

## Step 3: Find Your Task Rules
Use task-to-rules-map.ts to identify which additional rules apply to your specific task.

## Step 4: Read Task-Specific Rules
Read the rule files identified in step 3 that are relevant to your work.

## Step 5: Use Checklists Throughout
Reference implementation-checklists.ts before, during, and after your work.

## Step 6: Respond with Acknowledgment
Use templates from agent-feedback.ts to confirm you've read the rules and are ready to proceed.

Remember: NEVER start coding without completing steps 1-2 and providing the required acknowledgment!
` as const;

/**
 * 📊 RULE FILE STATISTICS
 */
export const RULE_FILE_STATS = {
	totalFiles: 11,
	criticalFiles: 2, // critical-rules.ts, safety-rules.ts
	implementationFiles: 6, // component, styling, redux, graphql, quality, paths
	processFiles: 3, // checklists, agent-feedback, task-map

	estimatedReadTime: {
		critical: "5-10 minutes",
		safety: "5-10 minutes",
		taskSpecific: "10-15 minutes per file",
		total: "30-60 minutes for comprehensive understanding"
	}
} as const;