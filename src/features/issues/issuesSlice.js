import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  isLoading: false,
  error: null,
  filters: {
    category: 'all',
    location: 'all',
    severity: 'all',
    search: '',
    sortBy: 'date',
  },
};

const issuesSlice = createSlice({
  name: 'issues',
  initialState,
  reducers: {
    setIssues: (state, action) => {
      state.items = action.payload;
    },
    addIssue: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateIssue: (state, action) => {
      const index = state.items.findIndex(issue => issue.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteIssue: (state, action) => {
      state.items = state.items.filter(issue => issue.id !== action.payload);
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { 
  setIssues, 
  addIssue, 
  updateIssue, 
  deleteIssue, 
  setFilters, 
  setLoading, 
  setError 
} = issuesSlice.actions;

export default issuesSlice.reducer;
