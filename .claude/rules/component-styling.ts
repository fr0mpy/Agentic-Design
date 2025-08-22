/**
 * 🎨 COMPONENT STYLING - Implementation Patterns
 * 
 * Standards for implementing styling in React components using styled-components,
 * Material-UI customization, and CSS-in-JS patterns while maintaining brand theming.
 */

/**
 * 💅 STYLED COMPONENTS PATTERNS
 */
export const STYLED_COMPONENTS_PATTERNS = {

	BASIC_STRUCTURE: `
// ✅ Correct styled component structure
import styled from 'styled-components';
import { Theme } from '@mui/material/styles';

const StyledContainer = styled.div<{ theme: Theme }>\`
  background-color: \${({ theme }) => theme.palette.background.default};
  color: \${({ theme }) => theme.palette.text.primary};
  padding: \${({ theme }) => theme.spacing(2)};
  margin: \${({ theme }) => theme.spacing(1)};
\`;

// ❌ Incorrect - hardcoded values
const BadContainer = styled.div\`
  background-color: #FFFFFF;
  color: #000000;
  padding: 16px;
  margin: 8px;
\`;
`,

	CONDITIONAL_STYLING: `
// ✅ Conditional styling with theme values
const StyledButton = styled.button<{ 
  variant: 'primary' | 'secondary';
  theme: Theme;
}>\`
  background-color: \${({ variant, theme }) => 
    variant === 'primary' 
      ? theme.palette.buttons.primary.active.background
      : theme.palette.buttons.secondary.active.background
  };
  
  &:hover {
    background-color: \${({ variant, theme }) => 
      variant === 'primary'
        ? theme.palette.buttons.primary.hover.background
        : theme.palette.buttons.secondary.hover.background
    };
  }
\`;
`,

	RESPONSIVE_STYLING: `
// ✅ Responsive styling with theme breakpoints
const ResponsiveContainer = styled.div<{ theme: Theme }>\`
  padding: \${({ theme }) => theme.spacing(1)};
  
  \${({ theme }) => theme.breakpoints.up('md')} {
    padding: \${({ theme }) => theme.spacing(2)};
  }
  
  \${({ theme }) => theme.breakpoints.up('lg')} {
    padding: \${({ theme }) => theme.spacing(3)};
  }
\`;
`
} as const;

/**
 * 🧩 MATERIAL-UI CUSTOMIZATION
 */
export const MATERIAL_UI_CUSTOMIZATION = {

	SX_PROP_USAGE: `
// ✅ Using sx prop for one-off styling
<Box
  sx={{
    backgroundColor: 'background.default',
    color: 'text.primary',
    p: 2, // theme.spacing(2)
    m: 1, // theme.spacing(1)
    '&:hover': {
      backgroundColor: 'background.paper'
    }
  }}
>
  Content
</Box>

// ❌ Hardcoded values in sx prop
<Box
  sx={{
    backgroundColor: '#FFFFFF',
    color: '#000000',
    padding: '16px',
    margin: '8px'
  }}
>
  Content
</Box>
`,

	THEME_OVERRIDES: `
// ✅ Component theme overrides in theme.json
{
  "components": {
    "MuiButton": {
      "styleOverrides": {
        "root": {
          "borderRadius": "8px",
          "textTransform": "none",
          "fontWeight": 600
        },
        "containedPrimary": {
          "backgroundColor": "{{palette.buttons.primary.active.background}}",
          "&:hover": {
            "backgroundColor": "{{palette.buttons.primary.hover.background}}"
          }
        }
      }
    }
  }
}
`,

	CUSTOM_COMPONENTS: `
// ✅ Creating custom Material-UI components
import { styled } from '@mui/material/styles';
import { Button } from '@mui/material';

const BrandButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.terrains.creativePrimary1.background,
  color: theme.palette.text.primary,
  padding: theme.spacing(1, 2),
  '&:hover': {
    backgroundColor: theme.palette.terrains.creativePrimary2.background,
  },
  '&:disabled': {
    backgroundColor: theme.palette.action.disabled,
    color: theme.palette.text.disabled,
  }
}));
`
} as const;

/**
 * 📱 RESPONSIVE DESIGN PATTERNS
 */
