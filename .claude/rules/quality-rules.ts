/**
 * ✅ QUALITY RULES - Code Quality Standards
 * 
 * Standards for code quality, testing, documentation, and maintainability
 * in the sportsbook-mfe project.
 */

/**
 * 🔍 CODE QUALITY STANDARDS
 */
export const CODE_QUALITY_STANDARDS = {

	TYPESCRIPT_USAGE: {
		RULE: "Use TypeScript for all code - no 'any' types without justification",
		EXAMPLES: `
// ✅ Good - Proper typing
interface UserProfileProps {
  user: User;
  onUpdate: (user: Partial<User>) => Promise<void>;
  loading?: boolean;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onUpdate, loading = false }) => {
  // Implementation
};

// ❌ Bad - Using 'any'
const UserProfile = ({ user, onUpdate, loading }: any) => {
  // Implementation
};

// ✅ Acceptable 'any' with justification
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const legacyApiCall = (data: any) => {
  // TODO: Type this when legacy API is documented
  return fetch('/legacy-endpoint', { body: JSON.stringify(data) });
};
`
	},

	FUNCTION_STRUCTURE: {
		RULE: "Functions should be small, focused, and well-named",
		PRINCIPLES: [
			"Single responsibility principle",
			"Maximum 20-30 lines per function",
			"Descriptive names that explain what the function does",
			"Pure functions when possible (no side effects)"
		],
		EXAMPLES: `
// ✅ Good - Small, focused function
const calculateBetPayout = (amount: number, odds: number): number => {
  return amount * odds;
};

const formatCurrency = (amount: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  }).format(amount);
};

// ❌ Bad - Large, multi-purpose function
const processUserBet = (user: any, bet: any) => {
  // Validate user (10 lines)
  // Validate bet (15 lines)  
  // Calculate odds (20 lines)
  // Update database (10 lines)
  // Send notifications (15 lines)
  // Log analytics (10 lines)
  // 80+ lines doing multiple things
};
`
	},

	ERROR_HANDLING: {
		RULE: "Handle errors gracefully with meaningful messages",
		PATTERNS: `
// Error handling in async functions
const fetchUserData = async (userId: string): Promise<User | null> => {
  try {
    const response = await userApi.getUser(userId);
    return response.data;
  } catch (error) {
    if (error instanceof ValidationError) {
      // Handle validation errors
      logger.warn('Invalid user ID provided', { userId, error: error.message });
      return null;
    }
    
    if (error instanceof NetworkError) {
      // Handle network errors
      logger.error('Network error fetching user', { userId, error: error.message });
      throw new UserFetchError('Unable to load user data. Please try again.');
    }
    
    // Handle unexpected errors
    logger.error('Unexpected error fetching user', { userId, error });
    throw new UserFetchError('An unexpected error occurred.');
  }
};

// Error boundaries for React components
class UserDataErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    logger.error('User data component error', { error, errorInfo });
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    
    return this.props.children;
  }
}
`
	}
} as const;

/**
 * 🧪 TESTING STANDARDS
 */
export const TESTING_STANDARDS = {

	TEST_STRUCTURE: {
		RULE: "Follow AAA pattern: Arrange, Act, Assert",
		TEMPLATE: `
describe('Component/Function Name', () => {
  // Test data setup
  const mockUser = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com'
  };
  
  beforeEach(() => {
    // Reset mocks and state before each test
    jest.clearAllMocks();
  });
  
  it('should [specific behavior being tested]', () => {
    // Arrange - Set up test data and mocks
    const mockOnUpdate = jest.fn();
    const props = { user: mockUser, onUpdate: mockOnUpdate };
    
    // Act - Perform the action being tested
    const { getByRole } = render(<UserProfile {...props} />);
    fireEvent.click(getByRole('button', { name: 'Update Profile' }));
    
    // Assert - Verify the expected outcome
    expect(mockOnUpdate).toHaveBeenCalledWith(mockUser);
    expect(mockOnUpdate).toHaveBeenCalledTimes(1);
  });
});
`
	},

	UNIT_TESTING: `
// Unit test for utility function
describe('formatCurrency', () => {
  it('should format USD currency correctly', () => {
    const result = formatCurrency(123.45);
    expect(result).toBe('$123.45');
  });
  
  it('should handle zero amount', () => {
    const result = formatCurrency(0);
    expect(result).toBe('$0.00');
  });
  
  it('should format different currencies', () => {
    const result = formatCurrency(100, 'EUR');
    expect(result).toBe('€100.00');
  });
});
`,

	COMPONENT_TESTING: `
// Component testing
describe('BettingSlip', () => {
  const defaultProps = {
    selections: [],
    onAddSelection: jest.fn(),
    onRemoveSelection: jest.fn(),
    onPlaceBet: jest.fn()
  };
  
  it('should render empty state when no selections', () => {
    const { getByText } = render(<BettingSlip {...defaultProps} />);
    expect(getByText('No selections added')).toBeInTheDocument();
  });
  
  it('should display selections when provided', () => {
    const selections = [
      { id: '1', marketName: 'Match Winner', selection: 'Team A', odds: 2.5 }
    ];
    
    const { getByText } = render(
      <BettingSlip {...defaultProps} selections={selections} />
    );
    
    expect(getByText('Match Winner')).toBeInTheDocument();
    expect(getByText('Team A')).toBeInTheDocument();
    expect(getByText('2.5')).toBeInTheDocument();
  });
  
  it('should call onPlaceBet when place bet button is clicked', () => {
    const mockOnPlaceBet = jest.fn();
    const selections = [
      { id: '1', marketName: 'Match Winner', selection: 'Team A', odds: 2.5 }
    ];
    
    const { getByRole } = render(
      <BettingSlip 
        {...defaultProps} 
        selections={selections}
        onPlaceBet={mockOnPlaceBet}
      />
    );
    
    fireEvent.click(getByRole('button', { name: 'Place Bet' }));
    expect(mockOnPlaceBet).toHaveBeenCalled();
  });
});
`,

	INTEGRATION_TESTING: `
// Integration testing with providers
describe('UserProfile Integration', () => {
  it('should fetch and display user data', async () => {
    const mockUser = { id: '1', name: 'John Doe' };
    
    const { getByText } = renderWithProviders(
      <UserProfile userId="1" />,
      {
        initialState: { user: { currentUser: mockUser } }
      }
    );
    
    expect(getByText('John Doe')).toBeInTheDocument();
  });
});
`
} as const;

