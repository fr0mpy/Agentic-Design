/**
 * 🎯 BETSLIP FEATURE RULES
 * 
 * Rules specific to the Betslip feature and its various UI modes
 */

/**
 * 🏗️ ARCHITECTURE PRINCIPLES
 */
export const BETSLIP_ARCHITECTURE = {
	CORE_PRINCIPLE: [
		"Betslip is the MAIN FEATURE - QuickBetslip is just a UI mode",
		"Components should be named as parts of 'Betslip' not 'QuickBetslip'",
		"Shared components serve ALL betslip modes (standard, drawer, quick, etc.)",
		"Different UI modes = different presentation, same underlying functionality"
	],

	NAMING_CONVENTIONS: [
		"✅ CORRECT: BetslipDrawer, BetslipContent, BetslipHeader",
		"✅ CORRECT: StakeInput, BetDetails, CTAButton (generic components)",
		"❌ WRONG: QuickBetslipDrawer, QuickBetslipContent, QuickBetslipHeader",
		"❌ WRONG: QuickStakeInput, QuickBetDetails (unless truly unique to quick mode)"
	],

	COMPONENT_HIERARCHY: `
	Betslip/ (Main feature)
	├── components/
	│   ├── BetslipDrawer/ (Material-UI drawer mode)
	│   ├── BetslipGrid/ (Standard grid mode)
	│   ├── BetslipContent/ (Shared content container)
	│   ├── BetslipHeader/ (Header - adapts to mode)
	│   ├── StakeSection/ (Stake input + keypad)
	│   ├── BetDetails/ (Bet information display)
	│   ├── CTASection/ (Place bet buttons)
	│   └── ReceiptModal/ (Success modal)
	├── hooks/
	│   ├── useBetslip.ts (Main business logic)
	│   ├── useStakeInput.ts (Stake management)
	│   └── useBetValidation.ts (Validation logic)
	└── modes/
	    ├── DrawerMode/ (Mobile drawer UI)
	    ├── GridMode/ (Desktop grid UI)
	    └── QuickMode/ (Quick bet specific logic)
	`
} as const;

/**
 * 🎯 UI MODE SYSTEM
 */
export const UI_MODES = {
	AVAILABLE_MODES: [
		"standard: Traditional betslip layout (desktop/tablet)",
		"drawer: Bottom slide-up drawer (mobile)",
		"quick: Single bet optimized UI",
		"receipt: Success state display"
	],

	MODE_SWITCHING_RULES: [
		"UI mode determined by: device size + selection count + user preference",
		"Same Redux state used across all modes",
		"Components adapt behavior based on current mode",
		"Mode-specific logic goes in hooks, not components"
	],

	RESPONSIVE_BEHAVIOR: [
		"Mobile (< 768px): Default to drawer mode",
		"Tablet (768px - 1024px): Hybrid - drawer for quick bets, standard for multiple",
		"Desktop (> 1024px): Standard mode preferred",
		"Always respect user manual mode switching"
	]
} as const;

/**
 * 📱 QUICK BET SPECIFIC RULES
 */
export const QUICK_BET_RULES = {
	WHEN_TO_USE: [
		"Single selection added to empty betslip",
		"Mobile/tablet devices (responsive trigger)",
		"User explicitly chooses quick bet mode",
		"Promotional campaigns requiring quick bet flow"
	],

	UNIQUE_FEATURES: [
		"Optimized for single bet placement",
		"Inline keypad for stake input",
		"Streamlined validation flow",
		"Quick amount buttons (+$10, +$25, etc.)",
		"Immediate success feedback"
	],

	SHARED_WITH_MAIN_BETSLIP: [
		"All Redux actions (add/remove selection, validate, place bet)",
		"GraphQL queries and mutations",
		"Error handling and validation logic",
		"Receipt and success states",
		"User authentication flow"
	]
} as const;

/**
 * 🔄 REFACTORING GUIDELINES
 */
