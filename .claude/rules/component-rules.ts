/**
 * 🧩 COMPONENT RULES - Component Development Standards
 * 
 * Standards and patterns for creating, organizing, and maintaining React components
 * in the sportsbook-mfe project.
 */

/**
 * 📝 NAMING CONVENTIONS
 */
export const NAMING_CONVENTIONS = {

	COMPONENTS: {
		RULE: "PascalCase.tsx for component files",
		EXAMPLES: [
			"✅ BettingSlip.tsx",
			"✅ UserProfile.tsx",
			"✅ NavigationMenu.tsx",
			"❌ bettingSlip.tsx",
			"❌ betting-slip.tsx",
			"❌ BETTING_SLIP.tsx"
		]
	},

	COMPONENT_DIRECTORIES: {
		RULE: "PascalCase directory names matching component names",
		STRUCTURE: [
			"src/components/BettingSlip/",
			"  ├── index.tsx",
			"  ├── styles.ts",
			"  └── __tests__/BettingSlip.test.tsx"
		]
	},

	HOOKS: {
		RULE: "camelCase starting with 'use'",
		EXAMPLES: [
			"✅ useUserData.ts",
			"✅ useBettingSlip.ts",
			"✅ useApiCall.ts",
			"❌ UserData.ts",
			"❌ getBettingSlip.ts"
		]
	},

	UTILITIES: {
		RULE: "camelCase for utility functions",
		EXAMPLES: [
			"✅ formatCurrency.ts",
			"✅ validateInput.ts",
			"✅ parseApiResponse.ts"
		]
	},

	TYPES_AND_INTERFACES: {
		RULE: "PascalCase ending in Type/Interface/Props",
		EXAMPLES: [
			"✅ BettingSlipProps",
			"✅ UserDataType",
			"✅ ApiResponseInterface",
			"✅ ComponentState"
		]
	}
} as const;

/**
 * 🌍 INTERNATIONALIZATION (i18n) SYSTEM
 */
export const INTERNATIONALIZATION_SYSTEM = {

	OVERVIEW: {
		RULE: "ALL user-facing text must use the language key system, never hardcoded strings",
		LOCATION: "Language files stored in brand content directories under languages/",
		STRUCTURE: "Brand-specific language packs in JSON format (e.g., en-GB.json, es-ES.json)"
	},

	LANGUAGE_FILE_LOCATIONS: {
		EU_BRANDS: "../sportsbook-content.eu/assets/[brand]/languages/[locale].json",
		NA_BRANDS: "../sportsbook-content.na/assets/[brand]/languages/[locale].json",
		EXAMPLES: [
			"../sportsbook-content.eu/assets/heart/languages/en-GB.json",
			"../sportsbook-content.eu/assets/botemania/languages/es-ES.json",
			"../sportsbook-content.na/assets/ballybet/languages/en-US.json"
		]
	},

	LANGUAGE_KEY_SYSTEM: {
		ENUM_LOCATION: "@src/modules/configuration/redux/language/enums.ts",
		ENUM_NAME: "LanguageKeys",
		COMPONENT_LOCATION: "@src/modules/configuration/components/Language/index.tsx",
		COMPONENT_NAME: "Language",
		KEY_FORMAT: "Double underscore prefix (e.g., '__advanced_parlay', '__my_bets__bet_id')",
		NAMING_RULES: [
			"DO NOT make generic strings area-specific",
			"CORRECT: '__navigation_back_to_home' (generic)",
			"INCORRECT: '__advanced_parlay_back_to_home' (area-specific)",
			"Keep keys sorted alphabetically in the enum"
		]
	},

	USAGE_PATTERNS: `
// ✅ Correct - Using custom Language component with enum
import { Language } from 'src/modules/configuration/components/Language';
import { LanguageKeys } from 'src/modules/configuration/redux/language/enums';

const MyComponent = () => {
  return (
    <div>
      <Language variant="body-bold" input={LanguageKeys.MyBets_Tab_Open} />
      <Language variant="button-large" input={LanguageKeys.AdvancedParlayAddToBetslip} />
      <Language variant="filter-small" input={LanguageKeys.HeaderBannerPoweredBy} />
    </div>
  );
};

// ✅ Correct - With parameters for dynamic content
const MyComponent = ({ betCount }: { betCount: number }) => {
  return (
    <Language 
      variant="body" 
      input={LanguageKeys.AdvancedParlayLegsCount}
      parameters={{ count: betCount }}
    />
  );
};

// ✅ Correct - Plain text without Typography wrapper
const MyComponent = () => {
  return (
    <button title="Click me">
      <Language plain input={LanguageKeys.AdvancedParlayAddToBetslip} />
    </button>
  );
};

// ❌ Incorrect - Hardcoded text
const MyComponent = () => {
  return (
    <div>
      <span>Open Bets</span>
      <button>Add to Betslip</button>
    </div>
  );
};

// ❌ Incorrect - Direct language string usage  
const MyComponent = () => {
  return (
    <div>{t('__my_bets__tab__open')}</div>
  );
};

// ❌ Incorrect - Using Typography directly instead of Language component
const MyComponent = () => {
  return (
    <Typography variant="body">{LanguageKeys.MyBets_Tab_Open}</Typography>
  );
};
`,

	ERROR_HANDLING: {
		DefaultLanguageDisplay: "Controls behavior when translation missing",
		UnloadedLanguageDisplayBehaviour: "Controls behavior when language pack unavailable",
		OPTIONS: ["Empty", "Error", "LanguageString", "Hidden", "Skeleton"]
	},

	ADDING_NEW_LANGUAGE_STRINGS: [
		"1. Add the string to ALL brand language JSON files in content directories",
		"2. Add the corresponding enum value to LanguageKeys in enums.ts",
		"3. Keep enum values sorted alphabetically",
		"4. Follow naming conventions (generic over area-specific)",
		"5. Use the enum in components, never direct string references"
	]
} as const;

