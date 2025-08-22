/**
 * 📋 IMPLEMENTATION CHECKLISTS - Pre/During/Post Verification
 * 
 * Comprehensive checklists for ensuring quality and consistency
 * throughout the development process.
 */

/**
 * 🚀 PRE-IMPLEMENTATION CHECKLIST
 * Complete BEFORE starting any code work
 */
export const PRE_IMPLEMENTATION_CHECKLIST = {

	TASK_UNDERSTANDING: [
		"✅ I have clearly identified my specific task",
		"✅ I understand the requirements and acceptance criteria",
		"✅ I have read the relevant rule sections from task-to-rules mapping",
		"✅ I know which files I can/cannot modify (safety rules)",
		"✅ I have a clear plan for implementation approach"
	],

	EXISTING_CODE_ANALYSIS: [
		"✅ I have searched for existing similar functionality",
		"✅ If unsure about existing functionality, ASK THE USER before proceeding",
		"✅ I have identified components/utilities I can reuse",
		"✅ I understand the current codebase patterns and conventions",
		"✅ I have checked for existing types/interfaces I can use",
		"✅ I have identified integration points with existing systems"
	],

	ARCHITECTURE_PLANNING: [
		"✅ I have determined the appropriate file/directory structure",
		"✅ I have planned component hierarchy and data flow",
		"✅ I have identified state management needs",
		"✅ I have planned API integration requirements",
		"✅ I have considered responsive design requirements"
	],

	SAFETY_CONFIRMATION: [
		"✅ I understand what I can/cannot modify",
		"✅ I will check existing code before creating new functionality",
		"✅ I will ASK USER if uncertain about existing functionality",
		"✅ I have a rollback strategy if something goes wrong",
		"✅ I understand the potential impact of my changes",
		"✅ I have confirmed my changes won't break existing features"
	]
} as const;

/**
 * 🔄 DURING IMPLEMENTATION CHECKLIST
 * Use while actively coding
 */
export const DURING_IMPLEMENTATION_CHECKLIST = {

	CODE_STANDARDS: [
		"✅ Following naming conventions (PascalCase, camelCase, etc.)",
		"✅ Using theme values for all styling (no hardcoded values)",
		"✅ Importing existing functionality instead of duplicating",
		"✅ Adding proper TypeScript types for all props and functions",
		"✅ Implementing proper error handling and loading states"
	],

	COMPONENT_DEVELOPMENT: [
		"✅ Component has single, clear responsibility",
		"✅ Props interface is defined with TypeScript",
		"✅ Event handlers are properly named and typed",
		"✅ Component follows accessibility guidelines",
		"✅ Styling is separated into styles.ts file"
	],

	INTEGRATION: [
		"✅ Using existing Redux patterns for state management",
		"✅ Following established GraphQL query/mutation patterns",
		"✅ Implementing consistent error handling",
		"✅ Using existing utility functions and helpers",
		"✅ Following established routing and navigation patterns"
	],

	TESTING_AS_YOU_GO: [
		"✅ TypeScript compilation succeeds without errors",
		"✅ No console errors in browser developer tools",
		"✅ Component renders correctly in different states",
		"✅ Responsive behavior works on mobile and desktop",
		"✅ Existing functionality still works as expected"
	]
} as const;

/**
 * ✅ POST-IMPLEMENTATION CHECKLIST
 * Complete AFTER finishing implementation
 */
export const POST_IMPLEMENTATION_CHECKLIST = {

	CODE_QUALITY: [
		"✅ No TypeScript errors or warnings",
		"✅ No console errors or warnings in browser",
		"✅ Code follows established patterns and conventions",
		"✅ All imports are used and properly organized",
		"✅ No unused variables, functions, or components"
	],

	FUNCTIONALITY_VERIFICATION: [
		"✅ New functionality works as expected",
		"✅ All user interactions work correctly",
		"✅ Loading states display appropriately",
		"✅ Error states are handled gracefully",
		"✅ Success states provide appropriate feedback"
	],

	INTEGRATION_TESTING: [
		"✅ Component integrates properly with Redux store",
		"✅ API calls work correctly and handle errors",
		"✅ Navigation and routing work as expected",
		"✅ Existing functionality is not broken",
		"✅ State updates propagate correctly"
	],

	RESPONSIVE_TESTING: [
		"✅ Layout works on mobile devices (320px+)",
		"✅ Layout works on tablets (768px+)",
		"✅ Layout works on desktop (1024px+)",
		"✅ Touch interactions work on mobile",
		"✅ Text is readable without zooming"
	],

	ACCESSIBILITY_VERIFICATION: [
		"✅ All interactive elements are keyboard accessible",
		"✅ Proper semantic HTML elements are used",
		"✅ ARIA attributes are added where needed",
		"✅ Focus indicators are visible and clear",
		"✅ Screen reader compatibility is maintained"
	],

	PERFORMANCE_CHECK: [
		"✅ No unnecessary re-renders or performance bottlenecks",
		"✅ Images and assets are optimized",
		"✅ Bundle size impact is reasonable",
		"✅ Memory leaks are prevented (cleanup in useEffect)",
		"✅ Loading performance is acceptable"
	]
} as const;

