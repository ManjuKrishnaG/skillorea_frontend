import { fetch_arts_videoapi } from '../../api_services/super_admin/apiService';
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Async Thunk to fetch videos
export const getAllVideos = createAsyncThunk(
    'videos/getAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await  fetch_arts_videoapi();
            return response.data; 
        } catch (error) {
            return rejectWithValue(
                error.response?.data || { message: "Something went wrong!" }
            );
        }
    }
);

const videoSlice = createSlice({
    name: "artsdrawingvideo",
    initialState: {
        data: [],  // Changed from 'video' to 'videos'
        loading: false,
        error: null,
        totalVideos: 0,
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllVideos.pending, (state) => {
                state.loading = true;
            })
            .addCase(getAllVideos.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload?.data;  // Changed from 'video' to 'videos'
                state.totalVideos = action.payload.totalVideos;
            })
            .addCase(getAllVideos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default videoSlice.reducer;