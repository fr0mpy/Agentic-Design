/**
 * 📁 CODEBASE PATHS - Essential Navigation Points
 * 
 * Key entry points and critical paths for navigating the sportsbook-mfe project.
 * Focus on essential top-level navigation, not comprehensive directory listing.
 */

/**
 * 🎯 ESSENTIAL ENTRY POINTS
 */
export const ESSENTIAL_PATHS = {

	// Critical Application Files
	MAIN_ENTRY: "src/index.single-spa.tsx",
	REDUX_STORE: "src/redux/store.ts",
	REDUX_PROVIDER: "src/redux/provider.tsx",

	// Top-Level Directories
	COMPONENTS: "src/components/",
	LIBRARIES: "src/libraries/",
	MODULES: "src/modules/",
	STYLES: "src/styles/",
	TYPES: "src/types/",

	// Brand Content (Sibling Projects)
	BRAND_CONTENT_EU: "../sportsbook-content.eu/",
	BRAND_CONTENT_NA: "../sportsbook-content.na/",

	// Development Environment
	HARNESS: "harness/",

	// Configuration
	PACKAGE_JSON: "package.json",
	JEST_CONFIG: "jest.config.js"
} as const;

/**
 * 📚 KEY LIBRARIES & MODULES
 */
export const KEY_AREAS = {

	// Core Libraries
	LIBRARIES: {
		browser: "src/libraries/browser/ - Browser utilities, services, and environment detection",
		logging: "src/libraries/logging/ - Centralized logging system with components and services",
		utilities: "src/libraries/utilities/ - Shared helpers, components, and common functionality"
	},

	// Business Modules
	MODULES: {
		configuration: "src/modules/configuration/ - App configuration and environment setup",
		footer: "src/modules/footer/ - Footer components and functionality",
		"kambi-sportsbook": "src/modules/kambi-sportsbook/ - Kambi sportsbook integration and widgets",
		"pseudo-pam": "src/modules/pseudo-pam/ - Authentication and user management simulation",
		"sports-common": "src/modules/sports-common/ - Shared sports betting functionality",
		sportsbook: "src/modules/sportsbook/ - Main sportsbook features and components"
	},

	// Key Components
	CORE_COMPONENTS: {
		App: "src/components/App/ - Main application wrapper and initialization",
		Router: "src/components/Router/ - Application routing and navigation",
		Sportsbook: "src/components/Sportsbook/ - Primary sportsbook interface",
		DataFlowManager: "src/components/DataFlowManager/ - Data flow coordination and management",
		DialogManager: "src/components/DialogManager/ - Modal and dialog management",
		Language: "src/modules/configuration/components/Language/ - Internationalization component for all user-facing text"
	},

	// Key Configuration Systems
	LANGUAGE_SYSTEM: {
		enums: "@src/modules/configuration/redux/language/enums.ts - LanguageKeys enum with all text keys",
		component: "@src/modules/configuration/components/Language/index.tsx - Custom Language component",
		contentFiles: "@../sportsbook-content.eu/assets/heart/languages/en-GB.json - Brand-specific translations example"
	},

	// Project Documentation
	DOCUMENTATION: {
		prds: "@.claude/docs/ - Product Requirements Documents and implementation guides",
		quickBetslipPRD: "@.claude/docs/quickbetslip-prd.md - Complete QuickBetslip implementation guide with codebase alignment"
	}
} as const;

/**
 * 🎯 NEW CODE PLACEMENT
 */
export const NEW_CODE_PLACEMENT = {

	// Component Creation
	COMPONENTS: "src/components/[ComponentName]/",
	COMPONENT_PATTERN: "index.tsx + styles.ts + __tests__/",

	// Utilities & Helpers  
	UTILITIES: "src/libraries/utilities/helpers/",
	UTILITY_COMPONENTS: "src/libraries/utilities/components/",

	// Types & Definitions
	TYPES: "src/types/[featureArea]/",
	ENUMS: "src/types/enums/",

	// Module Extensions
	MODULE_FEATURES: "src/modules/[moduleName]/[featureName]/"
} as const;

/**
 * 🚫 CRITICAL RESTRICTIONS
 */
export const CRITICAL_RESTRICTIONS = {

	// NEVER modify without explicit permission
	FORBIDDEN_FILES: [
		"src/index.single-spa.tsx",
		"src/redux/store.ts",
		"package.json",
		".gitlab-ci.yml"
	],

	// Handle with extreme care
	HIGH_RISK_DIRECTORIES: [
		"src/libraries/",
		"src/modules/"
	],

	// External brand content (read-only)
	EXTERNAL_CONTENT: [
		"../sportsbook-content.eu/",
		"../sportsbook-content.na/"
	]
} as const;