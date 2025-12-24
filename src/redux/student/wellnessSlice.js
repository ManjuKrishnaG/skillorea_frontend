import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { get_games_by_location } from "../../api_services/super_admin/apiService";
import { wellness_slots } from "../../api_services/apiService";

export const Get_by_location = createAsyncThunk(
    'wellness/Get_by_location',
    async (data, { rejectWithValue }) => {
        try {
            const response = await get_games_by_location(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

export const get_slots_data_by_date = createAsyncThunk(
    'wellness/get_slots_data_by_date',
    async (data, { rejectWithValue }) => {
        try {
            const response = await wellness_slots(data)
            return response
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)


export const wellnessSlice = createSlice({
    name : 'wellness',
    initialState : {
        sportsDetails : [],
        slotsDetails : null,
        loading : false,
        error : null
    },
    reducers : {
        setSportsDetails : (state, action) => {
            state.sportsDetails = action.payload
        }
    },
    extraReducers : (builder) => {
        builder
        .addCase(Get_by_location.pending, (state, action) => {
            state.loading = true;
        })
        .addCase(Get_by_location.fulfilled, (state, action) => {
            state.loading = false;
            state.sportsDetails = action.payload.data;
        })
        .addCase(Get_by_location.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(get_slots_data_by_date.pending, (state, action) => {
            state.loading = true;
        })
        .addCase(get_slots_data_by_date.fulfilled, (state, action) => {
            state.loading = false;
            state.slotsDetails = action.payload;
        })
        .addCase(get_slots_data_by_date.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export const { setSportsDetails } = wellnessSlice.actions
export default wellnessSlice.reducer