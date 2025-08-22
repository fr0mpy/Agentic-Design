/**
 * 🔄 REDUX RULES - State Management Standards
 * 
 * Standards for Redux state management, including store structure, actions,
 * reducers, and integration patterns in the sportsbook-mfe project.
 */

/**
 * 🏪 STORE STRUCTURE
 */
export const STORE_STRUCTURE = {

	STORE_ORGANIZATION: {
		RULE: "Organize store by feature domains, not technical concerns",
		STRUCTURE: [
			"state/",
			"├── user/",
			"│   ├── userSlice.ts",
			"│   ├── userTypes.ts",
			"│   └── userSelectors.ts",
			"├── betting/",
			"│   ├── bettingSlice.ts",
			"│   ├── bettingTypes.ts",
			"│   └── bettingSelectors.ts",
			"└── ui/",
			"    ├── uiSlice.ts",
			"    └── uiTypes.ts"
		]
	},

	STATE_SHAPE: {
		RULE: "Keep state normalized and flat",
		EXAMPLES: `
// ✅ Good - Normalized state
interface AppState {
  user: {
    currentUserId: string | null;
    profiles: Record<string, UserProfile>;
    loading: boolean;
    error: string | null;
  };
  betting: {
    currentSlip: BettingSlip | null;
    selections: Record<string, BetSelection>;
    history: string[]; // Array of bet IDs
  };
}

// ❌ Bad - Denormalized, nested state
interface AppState {
  user: {
    profile: {
      details: {
        personalInfo: {
          name: string;
          // Deep nesting makes updates difficult
        };
      };
    };
  };
}
`
	}
} as const;

/**
 * 🎯 REDUX TOOLKIT PATTERNS
 */
export const REDUX_TOOLKIT_PATTERNS = {

	SLICE_CREATION: `
// Standard slice pattern with RTK
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  currentUser: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Standard action
    setUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
      state.error = null;
    },
    
    // Action with prepare callback for payload transformation
    updateUserField: {
      reducer: (state, action: PayloadAction<{ field: keyof User; value: any }>) => {
        if (state.currentUser) {
          state.currentUser[action.payload.field] = action.payload.value;
        }
      },
      prepare: (field: keyof User, value: any) => ({
        payload: { field, value }
      })
    },
    
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const { setUser, updateUserField, setLoading, setError, clearError } = userSlice.actions;
export default userSlice.reducer;
`,

	ASYNC_THUNKS: `
// Async thunk patterns
import { createAsyncThunk } from '@reduxjs/toolkit';

// Basic async thunk
export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await userApi.getUser(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk with conditional dispatch
export const fetchUserIfNeeded = createAsyncThunk(
  'user/fetchUserIfNeeded',
  async (userId: string, { getState, rejectWithValue }) => {
    const state = getState() as AppState;
    
    // Don't fetch if already loading or user exists
    if (state.user.loading || state.user.currentUser?.id === userId) {
      return;
    }
    
    try {
      const response = await userApi.getUser(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Handle async thunks in slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Regular reducers...
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});
`
} as const;

/**
 * 🎣 SELECTOR PATTERNS
 */
