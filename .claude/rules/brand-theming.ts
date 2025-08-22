/**
 * 🎭 BRAND THEMING - Multi-Brand Theme System
 * 
 * Standards for the dynamic brand theming system that allows the same codebase
 * to be reskinned for different gambling brands (Botemania, BallyCasino, Heart, etc.)
 * through configuration files in sibling content directories.
 */

/**
 * 🎭 BRAND THEMING SYSTEM
 */
export const BRAND_THEMING_SYSTEM = {

	OVERVIEW: {
		RULE: "All styling must use brand-specific theme values from content directories",
		DESCRIPTION: "The codebase uses dynamic brand theming where the same components are reskinned for different gambling brands using theme.json configuration files",
		PRINCIPLE: "Code stays the same, brands change through configuration"
	},

	THEME_ARCHITECTURE: {
		CONTENT_DIRECTORIES: [
			"@../sportsbook-content.eu/ - European brands (botemania, heart, jackpotjoy, monopolycasino, etc.)",
			"@../sportsbook-content.na/ - North American brands (ballybet, monopoly)"
		],
		THEME_STRUCTURE: "Each brand has: assets/[brand]/themes/theme.json",
		CONCRETE_EXAMPLES: [
			"@../sportsbook-content.eu/assets/botemania/themes/theme.json",
			"@../sportsbook-content.eu/assets/heart/themes/theme.json",
			"@../sportsbook-content.na/assets/ballybet/themes/theme.json"
		],
		BRAND_EXAMPLES: {
			BOTEMANIA: {
				primary: "#02A925 (green)",
				secondary: "#FE7D1E (orange)",
				brand: "botemania"
			},
			BALLYBET: {
				primary: "#EC0000 (red)",
				secondary: "#200833 (dark purple)",
				brand: "ballybet"
			},
			HEART: {
				primary: "#EC0000 (red)",
				secondary: "#FE7D1E (orange)",
				brand: "doublebubble"
			}
		}
	},

	THEME_STRUCTURE: {
		RULE: "All styling must use theme values, never hardcoded values",
		PALETTE_STRUCTURE: {
			buttons: "theme.palette.buttons.primary.active.background",
			alerts: "theme.palette.alerts.success.background",
			terrains: "theme.palette.terrains.creativePrimary1.background",
			text: "theme.palette.text.primary"
		},
		TYPOGRAPHY_STRUCTURE: {
			fontFamily: "theme.typography.fontFamily",
			variants: "theme.typography.h1, h2, body1, body2, etc."
		},
		SPACING_STRUCTURE: {
			margin: "theme.spacing(1), theme.spacing(2), etc.",
			padding: "theme.spacing(1), theme.spacing(2), etc."
		}
	}
} as const;

/**
 * 🎨 BRAND COLOR SYSTEM
 */
export const BRAND_COLOR_SYSTEM = {

	TERRAIN_COLORS: {
		RULE: "Use terrain colors for brand-specific styling areas",
		EXAMPLES: [
			"theme.palette.terrains.creativePrimary1.background",
			"theme.palette.terrains.creativePrimary2.background",
			"theme.palette.terrains.creativeSecondary1.background"
		],
		USAGE: "Terrain colors are the primary way to handle brand-specific styling without hardcoding"
	},

	SEMANTIC_COLORS: {
		RULE: "Use semantic color names for consistent meaning across brands",
		EXAMPLES: [
			"theme.palette.alerts.success.background",
			"theme.palette.alerts.error.background",
			"theme.palette.alerts.warning.background",
			"theme.palette.alerts.info.background"
		]
	},

	FORBIDDEN_HARDCODED_VALUES: [
		"❌ #02A925 (Botemania green)",
		"❌ #EC0000 (BallyCasino/Heart red)",
		"❌ #FE7D1E (Botemania orange)",
		"❌ #200833 (BallyCasino purple)",
		"❌ Any hex color values",
		"❌ RGB/RGBA values",
		"❌ Named colors (red, blue, etc.)"
	],

	CORRECT_USAGE_EXAMPLES: [
		"✅ theme.palette.buttons.primary.active.background",
		"✅ theme.palette.terrains.creativePrimary1.background",
		"✅ theme.palette.alerts.success.background",
		"✅ theme.palette.text.primary"
	]
} as const;