/**
 * 🎯 TASK-SPECIFIC CHECKLISTS
 */
export const TASK_SPECIFIC_CHECKLISTS = {

	COMPONENT_CREATION: {
		PRE_IMPLEMENTATION: [
			"✅ Identified component's single responsibility",
			"✅ Checked for existing similar components to reuse/extend",
			"✅ Confirmed component location and naming convention",
			"✅ Identified all user-facing text that needs Language component",
			"✅ Read SAFETY_RULES, COMPONENT_RULES, NAMING_CONVENTIONS"
		],
		DURING_IMPLEMENTATION: [
			"✅ Created proper TypeScript interface for props",
			"✅ Used theme values for all styling (no hardcoded values)",
			"✅ Used Language component for ALL user-facing text",
			"✅ Imported LanguageKeys enum for text keys",
			"✅ Added proper ARIA labels and semantic HTML",
			"✅ Implemented loading states with skeletons where needed",
			"✅ Added error boundaries if component handles data"
		],
		POST_IMPLEMENTATION: [
			"✅ Component renders without TypeScript errors",
			"✅ Props interface is complete and typed",
			"✅ All text uses Language component (no hardcoded strings)",
			"✅ Language keys exist in LanguageKeys enum",
			"✅ Component is responsive on mobile",
			"✅ Keyboard navigation works",
			"✅ No hardcoded theme values used"
		]
	},

	STYLING_WORK: {
		PRE_IMPLEMENTATION: [
			"✅ Reviewed brand theming system (sportsbook-content.eu/na)",
			"✅ Understood multi-brand architecture (Botemania, BallyCasino, Heart, etc.)",
			"✅ Identified required theme tokens from brand theme.json files",
			"✅ Checked existing patterns work across all brands",
			"✅ Read STYLING_RULES, BRAND_THEMING_SYSTEM, RESPONSIVE_RULES"
		],
		DURING_IMPLEMENTATION: [
			"✅ Using theme.palette.buttons.* for all button styling",
			"✅ Using theme.palette.alerts.* for semantic colors",
			"✅ Using theme.palette.terrains.* for branded background areas",
			"✅ Using theme.typography.* for all text styling (no hardcoded fonts)",
			"✅ Using theme.breakpoints.* for responsive design",
			"✅ Avoiding any hardcoded brand-specific values",
			"✅ Testing with multiple brand themes"
		],
		POST_IMPLEMENTATION: [
			"✅ No hardcoded colors, spacing, fonts, or brand-specific values",
			"✅ Styling works correctly for Botemania (green/orange)",
			"✅ Styling works correctly for BallyCasino (red/purple)",
			"✅ Styling works correctly for other EU/NA brands",
			"✅ Both dark and light modes function properly",
			"✅ Responsive design works across breakpoints",
			"✅ Touch targets are adequate size (44px minimum)",
			"✅ Component maintains brand identity without hardcoded values"
		]
	},

	REDUX_INTEGRATION: {
		PRE_IMPLEMENTATION: [
			"✅ Reviewed existing Redux store structure",
			"✅ Identified which slice to extend or if new slice needed",
			"✅ Checked for existing similar state patterns",
			"✅ Read REDUX_RULES, STATE_MANAGEMENT, INTEGRATION_RULES"
		],
		DURING_IMPLEMENTATION: [
			"✅ Using createSlice for immutable updates",
			"✅ All action payloads are properly typed",
			"✅ Using createSelector for computed values",
			"✅ Following existing naming conventions",
			"✅ Using existing Redux hooks (useAppDispatch, useAppSelector)"
		],
		POST_IMPLEMENTATION: [
			"✅ State updates work without mutations",
			"✅ Selectors are memoized and performant",
			"✅ Actions are dispatched correctly",
			"✅ No TypeScript errors in Redux code",
			"✅ Redux DevTools shows proper action names"
		]
	},

	API_INTEGRATION: {
		PRE_IMPLEMENTATION: [
			"✅ Checked for existing queries/mutations to reuse",
			"✅ Reviewed generated GraphQL types",
			"✅ Planned error handling strategy",
			"✅ Read GRAPHQL_RULES, ERROR_HANDLING, TYPE_SAFETY"
		],
		DURING_IMPLEMENTATION: [
			"✅ Using generated TypeScript types",
			"✅ Handling loading states with proper UI feedback",
			"✅ Handling error states with user-friendly messages",
			"✅ Only requesting needed fields in queries",
			"✅ Implementing proper retry logic"
		],
		POST_IMPLEMENTATION: [
			"✅ Loading states show appropriate skeletons/spinners",
			"✅ Error states show helpful messages to users",
			"✅ Successful data fetching works correctly",
			"✅ No network errors in console",
			"✅ GraphQL caching works as expected"
		]
	},

	MOBILE_OPTIMIZATION: {
		PRE_IMPLEMENTATION: [
			"✅ Identified mobile-specific requirements",
			"✅ Reviewed existing mobile patterns in codebase",
			"✅ Planned responsive breakpoint strategy",
			"✅ Read MOBILE_RULES, RESPONSIVE_RULES, PERFORMANCE_RULES"
		],
		DURING_IMPLEMENTATION: [
			"✅ Using mobile-first responsive design",
			"✅ Touch targets are minimum 44px",
			"✅ Testing on mobile viewports",
			"✅ Optimizing for touch interactions",
			"✅ Considering mobile performance implications"
		],
		POST_IMPLEMENTATION: [
			"✅ Works correctly on mobile devices",
			"✅ Touch interactions feel responsive",
			"✅ Text is readable without zooming",
			"✅ No horizontal scrolling on mobile",
			"✅ Performance is acceptable on mobile"
		]
	},

	CODEBASE_INTEGRATION: {
		PRE_IMPLEMENTATION: [
			"✅ Mapped out existing functionality to integrate with",
			"✅ Identified what can be imported vs what needs creation",
			"✅ Understood existing patterns and conventions",
			"✅ Read SAFETY_RULES, INTEGRATION_RULES, CODEBASE_PATHS"
		],
		DURING_IMPLEMENTATION: [
			"✅ Importing existing utilities instead of duplicating",
			"✅ Following existing code patterns and conventions",
			"✅ Not modifying existing files unless explicitly allowed",
			"✅ Testing integration points as I build",
			"✅ Using existing types and interfaces"
		],
		POST_IMPLEMENTATION: [
			"✅ New code integrates seamlessly with existing features",
			"✅ No existing functionality has been broken",
			"✅ Following same patterns as existing codebase",
			"✅ No duplicate functionality created",
			"✅ Import statements are clean and organized"
		]
	},

	TRANSLATION_I18N: {
		PRE_IMPLEMENTATION: [
			"✅ Reviewed LanguageKeys enum for existing strings",
			"✅ Identified all user-facing text that needs translation",
			"✅ Checked brand language files for existing translations",
			"✅ Read INTERNATIONALIZATION_SYSTEM in component-rules.ts"
		],
		DURING_IMPLEMENTATION: [
			"✅ Added new keys to LanguageKeys enum (alphabetically sorted)",
			"✅ Added translations to ALL brand language files in content directories",
			"✅ Used generic naming (avoid area-specific keys)",
			"✅ Used Language component with proper LanguageKeys enum values",
			"✅ Implemented parameters for dynamic content properly"
		],
		POST_IMPLEMENTATION: [
			"✅ All strings use Language component (no hardcoded text)",
			"✅ LanguageKeys enum contains all required keys",
			"✅ Translation files updated for all brands (EU/NA)",
			"✅ Language key naming follows conventions",
			"✅ Parameters and interpolation work correctly",
			"✅ Fallback behavior works when translations missing",
			"✅ Skeleton loading states work when language pack unavailable"
		]
	},

	ERROR_HANDLING: {
		PRE_IMPLEMENTATION: [
			"✅ Identified potential failure points",
			"✅ Reviewed existing error handling patterns",
			"✅ Planned user feedback strategy",
			"✅ Read ERROR_HANDLING, USER_FEEDBACK, GRACEFUL_FAILURE"
		],
		DURING_IMPLEMENTATION: [
			"✅ Wrapping risky operations in try-catch blocks",
			"✅ Providing meaningful error messages to users",
			"✅ Implementing retry mechanisms where appropriate",
			"✅ Logging errors appropriately for debugging",
			"✅ Ensuring app doesn't crash on errors"
		],
		POST_IMPLEMENTATION: [
			"✅ Error states show helpful user messages",
			"✅ App gracefully handles all error scenarios",
			"✅ Error logging works for debugging",
			"✅ Users can recover from error states",
			"✅ No unhandled promise rejections"
		]
	},

	FILE_ORGANIZATION: {
		PRE_IMPLEMENTATION: [
			"✅ Understood existing project structure",
			"✅ Planned where new files should be located",
			"✅ Reviewed naming conventions",
			"✅ Read CODEBASE_PATHS, NAMING_CONVENTIONS, ORGANIZATION_RULES"
		],
		DURING_IMPLEMENTATION: [
			"✅ Following established folder structure patterns",
			"✅ Using consistent file naming conventions",
			"✅ Creating clean import/export patterns",
			"✅ Keeping related files colocated",
			"✅ Using index.ts files for clean exports"
		],
		POST_IMPLEMENTATION: [
			"✅ File structure is logical and consistent",
			"✅ Import statements are clean and organized",
			"✅ Related files are properly grouped",
			"✅ No circular import dependencies",
			"✅ Easy to find and understand file organization"
		]
	}
} as const;

