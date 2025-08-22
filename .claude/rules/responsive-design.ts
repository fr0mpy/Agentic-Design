/**
 * 📱 RESPONSIVE DESIGN - Mobile & Breakpoint Standards
 * 
 * Standards for creating responsive, mobile-first designs that work across
 * all devices and screen sizes while maintaining brand theming consistency.
 */

/**
 * 📐 BREAKPOINT SYSTEM
 */
export const BREAKPOINT_SYSTEM = {

	BREAKPOINT_DEFINITIONS: {
		xs: "0px - 600px (mobile phones)",
		sm: "600px - 900px (small tablets)",
		md: "900px - 1200px (tablets)",
		lg: "1200px - 1536px (desktop)",
		xl: "1536px+ (large desktop/4K)"
	},

	USAGE_PATTERNS: `
// ✅ Correct breakpoint usage with theme
const ResponsiveComponent = styled.div<{ theme: Theme }>\`
  // Mobile first (base styles)
  padding: \${({ theme }) => theme.spacing(1)};
  font-size: \${({ theme }) => theme.typography.body2.fontSize};
  
  // Small tablets and up
  \${({ theme }) => theme.breakpoints.up('sm')} {
    padding: \${({ theme }) => theme.spacing(2)};
    font-size: \${({ theme }) => theme.typography.body1.fontSize};
  }
  
  // Tablets and up
  \${({ theme }) => theme.breakpoints.up('md')} {
    padding: \${({ theme }) => theme.spacing(3)};
    font-size: \${({ theme }) => theme.typography.h6.fontSize};
  }
  
  // Desktop and up
  \${({ theme }) => theme.breakpoints.up('lg')} {
    padding: \${({ theme }) => theme.spacing(4)};
    font-size: \${({ theme }) => theme.typography.h5.fontSize};
  }
\`;

// ✅ Material-UI sx prop responsive syntax
<Box
  sx={{
    p: { xs: 1, sm: 2, md: 3, lg: 4 },
    fontSize: { xs: 'body2.fontSize', sm: 'body1.fontSize', md: 'h6.fontSize' },
    display: { xs: 'block', md: 'flex' },
    flexDirection: { md: 'row', lg: 'column' }
  }}
>
  Content
</Box>
`,

	FORBIDDEN_PATTERNS: [
		"❌ Hardcoded pixel breakpoints (min-width: 768px)",
		"❌ Max-width queries (desktop-first approach)",
		"❌ CSS media queries without theme integration",
		"❌ Fixed pixel values for responsive spacing"
	]
} as const;

/**
 * 📱 MOBILE-FIRST APPROACH
 */
export const MOBILE_FIRST_APPROACH = {

	PRINCIPLES: [
		"✅ Start with mobile styles as the base",
		"✅ Use min-width media queries only",
		"✅ Progressive enhancement for larger screens",
		"✅ Touch-friendly interaction targets (44px minimum)",
		"✅ Readable text without zooming"
	],

	MOBILE_OPTIMIZATIONS: `
// ✅ Mobile-optimized component
const MobileOptimizedButton = styled.button<{ theme: Theme }>\`
  // Mobile base styles
  min-height: 44px; // Touch target size
  min-width: 44px;
  padding: \${({ theme }) => theme.spacing(1, 2)};
  font-size: \${({ theme }) => theme.typography.button.fontSize};
  border-radius: 8px;
  
  // Ensure sufficient contrast
  background-color: \${({ theme }) => theme.palette.buttons.primary.active.background};
  color: \${({ theme }) => theme.palette.buttons.primary.active.color};
  
  // Touch states
  &:active {
    background-color: \${({ theme }) => theme.palette.buttons.primary.pressed.background};
  }
  
  // Enhanced for larger screens
  \${({ theme }) => theme.breakpoints.up('md')} {
    min-height: 40px; // Can be smaller with precise mouse
    padding: \${({ theme }) => theme.spacing(1.5, 3)};
    
    &:hover {
      background-color: \${({ theme }) => theme.palette.buttons.primary.hover.background};
    }
  }
\`;
`,

	CONTENT_STRATEGY: [
		"✅ Prioritize essential content on mobile",
		"✅ Use progressive disclosure for complex features",
		"✅ Implement swipe gestures for navigation",
		"✅ Optimize images for mobile bandwidth",
		"✅ Use appropriate input types for mobile keyboards"
	]
} as const;

