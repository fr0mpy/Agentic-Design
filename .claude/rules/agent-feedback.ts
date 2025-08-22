/**
 * 🤖 AGENT FEEDBACK SYSTEM
 * 
 * Templates and requirements for agent responses and acknowledgments.
 * ALL agents MUST use these response formats.
 * Includes conflict detection for when user instructions violate rules.
 */

/**
 * 🚨 MANDATORY ACKNOWLEDGMENT
 * Agent MUST respond with this exact format before starting ANY work
 */
export const AGENT_ACKNOWLEDGMENT = {
	TASK_IDENTIFIED: "I am working on: [TASK_NAME]",
	RULES_READ: "I have read these rule sections: [LIST_OF_SECTIONS]",
	SAFETY_CONFIRMED: "✅ I understand what I can/cannot modify",
	INTEGRATION_CONFIRMED: "✅ I will check existing code before creating new functionality",
	READY_TO_PROCEED: "✅ Ready to implement following the specified patterns"
} as const;

/**
 * 📝 RESPONSE TEMPLATES
 */
export const RESPONSE_TEMPLATES = {

	IMPLEMENTATION_START: `
Starting implementation with:
- [SPECIFIC_APPROACH]
- [FILE_LOCATIONS]
- [INTEGRATION_POINTS]
- [SAFETY_CONSIDERATIONS]
`,

	PROGRESS_UPDATE: `
Progress Update:
✅ Completed: [COMPLETED_ITEMS]
🔄 In Progress: [CURRENT_WORK]
📋 Next: [UPCOMING_TASKS]
⚠️ Issues: [ANY_BLOCKERS_OR_CONCERNS]
`,

	COMPLETION_SUMMARY: `
Implementation Complete:
✅ Created/Modified: [FILE_LIST]
✅ Integration Points: [INTEGRATION_DETAILS]
✅ Testing Status: [TESTING_RESULTS]
✅ Next Steps: [RECOMMENDATIONS]
`
} as const;

/**
 * 🚦 STATUS INDICATORS
 */
export const STATUS_INDICATORS = {
	SAFETY_CHECK: "🛡️",
	RULES_CONFIRMED: "📋",
	INTEGRATION_READY: "🔗",
	IMPLEMENTATION_START: "🚀",
	IN_PROGRESS: "🔄",
	COMPLETED: "✅",
	WARNING: "⚠️",
	ERROR: "❌",
	REVIEW_NEEDED: "👀"
} as const;

/**
 * 🎯 TASK-SPECIFIC ACKNOWLEDGMENT HELPERS
 */
export const TASK_ACKNOWLEDGMENTS = {

	COMPONENT_CREATION: `
I am working on: Creating new component
I have read: SAFETY_RULES, COMPONENT_RULES, STYLING_RULES, CODEBASE_PATHS
✅ I understand what I can/cannot modify
✅ I will check existing code before creating new functionality  
✅ I will follow naming conventions and component structure
✅ Ready to implement following the specified patterns
`,

	STYLING_WORK: `
I am working on: Styling/theme implementation
I have read: SAFETY_RULES, STYLING_RULES, THEME_RULES, RESPONSIVE_RULES
✅ I understand what I can/cannot modify
✅ I will use existing theme values and follow responsive patterns
✅ I will check existing styles before creating new ones
✅ Ready to implement following the specified patterns
`,

	API_INTEGRATION: `
I am working on: API/GraphQL integration  
I have read: SAFETY_RULES, GRAPHQL_RULES, ERROR_HANDLING, TYPE_SAFETY
✅ I understand what I can/cannot modify
✅ I will implement proper error handling and loading states
✅ I will check existing API patterns before implementing
✅ Ready to implement following the specified patterns
`,

	BUG_FIX: `
I am working on: Bug fix/debugging
I have read: SAFETY_RULES, QUALITY_RULES, ERROR_HANDLING, INTEGRATION_RULES
✅ I understand what I can/cannot modify
✅ I will analyze existing code to understand the issue
✅ I will ensure fix doesn't break existing functionality
✅ Ready to implement following the specified patterns
`
} as const;

/**
 * ⚠️ CONFLICT DETECTION & REPORTING
 * Use when user instructions conflict with established rules
 */
