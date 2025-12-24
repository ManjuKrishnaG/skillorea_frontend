import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { changeLanguageApi } from "../../api_services/language/apiservice";

// Action to reset translations
export const resetTranslations = () => {
  return {
    type: "RESET_TRANSLATIONS",
  };
};

// Function to get the stored language from localStorage
const getStoredLanguage = () => {
  const langCode = localStorage.getItem("langCode") || "en";
  const langName = localStorage.getItem("langName") || "English";
  return { langCode, langName };
};

// Fetch language details from localStorage
export const fetchLanguage = createAsyncThunk(
  "language/fetchLanguageAndTranslations",
  async (_, thunkAPI) => {
    try {
      const storedLanguage = getStoredLanguage();

      return {
        langCode: storedLanguage.langCode,
        langName: storedLanguage.langName,
        translations: {}, // Ensure translations are initialized properly
      };
    } catch (error) {
      console.error("Error fetching language:", error);
      return thunkAPI.rejectWithValue("Failed to fetch language");
    }
  }
);

// Async action to change language dynamically
export const changeLanguageAsync = createAsyncThunk(
  "language/changeLanguage",
  async ({ langCode, langName, translationArray }, { rejectWithValue }) => {
    try {
      const languageData = { langCode, langName, translationArray };

      const response = await changeLanguageApi(languageData);

      return {
        langCode,
        langName,
        translations: response.translations || {}, // Ensure translations are not undefined
      };
    } catch (error) {
      //console.error("Error changing language:", error);
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

const languageSlice = createSlice({
  name: "language",
  initialState: {
    langCode: "en",
    langName: "English",
    translations: {},
    status: "idle",
  },
  reducers: {
    resetTranslations: (state) => {
      state.translations = {}; // Reset translations properly
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLanguage.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchLanguage.fulfilled, (state, action) => {
        state.langCode = action.payload.langCode;
        state.langName = action.payload.langName;
        state.translations = action.payload.translations;
        state.status = "succeeded";
      })
      .addCase(fetchLanguage.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(changeLanguageAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(changeLanguageAsync.fulfilled, (state, action) => {
        state.langCode = action.payload.langCode;
        state.langName = action.payload.langName;
        state.translations = action.payload.translations;
        state.status = "succeeded";
      })
      .addCase(changeLanguageAsync.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default languageSlice.reducer;
