/**
 * 🎨 STYLING RULES - Styling & Theme Standards
 * 
 * Standards for styling, theming, and responsive design in the sportsbook-mfe project.
 * Ensures consistent visual design and maintainable CSS.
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
		THEME_CATEGORIES: [
			"Brand identity (brand name, logos, colors)",
			"Color palettes (primary, secondary, neutral, semantic, buttons, alerts)",
			"Typography (font families, sizes, weights, line heights)",
			"Component states (active, hover, pressed, disabled, loading)",
			"Spacing (margins, padding, gaps)",
			"Breakpoints (mobile, tablet, desktop)",
			"Iconography (brand-specific icons and logos)",
			"Material-UI component overrides",
			"Specialized UI (live dealer, casino games, sports betting)"
		]
	},

	BRAND_THEME_USAGE: `
// ✅ Correct - Using brand theme values
const StyledPrimaryButton = styled.button\`
  background-color: \${({ theme }) => theme.palette.buttons.primary.active.background};
  color: \${({ theme }) => theme.palette.buttons.primary.active.text};
  border: 1px solid \${({ theme }) => theme.palette.buttons.primary.active.border};
  font-family: \${({ theme }) => theme.typography['button-large'].fontFamily};
  font-size: \${({ theme }) => theme.typography['button-large'].fontSize};
  font-weight: \${({ theme }) => theme.typography['button-large'].fontWeight};
  
  &:hover {
    background-color: \${({ theme }) => theme.palette.buttons.primary.hover.background};
    color: \${({ theme }) => theme.palette.buttons.primary.hover.text};
  }
  
  &:disabled {
    background-color: \${({ theme }) => theme.palette.buttons.primary.disabled.background};
    color: \${({ theme }) => theme.palette.buttons.primary.disabled.text};
  }
\`;

// ✅ Correct - Using terrain backgrounds for brand-specific areas
const StyledCreativeSection = styled.div\`
  background: \${({ theme }) => theme.palette.terrains.creativePrimary1.background};
  color: \${({ theme }) => theme.palette.terrains.creativePrimary1.textPrimary};
  border: 1px solid \${({ theme }) => theme.palette.terrains.creativePrimary1.border};
\`;

// ✅ Correct - Using semantic tag colors
const StyledLiveTag = styled.div\`
  background: \${({ theme }) => theme.palette.tags.live?.background || theme.palette.tags.hot.background};
  color: \${({ theme }) => theme.palette.tags.live?.text || theme.palette.tags.hot.text};
\`;

// ❌ Incorrect - Hardcoded brand colors (breaks theming)
const StyledButton = styled.button\`
  background-color: #EC0000; // This is Bally red, breaks other brands
  color: #FFFFFF;
  font-family: "Kumbh Sans"; // Should come from theme
  padding: 16px; // Should use theme spacing
\`;
`,

	DARK_LIGHT_MODE_SUPPORT: {
		RULE: "All themes support both dark and light modes",
		USAGE: `
// Themes automatically provide dark/light mode variants
const StyledCard = styled.div\`
  background-color: \${({ theme }) => theme.palette.background.default};
  color: \${({ theme }) => theme.palette.text.primary};
  border: 1px solid \${({ theme }) => theme.palette.divider};
\`;

// Mode is determined by theme.palette.mode: "light" | "dark"
`,
		NOTE: "Components should work in both modes without additional logic"
	},

	BRAND_COLOR_SYSTEM: {
		BUTTON_COLORS: "Use theme.palette.buttons.{primary|secondary|tertiary}.{active|hover|pressed|disabled|loading}",
		UI_STATES: "Use theme.palette.formFields.{default|active|filled|error|disabled}",
		ALERT_COLORS: "Use theme.palette.alerts.{error|info|neutral|success|warning}",
		TAG_COLORS: "Use theme.palette.tags.{free|hot|jackpot|live|new|sgp|suggested}",
		TERRAIN_BACKGROUNDS: "Use theme.palette.terrains for complex branded background areas",
		TYPOGRAPHY_COLORS: "Use theme.palette.text.{primary|secondary|disabled}",
		GAMBLING_SPECIFIC: "Use theme.palette.liveDealerTiles for casino game UI"
	},

	BRAND_CONTENT_INTEGRATION: {
		RULE: "Brand theming content is managed in separate sportsbook-content repositories",
		STRUCTURE: [
			"sportsbook-content.eu/assets/[brand]/themes/theme.json",
			"sportsbook-content.na/assets/[brand]/themes/theme.json"
		],
		AVAILABLE_BRANDS: {
			EU_BRANDS: ["botemania", "heart", "jackpotjoy", "monopolycasino", "rainbowrichescasino", "starspins"],
			NA_BRANDS: ["ballybet", "monopoly"]
		},
		THEME_STRUCTURE: {
			brand: "string - Brand identifier (e.g., 'botemania', 'ballybet')",
			dark: "ThemeVariant - Dark mode theme configuration",
			light: "ThemeVariant - Light mode theme configuration",
			palette: "ColorPalette - All brand colors (buttons, alerts, terrains, etc.)",
			typography: "Typography - Font families, sizes, weights, line heights",
			components: "ComponentOverrides - Material-UI component customizations",
			iconography: "Iconography - Brand-specific logos, icons, background images",
			breakpoints: "Breakpoints - Responsive design breakpoints"
		},
		PROCESS: [
			"1. Code uses theme properties from injected theme object",
			"2. Build system loads appropriate brand theme.json",
			"3. Same components render with different brand colors/styling",
			"4. No code changes needed for new brands"
		],
		WARNING: "NEVER hardcode brand-specific values in component code OR modify theme files directly"
	}
} as const;

/**
 * 💅 STYLED COMPONENTS PATTERNS
 */