/**
 * 🎛️ GRID SYSTEM PATTERNS
 */
export const GRID_SYSTEM_PATTERNS = {

	CSS_GRID_RESPONSIVE: `
// ✅ Responsive CSS Grid
const ResponsiveGrid = styled.div<{ theme: Theme }>\`
  display: grid;
  gap: \${({ theme }) => theme.spacing(1)};
  
  // Mobile: Single column
  grid-template-columns: 1fr;
  
  // Small tablets: Two columns
  \${({ theme }) => theme.breakpoints.up('sm')} {
    grid-template-columns: repeat(2, 1fr);
    gap: \${({ theme }) => theme.spacing(2)};
  }
  
  // Tablets: Three columns
  \${({ theme }) => theme.breakpoints.up('md')} {
    grid-template-columns: repeat(3, 1fr);
    gap: \${({ theme }) => theme.spacing(3)};
  }
  
  // Desktop: Four columns
  \${({ theme }) => theme.breakpoints.up('lg')} {
    grid-template-columns: repeat(4, 1fr);
    gap: \${({ theme }) => theme.spacing(4)};
  }
\`;
`,

	FLEXBOX_RESPONSIVE: `
// ✅ Responsive Flexbox
const ResponsiveFlex = styled.div<{ theme: Theme }>\`
  display: flex;
  gap: \${({ theme }) => theme.spacing(1)};
  
  // Mobile: Stack vertically
  flex-direction: column;
  align-items: stretch;
  
  // Tablets and up: Horizontal layout
  \${({ theme }) => theme.breakpoints.up('md')} {
    flex-direction: row;
    align-items: center;
    gap: \${({ theme }) => theme.spacing(2)};
  }
  
  // Desktop: More spacing
  \${({ theme }) => theme.breakpoints.up('lg')} {
    gap: \${({ theme }) => theme.spacing(3)};
  }
\`;
`,

	MATERIAL_UI_GRID: `
// ✅ Material-UI Grid system
import { Grid } from '@mui/material';

<Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
  <Grid item xs={12} sm={6} md={4} lg={3}>
    <Card>Content 1</Card>
  </Grid>
  <Grid item xs={12} sm={6} md={4} lg={3}>
    <Card>Content 2</Card>
  </Grid>
  <Grid item xs={12} sm={12} md={4} lg={6}>
    <Card>Content 3</Card>
  </Grid>
</Grid>
`
} as const;

/**
 * 🖼️ RESPONSIVE IMAGES & MEDIA
 */
export const RESPONSIVE_MEDIA = {

	IMAGE_OPTIMIZATION: `
// ✅ Responsive image component
const ResponsiveImage = styled.img<{ theme: Theme }>\`
  width: 100%;
  height: auto;
  max-width: 100%;
  object-fit: cover;
  
  // Mobile: Full width
  border-radius: \${({ theme }) => theme.spacing(1)};
  
  // Desktop: Constrained size
  \${({ theme }) => theme.breakpoints.up('md')} {
    max-width: 500px;
    border-radius: \${({ theme }) => theme.spacing(2)};
  }
\`;

// ✅ Picture element for different resolutions
<picture>
  <source 
    media="(min-width: 900px)" 
    srcSet="image-large.jpg 1x, image-large-2x.jpg 2x"
  />
  <source 
    media="(min-width: 600px)" 
    srcSet="image-medium.jpg 1x, image-medium-2x.jpg 2x"
  />
  <img 
    src="image-small.jpg" 
    srcSet="image-small-2x.jpg 2x"
    alt="Description"
  />
</picture>
`,

	VIDEO_RESPONSIVE: `
// ✅ Responsive video container
const ResponsiveVideoContainer = styled.div<{ theme: Theme }>\`
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; // 16:9 aspect ratio
  
  video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: \${({ theme }) => theme.spacing(1)};
  }
\`;
`
} as const;

