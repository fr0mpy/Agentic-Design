/**
 * 🚨 CRITICAL RULES - MUST READ FIRST
 * 
 * These are the most critical rules that EVERY agent must understand
 * before making ANY changes to the codebase.
 */

/**
 * ⛔ ABSOLUTE PROHIBITIONS
 * These actions are NEVER allowed
 */
export const ABSOLUTE_PROHIBITIONS = {

	FORBIDDEN_MODIFICATIONS: [
		"❌ NEVER modify core bootstrap files (@src/index.single-spa.tsx)",
		"❌ NEVER modify package.json without explicit permission (@package.json)",
		"❌ NEVER modify .gitlab-ci.yml or build configuration",
		"❌ NEVER modify global Redux store configuration without permission (@src/redux/store.ts)",
		"❌ NEVER hardcode sensitive data (API keys, tokens, passwords)",
		"❌ NEVER bypass existing security or authentication mechanisms",
		"❌ NEVER introduce breaking changes to public interfaces"
	],

	FORBIDDEN_PATTERNS: [
		"❌ NEVER use 'any' type without justification and eslint-disable comment",
		"❌ NEVER create duplicate functionality when existing code can be reused",
		"❌ NEVER start coding without asking if unsure whether functionality already exists",
		"❌ NEVER hardcode colors, fonts, or spacing values",
		"❌ NEVER ignore TypeScript errors by using @ts-ignore",
		"❌ NEVER commit console.log statements to production code",
		"❌ NEVER create circular dependencies between modules",
		"❌ NEVER mutate Redux state directly (always use RTK patterns)"
	],

	GIT_COMMIT_REQUIREMENTS: [
		"🏷️ MUST prefix commit messages with ticket type and number from current branch",
		"🏷️ Format: 'fix(ALU-XXX):' or 'feat(ALU-XXX):' or 'chore(ALU-XXX):' where XXX is ticket number",
		"🏷️ Extract ticket number from current branch name (e.g., feature/ALU-951-qbs-component → ALU-951)",
		"🏷️ Example: 'fix(ALU-951): improve betslip transition animations'",
		"🏷️ ALWAYS check current branch name with 'git branch --show-current' before committing"
	]
} as const;

/**
 * ✅ MANDATORY REQUIREMENTS  
 * These MUST be done for every task
 */
export const MANDATORY_REQUIREMENTS = {

	BEFORE_STARTING: [
		"🔍 MUST analyze existing codebase for reusable functionality",
		"🚨 MUST ASK USER before creating anything if unsure whether similar functionality exists",
		"📋 MUST read safety-rules.ts and confirm understanding",
		"🎯 MUST identify specific task requirements and acceptance criteria",
		"🗺️ MUST understand file structure and where new code should go",
		"⚖️ MUST confirm which files can/cannot be modified"
	],

	DURING_IMPLEMENTATION: [
		"🏗️ MUST follow established architectural patterns",
		"🎨 MUST use theme values for all styling",
		"📝 MUST add proper TypeScript types for all new code",
		"🔄 MUST import existing functionality instead of duplicating",
		"🧪 MUST test changes incrementally as you implement"
	],

	BEFORE_COMPLETION: [
		"✅ MUST verify TypeScript compilation succeeds",
		"🌐 MUST test responsive behavior on mobile and desktop",
		"♿ MUST verify accessibility requirements are met",
		"🔗 MUST confirm existing functionality still works",
		"📋 MUST complete post-implementation checklist",
		"📚 MUST create feature documentation when implementing new features or major changes"
	]
} as const;

/**
 * 📚 FEATURE DOCUMENTATION REQUIREMENTS
 * Critical documentation that MUST be created for features
 */