export const STYLED_COMPONENTS_PATTERNS = {

	FILE_ORGANIZATION: {
		RULE: "Keep styles in separate styles.ts files",
		STRUCTURE: [
			"ComponentName/",
			"├── index.tsx        // Component logic",
			"├── styles.ts        // All styled components",
			"└── types.ts         // Style-related types"
		]
	},

	NAMING_CONVENTIONS: {
		RULE: "Prefix styled components with 'Styled'",
		EXAMPLES: [
			"✅ StyledContainer",
			"✅ StyledButton",
			"✅ StyledHeader",
			"❌ Container",
			"❌ Button",
			"❌ Header"
		]
	},

	COMPONENT_PROPS: {
		TYPED_PROPS: `
// Define interface for styled component props
interface StyledButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

// Use props in styled component
const StyledButton = styled.button<StyledButtonProps>\`
  background-color: \${({ theme, variant = 'primary' }) => 
    theme.colors[variant].main
  };
  
  font-size: \${({ theme, size = 'medium' }) => 
    theme.typography[size].fontSize
  };
  
  opacity: \${({ disabled }) => disabled ? 0.6 : 1};
  cursor: \${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
\`;
`,

		CONDITIONAL_STYLING: `
// Conditional styling based on props
const StyledCard = styled.div<{ isSelected: boolean }>\`
  background-color: \${({ theme, isSelected }) => 
    isSelected 
      ? theme.colors.primary.light 
      : theme.colors.neutral.background
  };
  
  border: 2px solid \${({ theme, isSelected }) =>
    isSelected
      ? theme.colors.primary.main
      : theme.colors.neutral.border
  };
\`;
`
	},

	ORGANIZATION_PATTERNS: `
// styles.ts - Organized by component hierarchy
export const StyledContainer = styled.div\`
  // Container styles
\`;

export const StyledHeader = styled.header\`
  // Header styles  
\`;

export const StyledContent = styled.main\`
  // Content styles
\`;

export const StyledFooter = styled.footer\`
  // Footer styles
\`;

// Group related styled components
export const Button = {
  Primary: styled.button\`/* primary button styles */\`,
  Secondary: styled.button\`/* secondary button styles */\`,
  Text: styled.button\`/* text button styles */\`
};
`
} as const;

/**
 * 📱 RESPONSIVE DESIGN
 */
export const RESPONSIVE_DESIGN = {

	MOBILE_FIRST: {
		RULE: "Always design mobile-first, then enhance for larger screens",
		APPROACH: [
			"Start with mobile styles (default)",
			"Add tablet styles using min-width media queries",
			"Add desktop styles for larger screens",
			"Use progressive enhancement"
		]
	},

	BREAKPOINT_USAGE: `
// ✅ Correct - Mobile first approach
const StyledComponent = styled.div\`
  // Mobile styles (default)
  padding: \${({ theme }) => theme.spacing.sm};
  font-size: \${({ theme }) => theme.typography.body.fontSize};
  
  // Tablet and up
  @media (min-width: \${({ theme }) => theme.breakpoints.tablet}) {
    padding: \${({ theme }) => theme.spacing.md};
    font-size: \${({ theme }) => theme.typography.h6.fontSize};
  }
  
  // Desktop and up  
  @media (min-width: \${({ theme }) => theme.breakpoints.desktop}) {
    padding: \${({ theme }) => theme.spacing.lg};
    font-size: \${({ theme }) => theme.typography.h5.fontSize};
  }
\`;
`,

	RESPONSIVE_UTILITIES: `
// Helper function for responsive values
const responsive = (mobile: string, tablet?: string, desktop?: string) => css\`
  \${mobile}
  
  \${tablet && css\`
    @media (min-width: \${({ theme }) => theme.breakpoints.tablet}) {
      \${tablet}
    }
  \`}
  
  \${desktop && css\`
    @media (min-width: \${({ theme }) => theme.breakpoints.desktop}) {
      \${desktop}
    }
  \`}
\`;

// Usage
const StyledText = styled.p\`
  \${responsive(
    'font-size: 14px;',      // mobile
    'font-size: 16px;',      // tablet
    'font-size: 18px;'       // desktop
  )}
\`;
`,

	RESPONSIVE_PATTERNS: [
		"Use flexible layouts (flexbox, grid)",
		"Make touch targets at least 44px on mobile",
		"Ensure text is readable without zooming",
		"Test on multiple device sizes",
		"Use relative units (rem, em, %) when appropriate"
	]
} as const;

