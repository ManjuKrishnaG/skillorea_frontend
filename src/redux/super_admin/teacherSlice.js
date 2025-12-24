import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    teacher_list,updateTeacherApi,teacher_delete,registerTeacherApi,
    reg_academic_coordinator,
    get_all_ac,get_student_graph
} from "../../api_services/super_admin/apiService";

// Old endpoints need to remove
export const listAllTeachers = createAsyncThunk(
  '/teacher/readAll',
  async({page, limit, search }, { rejectWithValue} ) => {
    try {
      const response = await teacher_list(page, limit, search)
      return response.data
    } catch (error) {
      error.response?.data || { message : 'Something went erong'}
    }
  }
)

export const updateTeacher = createAsyncThunk(
  "/teacher/update",
  async (teacherData, { rejectWithValue }) => {
    try {
      const response = await updateTeacherApi(teacherData);
   
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const registerTeacher = createAsyncThunk(
  "admin/register",
  async (teacherData, { rejectWithValue }) => {
    try {
      const response = await registerTeacherApi(teacherData);

      return response; // Return the data in case of success
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);



export const TeacherDelete = createAsyncThunk(
  "teacher/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await teacher_delete(id);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);


// ENd of old routes that need to be deleted



// Reg academic coordinator 


export const regAcademicCoordinator = createAsyncThunk(
  "AC/Create",
  async (data, { rejectWithValue }) => {
    try {
      console.log("data")
      const response = await reg_academic_coordinator(data);

      return response;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(
        error.response?.data || error?.message || { message: "Something went wrong!" }
      );
    }
  }
);


export const getAllAcademicCoordinator = createAsyncThunk(
  "AC/getAll",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_all_ac(data);

      return response;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(
        error.response?.data || error?.message || { message: "Something went wrong!" }
      );
    }
  }
);


export const graphStudentList = createAsyncThunk(
  "student/graph",
  async (data, { rejectWithValue }) => {
    try {
      const response = await  get_student_graph(data);

      return response;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(
        error.response?.data || error?.message || { message: "Something went wrong!" }
      );
    }
  }
);




const TeacherSlice = createSlice({
  name: "Academic_Coordinator",
  initialState: {
    teacherData: null,
    loading: false, // For login
    reg_loading: false, // For registration
    error: null, // For login errors
    reg_error: null, // For registration errors
    forgotPasswordMessage: null, // To handle forgot password messages
    forgotPassword_loading: false, // To handle forgot password loading
    forgotPassword_error: null, // To handle forgot password error
    totalPages : null,
    result:null,


    acCreate : null,
    acCreateLoading : false,
    acCreateError : null,
    acListLoading : false,
    acList : [],
    acListTotalPages : 1,
    graphList:[],
    graphListLoading : false,
  },
  extraReducers: (builder) => {
    builder
    .addCase(registerTeacher.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(registerTeacher.fulfilled, (state, action) => {
      state.loading = false;
      state.result = action.payload; // Corrected property name
    })
    .addCase(registerTeacher.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Failed to create subject';
    })

    // list all admin
    .addCase(listAllTeachers.pending, (state) => {
      state.loading = true; // Use loading for login
      state.error = null; // Reset login error
    })
    .addCase(listAllTeachers.fulfilled, (state, action) => {
      state.loading = false;
      state.teacherData = action.payload.data;
      state.totalPages = action.payload.totalPages
      state.error = null;
    })
    .addCase(listAllTeachers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || {
        message: "Login failed. Please try again.",
      }
    })



      .addCase(regAcademicCoordinator.pending, (state) => {
        state.acCreateLoading = true;
        state.acCreateError = null;
      })
      .addCase(regAcademicCoordinator.fulfilled, (state, action) => {
        state.acCreateLoading = false;
        console.log("action", action.payload)
        state.acCreate = action.payload?.data;
        state.acCreateError = null;
      })
      .addCase(regAcademicCoordinator.rejected, (state, action) => {
        state.acCreateLoading = false;
        state.acCreateError = action.payload || {
          message: "Login failed. Please try again.",
        }
    })
     .addCase(getAllAcademicCoordinator.pending, (state) => {
        state.acListLoading = true;
      })
      .addCase(getAllAcademicCoordinator.fulfilled, (state, action) => {
        state.acListLoading = false;
        console.log("action", action.payload)
        state.acList = action.payload?.data || []
        state.acListTotalPages = action.payload?.pagination?.totalPages || 1;
      })
      .addCase(getAllAcademicCoordinator.rejected, (state, action) => {
        state.acListLoading = false;
        state.acList = []
        state.totalPages = 1
    })

     .addCase(graphStudentList.pending, (state) => {
        state.graphListLoading = true;
      })
      .addCase(graphStudentList.fulfilled, (state, action) => {
        state.graphListLoading = false;
        state.graphList = action.payload?.data || []
        // state.graphListTotalPages = action.payload?.pagination?.totalPages || 1;
      })
      .addCase(graphStudentList.rejected, (state, action) => {
        state.graphListLoading = false;
        state.graphList = []
        // state.totalPages = 1
    })

    



    
  
  },
});

export default TeacherSlice.reducer;
