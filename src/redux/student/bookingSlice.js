import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { history_wellness_cancel_booking, fetch_history_wellness, get_reschedule_slot, get_notification_list, markSingleAsRead, markAsRead } from '../../api_services/apiService';


// Thunk to fetch booking data
export const getHistoryWellness = createAsyncThunk(
  'historyWellness/getHistoryWellness',
  async (data, { rejectWithValue }) => {
    try {
      const response = await fetch_history_wellness(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch booking data');
    }
  }
);

export const historyWellnessCancelBooking = createAsyncThunk(
  'academybooking/declinestudent',
  async (data, { rejectWithValue }) => {
    try {
      const response = await history_wellness_cancel_booking(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch booking data');
    }
  }
);

export const getRescheduleSlots = createAsyncThunk(
  'historyWellness/getRescheduleSlots',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_reschedule_slot(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch booking data');
    }
  }
)

export const getNotifications = createAsyncThunk(
  'notification/getnotification',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await get_notification_list(userId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch booking data');
    }
  }
)

export const vendor_mark_as_read = createAsyncThunk(
  "vendor/vendor_mark_as_read",
  async (data, { rejectWithValue }) => {
    try {
      const response = await markAsRead(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)


export const vendor_mark_single_as_read = createAsyncThunk(
  "vendor/vendor_mark_single_as_read",
  async (data, { rejectWithValue }) => {
    try {
      const response = await markSingleAsRead(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

const historyWellnessSlice = createSlice({
  name: 'historyWellness',
  initialState: {
    bookings: [],
    historyLoading: false,
    totalPages: 1,
    loading: false,
    error: null,
    historyError: null,
    notifications: null,
    notificationLoading: false,
    notificationError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getHistoryWellness.pending, (state) => {
        state.historyLoading = true;
        state.historyError = null;

      }).addCase(getHistoryWellness.fulfilled, (state, action) => {
        state.bookings = action.payload || [];
        console.log("action.payload", action.payload)
        state.totalPages = action.payload?.totalPages || 1;
        state.historyLoading = false;
      })

      .addCase(getHistoryWellness.rejected, (state, action) => {
        state.historyLoading = false;
        console.log("action.payload.error", action.payload)
        state.historyError = action.payload;
      })

      .addCase(getRescheduleSlots.pending, (state) => {
        state.loading = true;
      })
      .addCase(getRescheduleSlots.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(getRescheduleSlots.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(vendor_mark_as_read.pending, (state) => {
        state.loading = true;
        state.error = null
      })
      .addCase(vendor_mark_as_read.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
      }
      )
      .addCase(vendor_mark_as_read.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
      })
      .addCase(vendor_mark_single_as_read.pending, (state) => {
        state.loading = true;
        state.error = null
      })
      .addCase(vendor_mark_single_as_read.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
      }
      )
      .addCase(vendor_mark_single_as_read.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
      })
  },
});

export default historyWellnessSlice.reducer;
