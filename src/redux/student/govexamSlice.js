import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetch_gov_exam_list,remove_government_exam ,create_gov_exam} from "../../api_services/apiService";



export const getAllGovernmentExams = createAsyncThunk(
    'governmentExams/getAll',
    async (_, { rejectWithValue }) => {
        try {
            
            const response = await fetch_gov_exam_list();
            console.log("response", response);
            return response; 
        } catch (error) {
            return rejectWithValue(
                error.response?.data || { message: "Something went wrong!" }
            );
        }
    }
);

export const removeGovernmentExams = createAsyncThunk(
    'governmentExams/getAll',
    async (data, { rejectWithValue }) => {
        try {
            
            const response = await remove_government_exam(data);
            return response; 
        } catch (error) {
            return rejectWithValue(
                error.response?.data || { message: "Something went wrong!" }
            );
        }
    }
);

export const createGovernmentExams = createAsyncThunk(
    'governmentExams/create',
    async (data, { rejectWithValue }) => {
        try {
            
            const response = await create_gov_exam(data);
            return response; 
        } catch (error) {
            return rejectWithValue(
                error.response?.data || { message: "Something went wrong!" }
            );
        }
    }
);

export const government_exam_show_pdf = createAsyncThunk(
  "governmentExam/government_exam_show_pdf",
  async (data, { rejectWithValue }) => {
    try {
      const response = await general_knowlwdge_pdf(data);      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

const governmentExamsSlice = createSlice({
    name: "governmentExams",
    initialState: {
        data: [],  
        loading: false,
        error: null,
        totalExams: 0, 
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllGovernmentExams.pending, (state) => {
                state.loading = true;
            })
            .addCase(getAllGovernmentExams.fulfilled, (state, action) => {
                state.loading = false;
                console.log("action.payload", action.payload);
                state.data = action.payload?.govexams_list;  
                state.totalExams = action.payload?.totalgovimages;  
            })
            .addCase(getAllGovernmentExams.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    },
});

export default governmentExamsSlice.reducer;