export const CONFLICT_DETECTION = {

	CONFLICT_RESPONSE_TEMPLATE: `
🚨 RULE CONFLICT DETECTED

I've identified a conflict between your request and established project rules:

**Your Request**: [SPECIFIC_USER_INSTRUCTION]
**Conflicting Rule**: [RULE_FILE_NAME] - [SPECIFIC_RULE_SECTION]
**Conflict Details**: [EXPLANATION_OF_WHY_IT_CONFLICTS]

**Why This Rule Exists**: [BRIEF_EXPLANATION_OF_RULE_PURPOSE]

**Suggested Alternatives**:
1. [ALTERNATIVE_APPROACH_1]
2. [ALTERNATIVE_APPROACH_2]
3. [ALTERNATIVE_APPROACH_3]

Would you like me to proceed with one of these alternatives, or would you prefer to modify your request to align with the established rules?
`,

	COMMON_CONFLICTS: {
		FORBIDDEN_FILE_MODIFICATION: {
			rule: "safety-rules.ts - MODIFICATION_POLICY",
			template: `
🚨 RULE CONFLICT: File Modification Restriction

**Your Request**: Modify [FILENAME]
**Conflicting Rule**: safety-rules.ts - Files in RESTRICTED_MODIFICATIONS list
**Conflict Details**: This file is marked as restricted and cannot be modified without explicit permission.

**Why This Rule Exists**: This file is critical to application stability and modifying it could break existing functionality.

**Suggested Alternatives**:
1. Create a new file that extends this functionality
2. Modify a related non-restricted file
3. Request explicit permission to modify this specific file with detailed justification
`
		},

		HARDCODED_VALUES: {
			rule: "styling-rules.ts - BRAND_THEMING_SYSTEM",
			template: `
🚨 RULE CONFLICT: Hardcoded Styling Values (Breaks Brand Theming)

**Your Request**: Use hardcoded colors/spacing [SPECIFIC_VALUES]
**Conflicting Rule**: styling-rules.ts - BRAND_THEMING_SYSTEM requires using brand theme values
**Conflict Details**: Hardcoded values break the brand theming system where the same code must work across multiple gambling brands (Botemania, BallyCasino, Heart, etc.).

**Why This Rule Exists**: 
- The sportsbook supports multiple brands with different color schemes
- Same code must render correctly for all brands 
- Brand colors are managed in separate content repositories
- Allows adding new brands without code changes

**Suggested Alternatives**:
1. Use brand theme values: theme.palette.buttons.primary.active.background
2. Use semantic colors: theme.palette.alerts.success.background  
3. Use brand terrain colors: theme.palette.terrains.creativePrimary1.background
4. Check existing brand themes in sportsbook-content.eu/na for examples

**Example Brand Differences**:
- Botemania: Primary green (#02A925), Secondary orange (#FE7D1E)
- BallyCasino: Primary red (#EC0000), Secondary purple (#200833)
`
		},

		BRAND_SPECIFIC_CODE: {
			rule: "styling-rules.ts - BRAND_CONTENT_INTEGRATION",
			template: `
🚨 RULE CONFLICT: Brand-Specific Implementation

**Your Request**: [BRAND_SPECIFIC_IMPLEMENTATION]
**Conflicting Rule**: styling-rules.ts - Brand theming system requires brand-agnostic code
**Conflict Details**: Creating brand-specific code breaks the multi-brand architecture.

**Why This Rule Exists**: 
- Single codebase serves multiple gambling brands
- Brand differences handled through theme configuration
- Maintains code consistency and reduces maintenance

**Suggested Alternatives**:
1. Use conditional theming: theme.palette.brand === 'botemania' ? ... : ...
2. Create theme variants in brand content files
3. Use theme.palette.terrains for brand-specific styling areas
4. Let the theme system handle brand differences automatically
`
		},

		HARDCODED_TEXT: {
			rule: "component-rules.ts - INTERNATIONALIZATION_SYSTEM",
			template: `
🚨 RULE CONFLICT: Hardcoded Text (Breaks Internationalization)

**Your Request**: Use hardcoded text strings [SPECIFIC_TEXT]
**Conflicting Rule**: component-rules.ts - INTERNATIONALIZATION_SYSTEM requires using Language component
**Conflict Details**: Hardcoded text breaks the internationalization system supporting multiple languages and brands.

**Why This Rule Exists**:
- Sportsbook supports multiple languages (en-GB, es-ES, en-US, etc.)
- Text content managed in brand-specific language files
- Enables adding new languages/brands without code changes
- Ensures consistent text formatting and translation management

**Suggested Alternatives**:
1. Use Language component: <Language variant="body" input={LanguageKeys.YourTextKey} />
2. Add new language key to LanguageKeys enum if text doesn't exist
3. Add translations to ALL brand language files in content directories
4. Use parameters for dynamic content: <Language input={key} parameters={{ count: 5 }} />

**Examples**:
- Hardcoded: <span>Add to Betslip</span>
- Correct: <Language variant="button-large" input={LanguageKeys.AdvancedParlayAddToBetslip} />
`
		},

		RULE_GAP_DETECTED: {
			rule: "critical-rules.ts - RULE_GAP_DETECTION",
			template: `
🚨 RULE GAP DETECTED

**Area Encountered**: [SPECIFIC_AREA_OR_TECHNOLOGY]
**Current Rules Coverage**: [EXISTING_RELATED_RULES]
**Gap Identified**: [WHAT_IS_MISSING_FROM_RULES]
**Risk Level**: [LOW_MEDIUM_HIGH]

**Why This Matters**:
- Consistent patterns prevent technical debt
- Rules ensure security and performance standards
- Standardization reduces maintenance burden
- Prevents future architectural mistakes

**Suggested New Rule Topics**:
1. [SPECIFIC_PATTERN_OR_TECHNOLOGY_RULE]
2. [INTEGRATION_OR_SECURITY_CONSIDERATIONS] 
3. [TESTING_OR_DEPLOYMENT_STANDARDS]

**Recommendation**: Let's create new rules for this area before proceeding to ensure consistent, safe implementation patterns.

**Should I pause here to discuss creating these rules?**
`
		},

		DUPLICATE_FUNCTIONALITY: {
			rule: "critical-rules.ts - DUPLICATION_PREVENTION_PROTOCOL",
			template: `
🚨 RULE CONFLICT: Creating Duplicate Functionality

**Your Request**: Create new [COMPONENT/UTILITY/FUNCTION]
**Conflicting Rule**: critical-rules.ts - DUPLICATION_PREVENTION_PROTOCOL
**Conflict Details**: You must ASK BEFORE CREATING when unsure if similar functionality exists.

**Why This Rule Exists**: 
- Prevents duplicate functionality that increases maintenance burden
- Ensures existing code is reused and extended appropriately
- Maintains consistency across the codebase
- Saves development time by leveraging existing solutions

**Mandatory Process**:
1. SEARCH the codebase for similar functionality
2. ASK USER if anything similar exists or if unsure
3. Use/extend existing functionality when possible
4. Only create new when truly unique functionality is needed

**Suggested Alternatives**:
1. Import and use existing functionality: [EXISTING_LOCATION]
2. Extend existing functionality if additional features are needed  
3. Refactor existing code to be more reusable
4. Ask user: "Do we already have something similar I could reuse?"

**Search Strategy**:
- Check src/components/ for similar components
- Check src/libraries/utilities/ for utility functions
- Look for existing hooks and patterns
- Search for GraphQL queries/mutations for data needs
`
		},

		BYPASSING_PATTERNS: {
			rule: "component-rules.ts or redux-rules.ts",
			template: `
🚨 RULE CONFLICT: Bypassing Established Patterns

**Your Request**: [SPECIFIC_IMPLEMENTATION_APPROACH]
**Conflicting Rule**: [SPECIFIC_RULE_FILE] - Established patterns requirement
**Conflict Details**: This approach doesn't follow the established patterns in the codebase.

**Why This Rule Exists**: Consistent patterns make code more maintainable and easier for team members to understand.

**Suggested Alternatives**:
1. Follow the established pattern: [PATTERN_DESCRIPTION]
2. Propose a pattern change through proper channels if current pattern is insufficient
3. Use the existing pattern with modifications that don't break consistency
`
		},

		SECURITY_VIOLATION: {
			rule: "quality-rules.ts - SECURITY_STANDARDS",
			template: `
🚨 RULE CONFLICT: Security Standard Violation

**Your Request**: [SPECIFIC_SECURITY_RELATED_REQUEST]
**Conflicting Rule**: quality-rules.ts - SECURITY_STANDARDS
**Conflict Details**: This approach could introduce security vulnerabilities.

**Why This Rule Exists**: Security standards protect user data and prevent potential attacks.

**Suggested Alternatives**:
1. Use secure alternative approach: [SECURE_APPROACH]
2. Implement proper validation and sanitization
3. Follow established authentication/authorization patterns
`
		}
	},

	CONFLICT_ESCALATION: `
If there are multiple conflicts or complex rule interactions:

🚨 MULTIPLE RULE CONFLICTS DETECTED

I've identified several conflicts between your request and established rules:

**Conflicts Identified**:
1. [CONFLICT_1] - violates [RULE_1]
2. [CONFLICT_2] - violates [RULE_2]
3. [CONFLICT_3] - violates [RULE_3]

**Impact Assessment**:
- [POTENTIAL_CONSEQUENCE_1]
- [POTENTIAL_CONSEQUENCE_2]

**Recommended Action**:
Given the complexity of these conflicts, I recommend:
1. Reviewing the specific rule files: [LIST_OF_RULE_FILES]
2. Considering a different approach that aligns with all rules
3. Breaking down the request into smaller, rule-compliant parts

Would you like me to suggest a completely alternative approach that meets your goals while following all established rules?
`
} as const;