export const FEATURE_DOCUMENTATION_REQUIREMENTS = {

	WHEN_DOCUMENTATION_IS_REQUIRED: [
		"🆕 When implementing any new feature or component",
		"🔧 When making significant changes to existing features",
		"🚨 When fixing critical bugs that had complex root causes",
		"🔄 When modifying core business logic or flow management",
		"⚡ When implementing new user interactions or UI patterns",
		"🔗 When creating new API integrations or GraphQL operations",
		"🎯 When establishing new architectural patterns or conventions"
	],

	REQUIRED_DOCUMENTATION_TYPES: {
		FEATURE_REQUIREMENTS: {
			PURPOSE: "Prevent regression and future confusion",
			LOCATION: "Root directory (e.g., QUICKBETSLIP_REQUIREMENTS.md)",
			CONTENT: [
				"Overview and critical requirements",
				"Flow management rules and constraints", 
				"Code quality standards specific to the feature",
				"Key files and their responsibilities",
				"Common issues and solutions",
				"Testing checklist and validation process",
				"Maintenance notes and future considerations"
			]
		},
		
		INLINE_CODE_DOCUMENTATION: {
			PURPOSE: "Explain complex business logic and decisions",
			LOCATION: "Directly in code files as comments",
			CONTENT: [
				"Complex function documentation with JSDoc",
				"Business logic explanations for non-obvious code",
				"Critical dependency explanations",
				"Flow state management documentation",
				"Error handling strategy documentation"
			]
		}
	},

	DOCUMENTATION_QUALITY_STANDARDS: [
		"📝 Clear, concise language that explains 'why' not just 'what'",
		"🎯 Focus on preventing future regressions and confusion",
		"🔧 Include specific code examples and file references",
		"✅ Provide testing checklists and validation steps",
		"⚠️ Document known issues, limitations, and workarounds",
		"🔄 Include maintenance guidelines and update procedures",
		"🗺️ Reference related files and dependencies"
	],

	DOCUMENTATION_TEMPLATE: `
# [FEATURE_NAME] Requirements

## Overview
[Brief description of feature purpose and scope]

## Critical Requirements
[List of must-have behaviors and constraints]

## Key Files
[File paths with brief descriptions of responsibilities]

## Code Quality Standards
[Specific standards for this feature]

## Common Issues & Solutions
[Known problems and how to fix them]

## Testing Checklist
[Step-by-step validation process]

## Maintenance Notes
[Guidelines for future developers]
`,

	WHEN_TO_UPDATE_DOCUMENTATION: [
		"📝 Immediately after completing feature implementation",
		"🔧 When fixing bugs that reveal documentation gaps",
		"⚠️ When discovering new edge cases or limitations",
		"🔄 When changing feature behavior or requirements",
		"📚 When other developers encounter confusion about the feature"
	]

} as const;

/**
 * 🤔 DUPLICATION PREVENTION PROTOCOL
 * Critical rule for avoiding duplicate functionality
 */
export const DUPLICATION_PREVENTION = {

	MANDATORY_CHECK: [
		"🔍 BEFORE creating ANY new component, hook, utility, or function",
		"🚨 MUST search the codebase for similar existing functionality",
		"❓ IF you find something similar or are unsure, ASK THE USER",
		"⚠️ Do NOT assume - when in doubt, ask!"
	],

	SEARCH_STRATEGY: [
		"1. Search for related component names in src/components/",
		"2. Search for utility functions in src/libraries/utilities/",
		"3. Search for hooks in existing components",
		"4. Look for similar patterns in the current module",
		"5. Check if GraphQL queries/mutations already exist for data needs"
	],

	QUESTION_TEMPLATE: `
I'm about to create [COMPONENT/UTILITY/FUNCTION] that does [DESCRIPTION].

Before I start coding, I want to check: Do we already have something similar that I could reuse or extend instead?

I searched for [SEARCH_TERMS] and found [WHAT_I_FOUND].

Should I:
1. Use/extend the existing [EXISTING_FUNCTIONALITY]
2. Create new [NEW_FUNCTIONALITY] 
3. Something else?
`,

	WHEN_TO_ASK: [
		"✅ When creating any new component",
		"✅ When writing utility functions",
		"✅ When implementing hooks",
		"✅ When adding GraphQL queries/mutations",
		"✅ When building similar UI patterns",
		"✅ When implementing business logic",
		"✅ When adding validation functions",
		"✅ When creating styled components",
		"✅ When adding error handling patterns",
		"✅ ANY TIME you're not 100% certain functionality doesn't exist"
	],

	EXAMPLES: {
		GOOD_QUESTIONS: [
			"I need to create a betting slip component. I see BettingSlip/ already exists - should I extend it or create a new variant?",
			"I'm implementing currency formatting. I found formatCurrency in utilities/ - can I use this or does it need modification?",
			"I need user authentication state. I see auth patterns in pseudo-pam/ - should I use those or create new?"
		],
		BAD_APPROACH: [
			"Creating new BettingSlip2 component without checking if BettingSlip can be extended",
			"Writing new formatMoney function without checking existing currency utilities",
			"Building new authentication without checking existing auth patterns"
		]
	}
} as const;

/**
 * 🛡️ SAFETY PROTOCOLS
 */
