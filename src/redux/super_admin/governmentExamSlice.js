import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { create_new_government_exam, governmentExam_list, delete_old_government_exam, update_government_exam,  } from "../../api_services/super_admin/apiService";

export const governmentExams_list = createAsyncThunk(
  "government/listAllGovernmentExams",
  async (data, { rejectWithValue }) => {
    try {
      const response = await governmentExam_list(data);
      console.log("API Response:", response);
      
      // Return the actual API response structure directly
      return response.data || response;
    } catch (error) {
      console.error("API Error:", error);
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const createNewGovernmentExam = createAsyncThunk(
  "government/create",
  async (data, { rejectWithValue }) => {
    try {
      const response = await create_new_government_exam(data);      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const updateGovernmentExamStatus = createAsyncThunk(
  "government/updateStatus",
  async (data, { rejectWithValue }) => {
    try {
     
      const formData = new FormData();
    
      Object.keys(data).forEach(key => {
        formData.append(key, data[key]);
      });
      
      const response = await update_government_exam(formData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const RemoveOldGovernmentExam = createAsyncThunk(
  "government/delete",
  async (data, { rejectWithValue }) => {
    try {
      const response = await delete_old_government_exam(data);
      
      return {
        statusCode: response.status,
        message: response.data?.message || "Deleted successfully",
        success: true,
        ...response.data
      };
    } catch (error) {
      return rejectWithValue({
        statusCode: error.response?.status || 500,
        message: error.response?.data?.message || "Something went wrong",
        error: true
      });
    }
  }
);

export const government_exam_pdf_show = createAsyncThunk(
  "government/government_exam_pdf",
  async (data, { rejectWithValue }) => {
    try {
      const response = await government_exam_pdf(data);      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

const GovernmentSlice = createSlice({
  name: "governmentList",
  initialState: {
    governmentList: [],
    currentPage: 1,
    limit: 10,
    totalPages: 0,
    loading: false,
    error: null,
    totalCount: 0,
    pdfList: [],
    newGovernmentExam: null,
    statusCode: null,
    message: null, 
  },
  extraReducers: (builder) => {
    builder
      .addCase(governmentExams_list.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(governmentExams_list.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        
        console.log("API Payload received:", action.payload);
        
        // Handle empty or invalid response
        if (!action.payload) {
          state.governmentList = [];
          state.totalPages = 0;
          state.totalCount = 0;
          return;
        }

        // Extract data from the actual API response structure
        const responseData = action.payload;
        const examsList = responseData.govexams_list || [];
        const totalCount = responseData.totalgovimages || examsList.length;
        const currentPage = responseData.currentPage || 1;
        const totalPages = responseData.totalPages || 1;
        
        // Ensure we have an array
        state.governmentList = Array.isArray(examsList) ? examsList : [];
        
        // Update state with correct values
        state.totalCount = totalCount;
        state.totalPages = totalPages;
        state.currentPage = currentPage;
        
        console.log("Processed state:", {
          listLength: state.governmentList.length,
          totalCount: state.totalCount,
          totalPages: state.totalPages,
          currentPage: state.currentPage
        });
      })
      .addCase(governmentExams_list.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch government exams";
        state.governmentList = [];
      })
      .addCase(government_exam_pdf_show.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(government_exam_pdf_show.fulfilled, (state, action) => {
        state.loading = false;    
        state.pdfList = action.payload.data || action.payload;
        state.error = null;
      })
      .addCase(government_exam_pdf_show.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch PDF";
      })
      .addCase(createNewGovernmentExam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createNewGovernmentExam.fulfilled, (state, action) => {
        state.loading = false;
        state.newGovernmentExam = action.payload.data;
        state.statusCode = action.payload.status;
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(createNewGovernmentExam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to create government exam";
        state.statusCode = action.payload?.status || null;
        state.message = action.payload?.message || null;
      })
      .addCase(RemoveOldGovernmentExam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(RemoveOldGovernmentExam.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // Remove the deleted item from the list
        const deletedId = action.meta.arg.get("exam_delete_id");
        state.governmentList = state.governmentList.filter(item => item._id !== deletedId);
        state.totalCount = Math.max(0, state.totalCount - 1);
      })
      .addCase(RemoveOldGovernmentExam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to delete government exam";
      })
      .addCase(updateGovernmentExamStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
.addCase(updateGovernmentExamStatus.fulfilled, (state, action) => {
  state.loading = false;
  
  // Access the data from the action payload or meta
  const updatedItemId = action.meta.arg.id || action.meta.arg.exam_id;
  const newStatus = action.meta.arg.status;
  
  state.governmentList = state.governmentList.map(item => 
    item._id === updatedItemId 
      ? { ...item, status: newStatus }
      : item
  );
  
  state.statusCode = action.payload.status;
  state.message = action.payload.message;
  state.error = null;
})
      .addCase(updateGovernmentExamStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to update government exam";
        state.statusCode = action.payload?.status || null;
        state.message = action.payload?.message || null;
      });
  },
});

export default GovernmentSlice.reducer;