export const SELECTOR_PATTERNS = {

	BASIC_SELECTORS: `
// Basic selectors
export const selectUser = (state: AppState) => state.user.currentUser;
export const selectUserLoading = (state: AppState) => state.user.loading;
export const selectUserError = (state: AppState) => state.user.error;

// Derived selectors
export const selectUserName = (state: AppState) => 
  state.user.currentUser?.name || 'Anonymous';

export const selectIsLoggedIn = (state: AppState) => 
  state.user.currentUser !== null;
`,

	MEMOIZED_SELECTORS: `
// Memoized selectors with reselect
import { createSelector } from '@reduxjs/toolkit';

// Input selectors
const selectBetSelections = (state: AppState) => state.betting.selections;
const selectCurrentSlip = (state: AppState) => state.betting.currentSlip;

// Memoized computed selector
export const selectSlipSelections = createSelector(
  [selectBetSelections, selectCurrentSlip],
  (selections, currentSlip) => {
    if (!currentSlip) return [];
    
    return currentSlip.selectionIds.map(id => selections[id]).filter(Boolean);
  }
);

// Selector with parameters
export const selectUserById = createSelector(
  [(state: AppState) => state.user.profiles, (_, userId: string) => userId],
  (profiles, userId) => profiles[userId] || null
);

// Complex computed selector
export const selectSlipTotalOdds = createSelector(
  [selectSlipSelections],
  (selections) => {
    if (selections.length === 0) return 0;
    
    return selections.reduce((total, selection) => {
      return total * (selection.odds || 1);
    }, 1);
  }
);
`
} as const;

/**
 * 🔗 COMPONENT INTEGRATION
 */
export const COMPONENT_INTEGRATION = {

	HOOK_USAGE: `
// Using Redux hooks in components
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, selectUserLoading } from './userSelectors';
import { fetchUser, setUser } from './userSlice';

const UserProfile: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const loading = useSelector(selectUserLoading);
  
  useEffect(() => {
    if (!user) {
      dispatch(fetchUser('current'));
    }
  }, [dispatch, user]);
  
  const handleUpdateUser = useCallback((userData: Partial<User>) => {
    if (user) {
      dispatch(setUser({ ...user, ...userData }));
    }
  }, [dispatch, user]);
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return (
    <div>
      <h1>{user?.name}</h1>
      {/* Component content */}
    </div>
  );
};
`,

	TYPED_HOOKS: `
// Typed Redux hooks
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Use throughout app instead of plain useDispatch and useSelector
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Usage in components
const UserComponent: React.FC = () => {
  const dispatch = useAppDispatch(); // Typed dispatch
  const user = useAppSelector(selectUser); // Typed selector
  
  // TypeScript will catch errors
  const handleClick = () => {
    dispatch(fetchUser('123')); // Type-safe action dispatch
  };
  
  return <div>{user?.name}</div>;
};
`
} as const;

/**
 * 🔄 STATE MANAGEMENT PATTERNS
 */
export const STATE_MANAGEMENT_PATTERNS = {

	LOADING_STATES: `
// Standard loading state pattern
interface LoadingState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  lastFetch: number | null;
}

// Generic loading reducer
const createLoadingSlice = <T>(name: string) => createSlice({
  name,
  initialState: {
    data: null,
    loading: false,
    error: null,
    lastFetch: null,
  } as LoadingState<T>,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setData: (state, action: PayloadAction<T>) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
      state.lastFetch = Date.now();
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clear: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
      state.lastFetch = null;
    }
  }
});
`,

	ENTITY_NORMALIZATION: `
// Entity normalization pattern
import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

// Entity adapter for normalized state
const usersAdapter = createEntityAdapter<User>({
  selectId: (user) => user.id,
  sortComparer: (a, b) => a.name.localeCompare(b.name)
});

const usersSlice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState({
    loading: false,
    error: null
  }),
  reducers: {
    addUser: usersAdapter.addOne,
    addUsers: usersAdapter.addMany,
    updateUser: usersAdapter.updateOne,
    removeUser: usersAdapter.removeOne,
    setUsers: usersAdapter.setAll
  }
});

// Export selectors
export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds
} = usersAdapter.getSelectors((state: AppState) => state.users);
`,

	OPTIMISTIC_UPDATES: `
// Optimistic update pattern
const bettingSlice = createSlice({
  name: 'betting',
  initialState,
  reducers: {
    // Optimistic add
    addSelectionOptimistic: (state, action: PayloadAction<BetSelection>) => {
      const selection = action.payload;
      state.selections[selection.id] = selection;
      state.currentSlip?.selectionIds.push(selection.id);
    },
    
    // Revert on failure
    revertSelection: (state, action: PayloadAction<string>) => {
      const selectionId = action.payload;
      delete state.selections[selectionId];
      if (state.currentSlip) {
        state.currentSlip.selectionIds = state.currentSlip.selectionIds
          .filter(id => id !== selectionId);
      }
    }
  }
});
`
} as const;