/**
 * 🌓 DARK/LIGHT MODE SUPPORT
 */
export const DARK_LIGHT_MODE_SUPPORT = {

	OVERVIEW: {
		RULE: "Theme system supports both light and dark modes for each brand",
		IMPLEMENTATION: "Dark/light variants are defined in theme.json files"
	},

	MODE_SWITCHING: {
		RULE: "Use theme values that automatically adjust for dark/light mode",
		EXAMPLES: [
			"theme.palette.background.default - Automatically switches",
			"theme.palette.text.primary - Automatically adjusts contrast",
			"theme.palette.divider - Automatically adjusts opacity"
		]
	},

	TESTING_REQUIREMENTS: [
		"✅ Test components in both light and dark modes",
		"✅ Verify text contrast ratios in both modes",
		"✅ Ensure brand colors work in both modes",
		"✅ Check hover/active states in both modes"
	]
} as const;

/**
 * 🔗 BRAND CONTENT INTEGRATION
 */
export const BRAND_CONTENT_INTEGRATION = {

	CONTENT_LOADING: {
		RULE: "Brand content is loaded dynamically based on environment/domain",
		PROCESS: [
			"1. Application determines current brand from environment",
			"2. Loads appropriate theme.json from content directory",
			"3. Theme values populate Material-UI theme structure",
			"4. Components use theme values through styled-components or sx prop"
		]
	},

	CONTENT_STRUCTURE: {
		EU_BRANDS: "@../sportsbook-content.eu/assets/[brand]/themes/theme.json",
		NA_BRANDS: "@../sportsbook-content.na/assets/[brand]/themes/theme.json",
		STRUCTURE_EXAMPLE: `{
			"palette": {
				"buttons": { "primary": { "active": { "background": "#02A925" } } },
				"terrains": { "creativePrimary1": { "background": "#02A925" } },
				"alerts": { "success": { "background": "#4CAF50" } }
			},
			"typography": {
				"fontFamily": "Arial, sans-serif"
			},
			"spacing": 8
		}`
	},

	ADDING_NEW_BRANDS: [
		"1. Create new brand directory in appropriate content repository",
		"2. Copy existing theme.json and modify brand-specific values",
		"3. Test theme values work across all components",
		"4. No code changes required in main application"
	],

	MODIFYING_EXISTING_BRANDS: [
		"1. Update theme.json in content repository",
		"2. Changes automatically apply to application",
		"3. Test changes across all component states",
		"4. No deployment of main application required"
	]
} as const;

/**
 * 📋 BRAND THEMING CHECKLIST
 */
export const BRAND_THEMING_CHECKLIST = [
	"✅ All colors use theme.palette.* values",
	"✅ No hardcoded hex, RGB, or named color values",
	"✅ Typography uses theme.typography.* values",
	"✅ Spacing uses theme.spacing() function",
	"✅ Component works across all brands (Botemania, BallyCasino, Heart, etc.)",
	"✅ Component works in both light and dark modes",
	"✅ Hover/active states use theme values",
	"✅ Brand-specific styling uses terrain colors when needed",
	"✅ Changes tested with multiple brand themes",
	"✅ No brand-specific logic in component code"
] as const;

/**
 * 📖 CONCRETE EXAMPLES (Referenced Files)
 * These files demonstrate proper brand theming implementation
 */

// Brand theme configuration examples
// @../sportsbook-content.eu/assets/botemania/themes/theme.json
// @../sportsbook-content.eu/assets/heart/themes/theme.json
// @../sportsbook-content.na/assets/ballybet/themes/theme.json

// Example component using proper theming
// @src/components/HeaderBanner/styles.ts