/**
 * 📊 TASK-SPECIFIC CHECKLIST SELECTOR
 * Helps agents choose the appropriate checklist for their task
 */
export const CHECKLIST_SELECTOR = {

	// Maps task descriptions to appropriate checklists
	getChecklistForTask: (taskDescription: string): string[] => {
		const task = taskDescription.toLowerCase();

		const checklistMap = {
			'component': ['COMPONENT_CREATION'],
			'react component': ['COMPONENT_CREATION'],
			'new component': ['COMPONENT_CREATION'],
			'create component': ['COMPONENT_CREATION'],

			'style': ['STYLING_WORK'],
			'styling': ['STYLING_WORK'],
			'css': ['STYLING_WORK'],
			'theme': ['STYLING_WORK'],
			'responsive': ['STYLING_WORK', 'MOBILE_OPTIMIZATION'],

			'redux': ['REDUX_INTEGRATION'],
			'state': ['REDUX_INTEGRATION'],
			'store': ['REDUX_INTEGRATION'],

			'api': ['API_INTEGRATION'],
			'graphql': ['API_INTEGRATION'],
			'query': ['API_INTEGRATION'],
			'mutation': ['API_INTEGRATION'],
			'fetch': ['API_INTEGRATION'],

			'mobile': ['MOBILE_OPTIMIZATION'],
			'touch': ['MOBILE_OPTIMIZATION'],

			'integrate': ['CODEBASE_INTEGRATION'],
			'existing': ['CODEBASE_INTEGRATION'],
			'reuse': ['CODEBASE_INTEGRATION'],

			'translation': ['TRANSLATION_I18N'],
			'i18n': ['TRANSLATION_I18N'],
			'localization': ['TRANSLATION_I18N'],
			'translate': ['TRANSLATION_I18N'],

			'error': ['ERROR_HANDLING'],
			'exception': ['ERROR_HANDLING'],
			'try catch': ['ERROR_HANDLING'],
			'error handling': ['ERROR_HANDLING'],

			'organize': ['FILE_ORGANIZATION'],
			'structure': ['FILE_ORGANIZATION'],
			'files': ['FILE_ORGANIZATION'],
			'refactor': ['FILE_ORGANIZATION', 'CODEBASE_INTEGRATION']
		};

		const matchedChecklists = new Set<string>();

		// Check for matches
		Object.entries(checklistMap).forEach(([keyword, checklists]) => {
			if (task.includes(keyword)) {
				checklists.forEach(checklist => matchedChecklists.add(checklist));
			}
		});

		// Default checklist if no specific match
		if (matchedChecklists.size === 0) {
			return ['CODEBASE_INTEGRATION'];
		}

		return Array.from(matchedChecklists);
	},

	// Get checklist display names
	getChecklistDisplayName: (checklistKey: string): string => {
		const displayNames = {
			'COMPONENT_CREATION': '🧩 Component Creation',
			'STYLING_WORK': '🎨 Styling/Theme Work',
			'REDUX_INTEGRATION': '⚡ Redux Integration',
			'API_INTEGRATION': '🌐 GraphQL/API Integration',
			'MOBILE_OPTIMIZATION': '📱 Mobile Optimization',
			'CODEBASE_INTEGRATION': '🔗 Existing Codebase Integration',
			'TRANSLATION_I18N': '🌍 Translation/i18n Work',
			'ERROR_HANDLING': '🚦 Error Handling Implementation',
			'FILE_ORGANIZATION': '📁 File Organization'
		};

		return displayNames[checklistKey as keyof typeof displayNames] || checklistKey;
	},

	// Generate checklist summary for agent acknowledgment
	generateChecklistSummary: (taskDescription: string): string => {
		const recommendedChecklists = CHECKLIST_SELECTOR.getChecklistForTask(taskDescription);

		const summary = recommendedChecklists.map(checklist =>
			CHECKLIST_SELECTOR.getChecklistDisplayName(checklist)
		).join(', ');

		return `Based on your task: "${taskDescription}", I recommend following these checklists: ${summary}`;
	}
} as const;

