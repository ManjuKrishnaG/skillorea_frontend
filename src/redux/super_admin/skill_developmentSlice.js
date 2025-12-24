import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetch_all_question, skill_development_get_certificate, skill_development_test_evaluate, skill_development_test_response, skillDevelopment_history, skill_development_video_list, skill_development_update_video_watch_status, skill_development_update_video_progress, skillDevelopment_isValid } from "../../api_services/apiService";
import { skills_list, skills_detailed_list, get_pdf_list, mark_read_pdf, get_audio_list, mark_read_audio, upload_yoga_video, deleteYogaVideo, fetchAllCareerGrowthYoga, update_yoga_data, yogaGetAllTestResultDetails, get_list_yoga, getAllVendorMouCategoryDetails, updateVendorMouCategoryDetail, deleteVendorMouCategoryDetail, deleteYogaTestResultDetails ,get_yoga_test_details_count} from "../../api_services/super_admin/apiService";
import { isValid } from "date-fns";

export const listAllSkills = createAsyncThunk(
  "skills/listAllSkills",
  async (sendData, { rejectWithValue }) => {
    try {
      const response = await skills_list(sendData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const skills_detailed_list_data = createAsyncThunk(
  "skills/listAllSkills/details",
  async (id, { rejectWithValue }) => {
    try {
      const response = await skills_detailed_list(id);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const skill_development_get_questions = createAsyncThunk(
  "skills/getQuestions",
  async (data, { rejectWithValue }) => {
    try {
      const response = await fetch_all_question(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" })
    }
  }
)

export const skill_development_test_validate = createAsyncThunk(
  "skills/testEvaluate",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skill_development_test_evaluate(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" })
    }
  }
)

export const skill_development_test_Res = createAsyncThunk(
  "skills/testResponse",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skill_development_test_response(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" })
    }
  }
)

export const skill_development_view_certificate = createAsyncThunk(
  "skills/viewCertificate",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skill_development_get_certificate(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" })
    }
  }
)

export const get_pdf_data_list = createAsyncThunk(
  "skills/pdf/list",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_pdf_list(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const mark_read_pdf_data = createAsyncThunk(
  "skills/mark/read/pdf",
  async (data, { rejectWithValue }) => {
    try {
      const response = await mark_read_pdf(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const get_audio_data_list = createAsyncThunk(
  "skills/audio/list",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_audio_list(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const mark_read_audio_data = createAsyncThunk(
  "skills/mark/read/audio",
  async (data, { rejectWithValue }) => {
    try {
      const response = await mark_read_audio(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const create_yoga_video = createAsyncThunk(
  "add/yoga",
  async (data, { rejectWithValue }) => {
    try {
      const response = await upload_yoga_video(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const updateYogaData = createAsyncThunk(
  'yoga/update-video',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await update_yoga_data(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);



export const update_vendor_mou_category_detail = createAsyncThunk(
  'vendor/updatesubcategory',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await updateVendorMouCategoryDetail(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const fetch_all_career_growth_yoga = createAsyncThunk(
  'yoga/get_all_career_growth_yogas',
  async (data, { rejectWithValue }) => {
    try {
      const response = await fetchAllCareerGrowthYoga(data);
      return response || []
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const yoga_get_all_test_result_details = createAsyncThunk(
  'yoga/get_all_test_result_details',
  async (data, { rejectWithValue }) => {
    try {

      const response = await yogaGetAllTestResultDetails(data);
      return response || []
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const get_all_vendor_mou_category_details = createAsyncThunk(
  'vendor/getsubcategorylist',
  async (data, { rejectWithValue }) => {
    try {

      const response = await getAllVendorMouCategoryDetails(data);
      return response || []
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const deleteYogaVideoThunk = createAsyncThunk(
  'yoga/deleteVideo',
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await deleteYogaVideo({ yoga_delete_id: videoId });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteYogaTestResultDetailsThunk = createAsyncThunk(
  'yoga/delete_yoga_test_result_details',
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await deleteYogaTestResultDetails({ yoga_delete_id: videoId });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const delete_vendor_mou_category_detail = createAsyncThunk(
  'vendor/delete-sub-category',
  async (id, { rejectWithValue }) => {
    try {
      const response = await deleteVendorMouCategoryDetail({ id: id });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const courseHistory = createAsyncThunk(
  "course/status",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skillDevelopment_history(data);
      return response;
    } catch (error) {

      return rejectWithValue(error.message || { message: "Something went wrong" });
    }
  }
);

export const skill_development_is_valid = createAsyncThunk(
  "course/skill_development_is_valid",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skillDevelopment_isValid(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || { message: "Something went wrong" });
    }
  }
);

export const skill_development_video_list_data = createAsyncThunk(
  "skill_development/video/list",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skill_development_video_list(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const skill_development_update_video_watch_status_data = createAsyncThunk(
  "skill_development/video/watch/status",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skill_development_update_video_watch_status(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const skill_development_update_video_progress_data = createAsyncThunk(
  "skill_development/video/update/progress",
  async (data, { rejectWithValue }) => {
    try {
      const response = await skill_development_update_video_progress(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const get_list_yoga_data = createAsyncThunk(
  "yoga/list",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_list_yoga(data);
      return { ...response, _requestPage: data.page }; // Add requested page to response
    }
    catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const getYogaTestDetailsCount = createAsyncThunk(
  "yoga/get_all_test_result_details_count",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_yoga_test_details_count(data);
      return response || []
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

const SkillsSlice = createSlice({
  name: "skills",
  initialState: {
    skills: [],
    yogaTestResultCountData: [],
    vendorMouCategoryData: [],
    yogaTestResultData: [],
    yogaData: [],
    yogaPagination: {
      currentPage: 1,
      totalPages: 0,
      totalCount: 0,
      hasNextPage: false,
      hasPrevPage: false
    },
    totalCount: 0,
    videoContent: [],
    videoUpdateStatus: null,
    isListDone: false,
    loading: false,
    error: null,
    totalPages: 0,
    questions: [],
    courses: null,
    coursesLoading: false,
    coursesError: null,
    skillDevelopmentQuestions: [],
    shuffledIds: [],
    testValidation: null,
    testValidationLoading: false,
    testValidationError: null,
    viewCertificate: false,
    assessment_status: false,
    deleteLoading: false,
    deleteError: null,
    updateLoading: false,
    isValidTestLoading: false,
    isValidTest: false,
    isValidTestError: null,
  },
  reducers: {
    setListDone: (state, action) => {
      state.isListDone = action.payload;
    },
    resetYogaData: (state) => {
      state.yogaData = [];
      state.yogaPagination = {
        currentPage: 1,
        totalPages: 0,
        totalCount: 0,
        hasNextPage: false,
        hasPrevPage: false
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_all_vendor_mou_category_details.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_all_vendor_mou_category_details.fulfilled, (state, action) => {
        state.loading = false;
        state.vendorMouCategoryData = action.payload.data;
        state.totalPages = action.payload.pagination?.totalPages || action.payload.totalPages || 0;
      })
      .addCase(get_all_vendor_mou_category_details.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch yoga test results';
      })

      .addCase(yoga_get_all_test_result_details.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(yoga_get_all_test_result_details.fulfilled, (state, action) => {
        state.loading = false;
        state.yogaTestResultData = action.payload.data;
        state.totalPages = action.payload.pagination?.totalPages || action.payload.totalPages || 0;
      })
      .addCase(yoga_get_all_test_result_details.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch yoga test results';
      })
      .addCase(deleteYogaVideoThunk.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })
      .addCase(deleteYogaVideoThunk.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.yogaData = state.yogaData.filter(
          video => video._id !== action.meta.arg
        );
        state.yogaPagination.totalCount = Math.max(0, state.yogaPagination.totalCount - 1);
        state.totalCount = state.yogaPagination.totalCount;
      })
      .addCase(deleteYogaVideoThunk.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload;
      })

      .addCase(deleteYogaTestResultDetailsThunk.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })
      .addCase(deleteYogaTestResultDetailsThunk.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.yogaTestResultData = state.yogaTestResultData.filter(
          video => video._id !== action.meta.arg
        );
        // state.yogaPagination.totalCount = Math.max(0, state.yogaPagination.totalCount - 1);
        // state.totalCount = state.yogaPagination.totalCount;
      })
      .addCase(deleteYogaTestResultDetailsThunk.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload;
      })
      .addCase(fetch_all_career_growth_yoga.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetch_all_career_growth_yoga.fulfilled, (state, action) => {
        state.loading = false;
        state.yogaData = action.payload.data || [];
        state.totalPages = action.payload.pagination?.totalPages || action.payload.totalPages || 0;
      })
      .addCase(fetch_all_career_growth_yoga.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch yoga list';
      })

      .addCase(get_list_yoga_data.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_list_yoga_data.fulfilled, (state, action) => {
        state.loading = false;

        const response = action.payload;
        const data = response.data || [];

        const totalCount = response.totalYogaVideos || response.totalCount || response.total || 0;


        const currentPage = response._requestPage || response.currentPage || response.pagination?.currentPage || 1;
        const totalPages = response.totalPages || response.pagination?.totalPages || 1;


        state.yogaPagination = {
          currentPage: currentPage,
          totalPages: totalPages,
          totalCount: totalCount,
          hasNextPage: currentPage < totalPages,
          hasPrevPage: currentPage > 1
        };


        state.yogaData = data;


        state.totalCount = totalCount;
        state.totalPages = totalPages;

        state.error = null;
      })
      .addCase(get_list_yoga_data.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch yoga list";
      })

      .addCase(listAllSkills.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isListDone = false;
      })
      .addCase(listAllSkills.fulfilled, (state, action) => {
        state.loading = false;
        state.skills = action.payload.skills || [];
        state.totalPages = action.payload.totalPages;
        state.error = null;
        state.isListDone = true;
      })
      .addCase(listAllSkills.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch skills";
        state.isListDone = false;
      })


      .addCase(skill_development_get_questions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(skill_development_get_questions.fulfilled, (state, action) => {
        state.loading = false;
        state.skillDevelopmentQuestions = action.payload?.response?.questionData || []
        state.shuffledIds = action.payload?.response?.shuffledQuestionIds || []

        state.error = null;
      })
      .addCase(skill_development_get_questions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch questions";
      })


      .addCase(skill_development_test_Res.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(skill_development_test_Res.fulfilled, (state, action) => {
        state.loading = false;
        state.questions = action.payload;
        state.error = null;
      })
      .addCase(skill_development_test_Res.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch questions";
      })

      .addCase(courseHistory.pending, (state) => {
        state.coursesLoading = true;
        state.error = null;
      })
      .addCase(courseHistory.fulfilled, (state, action) => {
        state.coursesLoading = false;
        state.courses = action.payload?.data || []
        state.coursesError = null;
      })
      .addCase(courseHistory.rejected, (state, action) => {
        state.coursesLoading = false;
        state.coursesError = action.payload || "Failed to fetch questions";
      })


      .addCase(skill_development_test_validate.pending, (state) => {
        state.testValidationLoading = true;
        state.testValidationError = null
      })
      .addCase(skill_development_test_validate.fulfilled, (state, action) => {
        state.testValidationLoading = false;
        state.testValidation = action.payload;
        state.testValidationError = null
      })
      .addCase(skill_development_test_validate.rejected, (state, action) => {
        state.testValidationLoading = false;
        state.testValidationError = action.payload
      })


      .addCase(skill_development_is_valid.pending, (state) => {
        state.isValidTestLoading = true;
        state.isValidTest = false
      })
      .addCase(skill_development_is_valid.fulfilled, (state, action) => {
        state.isValidTestLoading = false;
        state.isValidTest = action.payload;
        state.isValidTestError = null
      })
      .addCase(skill_development_is_valid.rejected, (state, action) => {
        state.isValidTestLoading = false;
        state.isValidTestError = action.payload
      })

      .addCase(skill_development_video_list_data.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(skill_development_video_list_data.fulfilled, (state, action) => {
        state.loading = false;
        state.videoContent = action.payload?.data;

        state.viewCertificate = action.payload?.isAssesmentCompleted || false
        state.assessment_status = action.payload?.showAssessment
        state.error = null;
      })
      .addCase(skill_development_video_list_data.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch video content";
      })


      .addCase(skill_development_update_video_watch_status_data.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(skill_development_update_video_watch_status_data.fulfilled, (state, action) => {
        state.loading = false;
        state.videoUpdateStatus = action.payload;
        state.error = null;
      })
      .addCase(skill_development_update_video_watch_status_data.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to update video status";
      })

      .addCase(skill_development_update_video_progress_data.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(skill_development_update_video_progress_data.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(skill_development_update_video_progress_data.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to update video progress";
      })


      .addCase(create_yoga_video.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(create_yoga_video.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(create_yoga_video.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to create yoga video";
      })

      .addCase(updateYogaData.pending, (state) => {
        state.updateLoading = true;
        state.error = null;
      })
      .addCase(updateYogaData.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.error = null;
      })
      .addCase(updateYogaData.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action.payload?.message || "Failed to update yoga data";
      })
      .addCase(getYogaTestDetailsCount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getYogaTestDetailsCount.fulfilled, (state, action) => {
        state.loading = false;
        state.yogaTestResultCountData = action.payload.data;
      })
      .addCase(getYogaTestDetailsCount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch yoga test result count';
      })
  },
});

export const { setListDone, resetYogaData } = SkillsSlice.actions;
export default SkillsSlice.reducer;