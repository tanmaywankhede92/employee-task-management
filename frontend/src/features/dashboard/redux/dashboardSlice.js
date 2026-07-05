import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAdminDashboardApi, fetchEmployeeDashboardApi } from '../../../services/dashboardService';

export const fetchAdminDashboard = createAsyncThunk(
  'dashboard/fetchAdmin',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await fetchAdminDashboardApi();
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch dashboard' });
    }
  }
);

export const fetchEmployeeDashboard = createAsyncThunk(
  'dashboard/fetchEmployee',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await fetchEmployeeDashboardApi();
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch dashboard' });
    }
  }
);

const initialState = {
  stats: null,
  charts: { pieData: [], barData: [] },
  recentTasks: [],
  recentEmployees: [],
  upcomingDeadlines: [],
  loading: false,
  error: null
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboard: (state) => {
      state.stats = null;
      state.charts = { pieData: [], barData: [] };
      state.recentTasks = [];
      state.recentEmployees = [];
      state.upcomingDeadlines = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboard.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.stats;
        state.charts = action.payload.charts;
        state.recentTasks = action.payload.recentTasks || [];
        state.recentEmployees = action.payload.recentEmployees || [];
      })
      .addCase(fetchAdminDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch dashboard';
      })
      .addCase(fetchEmployeeDashboard.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchEmployeeDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.stats;
        state.upcomingDeadlines = action.payload.upcomingDeadlines || [];
        state.recentTasks = action.payload.recentTasks || [];
      })
      .addCase(fetchEmployeeDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch dashboard';
      });
  }
});

export const { clearDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