export const SAFETY_PROTOCOLS = {

	RISK_ASSESSMENT: [
		"🔍 Always check what depends on files you're modifying",
		"⚠️ Understand the blast radius of your changes",
		"🔄 Verify backward compatibility is maintained",
		"🧪 Test integration points with existing systems",
		"📊 Monitor for performance regressions"
	],

	ROLLBACK_STRATEGY: [
		"💾 Keep track of all files modified",
		"🔙 Understand how to undo each change",
		"🧪 Test rollback procedure before implementing",
		"📝 Document changes for easy reversal",
		"🚨 Have emergency contact for critical issues"
	],

	CHANGE_VALIDATION: [
		"🔍 Search codebase for imports of modified files",
		"🧪 Run type checking after each significant change",
		"🌐 Test in browser after each component change",
		"📱 Verify mobile responsiveness continuously",
		"🔗 Check Redux DevTools for state consistency"
	]
} as const;

/**
 * 🎯 QUALITY GATES
 * These checkpoints MUST pass before work is considered complete
 */
export const QUALITY_GATES = {

	TECHNICAL_GATES: [
		"TypeScript compilation: ZERO errors",
		"ESLint: ZERO violations",
		"Console errors: ZERO in browser",
		"Build process: Successful completion",
		"Import validation: All imports used and valid"
	],

	FUNCTIONAL_GATES: [
		"Requirements: ALL acceptance criteria met",
		"User interactions: ALL working correctly",
		"Error handling: Graceful failure states",
		"Loading states: Appropriate feedback provided",
		"Success feedback: Clear confirmation of actions"
	],

	INTEGRATION_GATES: [
		"Redux integration: State updates work correctly",
		"API integration: Queries/mutations function properly",
		"Component integration: Proper data flow",
		"Existing functionality: NO regressions introduced",
		"Performance: NO significant degradation"
	],

	ACCESSIBILITY_GATES: [
		"Keyboard navigation: ALL elements accessible",
		"Screen reader: Content properly announced",
		"Focus management: Visible and logical",
		"Semantic HTML: Proper element usage",
		"ARIA attributes: Added where necessary"
	]
} as const;

/**
 * 🚨 EMERGENCY PROCEDURES
 */
export const EMERGENCY_PROCEDURES = {

	IF_SOMETHING_BREAKS: [
		"🛑 STOP making further changes immediately",
		"📝 Document exactly what was changed",
		"🔍 Identify the specific breaking change",
		"🔙 Revert the problematic change if possible",
		"📞 Report the issue with full context and steps to reproduce"
	],

	COMMON_ISSUES_AND_FIXES: {
		TYPESCRIPT_ERRORS: [
			"Check for missing imports",
			"Verify type definitions are correct",
			"Ensure interfaces match actual data structures",
			"Check for typos in property names"
		],
		STYLING_BROKEN: [
			"Verify theme values are being used",
			"Check for CSS syntax errors",
			"Ensure styled-components are properly imported",
			"Validate responsive breakpoints"
		],
		COMPONENT_NOT_RENDERING: [
			"Check for console errors",
			"Verify all props are properly passed",
			"Ensure component is properly exported/imported",
			"Check for missing key props in lists"
		],
		REDUX_ISSUES: [
			"Verify store is properly configured",
			"Check action creators and reducers",
			"Ensure selectors are working correctly",
			"Validate state structure matches expectations"
		]
	}
} as const;

/**
 * ⚠️ CONFLICT DETECTION RESPONSIBILITY
 * Agents MUST check for conflicts between user requests and rules
 */
export const CONFLICT_DETECTION_RESPONSIBILITY = {

	MANDATORY_CONFLICT_CHECK: [
		"🔍 MUST review every user request against relevant rules",
		"⚠️ MUST identify any conflicts before starting work",
		"📢 MUST clearly communicate conflicts to the user",
		"💡 MUST provide rule-compliant alternatives",
		"🛑 MUST NOT proceed until conflicts are resolved"
	],

	CONFLICT_REPORTING_TEMPLATE: `
🚨 RULE CONFLICT DETECTED

**Your Request**: [USER_INSTRUCTION]
**Conflicting Rule**: [SPECIFIC_RULE_FILE] - [RULE_SECTION]
**Why It Conflicts**: [CLEAR_EXPLANATION]
**Rule Purpose**: [WHY_RULE_EXISTS]

**Suggested Alternatives**:
1. [ALTERNATIVE_1]
2. [ALTERNATIVE_2]  
3. [ALTERNATIVE_3]

Would you like me to proceed with one of these alternatives?
`,

	COMMON_CONFLICT_TYPES: [
		"File modification restrictions (safety-rules.ts)",
		"Hardcoded values vs. theme system (styling-rules.ts)",
		"Duplicate functionality creation (safety-rules.ts)",
		"Pattern violations (component-rules.ts, redux-rules.ts)",
		"Security standard violations (quality-rules.ts)",
		"Architecture principle violations (multiple rules)"
	]
} as const;