/**
 * 📝 DOCUMENTATION STANDARDS
 */
export const DOCUMENTATION_STANDARDS = {

	COMPONENT_DOCUMENTATION: `
/**
 * UserProfile component displays and manages user profile information.
 * 
 * @example
 * ```tsx
 * <UserProfile 
 *   user={ currentUser }
 * onUpdate={ handleUserUpdate }
 * loading={ isUpdating }
 * />
	* ```
 */
interface UserProfileProps {
  /** User object containing profile information */
  user: User;
  /** Callback function called when user data is updated */
  onUpdate: (user: Partial<User>) => Promise<void>;
  /** Loading state indicator */
  loading?: boolean;
}

const UserProfile: React.FC<UserProfileProps> = ({
  user,
  onUpdate,
  loading = false
}) => {
  // Component implementation
};
`,

	FUNCTION_DOCUMENTATION: `
/**
 * Calculates the potential payout for a bet based on amount and odds.
 * 
 * @param amount - The bet amount in the base currency
 * @param odds - The decimal odds for the bet
 * @returns The potential payout amount
 * 
 * @example
 * ```ts
	* const payout = calculateBetPayout(100, 2.5); // Returns 250
 * ```
 */
const calculateBetPayout = (amount: number, odds: number): number => {
  if (amount <= 0 || odds <= 0) {
    throw new Error('Amount and odds must be positive numbers');
  }
  
  return amount * odds;
};
`,

	README_STRUCTURE: `
# Component/Module Name

## Overview
Brief description of what this component/module does.

## Usage
\`\`\`tsx
import { ComponentName } from './ComponentName';

<ComponentName 
  prop1="value1"
  prop2={value2}
/>
\`\`\`

## Props
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| prop1 | string | Yes | - | Description of prop1 |
| prop2 | number | No | 0 | Description of prop2 |

## Examples
[Provide common usage examples]

## Testing
[Describe how to test this component/module]
`
} as const ;

/**
 * 🔧 CODE ORGANIZATION
 */
export const CODE_ORGANIZATION = {

	IMPORT_ORGANIZATION: `
// Import order:
// 1. React and third-party libraries
import React, { useState, useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import styled from 'styled-components';

// 2. Internal utilities and libraries
import { formatCurrency, validateEmail } from 'libraries/utilities';
import { logger } from 'libraries/logging';

// 3. Types and interfaces
import type { User, BetSelection } from 'types';

// 4. GraphQL queries and mutations
import { GET_USER_PROFILE, UPDATE_USER_PROFILE } from './queries';

// 5. Local components and utilities
import { StyledContainer, StyledButton } from './styles';
import { useUserValidation } from './hooks';
`,

	FILE_STRUCTURE: {
		COMPONENT_FILE: `
// Component file structure
import React from 'react';
import type { ComponentProps } from './types';
import { StyledComponent } from './styles';

// Component implementation
const Component: React.FC<ComponentProps> = (props) => {
  // Hooks
  // State
  // Event handlers
  // Effects
  // Render
};

export default Component;
export type { ComponentProps };
`,

		UTILITY_FILE: `
// Utility file structure
/**
 * @fileoverview Utility functions for currency formatting and validation
 */

// Types
interface CurrencyOptions {
  currency?: string;
  locale?: string;
}

// Main functions
export const formatCurrency = (amount: number, options?: CurrencyOptions): string => {
  // Implementation
};

export const parseCurrency = (currencyString: string): number => {
  // Implementation
};

// Helper functions (not exported)
const validateCurrencyCode = (code: string): boolean => {
  // Implementation
};
`
	}
} as const;