/**
 * 🔍 VERIFICATION UTILITIES
 */
export const VERIFICATION_UTILITIES = {

	QUICK_CHECKS: [
		"TypeScript: `npm run type-check`",
		"Linting: `npm run lint`",
		"Tests: `npm run test`",
		"Build: `npm run build`",
		"Start dev server: `npm run start:dev`"
	],

	MANUAL_TESTING_GUIDE: `
## Manual Testing Process

### 1. Desktop Testing
- Open application in Chrome, Firefox, Safari
- Test all interactive elements
- Verify responsive behavior by resizing window
- Check for console errors

### 2. Mobile Testing  
- Test on physical device or device emulator
- Verify touch interactions work correctly
- Check text readability and button sizes
- Test in both portrait and landscape

### 3. Keyboard Navigation
- Tab through all interactive elements
- Verify focus indicators are visible
- Test Enter/Space key activation
- Ensure logical tab order

### 4. Screen Reader Testing
- Use NVDA, JAWS, or VoiceOver
- Verify all content is announced
- Check for proper heading structure
- Test form labels and error messages
`,

	DEBUGGING_CHECKLIST: [
		"✅ Check browser developer tools for errors",
		"✅ Verify network requests in Network tab",
		"✅ Check Redux DevTools for state changes",
		"✅ Use React DevTools to inspect component tree",
		"✅ Review GraphQL queries in Apollo DevTools"
	]
} as const;

