import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { mou_graph, mou_list, dashboard_vendor_counts } from "../../api_services/super_admin/apiService";

export const fetchMouList = createAsyncThunk(
  'mouList/fetchMouList',
  async (data, { rejectWithValue }) => {
    try {
      console.log("data in mou list", data);

      const response = await mou_list(data);
      console.log("mou list response", response)
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  })

export const fetchMouCounts = createAsyncThunk(
  'mouList/fetchMouCounts',
  async (data, { rejectWithValue }) => {
    try {
      const response = await dashboard_vendor_counts(data);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  })



export const fetchMouGraphData = createAsyncThunk(
  'mouList/fetchMouList',
  async (data, { rejectWithValue }) => {
    try {
      const response = await mou_graph(data);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  })

const mouSlice = createSlice({
  name: 'moulist',
  initialState: {
    vendorMOU: [],
  },
  extraReducers: (builder) => {
    builder
      // .addCase(fetchMouList.pending, (state) => {
      //   state.loading = true;
      //   state.error = null;
      // })
      // .addCase(fetchMouList.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.vendorMOU = action.payload;
      // })
      // .addCase(fetchMouList.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload?.message || 'Failed to fetch schools';
      // });
      .addCase(fetchMouList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMouList.fulfilled, (state, action) => {
        state.loading = false;
        console.log("action payload", action.payload.data)
        state.vendorMOU = action.payload.data;
        state.totalPages = action.payload.pagination?.totalPages || action.payload.totalPages || 0;
      })
      .addCase(fetchMouList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch bookings";
      })
  },
});


export default mouSlice.reducer;
