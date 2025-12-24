import { createSlice ,createAsyncThunk } from '@reduxjs/toolkit';
import { vendor_delete, vendor_list,vendor_dashboard_count,vendor_dashboard_vendorlist,approved_vendor_in_list,add_mou_form,view_pdf_form } from '../../api_services/super_admin/apiService';


// Async thunk for Superadmin School list
export const get_vendors = createAsyncThunk(
  "vendor/details", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await vendor_list(data);      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const vendor_approved = createAsyncThunk(
  "vendor/newapproved", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await approved_vendor_in_list(data);      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const get_vendors_count = createAsyncThunk(
  "vendor/countdetails", // ✅ Give a proper action name
  async (_, { rejectWithValue }) => {
    try {
      const response = await vendor_dashboard_count();  
      return response.data;

    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const get_vendorslist = createAsyncThunk(
  "vendor/listdetails", // ✅ Give a proper action name
  async (_, { rejectWithValue }) => {
    try {
      const response = await vendor_dashboard_vendorlist();  
      return response.data;

    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

// vendorSlice.js
export const delete_vendor = createAsyncThunk(
  "vendor/delete",
  async (vendorId, { rejectWithValue }) => {
    try {
     
      const response = await vendor_delete({ id: vendorId });
      return { id: vendorId, response: response };
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Failed to delete vendor" });
    }
  }
);

export const vendor_mou_new_form = createAsyncThunk(
  "vendor/mou", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await add_mou_form(data);      
      return response;
    } catch (error) {
      console.log(error,"response")
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);

export const vendor_mou_view_pdf = createAsyncThunk(
  "vendor/mou", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await view_pdf_form(data);      
      return response;
    } catch (error) {
      console.log(error,"response")
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);


const vendorSlice = createSlice({
  name: "vendor",
  initialState: {
    vendorList: [],         // For get_vendorslist
    vendorSummary: {},      // For get_vendors_count
    vendorPaginated: [],    // For get_vendors
    loading: false,
    error: null,
    totalPages: 0,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      // 🟢 get_vendors (with pagination)
      .addCase(get_vendors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_vendors.fulfilled, (state, action) => {
        state.loading = false;
        state.vendorPaginated = action.payload.data;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(get_vendors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch vendors";
      })

      // 🟢 get_vendors_count (summary card data)
      .addCase(get_vendors_count.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_vendors_count.fulfilled, (state, action) => {
        state.loading = false;
        state.vendorSummary = action.payload.data;
      })
      .addCase(get_vendors_count.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch vendor count";
      })

      // 🟢 get_vendorslist (full list for table view)
      .addCase(get_vendorslist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_vendorslist.fulfilled, (state, action) => {
        state.loading = false;
        state.vendorList = action.payload.data;
      })
      .addCase(get_vendorslist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch vendor list";
      });
  },
});



export default vendorSlice.reducer;