/**
 * 🧪 TESTING PATTERNS
 */
export const TESTING_PATTERNS = {

	REDUCER_TESTING: `
// Testing reducers
import userReducer, { setUser, setLoading } from './userSlice';

describe('userSlice', () => {
  const initialState = {
    currentUser: null,
    loading: false,
    error: null
  };
  
  it('should handle setUser', () => {
    const user = { id: '1', name: 'John Doe' };
    const actual = userReducer(initialState, setUser(user));
    
    expect(actual.currentUser).toEqual(user);
    expect(actual.error).toBeNull();
  });
  
  it('should handle setLoading', () => {
    const actual = userReducer(initialState, setLoading(true));
    expect(actual.loading).toBe(true);
  });
});
`,

	SELECTOR_TESTING: `
// Testing selectors
import { selectUser, selectIsLoggedIn } from './userSelectors';

describe('userSelectors', () => {
  const mockState = {
    user: {
      currentUser: { id: '1', name: 'John' },
      loading: false,
      error: null
    }
  };
  
  it('should select user', () => {
    const result = selectUser(mockState);
    expect(result).toEqual(mockState.user.currentUser);
  });
  
  it('should select login status', () => {
    const result = selectIsLoggedIn(mockState);
    expect(result).toBe(true);
  });
});
`,

	INTEGRATION_TESTING: `
// Testing component integration
import { renderWithProviders } from '../test-utils';
import { store } from '../store';
import UserProfile from './UserProfile';

describe('UserProfile Integration', () => {
  it('should display user name when loaded', () => {
    // Set up state
    store.dispatch(setUser({ id: '1', name: 'John Doe' }));
    
    const { getByText } = renderWithProviders(<UserProfile />);
    
    expect(getByText('John Doe')).toBeInTheDocument();
  });
});
`
} as const;

/**
 * ⚡ PERFORMANCE OPTIMIZATION
 */
export const PERFORMANCE_OPTIMIZATION = {

	SELECTOR_OPTIMIZATION: [
		"Use createSelector for computed values",
		"Memoize selectors that perform calculations",
		"Avoid creating objects in selectors",
		"Use entity adapters for normalized data"
	],

	COMPONENT_OPTIMIZATION: [
		"Use useCallback for action creators",
		"Memoize component props with useMemo",
		"Use React.memo for components that re-render frequently",
		"Select only the data you need in components"
	],

	STATE_STRUCTURE_OPTIMIZATION: [
		"Keep state normalized to avoid deep updates",
		"Use entity adapters for collections",
		"Separate loading states by feature",
		"Avoid deeply nested state structures"
	]
} as const;

/**
 * 📋 REDUX INTEGRATION CHECKLIST
 */
export const REDUX_CHECKLIST = [
	"✅ State is organized by feature domains",
	"✅ Actions are properly typed with PayloadAction",
	"✅ Selectors are memoized for computed values",
	"✅ Async actions use createAsyncThunk",
	"✅ Loading and error states are handled consistently",
	"✅ Components use typed hooks (useAppSelector, useAppDispatch)",
	"✅ State updates are immutable (using RTK)",
	"✅ Reducers and selectors are tested",
	"✅ No direct state mutations outside of RTK slices",
	"✅ Entity normalization is used for collections"
] as const;

/**
 * 📖 CONCRETE EXAMPLES (Referenced Files)
 * These files demonstrate proper Redux implementation patterns
 */

// Redux store setup and configuration
// @src/redux/store.ts

// Redux provider wrapper
// @src/redux/provider.tsx

// Example of proper feature slice (language configuration)
// @src/modules/configuration/redux/language/enums.ts