/**
 * 🚀 PERFORMANCE OPTIMIZATION
 */
export const PERFORMANCE_OPTIMIZATION = {

	CSS_IN_JS_BEST_PRACTICES: [
		"Move static styles outside component scope",
		"Use theme values to enable style caching",
		"Avoid complex calculations in template literals",
		"Use css helper for reusable style blocks"
	],

	STATIC_STYLES: `
// ✅ Good - Static styles outside component
const baseButtonStyles = css\`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
\`;

const StyledButton = styled.button\`
  \${baseButtonStyles}
  
  // Dynamic styles based on props
  background-color: \${({ theme, variant }) => theme.colors[variant].main};
\`;
`,

	STYLE_COMPOSITION: `
// Reusable style mixins
const flexCenter = css\`
  display: flex;
  align-items: center;
  justify-content: center;
\`;

const textEllipsis = css\`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
\`;

// Usage in components
const StyledCard = styled.div\`
  \${flexCenter}
  \${textEllipsis}
  
  // Additional specific styles
  padding: \${({ theme }) => theme.spacing.md};
\`;
`
} as const;

/**
 * 🎯 LAYOUT PATTERNS
 */
export const LAYOUT_PATTERNS = {

	FLEXBOX_PATTERNS: `
// Common flexbox layouts
export const FlexRow = styled.div\`
  display: flex;
  flex-direction: row;
  align-items: center;
\`;

export const FlexColumn = styled.div\`
  display: flex;
  flex-direction: column;
\`;

export const FlexCenter = styled.div\`
  display: flex;
  align-items: center;
  justify-content: center;
\`;

export const FlexBetween = styled.div\`
  display: flex;
  align-items: center;
  justify-content: space-between;
\`;
`,

	GRID_PATTERNS: `
// CSS Grid layouts
export const GridContainer = styled.div\`
  display: grid;
  gap: \${({ theme }) => theme.spacing.md};
  
  // Responsive grid
  grid-template-columns: 1fr;
  
  @media (min-width: \${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: \${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: repeat(3, 1fr);
  }
\`;
`,

	SPACING_SYSTEM: [
		"Use consistent spacing scale from theme",
		"Apply spacing using theme.spacing values",
		"Maintain vertical rhythm with consistent line heights",
		"Use gap property for flex/grid spacing"
	]
} as const;

/**
 * 🎨 ANIMATION & TRANSITIONS
 */
export const ANIMATION_RULES = {

	TRANSITION_STANDARDS: `
// Standard transitions
const StyledButton = styled.button\`
  transition: all 0.2s ease-in-out;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: \${({ theme }) => theme.shadows.md};
  }
  
  &:active {
    transform: translateY(0);
  }
\`;
`,

	ANIMATION_PERFORMANCE: [
		"Prefer transform and opacity for animations",
		"Use will-change property sparingly",
		"Avoid animating layout properties (width, height, margin)",
		"Use requestAnimationFrame for complex animations"
	],

	LOADING_STATES: `
// Loading animation
const fadeIn = keyframes\`
  from { opacity: 0; }
  to { opacity: 1; }
\`;

const StyledContent = styled.div\`
  animation: \${fadeIn} 0.3s ease-in-out;
\`;

// Skeleton loading
const shimmer = keyframes\`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
\`;

const StyledSkeleton = styled.div\`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: \${shimmer} 1.5s infinite;
\`;
`
} as const;

/**
 * 🔧 UTILITY CLASSES & HELPERS
 */
export const UTILITY_HELPERS = {

	COMMON_UTILITIES: `
// Common utility styled components
export const VisuallyHidden = styled.span\`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
\`;

export const Truncate = styled.div\`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
\`;

export const FullHeight = styled.div\`
  height: 100vh;
\`;
`,

	RESPONSIVE_HELPERS: `
// Responsive visibility helpers
export const MobileOnly = styled.div\`
  @media (min-width: \${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
\`;

export const DesktopOnly = styled.div\`
  display: none;
  
  @media (min-width: \${({ theme }) => theme.breakpoints.desktop}) {
    display: block;
  }
\`;
`
} as const;

/**
 * 📋 STYLING CHECKLIST
 */
export const STYLING_CHECKLIST = [
	"✅ All styles use theme values (no hardcoded colors/spacing)",
	"✅ Component follows mobile-first responsive design",
	"✅ Styled components are properly named and organized",
	"✅ Animations and transitions are performant",
	"✅ Layout is accessible and keyboard navigable",
	"✅ Styles are tested on multiple screen sizes",
	"✅ Loading and error states are styled appropriately",
	"✅ Component works with different themes (if applicable)",
	"✅ CSS follows BEM-like principles for maintainability",
	"✅ No unused or dead CSS code"
] as const;