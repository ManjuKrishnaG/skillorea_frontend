import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { gk_list, general_knowlwdge_pdf, create_new_gk, delete_old_gk ,update_gk} from "../../api_services/super_admin/apiService";

export const listAllGk = createAsyncThunk(
  "generalknowlwdge/listAllgeneralknowlwdge",
  async (data, { rejectWithValue }) => {
    try {
      const response = await gk_list(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const createNewGeneralKnowledge = createAsyncThunk(
  "generalknowlwdge/create",
  async (data, { rejectWithValue }) => {
    try {
      const response = await create_new_gk(data);      
      return response; // Return the entire response, not just response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const updateGkStatus = createAsyncThunk(
  "generalknowledge/updateStatus",
  async (data, { rejectWithValue }) => {
    try {
      const response = await update_gk(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);
export const RemoveOldGeneralKnowledge = createAsyncThunk(
  "generalknowledge/delete",
  async (data, { rejectWithValue }) => {
    try {
      const response = await delete_old_gk(data);
      
      // Ensure consistent response structure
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

export const general_knowlwdge_pdf_show = createAsyncThunk(
  "generalknowlwdge/general_knowlwdge_pdf",
  async (data, { rejectWithValue }) => {
    try {
      const response = await general_knowlwdge_pdf(data);      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

const GkSlice = createSlice({
  name: "gkList",
  initialState: {
    gkList: [],
    currentPage: 1,
    limit: 5,
    totalPages: 0,
    loading: false,
    error: null,
    totalCount: 0,
    pdfList: [], // Added missing state property
    newGk: null, // Added missing state property
    statusCode: null, // Add this
    message: null, 
  },
  extraReducers: (builder) => {
    builder
      .addCase(listAllGk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(listAllGk.fulfilled, (state, action) => {
        if (!action.payload || typeof action.payload !== "object") {
          console.error("Invalid payload received", action.payload);
          return;
        }
    
        // Ensure `data` exists inside the payload
        if (!Array.isArray(action.payload.data)) {
          console.error("Data is not an array!", action.payload.data);
          return;
        }
    
        state.loading = false;
        state.gkList = action.payload.data; 
        state.totalPages = action.payload.totalPages || 0; // Fixed: using totalPages instead of totalPage
        state.currentPage = action.payload.currentPage || 1;
        state.limit = action.payload.limit || 5; 
        state.totalCount = action.payload.Results || 0;
        state.error = null;
      })
      .addCase(listAllGk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch skills";
      })
      .addCase(general_knowlwdge_pdf_show.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(general_knowlwdge_pdf_show.fulfilled, (state, action) => {
        state.loading = false;    
        state.pdfList = action.payload.data;
        state.error = null;
      })
      .addCase(general_knowlwdge_pdf_show.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch PDF";
      })
      .addCase(createNewGeneralKnowledge.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
    .addCase(createNewGeneralKnowledge.fulfilled, (state, action) => {
      state.loading = false;
      state.newGk = action.payload.data;
      state.statusCode = action.payload.status; // Add status code
      state.message = action.payload.message;   // Add message
      state.error = null;
    })
      .addCase(createNewGeneralKnowledge.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to create GK";
        state.statusCode = action.payload?.status || null; // Add status code
        state.message = action.payload?.message || null;   // Add message
      })
      // Added missing cases for RemoveOldGeneralKnowledge
      .addCase(RemoveOldGeneralKnowledge.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(RemoveOldGeneralKnowledge.fulfilled, (state, action) => {
        state.loading = false;
        // You might want to update the state by removing the deleted item
        // For example: state.gkList = state.gkList.filter(item => item.id !== action.payload.id);
        state.error = null;
      })
      .addCase(RemoveOldGeneralKnowledge.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to delete GK";
      })
      
      // updateGkStatus cases
      .addCase(updateGkStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateGkStatus.fulfilled, (state, action) => {
        state.loading = false;
        
        // Update the specific item in the list with new status
        const updatedItemId = action.meta.arg.get("gk_id");
        const newStatus = action.meta.arg.get("status");
        
        state.gkList = state.gkList.map(item => 
          item._id === updatedItemId 
            ? { ...item, status: newStatus }
            : item
        );
        
        state.statusCode = action.payload.status;
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(updateGkStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to update GK";
        state.statusCode = action.payload?.status || null;
        state.message = action.payload?.message || null;
      });
  },
});

export default GkSlice.reducer;