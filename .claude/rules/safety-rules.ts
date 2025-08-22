/**
 * 🚨 SAFETY RULES - READ THIS FIRST
 * 
 * CRITICAL: These rules MUST be read and understood before making ANY changes.
 * Violation of these rules can break the entire application.
 */

/**
 * 🛡️ FILE MODIFICATION POLICY
 */
export const MODIFICATION_POLICY = {

	// What you CAN modify
	ALLOWED_MODIFICATIONS: [
		"Files explicitly mentioned in task requirements",
		"New files in appropriate directories",
		"Configuration files when specifically requested",
		"Test files related to your changes",
		"Documentation files when updating functionality"
	],

	// What you CANNOT modify without explicit permission
	RESTRICTED_MODIFICATIONS: [
		"Core application bootstrap files (index.tsx, App.tsx)",
		"Global store configuration (unless task specifically requires it)",
		"Build configuration files (webpack, babel, etc.)",
		"Package.json dependencies (unless specifically requested)",
		"CI/CD configuration files (.gitlab-ci.yml, etc.)",
		"Environment configuration files",
		"Any file not directly related to your task"
	],

	// High-risk files that require extra caution
	HIGH_RISK_FILES: [
		"src/index.single-spa.tsx",
		"src/redux/store.ts",
		"src/redux/provider.tsx",
		"Any file in src/libraries/",
		"Any file in src/modules/",
		"Package.json"
	]
} as const;

/**
 * 🔒 INTEGRATION SAFETY
 */
export const INTEGRATION_SAFETY = {

	EXISTING_FUNCTIONALITY: {
		RULE: "Always import and reuse existing functionality - NEVER duplicate",
		EXAMPLES: [
			"✅ Import existing components from src/components/",
			"✅ Use existing utilities from src/libraries/utilities/",
			"✅ Leverage existing hooks and services",
			"❌ Create duplicate components or utilities",
			"❌ Copy-paste existing code into new files"
		]
	},

	BREAKING_CHANGES: {
		RULE: "Never make changes that could break existing features",
		CHECKS: [
			"Will this change affect other components?",
			"Are there existing dependencies on this code?",
			"Could this impact the global state?",
			"Will this affect shared utilities or types?"
		]
	},

	DEPENDENCY_ANALYSIS: {
		RULE: "Check what depends on files you're modifying",
		PROCESS: [
			"Search codebase for imports of the file/component",
			"Check for TypeScript references and usages",
			"Identify potential side effects of changes",
			"Verify backward compatibility"
		]
	}
} as const;

/**
 * 🔍 VERIFICATION REQUIREMENTS
 */
export const VERIFICATION_REQUIREMENTS = {

	BEFORE_MAKING_CHANGES: [
		"✅ Understand the task requirements completely",
		"✅ Identify existing functionality that can be reused",
		"✅ Confirm which files need modification",
		"✅ Check for existing patterns to follow",
		"✅ Verify you have permission to modify target files"
	],

	DURING_IMPLEMENTATION: [
		"✅ Follow existing code patterns and conventions",
		"✅ Import existing functionality instead of creating new",
		"✅ Test changes incrementally",
		"✅ Ensure TypeScript compilation succeeds",
		"✅ Verify no console errors are introduced"
	],

	AFTER_IMPLEMENTATION: [
		"✅ Confirm new functionality works as expected",
		"✅ Verify existing functionality still works",
		"✅ Check for TypeScript errors",
		"✅ Test integration points",
		"✅ Validate responsive behavior (if UI changes)"
	]
} as const;

/**
 * ⚠️ COMMON SAFETY VIOLATIONS TO AVOID
 */
export const COMMON_VIOLATIONS = {

	DUPLICATION_ERRORS: [
		"❌ Creating new components when similar ones exist",
		"❌ Duplicating utility functions",
		"❌ Re-implementing existing hooks or services",
		"❌ Creating new types when similar interfaces exist"
	],

	BREAKING_CHANGES: [
		"❌ Modifying shared component interfaces without checking usage",
		"❌ Changing global state structure without impact analysis",
		"❌ Removing or renaming exported functions/components",
		"❌ Modifying core configuration without understanding dependencies"
	],

	ARCHITECTURAL_VIOLATIONS: [
		"❌ Importing from internal module directories",
		"❌ Creating circular dependencies",
		"❌ Bypassing established patterns and conventions",
		"❌ Mixing business logic with presentation components"
	]
} as const;

/**
 * 🚨 EMERGENCY PROCEDURES
 */
export const EMERGENCY_PROCEDURES = {

	IF_SOMETHING_BREAKS: [
		"1. STOP making further changes immediately",
		"2. Document exactly what was changed",
		"3. Identify the breaking change",
		"4. Revert the problematic change if possible",
		"5. Report the issue with full context"
	],

	ROLLBACK_STRATEGY: [
		"Keep track of all files modified",
		"Understand how to undo each change",
		"Test rollback procedure before implementing",
		"Have backup plan for configuration changes"
	]
} as const;

/**
 * 📋 SAFETY CHECKLIST
 * Agent MUST confirm each item before proceeding
 */
export const SAFETY_CHECKLIST = [
	"🔍 I have identified what files I can/cannot modify",
	"🔄 I have checked for existing functionality to reuse",
	"⚠️ I understand the potential impact of my changes",
	"🧪 I have a plan for testing and verification",
	"🔙 I understand how to rollback if something breaks",
	"✅ I am ready to proceed safely"
] as const;

/**
 * 🎯 TASK-SPECIFIC SAFETY CONSIDERATIONS
 */
export const TASK_SPECIFIC_SAFETY = {

	COMPONENT_CREATION: [
		"Check src/components/ for existing similar components",
		"Verify component name doesn't conflict with existing ones",
		"Ensure new component follows established patterns"
	],

	STYLING_CHANGES: [
		"Check if changes affect global styles",
		"Verify responsive behavior on different screen sizes",
		"Ensure changes don't break existing component styling"
	],

	STATE_MANAGEMENT: [
		"Understand current Redux store structure",
		"Check for existing actions/reducers that can be reused",
		"Verify state changes don't break existing components"
	],

	API_INTEGRATION: [
		"Check for existing GraphQL queries/mutations",
		"Verify API changes don't break existing data flows",
		"Ensure proper error handling for new integrations"
	]
} as const;

/**
 * 🤖 AGENT SAFETY CONFIRMATION TEMPLATE
 */
export const SAFETY_CONFIRMATION_TEMPLATE = `
🛡️ SAFETY CONFIRMATION:
✅ I understand which files I can/cannot modify
✅ I will check existing functionality before creating new code
✅ I will follow established patterns and conventions  
✅ I have a plan for testing and verification
✅ I understand the rollback strategy if issues occur
` as const;