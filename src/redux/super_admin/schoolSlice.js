import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { school_list, school_filter, school_create } from '../../api_services/apiService';

// Async thunk for Superadmin School list
export const schoollist = createAsyncThunk(
    'school/list',
    async (data, { rejectWithValue }) => {
      try {
        console.log("SS")
        const response = await school_list(data); 
        return response || []; 
      } catch (error) {
        return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
      }
    }
);
  

// Async thunk for Superadmin School Creation
// export const schoolCreate = createAsyncThunk(
//   'school/create',
//   async (schooldata, { rejectWithValue }) => {
//     try {
//       const response = await school_create(schooldata); // Pass schooldata to the API function
      
//       // Check if the response has the expected format
//       if (response.statusCode === 201) {
//         return response.data; // Return the `data` object if school creation is successful
//       } else {
//         return rejectWithValue({
//           message: response.message || "Failed to create grade"
//         });
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
//     }
//   }
// );


const schoolSlice = createSlice({
  name: "school",
  initialState: { schools: [],  loading: false,
    error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(schoollist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(schoollist.fulfilled, (state, action) => {
        state.loading = false;
        state.schools = action.payload.data;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(schoollist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch schools';
      });
  },
});

export default schoolSlice.reducer;