/**
 * 🎯 INTERACTION PATTERNS
 */
export const INTERACTION_PATTERNS = {

	TOUCH_TARGETS: [
		"✅ Minimum 44px touch target size",
		"✅ Adequate spacing between interactive elements",
		"✅ Clear visual feedback for touch interactions",
		"✅ Avoid hover-only interactions on mobile"
	],

	NAVIGATION_PATTERNS: `
// ✅ Responsive navigation
const ResponsiveNav = styled.nav<{ theme: Theme }>\`
  // Mobile: Hamburger menu
  .menu-items {
    display: none;
    
    &.open {
      display: flex;
      flex-direction: column;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: \${({ theme }) => theme.palette.background.paper};
      box-shadow: \${({ theme }) => theme.shadows[4]};
    }
  }
  
  .hamburger {
    display: block;
    background: none;
    border: none;
    padding: \${({ theme }) => theme.spacing(1)};
  }
  
  // Desktop: Horizontal menu
  \${({ theme }) => theme.breakpoints.up('md')} {
    .menu-items {
      display: flex !important;
      flex-direction: row;
      position: static;
      background: none;
      box-shadow: none;
    }
    
    .hamburger {
      display: none;
    }
  }
\`;
`,

	FORM_RESPONSIVENESS: `
// ✅ Responsive form layout
const ResponsiveForm = styled.form<{ theme: Theme }>\`
  display: grid;
  gap: \${({ theme }) => theme.spacing(2)};
  
  // Mobile: Single column
  grid-template-columns: 1fr;
  
  // Tablets: Two columns for some fields
  \${({ theme }) => theme.breakpoints.up('md')} {
    grid-template-columns: 1fr 1fr;
    gap: \${({ theme }) => theme.spacing(3)};
    
    .full-width {
      grid-column: 1 / -1;
    }
  }
  
  input, select, textarea {
    width: 100%;
    min-height: 44px; // Touch-friendly
    padding: \${({ theme }) => theme.spacing(1, 1.5)};
    border-radius: \${({ theme }) => theme.spacing(1)};
    border: 1px solid \${({ theme }) => theme.palette.divider};
    
    &:focus {
      outline: 2px solid \${({ theme }) => theme.palette.primary.main};
      outline-offset: 2px;
    }
  }
\`;
`
} as const;

/**
 * ⚡ PERFORMANCE CONSIDERATIONS
 */
export const PERFORMANCE_CONSIDERATIONS = {

	LOADING_STRATEGIES: [
		"✅ Load critical above-the-fold content first",
		"✅ Lazy load images and non-critical content",
		"✅ Use appropriate image formats (WebP, AVIF)",
		"✅ Implement skeleton loading states",
		"✅ Minimize layout shifts during loading"
	],

	OPTIMIZATION_TECHNIQUES: [
		"✅ Use CSS containment for complex layouts",
		"✅ Implement virtual scrolling for long lists",
		"✅ Minimize reflows and repaints",
		"✅ Use transform and opacity for animations",
		"✅ Avoid synchronous layout operations"
	]
} as const;

/**
 * 📋 RESPONSIVE DESIGN CHECKLIST
 */
export const RESPONSIVE_DESIGN_CHECKLIST = [
	"✅ Component uses mobile-first approach",
	"✅ All breakpoints use theme.breakpoints.* values",
	"✅ Touch targets are minimum 44px on mobile",
	"✅ Text is readable without zooming",
	"✅ Interactive elements have clear focus states",
	"✅ Navigation works on both mobile and desktop",
	"✅ Images are optimized and responsive",
	"✅ Layout adapts gracefully to all screen sizes",
	"✅ Performance is optimized for mobile devices",
	"✅ Component tested across all breakpoints",
	"✅ Brand theming works consistently across devices",
	"✅ Accessibility standards met on all devices"
] as const;

/**
 * 📖 CONCRETE EXAMPLES (Referenced Files)
 * These files demonstrate proper responsive design implementation
 */

// Example responsive component
// @src/components/HeaderBanner/index.tsx
// @src/components/HeaderBanner/styles.ts