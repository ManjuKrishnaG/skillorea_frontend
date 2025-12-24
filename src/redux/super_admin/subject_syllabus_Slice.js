import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { create_subject, create_chapter, getSyllabus, get_filter_subject, deleteSyllabus, create_question , chapter_question_answer_list, chapter_question_answer_details, delete_chapter_question_ans_data, get_filter_subject_superadmin, chapter_question_update, chapter_question_delete, has_question_collection, clone_question_collection, update_subject } from '../../api_services/super_admin/apiService';

// Async thunk for Superadmin subject creation
export const subjectCreate = createAsyncThunk(
  'subject/create',
  async (data, { rejectWithValue }) => {   
    try {
      const response = await create_subject(data); // Call API to create subject
      console.log("respobse frin s", response)
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || error.response?.data || { message: "Something went wrong!" });
    }
  }
);

// subject chapter slice
export const chapterCreate = createAsyncThunk(
 'subject/chapter',
  async (data, { rejectWithValue }) => {
    try {
      const response = await create_chapter(data); // Call API to create chapter
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }

);

// GET ALL SUBJECTS
export const getAllSubjects = createAsyncThunk(
  'subject/list',
  async (data,{rejectWithValue}) => {
    try {  
      const response = await getSyllabus(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)

// Filter Subject
export const getfilterSubjects = createAsyncThunk(
  'subject/filter/list',
  async (data, {rejectWithValue}) => {
    try {
      const response = await get_filter_subject_superadmin(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)

export const get_fltered_subjects = createAsyncThunk(
  'subject/filter',
  async (data, {rejectWithValue}) => {
    try {
      const response = await get_filter_subject(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)


export const update_subject_chapter = createAsyncThunk(
  'subject/filter',
  async (data, {rejectWithValue}) => {
    try {
      const response = await update_subject(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)


export const deleteSubject = createAsyncThunk(
  'subject/delete',
  async (id,{rejectWithValue}) => {
    try {
      const response = await deleteSyllabus(id)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
    }
  }
)

// create question
export const question_create = createAsyncThunk(
  'subject/question/create',
  async (data,{rejectWithValue}) => {
    try {
      const response = await create_question(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)

export const check_for_question_collection = createAsyncThunk(
  'subject/checkQC',
  async (data,{rejectWithValue}) => {
    try {
      const response = await has_question_collection(data);
      return response.data;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(error?.data?.message || { message: "Something went wrong!" });
    }
  }
)


export const clone_QC = createAsyncThunk(
  'subject/cloneQC',
  async (data,{rejectWithValue}) => {
    try {
      const response = await clone_question_collection(data);
      return response.data;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(error?.data?.message || { message: "Something went wrong!" });
    }
  }
)

// create question
export const chapter_question_answer = createAsyncThunk(
  'subject/chapter/question/answer',
  async ({ page, limit, search },{rejectWithValue}) => {
    try {
      const response = await chapter_question_answer_list(page, limit, search);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)

export const chapter_question_answer_detail = createAsyncThunk(
  'subject/chapter/question/answer/details',
  async ({ id, page, limit, search }, { rejectWithValue }) => {
    try {
      const response = await chapter_question_answer_details(id, page, limit, search);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
);

export const chapter_question_answer_delete = createAsyncThunk(
  'subject/chapter/question/answer/delete',
  async (id,{rejectWithValue}) => {
    try {     
      const response = await delete_chapter_question_ans_data(id)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
    }
  }
)


export const update_question = createAsyncThunk(
  'subject/chapter/update_question',
  async ( data ,{rejectWithValue}) => {
    try {     
      const response = await chapter_question_update(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
    }
  }
)

export const delete_question = createAsyncThunk(
  'subject/chapter/delete_question',
  async ( data ,{rejectWithValue}) => {
    try {     
      const response = await chapter_question_delete(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
    }
  }
)








const subjectSlice = createSlice({
  name: "subject",
  initialState: { 
    loading: false,
    error: null,
    success: false,
    subject: null,
    subjectsLoading: false,
    subjects: [],
    subjectsError: null,
    questionAnswers: [],
    chapterDetails: null, 
    totalPages:null,
    questionLoading : false,
    questionError : null,
    uploadedQuestions : null,
    questionListLoading : false,
    questions : null,
    questionListError : null,
    questionDetailLoading : false,
    questionDetailError : null,
    questionDetails : [],
    updateQuestionLoading : false,
    updateQuestion : null,
    updateQuestionError : null,
    deleteQuestionLoading : false,
    deleteQuestion : null,
    deleteQuestionError : null,
    hasQuestionCollection : null,
    hasQuestionCollectionLoading : false,
    createSubjectLoading : false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(subjectCreate.pending, (state) => {
        state.createSubjectLoading = true;
        state.error = null;
      })
      .addCase(subjectCreate.fulfilled, (state, action) => {
        state.createSubjectLoading = false;
        state.subject = action.payload; // Corrected property name
      })
      .addCase(subjectCreate.rejected, (state, action) => {
        state.createSubjectLoading = false;
        state.error = action.payload?.message || 'Failed to create subject';
      })
      
      // chapter slice
      .addCase(chapterCreate.pending, (state) => {
        state.createChapterLoading = true;
        state.createChapterError = null;
      })
      .addCase(chapterCreate.fulfilled, (state, action) => {
        state.createChapterLoading = false;
        state.createChapter = action.payload; // Corrected property name
      })
      .addCase(chapterCreate.rejected, (state, action) => {
        state.createChapterLoading = false;
        state.createChapterError = action.payload?.message || 'Failed to create subject';
      })

      .addCase(getAllSubjects.pending, (state) => {
        state.subjectsLoading = true;
        state.subjectsError = null;
      })
      .addCase(getAllSubjects.fulfilled, (state, action) => {
        state.subjectsLoading = false;
        console.log("action", action)
        state.subjects = action.payload?.data;
        state.totalPages = action.payload?.totalPages
        state.subjectsError = action.payload;
      })
      .addCase(getAllSubjects.rejected, (state, action) => {
        state.subjectsLoading = false;
        state.subjects = [];
        state.subjectsError = action.payload?.message || 'Failed to delete Subject';
      })
       .addCase(get_fltered_subjects.pending, (state) => {
        state.subjectsLoading = true;
        state.subjectsError = null;
      })
      .addCase(get_fltered_subjects.fulfilled, (state, action) => {
        state.subjectsLoading = false;
        // console.log("action", action)
        state.subjects = action.payload?.data;
        state.totalPages = action.payload?.totalPages
        state.subjectsError = action.payload;
      })
      .addCase(get_fltered_subjects.rejected, (state, action) => {
        state.subjectsLoading = false;
        state.subjects = [];
        state.subjectsError = action.payload?.message || 'Failed to delete Subject';
      })

      .addCase(getfilterSubjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getfilterSubjects.fulfilled, (state, action) => {
        state.loading = false;
        state.subject = action.payload; // Corrected property name
      })
      
      .addCase(getfilterSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to render filterSubjects';
      })
      
      .addCase(deleteSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.loading = false;
        state.subject = action.payload; // Corrected property name
      })
      .addCase(deleteSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to delete Subject';
      })
      
      // question_create
      .addCase(question_create.pending, (state) => {
        state.questionLoading = true;
        state.questionError = null;
        state.uploadedQuestions = null;
      })
      .addCase(question_create.fulfilled, (state, action) => {
        state.questionLoading = false;
        console.log("action.payload", action.payload)
        state.uploadedQuestions = action.payload;
      })
      .addCase(question_create.rejected, (state, action) => {
        state.uploadedQuestions = null;
        state.questionLoading = false;
        state.questionError = action.payload?.message || 'Failed to delete Subject';
      })
      
      // chapter_question_answer_detail (newly added)
      .addCase(chapter_question_answer_detail.pending, (state) => {
        state.questionDetailLoading = true;
        state.questionDetails = [];
        state.questionDetailError = null;
      })
      .addCase(chapter_question_answer_detail.fulfilled, (state, action) => {
        state.questionDetailLoading = false;
        state.questionDetails = action.payload;
        state.questionDetailError = true;
       
      })
      .addCase(chapter_question_answer_detail.rejected, (state, action) => {
        state.questionDetailLoading = false;
        state.questionDetails = [];
        console.log("error", action.payload)
        state.questionDetailError = action.payload || 'Failed to fetch question details';
       
      })
      .addCase(chapter_question_answer.pending, (state) => {
        state.questionListLoading = true
        state.questions = null
        state.questionListError = null
      })
      .addCase(chapter_question_answer.fulfilled, ( state, action ) => {
          state.questionListLoading = false
        state.questions = action.payload
        state.questionListError = null
      })
      .addCase(chapter_question_answer.rejected, (state, action) => {
          state.questionListLoading = false
        state.questions = null
        state.questionListError = action.payload
      })
      .addCase(update_question.pending, (state) => {
        state.updateQuestionLoading = true
        state.updateQuestion = null
        state.updateQuestionError = null
      })
      .addCase(update_question.fulfilled, ( state, action ) => {
          state.updateQuestionLoading = false
        state.updateQuestion = action.payload
        state.updateQuestionError = null
      })
      .addCase(update_question.rejected, (state, action) => {
          state.updateQuestionLoading = false
        state.updateQuestion = null
        state.updateQuestionError = action.payload
      })
      .addCase(delete_question.pending, (state) => {
        state.deleteQuestionLoading = true
        state.deleteQuestion = null
        state.deleteQuestionError = null
      })
      .addCase(delete_question.fulfilled, ( state, action ) => {
          state.deleteQuestionLoading = false
        state.deleteQuestion = action.payload
        state.deleteQuestionError = null
      })
      .addCase(delete_question.rejected, (state, action) => {
          state.deleteQuestionLoading = false
        state.deleteQuestion = null
        state.deleteQuestionError = action.payload
      })
      // check for question collection
      .addCase(check_for_question_collection.pending, (state) => {
        state.hasQuestionCollectionLoading = true
        state.hasQuestionCollection = null
      })
      .addCase(check_for_question_collection.fulfilled, (state, action) => {
        state.hasQuestionCollectionLoading = false
        state.hasQuestionCollection = action.payload

      })
      .addCase(check_for_question_collection.rejected, (state, action) => {
        state.hasQuestionCollectionLoading = false
        state.hasQuestionCollection = action.payload
      })
     


      
  },
});

export default subjectSlice.reducer;