/**
 * 🏗️ COMPONENT ARCHITECTURE
 */
export const COMPONENT_ARCHITECTURE = {

	SINGLE_RESPONSIBILITY: {
		RULE: "One component per file, one clear responsibility",
		GUIDELINES: [
			"Each component should have a single, well-defined purpose",
			"Break down complex components into smaller, focused components",
			"Separate business logic from presentation logic"
		]
	},

	COMPOSITION_OVER_INHERITANCE: {
		RULE: "Use composition patterns, avoid class inheritance",
		PATTERNS: [
			"Render props pattern for shared logic",
			"Higher-order components for cross-cutting concerns",
			"Custom hooks for stateful logic",
			"Component composition for UI building blocks"
		]
	},

	EXPLICIT_PROPS: {
		RULE: "All props must have TypeScript interfaces",
		TEMPLATE: `
interface ComponentNameProps {
  // Required props
  id: string;
  title: string;
  
  // Optional props
  className?: string;
  children?: React.ReactNode;
  
  // Event handlers
  onSubmit?: (data: FormData) => void;
  onCancel?: () => void;
}

const ComponentName: React.FC<ComponentNameProps> = ({
  id,
  title,
  className,
  children,
  onSubmit,
  onCancel
}) => {
  // Component implementation
};
`
	},

	CUSTOM_HOOKS: {
		RULE: "Extract complex logic into custom hooks",
		EXAMPLES: [
			"State management logic → custom hook",
			"API calls → custom hook",
			"Complex calculations → custom hook",
			"Side effects → custom hook"
		]
	}
} as const;

/**
 * 📁 COMPONENT ORGANIZATION
 */
export const COMPONENT_ORGANIZATION = {

	DIRECTORY_STRUCTURE: {
		STANDARD_COMPONENT: [
			"ComponentName/",
			"├── index.tsx          // Main component",
			"├── styles.ts          // Styled components",
			"├── hooks/             // Component-specific hooks",
			"│   └── useComponentName.ts",
			"├── types/             // Component-specific types",
			"│   └── ComponentNameTypes.ts",
			"├── utils/             // Component-specific utilities",
			"│   └── componentHelpers.ts",
			"└── __tests__/         // Tests",
			"    ├── ComponentName.test.tsx",
			"    └── ComponentName.test.utils.ts"
		]
	},

	COLOCATION: {
		RULE: "Keep related files close together",
		PRINCIPLES: [
			"Component-specific styles in same directory",
			"Component-specific hooks in hooks/ subdirectory",
			"Component-specific types in types/ subdirectory",
			"Component-specific utilities in utils/ subdirectory"
		]
	},

	INDEX_FILES: {
		RULE: "Use index.ts files for clean imports",
		EXAMPLES: [
			"// src/components/BettingSlip/index.tsx",
			"export { default } from './BettingSlip';",
			"export * from './types/BettingSlipTypes';",
			"",
			"// Usage in other files:",
			"import BettingSlip, { BettingSlipProps } from 'components/BettingSlip';"
		]
	},

	SEPARATION_OF_CONCERNS: {
		PRESENTATION_COMPONENTS: [
			"Focus only on how things look",
			"Receive data through props",
			"No business logic or API calls",
			"Reusable across different contexts"
		],
		CONTAINER_COMPONENTS: [
			"Focus on how things work",
			"Manage state and side effects",
			"Handle business logic",
			"Connect to Redux store or APIs"
		]
	}
} as const;

/**
 * 🎣 HOOKS RULES
 */
