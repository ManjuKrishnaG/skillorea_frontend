// src/redux/student/studentSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {registerSuperadminApi } from '../../api_services/super_admin/apiService'


// Async thunk for  Superadmin registertration
export const registerSuperadmin = createAsyncThunk(
  'register-superadmin',
  async (superadminData, { rejectWithValue }) => {
    try {
      const response = await registerSuperadminApi(superadminData);
      return response.data;  // Return the data in case of success
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);


// Slice for superadmin

const studentSlice = createSlice({
  name: 'superadmin',
  initialState: {
    superadminData: null,
    loading: false,       // For login
    reg_loading: false,   // For registration
    error: null,          // For login errors
    reg_error: null,      // For registration errors
  },
  extraReducers: (builder) => {
    builder
      // Register Student
      .addCase(registerSuperadmin.pending, (state) => {
        state.reg_loading = true;  // Use reg_loading for registration
        state.reg_error = null;   // Reset registration error
      })
      .addCase(registerSuperadmin.fulfilled, (state, action) => {
        state.reg_loading = false;
        state.superadminData = action.payload;
        state.reg_error = null;
      })
      .addCase(registerSuperadmin.rejected, (state, action) => {
        state.reg_loading = false;
        state.reg_error = action.payload || { message: 'Unknown error occurred during registration' };
      })
  },
});

export default authsuperadminSlice.reducer;
