import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { 
  deleteStudent, 
  getallstudent,
  superadmin_deleteStudent, 
  update_student, 
  update_student_profile_image, 
  super_admin_widget,
  get_users_count_graph,
  get_vendor_count_graph,
  student_status
} from "../../api_services/super_admin/apiService";

export const getAllStudentSuperAdmin = createAsyncThunk(
  'superAdmin/getAllStudent',
  async ({ page, limit, search }, { rejectWithValue }) => {
    try {
      const response = await getallstudent(page, limit, search)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
)

export const getAllStudentListSuperAdmin = createAsyncThunk(
  'superAdmin/getAllStudentList',
  async ({ page, limit, search }, { rejectWithValue }) => {
    try {
      const response = await getallstudent(page, limit, search)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
)

export const studentStatus = createAsyncThunk(
  'superAdmin/studentStatus',
  async (_, { rejectWithValue }) => {
    try {
      const response = await student_status();
      return response.data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);


export const deleteStudentData = createAsyncThunk(
  'superAdmin/deleteStudent',
  async (_, { rejectWithValue }) => {
    try {
      const response = await deleteStudent()
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      )
    }
  }
)

export const deletesuperadminStudentData = createAsyncThunk(
  'superAdmin/deleteStudent',
  async (data, { rejectWithValue }) => {
    try {
      const response = await superadmin_deleteStudent(data)
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      )
    }
  }
)

export const updateStudentData = createAsyncThunk(
  'superAdmin/updateStudent',
  async (data,{ rejectWithValue }) => {
    try {
      const response = await update_student(data)
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      )
    }
  }  
)

export const update_student_profile_image_data = createAsyncThunk(
  'superAdmin/updateStudent/ProfileImage',
  async (data,{ rejectWithValue }) => {
    try {
      const response = await update_student_profile_image(data)
      console.log("Response:", response);
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      )
    }
  }
)

export const get_users_count = createAsyncThunk(
  'superAdmin/get_users_count',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_users_count_graph(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          "Something went wrong!";
      
      return rejectWithValue({
        message: errorMessage,
        status: error.response?.status,
        data: error.response?.data
      });
    }
  }
);

export const get_vendorcount_graph = createAsyncThunk(
  'superAdmin/get_vendor_count',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_vendor_count_graph(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          "Something went wrong!";
      
      return rejectWithValue({
        message: errorMessage,
        status: error.response?.status,
        data: error.response?.data
      });
    }
  }
);

export const super_admin_widget_data = createAsyncThunk(
  'superadmin/super_admin_widget',
   async (_,{rejectWithValue}) =>{
    try{
      const response = await super_admin_widget();
      return response;
    }
    catch(error)
    {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      )
    }
   }
);

const superAdminStudentSlice = createSlice({
  name: "superAdminStudent",
  initialState: { 
    profileData: [], 
    allStudentData : [],
    loading: false, 
    error: null,
    totalPages: 0,
    success: false,
    updatedStudent: null,
    updatedProfileImage: null,
    studentCounts: {
      total: 0,
      active: 0,
      inactive: 0,
      status_wise_counts: {
        status_1: 0,
        status_2: 0,
        status_3: 0,
        status_4: 0
      }
    }
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GetAllStudentSuperAdmin
      .addCase(getAllStudentSuperAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllStudentSuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.profileData = action.payload?.students || [];
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(getAllStudentSuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch student from super admin';
      })
      .addCase(getAllStudentListSuperAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllStudentListSuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.allStudentData = action.payload?.students || [];
      })
      .addCase(getAllStudentListSuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch student from super admin';
      })


      
      
      // StudentStatus
      .addCase(studentStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.studentCounts = action.payload.data || action.payload;
      })
      .addCase(studentStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch student status counts';
      })
      
      // DeleteStudentData
      .addCase(deleteStudentData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStudentData.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(deleteStudentData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to delete student';
      })
      
      // UpdateStudentData
      .addCase(updateStudentData.pending,(state)=>{
         state.loading = true;
         state.success = false;
         state.error = null;
      })
      .addCase(updateStudentData.fulfilled,(state, action)=>{
        state.loading = false;
        state.success = true;
        state.updatedStudent = action.payload;
      })
      .addCase(updateStudentData.rejected,(state, action)=>{
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || 'Failed to update student';
      })
      
      // UpdateStudentProfileImage
      .addCase(update_student_profile_image_data.pending, (state) => {
         state.loading = true;
         state.success = false;
         state.error = null;
      })
      .addCase(update_student_profile_image_data.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.updatedProfileImage = action.payload;
      })
      .addCase(update_student_profile_image_data.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || 'Failed to update profile image';
      })
      
      // SuperAdminWidget
      .addCase(super_admin_widget_data.pending,(state)=>{
         state.loading = true;
         state.success = false;
         state.error = null;
      })
      .addCase(super_admin_widget_data.fulfilled,(state, action)=>{
        state.loading = false;
        state.success = true;
        state.updatedStudent = action.payload;
      })
      .addCase(super_admin_widget_data.rejected,(state, action)=>{
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || 'Failed to update student';
      })
      
      // GetUsersCount
      .addCase(get_users_count.pending,(state)=>{
         state.loading = true;
         state.success = false;
         state.error = null;
      })
      .addCase(get_users_count.fulfilled,(state, action)=>{
        state.loading = false;
        state.success = true;
        state.updatedStudent = action.payload;
      })
      .addCase(get_users_count.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || 'Failed to fetch user count';
      })
      
      // GetVendorCountGraph
      .addCase(get_vendorcount_graph.pending,(state)=>{
         state.loading = true;
         state.success = false;
         state.error = null;
      })
      .addCase(get_vendorcount_graph.fulfilled,(state, action)=>{
        state.loading = false;
        state.success = true;
        state.updatedStudent = action.payload;
      })
      .addCase(get_vendorcount_graph.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || 'Failed to fetch vendor count';
      });
  }
});

export default superAdminStudentSlice.reducer;