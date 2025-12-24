import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { student_top_ranking_list } from "../../api_services/apiService";

export const Get_student_top_ranking_list = createAsyncThunk(
    'student_dashboard/Get_student_top_ranking_list',
    async (data, { rejectWithValue }) => {
        try {
            const response = await student_top_ranking_list(data);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

export const studentDashboardSlice = createSlice({
    name: 'student_dashboard',
    initialState: {
        student_top_ranking_list: [],
        isContentReady: false,
        totalRecords: 0,
        totalCount: 0,
        totalPages: 0,
        currentPage: 1,
        loading: false,
        error: null,
    },
    reducers: {
        setCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },
        
    setContentReady: (state, action) => {
      state.isContentReady = action.payload;
    },
    resetContentReady: (state) => {
      state.isContentReady = false;
    }
        
    },
    extraReducers: (builder) => {
        builder
            .addCase(Get_student_top_ranking_list.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(Get_student_top_ranking_list.fulfilled, (state, action) => {
                state.loading = false;
                // Store the data array from response
                state.student_top_ranking_list = action.payload.data || [];
                // Store pagination information
                state.totalRecords = action.payload.totalRecords || 0;
                
                // Calculate total pages based on total records and limit
                const limit = action.payload?.limit || 10;
                state.totalPages = Math.ceil(action.payload.totalRecords / limit);
                
                // Store current page from response or keep existing
                state.currentPage = action.payload.page || state.currentPage;
                state.error = null;
            })
            .addCase(Get_student_top_ranking_list.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});
export const { setCurrentPage, setContentReady, resetContentReady } = studentDashboardSlice.actions;
export default studentDashboardSlice.reducer;