/**
 * 📊 COMPLETION CRITERIA
 */
export const COMPLETION_CRITERIA = {

	DEFINITION_OF_DONE: [
		"✅ All acceptance criteria are met",
		"✅ Code follows established patterns and conventions",
		"✅ TypeScript compilation succeeds without errors",
		"✅ No console errors or warnings",
		"✅ Responsive design works on all target devices",
		"✅ Accessibility requirements are met",
		"✅ Integration with existing systems works correctly",
		"✅ Performance is acceptable (no significant regressions)",
		"✅ Code is documented where necessary",
		"✅ Ready for code review"
	],

	QUALITY_GATES: {
		TECHNICAL: [
			"No TypeScript errors",
			"No linting violations",
			"All tests pass",
			"Build succeeds",
			"No console errors"
		],
		FUNCTIONAL: [
			"Requirements are met",
			"User experience is intuitive",
			"Error handling is appropriate",
			"Loading states are informative",
			"Success feedback is clear"
		],
		NON_FUNCTIONAL: [
			"Performance is acceptable",
			"Accessibility standards met",
			"Security best practices followed",
			"Responsive design implemented",
			"Browser compatibility maintained"
		]
	}
} as const;

/**
 * 🎉 SUCCESS INDICATORS
 */
export const SUCCESS_INDICATORS = [
	"🚀 Implementation meets all requirements",
	"🔧 Code follows established patterns",
	"🎨 UI is responsive and accessible",
	"⚡ Performance is optimal",
	"🔗 Integration works seamlessly",
	"🧪 Quality gates are passed",
	"📱 Mobile experience is excellent",
	"♿ Accessibility standards are met",
	"🔒 Security considerations addressed",
	"📋 Documentation is complete"
] as const;