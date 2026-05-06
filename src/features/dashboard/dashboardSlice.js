import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: {
    total: 0,
    resolved: 0,
    pending: 0,
    avgSentiment: 'Neutral',
  },
  isLoading: false,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload };
    },
    setDashboardLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { updateStats, setDashboardLoading } = dashboardSlice.actions;
export default dashboardSlice.reducer;
