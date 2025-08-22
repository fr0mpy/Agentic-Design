/**
 * 🌐 GRAPHQL RULES - API Integration Standards
 * 
 * Standards for GraphQL queries, mutations, and API integration patterns
 * in the sportsbook-mfe project.
 */

/**
 * 📡 QUERY PATTERNS
 */
export const QUERY_PATTERNS = {

	QUERY_STRUCTURE: {
		RULE: "Structure queries logically with proper field selection",
		EXAMPLES: `
// ✅ Good - Well-structured query
const GET_USER_PROFILE = gql\`
  query GetUserProfile($userId: ID!) {
    user(id: $userId) {
      id
      name
      email
      profile {
        avatar
        preferences {
          theme
          language
        }
      }
      bettingHistory(limit: 10) {
        id
        amount
        status
        createdAt
      }
    }
  }
\`;

// ❌ Bad - Over-fetching, no structure
const GET_USER_DATA = gql\`
  query GetUserData($userId: ID!) {
    user(id: $userId) {
      id
      name
      email
      profile
      bettingHistory
      settings
      preferences
      // Too many fields, some unused
    }
  }
\`;
`
	},

	FRAGMENT_USAGE: `
// Define reusable fragments
const USER_CORE_FIELDS = gql\`
  fragment UserCoreFields on User {
    id
    name
    email
    avatar
  }
\`;

const BET_CORE_FIELDS = gql\`
  fragment BetCoreFields on Bet {
    id
    amount
    odds
    status
    createdAt
  }
\`;

// Use fragments in queries
const GET_USER_WITH_BETS = gql\`
  \${USER_CORE_FIELDS}
  \${BET_CORE_FIELDS}
  
  query GetUserWithBets($userId: ID!) {
    user(id: $userId) {
      ...UserCoreFields
      bettingHistory(limit: 5) {
        ...BetCoreFields
        selections {
          id
          marketName
          odds
        }
      }
    }
  }
\`;
`,

	QUERY_NAMING: {
		RULE: "Use descriptive, action-based names for queries",
		EXAMPLES: [
			"✅ GET_USER_PROFILE",
			"✅ FETCH_BETTING_HISTORY",
			"✅ LOAD_MARKET_DATA",
			"❌ USER_QUERY",
			"❌ DATA_FETCH",
			"❌ QUERY1"
		]
	}
} as const;

/**
 * 🔄 MUTATION PATTERNS
 */
export const MUTATION_PATTERNS = {

	MUTATION_STRUCTURE: `
// Standard mutation pattern
const PLACE_BET = gql\`
  mutation PlaceBet($input: PlaceBetInput!) {
    placeBet(input: $input) {
      success
      errors {
        field
        message
        code
      }
      bet {
        id
        amount
        odds
        status
        selections {
          id
          marketName
          selection
          odds
        }
      }
    }
  }
\`;

// Optimistic response structure
const UPDATE_USER_PROFILE = gql\`
  mutation UpdateUserProfile($input: UpdateUserProfileInput!) {
    updateUserProfile(input: $input) {
      success
      errors {
        field
        message
      }
      user {
        id
        name
        email
        profile {
          avatar
          preferences {
            theme
            language
          }
        }
      }
    }
  }
\`;
`,

	ERROR_HANDLING: `
// Consistent error handling pattern
interface MutationResponse<T> {
  success: boolean;
  errors?: Array<{
    field: string;
    message: string;
    code?: string;
  }>;
  data?: T;
}

// Usage in mutations
const handlePlaceBet = async (betData: PlaceBetInput) => {
  try {
    const { data } = await placeBetMutation({
      variables: { input: betData }
    });
    
    if (data?.placeBet.success) {
      // Handle success
      return data.placeBet.bet;
    } else {
      // Handle validation errors
      const errors = data?.placeBet.errors || [];
      throw new ValidationError(errors);
    }
  } catch (error) {
    // Handle network/GraphQL errors
    if (error instanceof GraphQLError) {
      throw new APIError(error.message);
    }
    throw error;
  }
};
`
} as const;

/**
 * 🎣 HOOK PATTERNS
 */