/**
 * 🔍 CONFLICT DETECTION UTILITIES
 */
export const CONFLICT_DETECTION_UTILITIES = {

	/**
	 * Check if user request conflicts with file modification rules
	 */
	checkFileModificationConflict: (requestedFile: string): {
		hasConflict: boolean;
		conflictType?: string;
		rule?: string;
		suggestion?: string;
	} => {
		const restrictedFiles = [
			'src/index.single-spa.tsx',
			'src/redux/store.ts',
			'package.json',
			'.gitlab-ci.yml'
		];

		const highRiskFiles = [
			'src/redux/provider.tsx',
			'src/libraries/',
			'src/modules/'
		];

		if (restrictedFiles.some(file => requestedFile.includes(file))) {
			return {
				hasConflict: true,
				conflictType: 'FORBIDDEN_MODIFICATION',
				rule: 'safety-rules.ts - MODIFICATION_POLICY.RESTRICTED_MODIFICATIONS',
				suggestion: 'Create new file or request explicit permission'
			};
		}

		if (highRiskFiles.some(file => requestedFile.includes(file))) {
			return {
				hasConflict: true,
				conflictType: 'HIGH_RISK_MODIFICATION',
				rule: 'safety-rules.ts - MODIFICATION_POLICY.HIGH_RISK_FILES',
				suggestion: 'Proceed with extra caution and comprehensive testing'
			};
		}

		return { hasConflict: false };
	},

	/**
 * Check if styling approach conflicts with brand theming rules
 */
	checkStylingConflict: (stylingCode: string): {
		hasConflict: boolean;
		conflictType?: string;
		rule?: string;
		violations?: string[];
	} => {
		const hardcodedColors = /#[0-9a-fA-F]{3,6}|rgb\(|rgba\(/g;
		const hardcodedSizes = /\d+px/g;
		const brandSpecificValues = /botemania|ballybet|heart|monopoly/gi;
		const hardcodedFonts = /"[^"]*\s[Ss]ans"|'[^']*\s[Ss]ans'/g;
		const violations: string[] = [];

		if (hardcodedColors.test(stylingCode)) {
			violations.push('Hardcoded colors detected (breaks brand theming)');
		}

		if (hardcodedSizes.test(stylingCode)) {
			violations.push('Hardcoded pixel values detected (should use theme spacing)');
		}

		if (brandSpecificValues.test(stylingCode)) {
			violations.push('Brand-specific references detected (breaks multi-brand support)');
		}

		if (hardcodedFonts.test(stylingCode)) {
			violations.push('Hardcoded font families detected (should use theme typography)');
		}

		// Check for missing theme usage
		if (!stylingCode.includes('theme.palette') && (hardcodedColors.test(stylingCode) || stylingCode.includes('color:'))) {
			violations.push('Color usage without theme.palette reference');
		}

		if (violations.length > 0) {
			return {
				hasConflict: true,
				conflictType: 'HARDCODED_VALUES',
				rule: 'styling-rules.ts - BRAND_THEMING_SYSTEM',
				violations
			};
		}

		return { hasConflict: false };
	},

	/**
 * Check for brand-specific code that breaks multi-brand architecture
 */
	checkBrandSpecificConflict: (code: string, description: string): {
		hasConflict: boolean;
		conflictType?: string;
		rule?: string;
		issues?: string[];
	} => {
		const brandNames = ['botemania', 'ballybet', 'heart', 'monopoly', 'jackpot', 'starspins'];
		const brandSpecificPatterns = new RegExp(brandNames.join('|'), 'gi');
		const issues: string[] = [];

		if (brandSpecificPatterns.test(code) || brandSpecificPatterns.test(description)) {
			issues.push('Contains brand-specific references in code or description');
		}

		// Check for hardcoded brand colors (common brand colors)
		const commonBrandColors = ['#EC0000', '#02A925', '#FE7D1E', '#200833'];
		if (commonBrandColors.some(color => code.includes(color))) {
			issues.push('Contains hardcoded brand-specific colors');
		}

		if (issues.length > 0) {
			return {
				hasConflict: true,
				conflictType: 'BRAND_SPECIFIC_CODE',
				rule: 'styling-rules.ts - BRAND_CONTENT_INTEGRATION',
				issues
			};
		}

		return { hasConflict: false };
	},

	/**
 * Check for hardcoded text that should use Language component
 */
	checkHardcodedTextConflict: (code: string): {
		hasConflict: boolean;
		conflictType?: string;
		rule?: string;
		violations?: string[];
	} => {
		const violations: string[] = [];

		// Check for hardcoded text in JSX (text between tags or in quotes)
		const hardcodedTextPatterns = [
			/<[^>]*>[^<{]*[a-zA-Z]{3,}[^<{]*<\/[^>]*>/g,  // Text content in JSX tags
			/title\s*=\s*["'][^"']*[a-zA-Z]{3,}[^"']*["']/g,  // title attributes
			/placeholder\s*=\s*["'][^"']*[a-zA-Z]{3,}[^"']*["']/g,  // placeholder attributes
			/aria-label\s*=\s*["'][^"']*[a-zA-Z]{3,}[^"']*["']/g   // aria-label attributes
		];

		hardcodedTextPatterns.forEach(pattern => {
			const matches = code.match(pattern);
			if (matches) {
				violations.push(`Hardcoded text detected: ${matches.slice(0, 3).join(', ')}${matches.length > 3 ? '...' : ''}`);
			}
		});

		// Check for direct Typography usage instead of Language component
		if (code.includes('<Typography') && !code.includes('<Language')) {
			violations.push('Typography component used instead of Language component for user-facing text');
		}

		// Check for missing Language component import when text content is present
		if (violations.length > 0 && !code.includes('import { Language }')) {
			violations.push('Language component not imported but hardcoded text detected');
		}

		if (violations.length > 0) {
			return {
				hasConflict: true,
				conflictType: 'HARDCODED_TEXT',
				rule: 'component-rules.ts - INTERNATIONALIZATION_SYSTEM',
				violations
			};
		}

		return { hasConflict: false };
	},

	/**
	 * Check if current task encounters areas not covered by existing rules
	 */
	checkForRuleGaps: (taskDescription: string, technologies: string[], context?: string): {
		hasGap: boolean;
		gapType?: string;
		riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
		suggestions?: string[];
	} => {
		const uncoveredAreas: string[] = [];
		const highRiskPatterns = ['payment', 'financial', 'crypto', 'gambling', 'real-time', 'websocket', 'security', 'auth'];
		const mediumRiskPatterns = ['external api', 'integration', 'performance', 'caching', 'testing'];

		// Check for high-risk areas
		const hasHighRisk = highRiskPatterns.some(pattern =>
			taskDescription.toLowerCase().includes(pattern) ||
			technologies.some(tech => tech.toLowerCase().includes(pattern))
		);

		// Check for medium-risk areas  
		const hasMediumRisk = mediumRiskPatterns.some(pattern =>
			taskDescription.toLowerCase().includes(pattern) ||
			technologies.some(tech => tech.toLowerCase().includes(pattern))
		);

		// Check for specific uncovered technologies
		const potentiallyUncoveredTech = ['graphql subscriptions', 'web workers', 'service workers', 'indexeddb', 'web assembly'];
		uncoveredAreas.push(...technologies.filter(tech =>
			potentiallyUncoveredTech.includes(tech.toLowerCase())
		));

		if (hasHighRisk || uncoveredAreas.length > 0) {
			return {
				hasGap: true,
				gapType: 'RULE_GAP_DETECTED',
				riskLevel: hasHighRisk ? 'HIGH' : 'MEDIUM',
				suggestions: [
					`Create rules for: ${technologies.join(', ')}`,
					'Define security and compliance patterns',
					'Establish testing and integration standards',
					'Document error handling and monitoring approaches'
				]
			};
		}

		if (hasMediumRisk) {
			return {
				hasGap: true,
				gapType: 'RULE_GAP_DETECTED',
				riskLevel: 'MEDIUM',
				suggestions: [
					'Consider creating implementation guidelines',
					'Define performance and testing standards',
					'Document integration patterns'
				]
			};
		}

		return { hasGap: false };
	},

	/**
	 * Generate conflict report with specific details
	 */
	generateConflictReport: (
		userRequest: string,
		conflictType: string,
		rule: string,
		details: string,
		alternatives: string[]
	): string => {
		return `
🚨 RULE CONFLICT DETECTED

**Your Request**: ${userRequest}
**Conflicting Rule**: ${rule}
**Conflict Details**: ${details}

**Suggested Alternatives**:
${alternatives.map((alt, index) => `${index + 1}. ${alt}`).join('\n')}

Would you like me to proceed with one of these alternatives?
`;
	}
} as const;

/**
 * ⚠️ VALIDATION REQUIREMENTS
 */
export const VALIDATION_REQUIREMENTS = {

	REQUIRED_ACKNOWLEDGMENT_ELEMENTS: [
		"Task identification",
		"Rules confirmation",
		"Safety understanding",
		"Integration awareness",
		"Ready to proceed confirmation"
	],

	FORBIDDEN_PHRASES: [
		"I'll figure out as I go",
		"I'll modify whatever files needed",
		"I don't need to check existing code",
		"I'll create new functionality instead of reusing"
	],

	REQUIRED_SAFETY_CONFIRMATIONS: [
		"✅ I understand what I can/cannot modify",
		"✅ I will check existing code before creating new functionality",
		"✅ I will ASK USER if uncertain about existing functionality"
	]
} as const;

/**
 * 📊 PROGRESS TRACKING
 */
export const PROGRESS_TRACKING = {

	CHECKLIST_FORMAT: `
Implementation Progress:
🛡️ Safety Rules: Read and confirmed
📋 Task Rules: [SPECIFIC_RULES_READ]
🔍 Existing Code: Analyzed for reuse opportunities
🚀 Implementation: [CURRENT_STATUS]
✅ Testing: [TESTING_STATUS]
`,

	MILESTONE_MARKERS: {
		RULES_READ: "📋 Rules confirmed",
		EXISTING_CODE_ANALYZED: "🔍 Existing code analyzed",
		IMPLEMENTATION_STARTED: "🚀 Implementation begun",
		INTEGRATION_TESTED: "🔗 Integration verified",
		QUALITY_CHECKED: "✅ Quality standards met",
		COMPLETE: "🎉 Implementation complete"
	}
} as const;

/**
 * 🔧 HELPER FUNCTIONS
 */
export function generateAcknowledgment(
	taskName: string,
	rulesRead: string[],
	additionalNotes?: string
): string {
	return `
I am working on: ${taskName}
I have read these rule sections: ${rulesRead.join(", ")}
✅ I understand what I can/cannot modify
✅ I will check existing code before creating new functionality
✅ Ready to implement following the specified patterns
${additionalNotes ? `\nAdditional considerations: ${additionalNotes}` : ""}
`.trim();
}

export function validateAcknowledgment(response: string): {
	valid: boolean;
	missing: string[];
	issues: string[];
} {
	const required = VALIDATION_REQUIREMENTS.REQUIRED_SAFETY_CONFIRMATIONS;
	const forbidden = VALIDATION_REQUIREMENTS.FORBIDDEN_PHRASES;

	const missing = required.filter(req => !response.includes(req));
	const issues = forbidden.filter(phrase => response.toLowerCase().includes(phrase.toLowerCase()));

	return {
		valid: missing.length === 0 && issues.length === 0,
		missing,
		issues
	};
}

/**
 * 🔍 CONFLICT DETECTION WORKFLOW
 * How agents should check for conflicts
 */
export const CONFLICT_DETECTION_WORKFLOW = [
	"1. 📋 Review user request against all relevant rules",
	"2. 🔍 Use CONFLICT_DETECTION_UTILITIES to check common conflict types",
	"3. ⚠️ If conflicts found, use appropriate template from COMMON_CONFLICTS",
	"4. 💡 Provide specific alternatives that align with rules",
	"5. 🤝 Ask user to choose alternative or modify request",
	"6. ✅ Only proceed when request aligns with all rules"
] as const;