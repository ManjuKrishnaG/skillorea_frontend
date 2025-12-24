import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { superAdminLoginApi } from '../../api_services/apiService';
import {loginApi} from "../../api_services/super_admin/apiService"

// Async thunk for student login
// export const loginSuperAdmin = createAsyncThunk(
//   '/login-superadmin',
//   async (loginData, { rejectWithValue }) => {
//     try {
//       const response = await superAdminLoginApi(loginData);
//       return response.data;  // Return the data in case of success
//     } catch (error) {
//       return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
//     }
//   }
// );

export const loginSuperAdmin = createAsyncThunk(
  '/login-superadmin',
  async (loginData, { rejectWithValue }) => {
    try {
      const response = await loginApi(loginData);
      return response.data;  // Return the data in case of success
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);



const superAdminSlice = createSlice({
  name: 'superAdmin',
  initialState: {
    superAdminData: null,
    loading: false,       // For login
    reg_loading: false,   // For registration
    error: null,          // For login errors
    reg_error: null,      // For registration errors
    forgotPasswordMessage: null, // To handle forgot password messages
    forgotPassword_loading:false, // To handle forgot password loading
    forgotPassword_error: null, // To handle forgot password error
  },
  extraReducers: (builder) => {
    builder
      // Login Student
      .addCase(loginSuperAdmin.pending, (state) => {
        state.loading = true;    // Use loading for login
        state.error = null;      // Reset login error
      })
      .addCase(loginSuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.superAdminData = action.payload;
        state.error = null;
      })
      .addCase(loginSuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || { message: 'Login failed. Please try again.' };
      })
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.forgotPassword_loading = true;
        state.forgotPassword_error = null;
        state.forgotPasswordMessage = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.forgotPasswordMessage = action.payload.message || 'Password reset link sent!';
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.forgotPasswordMessage = null;
        state.error = action.payload || { message: 'Failed to send reset link.' };
      });
  },
});


export default superAdminSlice.reducer;