export const HOOK_PATTERNS = {

	QUERY_HOOKS: `
// Custom query hook pattern
const useUserProfile = (userId: string) => {
  const { data, loading, error, refetch } = useQuery(GET_USER_PROFILE, {
    variables: { userId },
    skip: !userId,
    errorPolicy: 'all',
    fetchPolicy: 'cache-and-network'
  });
  
  return {
    user: data?.user,
    loading,
    error,
    refetch,
    hasData: !!data?.user
  };
};

// Usage in component
const UserProfile: React.FC<{ userId: string }> = ({ userId }) => {
  const { user, loading, error, refetch } = useUserProfile(userId);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  if (!user) return <NotFound />;
  
  return <div>{user.name}</div>;
};
`,

	MUTATION_HOOKS: `
// Custom mutation hook pattern
const usePlaceBet = () => {
  const [placeBetMutation, { loading, error }] = useMutation(PLACE_BET, {
    errorPolicy: 'all',
    onCompleted: (data) => {
      if (data.placeBet.success) {
        // Handle success (show toast, redirect, etc.)
        showSuccessToast('Bet placed successfully!');
      }
    },
    onError: (error) => {
      // Handle GraphQL errors
      showErrorToast('Failed to place bet. Please try again.');
    },
    // Optimistic response
    optimisticResponse: (variables) => ({
      placeBet: {
        __typename: 'PlaceBetPayload',
        success: true,
        errors: null,
        bet: {
          __typename: 'Bet',
          id: 'temp-' + Date.now(),
          amount: variables.input.amount,
          status: 'PENDING',
          // ... other fields
        }
      }
    }),
    // Update cache
    update: (cache, { data }) => {
      if (data?.placeBet.success) {
        // Update betting history in cache
        cache.modify({
          id: cache.identify({ __typename: 'User', id: currentUserId }),
          fields: {
            bettingHistory: (existing = []) => [data.placeBet.bet, ...existing]
          }
        });
      }
    }
  });
  
  const placeBet = useCallback(async (input: PlaceBetInput) => {
    try {
      const result = await placeBetMutation({ variables: { input } });
      return result.data?.placeBet;
    } catch (error) {
      // Error already handled in onError
      throw error;
    }
  }, [placeBetMutation]);
  
  return {
    placeBet,
    loading,
    error
  };
};
`,

	LAZY_QUERY_HOOKS: `
// Lazy query hook for on-demand data fetching
const useLazyBettingHistory = () => {
  const [fetchBettingHistory, { data, loading, error }] = useLazyQuery(
    GET_BETTING_HISTORY,
    {
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all'
    }
  );
  
  const loadHistory = useCallback((userId: string, filters?: BettingHistoryFilters) => {
    return fetchBettingHistory({
      variables: { userId, filters }
    });
  }, [fetchBettingHistory]);
  
  return {
    loadHistory,
    bettingHistory: data?.user?.bettingHistory,
    loading,
    error
  };
};
`
} as const;

/**
 * 💾 CACHE MANAGEMENT
 */
export const CACHE_MANAGEMENT = {

	CACHE_POLICIES: `
// Cache configuration
const cache = new InMemoryCache({
  typePolicies: {
    User: {
      fields: {
        bettingHistory: {
          merge: (existing = [], incoming) => {
            // Merge strategy for paginated data
            return [...existing, ...incoming];
          }
        }
      }
    },
    Bet: {
      fields: {
        selections: {
          merge: false // Replace instead of merge
        }
      }
    }
  }
});
`,

	CACHE_UPDATES: `
// Manual cache updates after mutations
const updateBetInCache = (cache: ApolloCache<any>, updatedBet: Bet) => {
  // Update specific bet
  cache.writeFragment({
    id: cache.identify(updatedBet),
    fragment: BET_CORE_FIELDS,
    data: updatedBet
  });
  
  // Update user's betting history
  cache.modify({
    id: cache.identify({ __typename: 'User', id: updatedBet.userId }),
    fields: {
      bettingHistory: (existingBets = []) => {
        return existingBets.map((bet: any) => 
          bet.__ref === cache.identify(updatedBet) 
            ? { ...bet, ...updatedBet }
            : bet
        );
      }
    }
  });
};
`,

	CACHE_INVALIDATION: `
// Cache invalidation strategies
const invalidateUserData = (cache: ApolloCache<any>, userId: string) => {
  // Evict user from cache
  cache.evict({
    id: cache.identify({ __typename: 'User', id: userId })
  });
  
  // Garbage collect orphaned references
  cache.gc();
};

// Selective field invalidation
const invalidateUserBettingHistory = (cache: ApolloCache<any>, userId: string) => {
  cache.evict({
    id: cache.identify({ __typename: 'User', id: userId }),
    fieldName: 'bettingHistory'
  });
};
`
} as const;

/**
 * 🔄 LOADING STATES
 */
export const LOADING_STATES = {

	QUERY_LOADING: `
// Comprehensive loading state handling
const DataComponent: React.FC = () => {
  const { data, loading, error, networkStatus } = useQuery(GET_DATA, {
    notifyOnNetworkStatusChange: true
  });
  
  // Different loading states
  const isInitialLoading = loading && networkStatus === NetworkStatus.loading;
  const isRefetching = networkStatus === NetworkStatus.refetch;
  const isFetchingMore = networkStatus === NetworkStatus.fetchMore;
  
  if (isInitialLoading) {
    return <SkeletonLoader />;
  }
  
  return (
    <div>
      {isRefetching && <RefreshIndicator />}
      {data && <DataDisplay data={data} />}
      {isFetchingMore && <LoadMoreSpinner />}
    </div>
  );
};
`,

	SUSPENSE_INTEGRATION: `
// React Suspense integration
const SuspenseDataComponent: React.FC = () => {
  const { data } = useSuspenseQuery(GET_DATA);
  
  // Data is guaranteed to be loaded
  return <DataDisplay data={data} />;
};

// Usage with error boundary
const App: React.FC = () => (
  <ErrorBoundary fallback={<ErrorFallback />}>
    <Suspense fallback={<LoadingFallback />}>
      <SuspenseDataComponent />
    </Suspense>
  </ErrorBoundary>
);
`
} as const;

