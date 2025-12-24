import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { student_fetch_test_detail, student_get_question, student_test_submit, get_student_reward_point, get_student_test_performance_history, get_Student_subject_list_api, save_live_response, check_test_response_available, get_satudent_test_response, get_rewardPoint_history} from '../../api_services/apiService';


export const get_stuent_subject = createAsyncThunk(
  'student/get-subject',
  async ( data, { rejectWithValue }) => {
    try {
      const response = await get_Student_subject_list_api(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
      
    }
  }
)

// Async thunk for fetch student test details
export const student_test_details = createAsyncThunk(
    'student/test-details',
    async (data, { rejectWithValue }) => {
        try {
            const response = await student_fetch_test_detail(data);
           
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }

);

// export const student_test_history_list = createAsyncThunk(
//     'student/test-history-list',
//     async (data, { rejectWithValue }) => {
//         try {
//             const response = await get_student_test_history(data);
//             return response.data;  // Return the data in case of success
//         } catch (error) {
//             return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
//         }
//     }

// );

export const student_get_question_list = createAsyncThunk(
    'student/question-list',
    async (data, { rejectWithValue }) => {
        try {
            const response = await student_get_question(data);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

export const student_test_question_submit = createAsyncThunk(
    'student/test-question-sumbit',
    async (data, { rejectWithValue }) => {
        try {
            const response = await student_test_submit(data);
            return response;  // Return the data in case of success
        } catch (error) {
          console.log(error)
            return rejectWithValue(error || { message: 'Something went wrong!' });
        }
    }
);

export const get_student_reward_point_details = createAsyncThunk(
  'student/student-reward-point',
  async (data, { rejectWithValue }) => { // Corrected the parameter
    try {
      console.log("Fetching student reward points with data:", data);
      const response = await get_rewardPoint_history(data); 
      return response; // Ensure response structure is correct
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const get_student_reward = createAsyncThunk(
  'student/student-reward',
  async (data, { rejectWithValue }) => { // Corrected the parameter
    try {
      console.log("Fetching student reward points with data:", data);
      const response = await get_student_reward_point(data); 
      return response; // Ensure response structure is correct
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const get_student_test_performance_details = createAsyncThunk(
  'student/student-test-performance',
  async (_, { rejectWithValue }) => { // Corrected the parameter
    try {
      const response = await get_student_test_performance_history(); 
      return response; // Ensure response structure is correct
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const get_student_test_response_details = createAsyncThunk(
  'student/student-test-response',
  async (data, { rejectWithValue }) => { // Corrected the parameter
    try {
      const response = await get_satudent_test_response(data); 
      return response; // Ensure response structure is correct
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const save_live_test_response = createAsyncThunk(
  "student/save-live-test-response",
  async (data, { rejectWithValue }) => {
    try {
      const response = await save_live_response(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" })
    }
  }
)

export const student_live_test_available = createAsyncThunk(
  "student/live-test-available",
  async (data, { rejectWithValue }) => {
    try {
    const response = await check_test_response_available(data)
    return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" })
    }
  }
)


export const student_test_detail_Slice = createSlice({
    name: 'studentTest',
    initialState: {
        data: null,
        loading: false, 
        error: null,   
        subjectId : null,
        subject: [],
        testId : null,
        chatpterId : null,
        liveResponse : null,
        testValidation : [],
        testValidationLoading: false,
        testValidationError: null,
    },
    reducers : {
      setSubjectId : (state, action) => {
        state.subjectId = action.payload
      },
      setTestId : ( state, action ) => {
        state.testId = action.payload
      },
      setChapterId : (state, action) => {
        state.chatpterId = action.payload
      }
    },
    extraReducers: (builder) => {
    builder
      .addCase(student_test_details.pending, (state) => {
        state.loading = true;
      })
      .addCase(student_test_details.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(student_test_details.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(student_get_question_list.pending, (state) => {
        state.loading = true;
      })
      .addCase(student_get_question_list.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(student_get_question_list.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(get_stuent_subject.pending, (state) => {
        state.loading = true;
      })
      .addCase(get_stuent_subject.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.subjectId = action.payload,
        state.subject = action.payload
      })
      .addCase(get_stuent_subject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(save_live_test_response.pending, (state) => {
        state.loading = true;
      })
      .addCase(save_live_test_response.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.liveResponse = action.payload
      })
      .addCase(save_live_test_response.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(student_live_test_available.pending, ( state, action ) => {
        state.loading = true;
      })
      .addCase(student_live_test_available.fulfilled, ( state, action ) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(student_live_test_available.rejected, ( state, action ) => {
        state.loading = false;
        state.error = action.payload;
      })
       .addCase(student_test_question_submit.pending, ( state, action ) => {
        state.testValidationLoading = true;
      })
      .addCase(student_test_question_submit.fulfilled, ( state, action ) => {
        state.testValidationLoading = false;
        state.testValidationError = null;
        state.testValidation = action.payload?.data || [];
      })
      .addCase(student_test_question_submit.rejected, ( state, action ) => {
        state.testValidationLoading = false;
        state.testValidationError = action.payload || { message: "Something went wrong" };
      })
    },
});

export const { setSubjectId, setTestId, setChapterId } = student_test_detail_Slice.actions
export default student_test_detail_Slice.reducer;