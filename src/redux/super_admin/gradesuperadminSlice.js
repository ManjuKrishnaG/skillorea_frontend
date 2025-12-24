// src/redux/student/studentSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { grade_add, grade_delete, grade_list } from '../../api_services/super_admin/apiService';

// Async thunk for Superadmin Grade list
export const gradedatalist = createAsyncThunk(
  'grade/list',
  async (_, { rejectWithValue }) => {
    try {    
      const response = await grade_list(); // Ensure grade_list() is correctly fetching data
      console.log(response.data, "response from grade_list");
      return response.data || []; // Extracting only the `data` array
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);


export const gradeCreate = createAsyncThunk(
  'grade/create',
  async (gradedata, { rejectWithValue }) => {
    try {
      const response = await grade_add(gradedata); 
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const gradeUpdate = createAsyncThunk(
  "grade/update",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await grade_update(id, updatedData); 
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
);

export const gradeDelete = createAsyncThunk(
  "grade/delete",
  async ( id , { rejectWithValue }) => {
    try {
      const response = await grade_delete(id); 
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
);


const gradeSlice = createSlice({
  name: "grade",
  initialState: { grades: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(gradedatalist.pending, (state) => {
        state.status = "loading";
      })
      .addCase(gradedatalist.fulfilled, (state, action) => {
        state.status = "succeeded";
        console.log(action.payload, "payload in grade slice");
        state.grades = action.payload;  // Ensure correct extraction
      })
      .addCase(gradedatalist.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      }).addCase(gradeUpdate.pending, (state) => {
        state.status = "loading";
      })
      .addCase(gradeUpdate.fulfilled, (state, action) => {
        state.status = "succeeded";
        const updatedGrade = action.payload;
        state.grades = state.grades.map((grade) =>
          grade._id === updatedGrade._id ? updatedGrade : grade
        );
      })
      .addCase(gradeUpdate.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default gradeSlice.reducer;