export const REFACTORING_GUIDELINES = {
	WHEN_RENAMING_COMPONENTS: [
		"Remove 'Quick' prefix from generic betslip components",
		"Keep 'Quick' only for truly quick-bet-specific logic",
		"Update all imports and exports consistently",
		"Update file paths to reflect new naming",
		"Update documentation and comments"
	],

	COMPONENT_REUSABILITY: [
		"Design components to work in multiple UI modes",
		"Use props/context to adapt behavior, not separate components",
		"Mode-specific styling via conditional props or theme variants",
		"Shared hooks for business logic across modes"
	],

	TESTING_STRATEGY: [
		"Test components in all supported UI modes",
		"Verify mode switching works correctly",
		"Ensure responsive behavior across device sizes",
		"Test shared functionality doesn't regress"
	]
} as const;

/**
 * 🚨 CRITICAL RULES FOR FUTURE DEVELOPMENT
 */
export const CRITICAL_RULES = {
	BEFORE_CREATING_COMPONENTS: [
		"❓ ASK: Is this component specific to one UI mode or shared?",
		"❓ ASK: Can existing betslip components be enhanced instead?",
		"❓ ASK: Does the name reflect it's part of the main Betslip feature?",
		"❓ ASK: Will this component work across different UI modes?"
	],

	MANDATORY_CONSIDERATIONS: [
		"🔍 SEARCH existing betslip components before creating new ones",
		"🏗️ DESIGN for reusability across UI modes",
		"📝 NAME components as parts of main Betslip feature",
		"🧪 TEST in multiple UI modes and device sizes"
	],

	FORBIDDEN_PATTERNS: [
		"❌ Creating 'Quick' prefixed versions of generic betslip components",
		"❌ Duplicating logic that should be shared between modes",
		"❌ Hard-coding mode-specific behavior in shared components",
		"❌ Breaking existing betslip functionality when adding new modes"
	]
} as const;

/**
 * 📋 IMPLEMENTATION CHECKLIST
 */
export const IMPLEMENTATION_CHECKLIST = {
	COMPONENT_CREATION: [
		"☐ Component name reflects it's part of main Betslip feature",
		"☐ Component works across multiple UI modes",
		"☐ Props allow for mode-specific customization",
		"☐ No duplication of existing betslip functionality",
		"☐ Follows established betslip patterns and conventions"
	],

	UI_MODE_DEVELOPMENT: [
		"☐ New mode integrates with existing Redux state",
		"☐ Mode switching logic is centralized and clear",
		"☐ Responsive behavior defined and tested",
		"☐ Accessibility maintained across modes",
		"☐ Performance optimized for target devices"
	],

	FEATURE_COMPLETION: [
		"☐ All UI modes tested and working",
		"☐ Shared components work correctly in all modes",
		"☐ Mode switching preserves user state",
		"☐ Error handling consistent across modes",
		"☐ Documentation updated to reflect new architecture"
	]
} as const;

/**
 * 🎯 EXAMPLES OF CORRECT ARCHITECTURE
 */
export const CORRECT_EXAMPLES = {
	GOOD_COMPONENT_STRUCTURE: `
	// ✅ CORRECT: Generic betslip component that adapts to mode
	const BetslipHeader: React.FC<BetslipHeaderProps> = ({ mode, onClose, title }) => {
		const headerStyle = mode === 'drawer' ? drawerHeaderStyle : standardHeaderStyle;
		const showCloseButton = mode === 'drawer';
		
		return (
			<Header style={headerStyle}>
				<Typography>{title}</Typography>
				{showCloseButton && <IconButton onClick={onClose}>×</IconButton>}
			</Header>
		);
	};
	`,

	BAD_COMPONENT_STRUCTURE: `
	// ❌ WRONG: Mode-specific component that duplicates functionality
	const QuickBetslipHeader: React.FC = ({ onClose }) => {
		// This duplicates standard BetslipHeader functionality
		// Should be mode prop on main BetslipHeader instead
	};
	`,

	GOOD_MODE_SWITCHING: `
	// ✅ CORRECT: Centralized mode logic
	const useBetslipMode = () => {
		const selectionCount = useSelector(state => state.betslip.selections.length);
		const isMobile = useMediaQuery('(max-width: 768px)');
		
		if (selectionCount === 1 && isMobile) return 'drawer';
		if (selectionCount > 1) return 'standard';
		return 'hidden';
	};
	`,

	SHARED_BUSINESS_LOGIC: `
	// ✅ CORRECT: Shared hooks work across all modes
	const useBetPlacement = () => {
		// Same logic for standard betslip, quick bet, drawer mode, etc.
		// Mode-specific UI differences handled in components
	};
	`
} as const;