/**
 * ⚡ PERFORMANCE STANDARDS
 */
export const PERFORMANCE_STANDARDS = {

	RENDERING_OPTIMIZATION: [
		"Use React.memo for components that re-render frequently",
		"Use useCallback for event handlers passed to child components",
		"Use useMemo for expensive calculations",
		"Avoid creating objects/functions in render methods"
	],

	BUNDLE_OPTIMIZATION: [
		"Use dynamic imports for code splitting",
		"Implement lazy loading for non-critical components",
		"Optimize images and assets",
		"Remove unused dependencies"
	],

	PERFORMANCE_MONITORING: `
// Performance monitoring
const ComponentWithMonitoring: React.FC = () => {
  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      if (duration > 100) {
        logger.warn('Component took too long to render', { 
          component: 'ComponentWithMonitoring',
          duration 
        });
      }
    };
  }, []);
  
  return <div>Component content</div>;
};
`
} as const;

/**
 * 🔒 SECURITY STANDARDS
 */
export const SECURITY_STANDARDS = {

	INPUT_VALIDATION: `
// Input validation
const validateUserInput = (input: string): string => {
  // Sanitize input
  const sanitized = input.trim();
  
  // Validate length
  if (sanitized.length === 0) {
    throw new ValidationError('Input cannot be empty');
  }
  
  if (sanitized.length > 255) {
    throw new ValidationError('Input too long');
  }
  
  // Validate characters (example: no script tags)
  if (/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi.test(sanitized)) {
    throw new ValidationError('Invalid characters in input');
  }
  
  return sanitized;
};
`,

	DATA_HANDLING: [
		"Never store sensitive data in localStorage",
		"Validate all user inputs",
		"Sanitize data before displaying",
		"Use HTTPS for all API calls",
		"Implement proper authentication checks"
	]
} as const;

/**
 * 💬 COMMENTING STANDARDS
 */
export const COMMENTING_STANDARDS = {

	WHEN_TO_COMMENT: [
		"Document complex business logic or algorithms",
		"Explain non-obvious code behavior",
		"Add JSDoc comments for public APIs (components, functions, types)",
		"Document workarounds or temporary solutions with TODO/FIXME",
		"Explain integration flows (Redux actions, API calls, component composition)"
	],

	WHEN_NOT_TO_COMMENT: [
		"❌ NEVER add obvious inline comments explaining simple code",
		"❌ NEVER comment on theme usage or basic styling decisions",
		"❌ NEVER comment on standard patterns (useState, useEffect, etc.)",
		"❌ NEVER add comments that just restate what the code does",
		"❌ NEVER comment on imports or basic variable assignments"
	],

	BAD_COMMENTS: `
// ❌ These are unnecessary and create noise:
const theme = useTheme(); // Get theme
backgroundColor: theme.palette.primary.main, // Use theme primary color
const [count, setCount] = useState(0); // Initialize count state
import React from 'react'; // Import React
const userName = user.name; // Get user name
onClick={handleClick} // Handle click event
`,

	GOOD_COMMENTS: `
// ✅ These add value:

/**
 * UserProfile component displays and manages user profile information.
 * Handles automatic save on blur and validates email format.
 */
const UserProfile: React.FC<UserProfileProps> = ({ user, onUpdate }) => {
  // Complex business logic worth explaining
  const isEligibleForPromotion = useMemo(() => {
    // User must have been active for 30+ days and placed 5+ bets
    // to qualify for promotional offers per business rules
    return user.registrationDate < thirtyDaysAgo && user.totalBets >= 5;
  }, [user]);

  // TODO: Replace with real-time validation service when available
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
};
`,

	INTEGRATION_FLOW_COMMENTS: `
// ✅ Good - Documenting complex integration flows:

/**
 * QuickBetslip Redux Integration Flow:
 * 1. User adds selection -> addSelection thunk
 * 2. Triggers getSupportedBets -> validates with Kambi
 * 3. Updates UI state -> shows drawer with validated odds
 * 4. User places bet -> placeQuickBet -> shows receipt
 */
export const QuickBetslipFlow = () => {
  // Implementation
};
`

} as const;

/**
 * 📋 QUALITY CHECKLIST
 */
export const QUALITY_CHECKLIST = [
	"✅ Code is properly typed with TypeScript",
	"✅ Functions are small and have single responsibility",
	"✅ Error handling is implemented and tested",
	"✅ Components are tested with meaningful test cases",
	"✅ Code is documented with JSDoc comments (not inline comments)",
	"✅ No unnecessary inline comments that explain obvious code",
	"✅ Imports are organized and unused imports removed",
	"✅ Performance optimizations are applied where needed",
	"✅ Security best practices are followed",
	"✅ Code follows consistent formatting and style",
	"✅ No console.log statements in production code"
] as const;