/**
 * 🕳️ RULE GAP DETECTION
 * Agents MUST identify and report areas not covered by existing rules
 */
export const RULE_GAP_DETECTION = {

	MANDATORY_RESPONSIBILITY: [
		"🔍 MUST identify areas not covered by existing rules",
		"📢 MUST report rule gaps when encountered",
		"🎯 MUST suggest what new rules might be needed",
		"⏸️ MUST pause and discuss before proceeding in uncharted areas"
	],

	REPORTING_TEMPLATE: `
🚨 RULE GAP DETECTED

**Area Encountered**: [Specific area/technology/pattern not covered]
**Current Rules Coverage**: [What rules exist that are related]
**Gap Identified**: [What's missing from current rules]
**Suggested New Rule**: [What rule should be created]
**Risk Level**: [Low/Medium/High - based on potential impact]

**Recommendation**: Create new rules for this area before proceeding.
`,

	COMMON_GAP_AREAS: [
		"New technologies or libraries not covered in existing rules",
		"Specific business logic patterns unique to gambling/sportsbook",
		"Integration with external services (Kambi, payment providers)",
		"Performance optimization patterns for large datasets",
		"Security implementation patterns for financial transactions",
		"Testing strategies for specific gambling features",
		"Deployment and CI/CD processes",
		"Database and data handling patterns",
		"Mobile-specific implementation patterns",
		"Real-time data handling (live betting, odds updates)",
		"User state management beyond standard Redux patterns"
	],

	PAUSE_AND_DISCUSS_TRIGGERS: [
		"Implementing new external integrations",
		"Working with financial/payment processing",
		"Creating new authentication/security patterns",
		"Handling sensitive user data",
		"Implementing new real-time features",
		"Working with gambling regulation compliance",
		"Creating new testing patterns for complex features"
	]
} as const;

/**
 * 📋 CRITICAL ACKNOWLEDGMENT TEMPLATE
 * Agent MUST respond with this before ANY work
 */
export const CRITICAL_ACKNOWLEDGMENT = `
🚨 CRITICAL RULES ACKNOWLEDGMENT:

✅ I have read and understand the ABSOLUTE PROHIBITIONS
✅ I will follow ALL MANDATORY REQUIREMENTS  
✅ I will ASK BEFORE CREATING if unsure whether similar functionality exists
✅ I understand the SAFETY PROTOCOLS and will apply them
✅ I will ensure ALL QUALITY GATES pass before completion
✅ I know the EMERGENCY PROCEDURES if something goes wrong
✅ I will check for CONFLICTS between user requests and rules
✅ I will IDENTIFY and REPORT any rule gaps I encounter

I am ready to proceed safely and responsibly.
` as const;

/**
 * 🎯 QUICK DECISION MATRIX
 * Use this for fast decision making
 */
export const QUICK_DECISION_MATRIX = {

	"Should I modify this file?": {
		"Is it in the restricted areas list?": "NO - Do not modify",
		"Is it related to my specific task?": "MAYBE - Check with safety rules",
		"Can I achieve my goal by creating new files instead?": "YES - Create new files",
		"Does the task explicitly require modifying this file?": "YES - Proceed with caution"
	},

	"Should I create new functionality?": {
		"Am I 100% certain nothing similar exists?": "IF NO - ASK USER before proceeding",
		"Does similar functionality already exist?": "NO - Import and use existing",
		"Can existing functionality be extended?": "YES - Extend rather than duplicate",
		"Is this truly unique functionality?": "YES - Create new with proper patterns",
		"Would this duplicate existing code?": "NO - Find and reuse existing code"
	},

	"Is my implementation complete?": {
		"Do all quality gates pass?": "If NO - Continue working",
		"Are all requirements met?": "If NO - Address missing requirements",
		"Have I tested thoroughly?": "If NO - Complete testing",
		"Is the code production-ready?": "If YES - Ready for review"
	}
} as const;

/**
 * 📖 CONCRETE EXAMPLES (Referenced Files)
 * These files demonstrate critical patterns and restrictions
 */

// Core application files (RESTRICTED)
// @src/index.single-spa.tsx
// @src/redux/store.ts  
// @package.json

// Example of proper component structure
// @src/components/App/index.tsx

// Example of brand theming usage (DO NOT hardcode colors)
// @../sportsbook-content.eu/assets/botemania/themes/theme.json