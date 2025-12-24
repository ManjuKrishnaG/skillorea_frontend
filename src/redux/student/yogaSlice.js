import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { check_yoga_test, evaluate_yoga_test, fetch_yoga_videos, get_questions_yoga, update_yoga_videos, yoga_history } from "../../api_services/apiService";

// Async thunk to fetch yoga videos
export const getAllYogaVideos = createAsyncThunk(
  'yogaVideos/getAll',
  async (data, { rejectWithValue }) => {
    try {
      const response = await fetch_yoga_videos(data);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);


export const update_yoga_video_status = createAsyncThunk(
  'yogavideos/update_yoga_status',
  async (data, { rejectWithValue }) => {
    try {
      const response = await update_yoga_videos(data)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
)

export const get_questions_for_yoga = createAsyncThunk(
  'yogavideos/get_questions_for_yoga',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_questions_yoga(data)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
)

export const evaluate_yoga = createAsyncThunk(
  'yogavideos/evaluate_yoga',
  async (data, { rejectWithValue }) => {
    try {
      const response = await evaluate_yoga_test(data)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
)


export const isValidTestYoga = createAsyncThunk(
  'yogavideos/isValidTestYoga',
  async (data, { rejectWithValue }) => {
    try {
      const response = await check_yoga_test(data)
      return response
    } catch (error) {
        console.log("errer", error.data?.message)

      return rejectWithValue(
        error.data?.message || { message: "Something went wrong!" }
      );
    }
  }
)





export const yoga_videos_history = createAsyncThunk(
  'yogavideos/yoga_videos_history',
  async (data, { rejectWithValue }) => {
    try {
      const response = await yoga_history(data)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
)




const yogaVideosSlice = createSlice({
  name: "yogaVideos",
  initialState: {
    data: [],
    loading: false,
    error: null,
    totalVideos: 0,
    videos_history: [],
    currentPage: 1,
    totalPage: 1,
    limit: 10,
    yogaQuestions: [],
    totalQuestions: null,
    shuffledQuestionIds: null,
    testValidationLoading: false,
    testValidation: null,
    testValidationError: null,
    testValidationLoading: false,
    testValidation: null

  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllYogaVideos.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllYogaVideos.fulfilled, (state, action) => {
        const payload = action.payload;

        state.loading = false;
        state.data = payload?.data || [];
        state.totalVideos = payload?.totalVideos || 0;
        state.currentPage = payload?.currentPage || 1;
        state.totalPage = payload?.totalPages || 1;
        state.limit = payload?.limit || 10;
      })
      .addCase(getAllYogaVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(get_questions_for_yoga.pending, (state) => {
        state.loading = true;
      })
      .addCase(get_questions_for_yoga.fulfilled, (state, action) => {
        const payload = action.payload;
        state.loading = false;
        console.log("questndm,ions", action.payload)
        console.log("question daata", action.payload?.response?.questionData)
        state.yogaQuestions = action.payload?.response?.questionData || []
        state.shuffledQuestionIds = action.payload?.response?.shuffledQuestionIds || []

        state.totalQuestions = payload?.response?.totalQuestions
      })
      .addCase(get_questions_for_yoga.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      }).addCase(yoga_videos_history.pending, (state) => {

        state.loading = true;


      }).addCase(yoga_videos_history.fulfilled, (state, action) => {
        const payload = action.payload;
        state.loading = false;
        state.videos_history = payload || [];
      }).addCase(yoga_videos_history.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(evaluate_yoga.pending, (state) => {

        state.testValidationLoading = true


      }).addCase(evaluate_yoga.fulfilled, (state, action) => {
        const payload = action.payload;
        state.testValidation = action.payload
        state.testValidationLoading = false
        state.videos_history = payload || [];

      }).addCase(evaluate_yoga.rejected, (state, action) => {
        state.testValidationLoading = false;
        state.testValidationError = action.payload;
      })

      .addCase(isValidTestYoga.pending, (state) => {
        state.isValidTestLoading = true
      }).addCase(isValidTestYoga.fulfilled, (state, action) => {
        const payload = action.payload;
        state.isValidTest = action.payload
        state.isValidTestLoading = false

        state.videos_history = payload || [];
      }).addCase(isValidTestYoga.rejected, (state, action) => {
        state.isValidTestLoading = false;
        state.isValidTestError = action.payload || "SOmething went wrong";
      })



  },
});


export default yogaVideosSlice.reducer;
