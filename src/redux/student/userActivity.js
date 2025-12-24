// userActivitySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { user_activity_api, user_activity_month_api } from "../../api_services/apiService";
import { user_activity_graph_api } from "../../api_services/apiService";

export const fetchUserActivity = createAsyncThunk(
  "userActivity/fetchUserActivity",
  async (userData, thunkAPI) => {
    try {
      const response = await user_activity_api(userData);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.message || "Failed to fetch user activity"
      );
    }
  }
);

export const fetchUserActivityGraph = createAsyncThunk(
  "userActivity/fetchUserActivityGraph",
  async (graphData, thunkAPI) => {
    try {
      const response = await user_activity_graph_api(graphData);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.message || "Failed to fetch activity graph"
      );
    }
  }
);

export const fetchUserActivitySummary = createAsyncThunk(
  "userActivity/fetchUserActivitySummary",
  async (summaryData, thunkAPI) => {
    try {
      const response = await user_activity_month_api(summaryData);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.message || "Failed to fetch user activity summary"
      );
    }
  }
);


const userActivitySlice = createSlice({
  name: "userActivity",
initialState: {
  sessions: [],
  graphInfo: [],
  summary: {},
  totalCount: 0,
  totalPages: 0,
  currentPage: 1,
  limit: 10,
  loading: false,
  error: null,
},

  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserActivity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserActivity.fulfilled, (state, action) => {
  state.loading = false;
  state.sessions = action.payload || [];
  state.totalCount = action.payload.totalCount || 0;
  state.totalPages = action.payload.totalPages || 0;
  state.currentPage = action.payload.currentPage || 1;
  state.limit = action.payload.limit || 10;
})

      .addCase(fetchUserActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchUserActivityGraph.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserActivityGraph.fulfilled, (state, action) => {
        state.loading = false;
        state.graphInfo = action.payload;
      })
      .addCase(fetchUserActivityGraph.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      }).addCase(fetchUserActivitySummary.pending, (state) => {
  state.loading = true;
  state.error = null;
})
.addCase(fetchUserActivitySummary.fulfilled, (state, action) => {
  state.loading = false;
  state.summary = action.payload?.summary || {};
})
.addCase(fetchUserActivitySummary.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
});
  },
});

export default userActivitySlice.reducer;