/**
 * ⚠️ ERROR HANDLING
 */
export const ERROR_HANDLING = {

	ERROR_TYPES: `
// Error classification
enum ErrorType {
  NETWORK_ERROR = 'NETWORK_ERROR',
  GRAPHQL_ERROR = 'GRAPHQL_ERROR', 
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR = 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR = 'AUTHORIZATION_ERROR'
}

// Error handling utility
const handleGraphQLError = (error: ApolloError): ErrorType => {
  if (error.networkError) {
    return ErrorType.NETWORK_ERROR;
  }
  
  if (error.graphQLErrors.length > 0) {
    const firstError = error.graphQLErrors[0];
    
    if (firstError.extensions?.code === 'UNAUTHENTICATED') {
      return ErrorType.AUTHENTICATION_ERROR;
    }
    
    if (firstError.extensions?.code === 'FORBIDDEN') {
      return ErrorType.AUTHORIZATION_ERROR;
    }
    
    return ErrorType.GRAPHQL_ERROR;
  }
  
  return ErrorType.NETWORK_ERROR;
};
`,

	ERROR_UI: `
// Error display components
interface ErrorDisplayProps {
  error: ApolloError;
  onRetry?: () => void;
  showDetails?: boolean;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ 
  error, 
  onRetry, 
  showDetails = false 
}) => {
  const errorType = handleGraphQLError(error);
  
  const getErrorMessage = () => {
    switch (errorType) {
      case ErrorType.NETWORK_ERROR:
        return 'Network connection error. Please check your internet connection.';
      case ErrorType.AUTHENTICATION_ERROR:
        return 'Please log in to continue.';
      case ErrorType.AUTHORIZATION_ERROR:
        return 'You do not have permission to access this data.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  };
  
  return (
    <div className="error-container">
      <h3>Something went wrong</h3>
      <p>{getErrorMessage()}</p>
      
      {showDetails && (
        <details>
          <summary>Technical details</summary>
          <pre>{JSON.stringify(error, null, 2)}</pre>
        </details>
      )}
      
      {onRetry && (
        <button onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};
`
} as const;

/**
 * 🧪 TESTING PATTERNS
 */
export const TESTING_PATTERNS = {

	QUERY_TESTING: `
// Testing GraphQL queries
import { MockedProvider } from '@apollo/client/testing';

const mocks = [
  {
    request: {
      query: GET_USER_PROFILE,
      variables: { userId: '1' }
    },
    result: {
      data: {
        user: {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com'
        }
      }
    }
  }
];

describe('UserProfile', () => {
  it('displays user data when loaded', async () => {
    const { getByText } = render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <UserProfile userId="1" />
      </MockedProvider>
    );
    
    await waitFor(() => {
      expect(getByText('John Doe')).toBeInTheDocument();
    });
  });
});
`,

	MUTATION_TESTING: `
// Testing mutations
const placeBetMock = {
  request: {
    query: PLACE_BET,
    variables: {
      input: {
        amount: 100,
        selections: ['selection1']
      }
    }
  },
  result: {
    data: {
      placeBet: {
        success: true,
        errors: null,
        bet: {
          id: 'bet1',
          amount: 100,
          status: 'PLACED'
        }
      }
    }
  }
};

describe('PlaceBet', () => {
  it('places bet successfully', async () => {
    const { getByRole } = render(
      <MockedProvider mocks={[placeBetMock]} addTypename={false}>
        <BettingForm />
      </MockedProvider>
    );
    
    fireEvent.click(getByRole('button', { name: 'Place Bet' }));
    
    await waitFor(() => {
      expect(getByText('Bet placed successfully!')).toBeInTheDocument();
    });
  });
});
`
} as const;

/**
 * 📋 GRAPHQL INTEGRATION CHECKLIST
 */
export const GRAPHQL_CHECKLIST = [
	"✅ Queries are well-structured with proper field selection",
	"✅ Fragments are used for reusable field sets",
	"✅ Mutations handle both success and error cases",
	"✅ Loading states are properly handled and displayed",
	"✅ Error states provide meaningful user feedback",
	"✅ Cache is properly configured and updated",
	"✅ Optimistic updates are implemented where appropriate",
	"✅ Network policies are set correctly for data freshness",
	"✅ TypeScript types are generated and used",
	"✅ Queries and mutations are tested with mock data"
] as const;