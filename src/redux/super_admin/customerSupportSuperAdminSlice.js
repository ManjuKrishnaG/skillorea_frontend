import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getOneStudentCustomerReports,getAllStudentCustomerReports,updateStudentCustomerReport } from "../../api_services/super_admin/apiService";

export const get_all_student_customer_reports = createAsyncThunk(
  "customerSupportsReports/get_all_student_customer_reports",
  async (data, { rejectWithValue }) => {
    try {
      const response = await getAllStudentCustomerReports(data);
      return { ...response, _requestPage: data.page }; // Add requested page to response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const get_customer_report_by_id = createAsyncThunk(
  "customerSupport/get_report_by_id",
  async (data, { rejectWithValue }) => {
    try {
      const response = await getOneStudentCustomerReports(data);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong" }
      );
    }
  }
);

export const update_customer_report_by_id = createAsyncThunk(
  "/tickets/update-status",
  async (data, { rejectWithValue }) => {
    try {
      const response = await updateStudentCustomerReport(data);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong" }
      );
    }
  }
);



const CustomerReportSlice = createSlice({
  name: "customerSupportsReports",
  initialState: {
    customerSupportsReportsData: [],
    customerSupportsReportsDetailData: null, 
    loading: false,
    error: null,
    totalPages: 0,
    currentPage: 1,
    totalReports: 0,
    itemsPerPage: 10,
    count: 0
  },
  reducers: {
    setListDone: (state, action) => {
      state.isListDone = action.payload;
    },
    // Add other reducers here if needed
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_all_student_customer_reports.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_all_student_customer_reports.fulfilled, (state, action) => {
        state.loading = false;
        state.customerSupportsReportsData = action.payload.data || [];
        state.totalPages = action.payload.totalPages || 0;
        state.currentPage = action.payload.currentPage || 1;
        state.totalReports = action.payload.totalReports || 0;
        state.itemsPerPage = action.payload.itemsPerPage || 10;
        state.count = action.payload.count || 0;
        state.error = null;
      })
      .addCase(get_all_student_customer_reports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch customer reports';
        state.customerSupportsReportsData = [];
      })
      .addCase(get_customer_report_by_id.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_customer_report_by_id.fulfilled, (state, action) => {
        state.loading = false;
        // ✅ assign object directly
        state.customerSupportsReportsDetailData = action.payload.data || null;
        state.error = null;
      })
      .addCase(get_customer_report_by_id.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to fetch customer reports";
        state.customerSupportsReportsDetailData = null; // ✅ reset properly
      });

  },
});

export const { setListDone } = CustomerReportSlice.actions;
export default CustomerReportSlice.reducer;