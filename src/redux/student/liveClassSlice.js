import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { get_meetings, join_meeting, meeting_history } from '../../api_services/apiService';


export const getMeetings = createAsyncThunk(
  'liveClass/getMeetings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await get_meetings();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch booking data');
    }
  }
);

export const joinMeeting = createAsyncThunk(
  'liveClass/joinMeetings',
  async (data, { rejectWithValue }) => {
    try {
      const response = await join_meeting(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to register attendance');
    }
  }
);

export const meetingHistorylist = createAsyncThunk(
  'liveClass/meetingHistory',
  async (data, { rejectWithValue }) => {
    try {
      const response = await meeting_history(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to register attendance');
    }
  }
);




const liveClassSlice = createSlice({
  name: 'liveClass',
  initialState: {
    meetings: [],
    loading: false,
    error: null,
    joinMeetingLoading: false,
    joinMeetingError: "",
    meetingHistoryData: [],
    meetingHistoryLoading: false,
    meetingHistoryError: null,
    },
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(getMeetings.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getMeetings.fulfilled, (state, action) => {
            state.loading = false;
            console.log("action.payload", action.payload)
            state.meetings = action.payload;
        })
        .addCase(getMeetings.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(joinMeeting.pending, (state) => {
            state.joinMeetingLoading = true;
            state.joinMeetingError = null;
        })
        .addCase(joinMeeting.fulfilled, (state, action) => {
            state.joinMeetingLoading = false;
        })
        .addCase(joinMeeting.rejected, (state, action) => {
            state.joinMeetingLoading = false;
            state.joinMeetingError = action.payload;
        })
        .addCase(meetingHistorylist.pending, (state) => {
            state.meetingHistoryLoading = true;
            state.meetingHistoryError = null;
        })
        .addCase(meetingHistorylist.fulfilled, (state, action) => {
            state.meetingHistoryLoading = false;
            state.meetingHistoryData = action.payload;
        })
        .addCase(meetingHistorylist.rejected, (state, action) => {
            state.meetingHistoryLoading = false;
            state.meetingHistoryError = action.payload;
        })


        
    },
});

export default liveClassSlice.reducer;