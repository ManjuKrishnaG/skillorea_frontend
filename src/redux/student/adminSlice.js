import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  admin_list,
  registerAdminApi,
  admin_delete,
  updateAdminApi,
  updateAdminStatusApi,
} from "../../api_services/admin/apiService";


export const listAllAdmin = createAsyncThunk(
  '/admin/readAll',
  async({page, limit, search }, { rejectWithValue} ) => {
    try {
      const response = await admin_list(page, limit, search)     
      return response.data; // Return the data in case of success
    } catch (error) {
      error.response?.data || { message : 'Something went erong'}
    }
  }
)
// Async thunk for student login
export const loginAdmin = createAsyncThunk(
  "/admin/login",
  async (loginData, { rejectWithValue }) => {
    try {
      const response = await admin_list(loginData);
      return response.data; // Return the data in case of success
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const registerAdmin = createAsyncThunk(
  "admin/register",
  async (adminData, { rejectWithValue }) => {
    try {
      const response = await registerAdminApi(adminData);

      return response; // Return the data in case of success
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const updateAdmin = createAsyncThunk(
  "admin/update",
  async (adminData, { rejectWithValue }) => {
    try {
      const response = await updateAdminApi(adminData);
   
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const updateAdminStatus = createAsyncThunk(
  "admin/updatestatus",
  async (adminData, { rejectWithValue }) => {
    try {
      const response = await updateAdminStatusApi(adminData);
      
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const adminDelete = createAsyncThunk(
  "admin/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await admin_delete(id);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

const AdminSlice = createSlice({
  name: "admin_list",
  initialState: {
    superAdminData: null,
    loading: false, // For login
    reg_loading: false, // For registration
    error: null, // For login errors
    reg_error: null, // For registration errors
    forgotPasswordMessage: null, // To handle forgot password messages
    forgotPassword_loading: false, // To handle forgot password loading
    forgotPassword_error: null, // To handle forgot password error
    totalPages : null,
    result:null
  },
  extraReducers: (builder) => {
    builder
    .addCase(registerAdmin.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(registerAdmin.fulfilled, (state, action) => {
      state.loading = false;
      state.result = action.payload; // Corrected property name
    })
    .addCase(registerAdmin.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Failed to create subject';
    })

    // list all admin
    .addCase(listAllAdmin.pending, (state) => {
      state.loading = true; // Use loading for login
      state.error = null; // Reset login error
    })
    .addCase(listAllAdmin.fulfilled, (state, action) => {
      state.loading = false;
      state.superAdminData = action.payload;
      state.totalPages = action.payload?.pagination?.totalPages
      state.error = null;
    })
    .addCase(listAllAdmin.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || {
        message: "Login failed. Please try again.",
      };
    })
      // Login Student
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true; // Use loading for login
        state.error = null; // Reset login error
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.superAdminData = action.payload;
        state.error = null;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || {
          message: "Login failed. Plea se try again.",
        };
      })
      // Forgot Password
      
  },
});

export default AdminSlice.reducer;