export const HOOKS_RULES = {

	CUSTOM_HOOK_PATTERNS: {
		STATE_MANAGEMENT: `
// State management hook
const useComponentState = (initialValue) => {
  const [state, setState] = useState(initialValue);
  
  const updateState = useCallback((newValue) => {
    setState(newValue);
  }, []);
  
  return { state, updateState };
};
`,

		API_INTEGRATION: `
// API integration hook
const useApiData = (endpoint: string) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiCall(endpoint);
      setData(response);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);
  
  return { data, loading, error, refetch: fetchData };
};
`
	},

	HOOK_DEPENDENCIES: {
		RULE: "Always include dependencies in useEffect and useCallback",
		EXAMPLES: [
			"✅ useEffect(() => { ... }, [dependency1, dependency2]);",
			"✅ useCallback(() => { ... }, [dependency]);",
			"❌ useEffect(() => { ... }, []); // Missing dependencies"
		]
	}
} as const;

/**
 * 🎯 EVENT HANDLING
 */
export const EVENT_HANDLING = {

	EVENT_HANDLER_NAMING: {
		RULE: "Use descriptive names starting with 'handle' or 'on'",
		EXAMPLES: [
			"✅ handleSubmit",
			"✅ handleUserClick",
			"✅ onFormSubmit",
			"❌ submit",
			"❌ click"
		]
	},

	EVENT_HANDLER_PATTERNS: `
// Event handler with TypeScript
const handleSubmit = useCallback((event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  
  // Handle form submission
  if (onSubmit) {
    onSubmit(formData);
  }
}, [formData, onSubmit]);

// Event handler with custom data
const handleItemClick = useCallback((itemId: string) => {
  return (event: React.MouseEvent) => {
    event.preventDefault();
    
    // Handle item click
    if (onItemSelect) {
      onItemSelect(itemId);
    }
  };
}, [onItemSelect]);
`,

	PROP_DRILLING_ALTERNATIVES: [
		"Use Context API for deeply nested props",
		"Use custom hooks for shared state logic",
		"Use Redux for global state management",
		"Use render props for flexible data sharing"
	]
} as const;

/**
 * ♿ ACCESSIBILITY RULES
 */
export const ACCESSIBILITY_RULES = {

	SEMANTIC_HTML: [
		"Use semantic HTML elements (header, nav, main, article, section)",
		"Use button elements for clickable actions",
		"Use proper heading hierarchy (h1, h2, h3, etc.)",
		"Use labels for form inputs"
	],

	ARIA_ATTRIBUTES: [
		"Add aria-label for buttons without text content",
		"Use aria-describedby for additional descriptions",
		"Add role attributes where semantic HTML isn't sufficient",
		"Use aria-expanded for collapsible content"
	],

	KEYBOARD_NAVIGATION: [
		"Ensure all interactive elements are keyboard accessible",
		"Implement proper tab order",
		"Handle Enter and Space key presses for custom buttons",
		"Provide visible focus indicators"
	],

	SCREEN_READER_SUPPORT: [
		"Provide meaningful alt text for images",
		"Use aria-live regions for dynamic content updates",
		"Ensure form validation messages are announced",
		"Provide skip links for main navigation"
	]
} as const;

/**
 * ⚡ PERFORMANCE RULES
 */
export const PERFORMANCE_RULES = {

	MEMOIZATION: {
		REACT_MEMO: "Use React.memo for components that render frequently with same props",
		USE_CALLBACK: "Use useCallback for event handlers passed to child components",
		USE_MEMO: "Use useMemo for expensive calculations",
		EXAMPLES: `
// Memoized component
const ExpensiveComponent = React.memo<ComponentProps>(({ data }) => {
  return <div>{/* Expensive rendering */}</div>;
});

// Memoized callback
const handleClick = useCallback((id: string) => {
  // Handle click
}, [dependency]);

// Memoized value
const expensiveValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);
`
	},

	LAZY_LOADING: [
		"Use React.lazy for code splitting",
		"Implement lazy loading for images",
		"Load data on demand rather than upfront",
		"Use Suspense boundaries for loading states"
	],

	AVOID_INLINE_OBJECTS: [
		"Don't create objects/arrays in render methods",
		"Move static objects outside component scope",
		"Use useMemo for dynamic objects that don't change often"
	]
} as const;

/**
 * 📋 COMPONENT CREATION CHECKLIST
 */
export const COMPONENT_CHECKLIST = [
	"✅ Component has a single, clear responsibility",
	"✅ Component name follows PascalCase convention",
	"✅ Props interface is defined with TypeScript",
	"✅ Component is properly organized in directory structure",
	"✅ Styles are separated into styles.ts file",
	"✅ Event handlers are properly named and typed",
	"✅ Component is accessible (semantic HTML, ARIA attributes)",
	"✅ Performance considerations are addressed",
	"✅ Component is tested",
	"✅ Component follows existing patterns in codebase"
] as const;

/**
 * 📖 CONCRETE EXAMPLES (Referenced Files)
 * These files demonstrate proper implementation of the rules above
 */

// Language component usage example
// @src/modules/configuration/components/Language/index.tsx

// Language keys enum structure  
// @src/modules/configuration/redux/language/enums.ts

// Example of proper component with Language usage
// @src/components/HeaderBanner/index.tsx