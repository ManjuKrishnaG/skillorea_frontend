import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { all_chat_delete, chat_history, get_ai_subjects, send_message, specific_chat, specific_chat_delete, transcript_text } from "../../api_services/apiService";

export const ai_get_subjects = createAsyncThunk(
    'ai_support/get_subjects',
    async (data, { rejectWithValue }) => {
        try {
            const response = await get_ai_subjects(data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const ai_transcript_text = createAsyncThunk(
    "ai_support/text_transcript",
    async (data, { rejectWithValue }) => {
        try {
            const response = await transcript_text(data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const rea_chat = createAsyncThunk(
    "ai_support/rea_chat",
    async (data, { rejectWithValue }) => {
        try {
            const response = await send_message(data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);

        }
    }
)

export const rea_chat_history = createAsyncThunk(
    "ai_support/rea_chat_history",
    async (_, { rejectWithValue }) => {
        try {
            const response = await chat_history()
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message)
        }
    }
)

export const rea_chat_session = createAsyncThunk(
    "ai_support/rea_chat_session",
    async (data, { rejectWithValue }) => {
        try {
            console.log("Data received for api", data)
            const response = await specific_chat(data)
            return response;
        } catch (error) {
            return rejectWithValue(error.message || error.respone?.data)
        }
    }
)

export const rea_chat_session_delete = createAsyncThunk(
    "ai_support/rea_chat_session_delete",
    async (data, { rejectWithValue }) => {
        try {
            console.log("Data received for api", data)
            const response = await specific_chat_delete(data)
            return response;
        } catch (error) {
            return rejectWithValue(error.message || error.respone?.data)
        }
    }
)

export const rea_chat_delete_all = createAsyncThunk(
    "ai_support/rea_chat_delete_all",
    async (data, { rejectWithValue }) => {
        try {
            console.log("Data received for api", data)
            const response = await all_chat_delete(data)
            return response;
        } catch (error) {
            return rejectWithValue(error.message || error.respone?.data)
        }
    }
)







const ai_support_slice = createSlice({
    name: "aiSupport",
    initialState: {
        subjectsLoading: false,
        subjects: null,
        subjectsError: null,
        transcriptLoading: false,
        transcriptText: null,
        transcriptError: null,
        rea_chat_loading: false,
        rea_chat_message: null,
        rea_chat_error: null,
        rea_chat_history_message: null,
        rea_chat_history_loading: false,
        rea_chat_history_error: null,
        rea_chat_session_loading: false,
        rea_chat_session_message: null,
        rea_chat_session_error: null,
        rea_chat_session_delete_loading: false,
        rea_chat_session_delete_error: null,
        rea_chat_delete_all_loading: false,
        rea_chat_delete_all_error: null

    },
    extraReducers: (builder) => {
        builder
            .addCase(ai_get_subjects.pending, (state) => {
                state.subjectsLoading = true,
                    state.subjectsError = null
            })
            .addCase(ai_get_subjects.fulfilled, (state, action) => {
                state.subjectsLoading = false,
                    state.subjects = action.payload,
                    state.subjectsError = null
            })
            .addCase(ai_get_subjects.rejected, (state) => {
                state.subjectsLoading = false,
                    state.subjectsError = null
            })
            .addCase(ai_transcript_text.pending, (state) => {
                state.transcriptLoading = true,
                    state.transcriptError = null
            })
            .addCase(ai_transcript_text.fulfilled, (state, action) => {
                state.transcriptLoading = false,
                    state.transcriptText = action.payload?.transcribed_text || "",
                    state.transcriptError = null
            })
            .addCase(ai_transcript_text.rejected, (state, action) => {
                state.transcriptLoading = false,
                    state.transcriptError = action.payload || "Unexpected Error"
            })
            .addCase(rea_chat.pending, (state) => {
                state.rea_chat_loading = true,
                    state.rea_chat_error = null,
                    state.rea_chat_message = null
            })
            .addCase(rea_chat.fulfilled, (state, action) => {
                state.rea_chat_loading = false,
                    state.rea_chat_message = action.payload,
                    state.rea_chat_error = null
            })
            .addCase(rea_chat.rejected, (state, action) => {
                state.rea_chat_loading = false,
                    state.rea_chat_error = action.payload || "Unexpected Error",
                    state.rea_chat_message = null
            })
            .addCase(rea_chat_history.pending, (state) => {
                state.rea_chat_history_loading = true,
                    state.rea_chat_history_error = null
            })
            .addCase(rea_chat_history.fulfilled, (state, action) => {
                state.rea_chat_history_loading = false,
                    state.rea_chat_history_message = action.payload,
                    state.rea_chat_history_error = null
            })
            .addCase(rea_chat_history.rejected, (state, action) => {
                state.rea_chat_history_loading = false,
                    state.rea_chat_history_message = {}
                state.rea_chat_history_error = action.payload || "Unexpected Error"
            })
            .addCase(rea_chat_session.pending, (state) => {
                state.rea_chat_session_loading = true;
                state.rea_chat_session_message = null;
                state.rea_chat_session_error = null
            })
            .addCase(rea_chat_session.fulfilled, (state, action) => {
                state.rea_chat_session_loading = false,
                    state.rea_chat_session_message = action.payload,
                    state.rea_chat_session_error = null
            })
            .addCase(rea_chat_session.rejected, (state, action) => {
                state.rea_chat_session_loading = false,
                    state.rea_chat_session_error = action.payload || "Unexpected Error"
            })
            .addCase(rea_chat_session_delete.pending, (state) => {
                state.rea_chat_session_delete_loading = true;
                state.rea_chat_session_message = null;
                state.rea_chat_session_delete_error = null
            })
            .addCase(rea_chat_session_delete.fulfilled, (state, action) => {
                state.rea_chat_session_delete_loading = false,
                    state.rea_chat_session_message = action.payload,
                    state.rea_chat_session_delete_error = null
            })
            .addCase(rea_chat_session_delete.rejected, (state, action) => {
                state.rea_chat_session_delete_loading = false,
                    state.rea_chat_session_delete_error = action.payload || "Unexpected Error"
            })
            .addCase(rea_chat_delete_all.pending, (state) => {
                state.rea_chat_delete_all_loading = true;
                state.rea_chat_message = null;
                state.rea_chat_delete_all_error = null
            })
            .addCase(rea_chat_delete_all.fulfilled, (state, action) => {
                state.rea_chat_delete_all_loading = false,
                    state.rea_chat_history_message = {}
                state.rea_chat_delete_all_error = null
            })
            .addCase(rea_chat_delete_all.rejected, (state, action) => {
                state.rea_chat_delete_all_loading = false,
                state.rea_chat_history_message = {}
                state.rea_chat_delete_all_error = action.payload || "Unexpected Error"
            })
    }
})

export default ai_support_slice.reducer