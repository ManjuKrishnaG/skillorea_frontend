import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { student_loginActivity_list } from "../../api_services/apiService";



export const listLoginActivity = createAsyncThunk(
  "/admin/readAll",
  async (email, { rejectWithValue }) => {
    try {
      const response = await student_loginActivity_list(email);
      return response;
      
    } catch (error) {
      error.response?.data || { message: "Something went wrong" };
    }
  }
);

const loginActivitySlice = createSlice({
    name: "loginActivities",
    initialState: {
      data: [],
      loading: false,
      error: null,
      lastFetched: null,
    },
    reducers: {
      clearLoginActivities: (state) => {
        state.data = [];
        state.error = null;
      },
    },
    extraReducers: (builder) => {
      builder
        // Handle pending state
        .addCase(listLoginActivity.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        // Handle fulfilled state
        .addCase(listLoginActivity.fulfilled, (state, action) => {
          state.loading = false;
          state.data = action.payload;
          state.lastFetched = new Date().toISOString();
        })
        // Handle rejected state
        .addCase(listLoginActivity.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || action.error.message;
        });
    },
  });
 
  
  // Export actions and reducer
  export const { clearLoginActivities } = loginActivitySlice.actions;
  export default loginActivitySlice.reducer;