export const RESPONSIVE_DESIGN_PATTERNS = {

	BREAKPOINT_USAGE: {
		RULE: "Use theme breakpoints for consistent responsive behavior",
		BREAKPOINTS: {
			xs: "0px - 600px (mobile)",
			sm: "600px - 900px (small tablet)",
			md: "900px - 1200px (tablet)",
			lg: "1200px - 1536px (desktop)",
			xl: "1536px+ (large desktop)"
		},
		EXAMPLES: `
// ✅ Responsive breakpoint usage
const ResponsiveGrid = styled.div<{ theme: Theme }>\`
  display: grid;
  grid-template-columns: 1fr;
  gap: \${({ theme }) => theme.spacing(1)};
  
  \${({ theme }) => theme.breakpoints.up('sm')} {
    grid-template-columns: 1fr 1fr;
    gap: \${({ theme }) => theme.spacing(2)};
  }
  
  \${({ theme }) => theme.breakpoints.up('md')} {
    grid-template-columns: 1fr 1fr 1fr;
    gap: \${({ theme }) => theme.spacing(3)};
  }
\`;

// ✅ Using Material-UI responsive helpers
<Box
  sx={{
    display: { xs: 'block', md: 'flex' },
    flexDirection: { md: 'row', lg: 'column' },
    p: { xs: 1, sm: 2, md: 3 }
  }}
>
  Content
</Box>
`
	},

	MOBILE_FIRST_APPROACH: [
		"✅ Start with mobile styles as base",
		"✅ Use min-width media queries (theme.breakpoints.up)",
		"✅ Progressive enhancement for larger screens",
		"✅ Touch-friendly sizing for interactive elements",
		"✅ Readable font sizes on small screens"
	]
} as const;

/**
 * 🔧 CSS-IN-JS BEST PRACTICES
 */
export const CSS_IN_JS_BEST_PRACTICES = {

	PERFORMANCE_OPTIMIZATION: [
		"✅ Use styled-components for static styles",
		"✅ Use sx prop for dynamic/conditional styles",
		"✅ Avoid creating styled components in render functions",
		"✅ Extract complex style logic to separate functions",
		"✅ Use theme values to enable style caching"
	],

	STYLE_ORGANIZATION: `
// ✅ Organized styles structure
// styles.ts
export const Container = styled.div<{ theme: Theme }>\`
  // Container styles
\`;

export const Header = styled.header<{ theme: Theme }>\`
  // Header styles
\`;

export const Content = styled.main<{ theme: Theme }>\`
  // Content styles
\`;

// index.tsx
import * as S from './styles';

const Component = () => (
  <S.Container>
    <S.Header>Header</S.Header>
    <S.Content>Content</S.Content>
  </S.Container>
);
`,

	THEMING_INTEGRATION: `
// ✅ Proper theme integration
import { useTheme } from '@mui/material/styles';

const Component = () => {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
        [theme.breakpoints.up('md')]: {
          backgroundColor: theme.palette.background.paper
        }
      }}
    >
      Content
    </Box>
  );
};
`
} as const;

/**
 * 🎯 STYLING CONVENTIONS
 */
export const STYLING_CONVENTIONS = {

	NAMING_PATTERNS: [
		"✅ Use descriptive component names (StyledContainer, HeaderWrapper)",
		"✅ Prefix styled components with 'Styled' or use semantic names",
		"✅ Group related styled components in styles.ts files",
		"✅ Use consistent naming across similar components"
	],

	FILE_ORGANIZATION: [
		"✅ Keep styles in separate styles.ts file",
		"✅ Import styles with namespace (import * as S from './styles')",
		"✅ Colocate styles with components",
		"✅ Extract common styled components to shared library"
	],

	THEME_VALUE_USAGE: [
		"✅ Always use theme.palette.* for colors",
		"✅ Always use theme.spacing() for spacing",
		"✅ Always use theme.typography.* for fonts",
		"✅ Always use theme.breakpoints.* for responsive design",
		"❌ Never use hardcoded values",
		"❌ Never use pixel values directly",
		"❌ Never use hex colors",
		"❌ Never use hardcoded font families"
	]
} as const;

/**
 * 📋 COMPONENT STYLING CHECKLIST
 */
export const COMPONENT_STYLING_CHECKLIST = [
	"✅ All colors use theme.palette.* values",
	"✅ All spacing uses theme.spacing() function",
	"✅ All typography uses theme.typography.* values",
	"✅ All breakpoints use theme.breakpoints.* values",
	"✅ Styled components are properly typed with theme",
	"✅ Component works in both light and dark modes",
	"✅ Component is responsive across all breakpoints",
	"✅ Hover/focus/active states are properly styled",
	"✅ Component works across all brand themes",
	"✅ Styles are organized in separate styles.ts file",
	"✅ No hardcoded values anywhere in styles",
	"✅ Performance considerations addressed"
] as const;

/**
 * 📖 CONCRETE EXAMPLES (Referenced Files)
 * These files demonstrate proper component styling implementation
 */

// Example styled component file
// @src/components/HeaderBanner/styles.ts

// Example component using styles
// @src/components/HeaderBanner/index.tsx

// Example Material-UI theme overrides
// @../sportsbook-content.eu/assets/botemania/themes/theme.json