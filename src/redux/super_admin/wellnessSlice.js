import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { wellness_category_view, wellness_detail_list } from '../../api_services/apiService';
import { available_slots, book_current_slot, get_categories, get_games_by_location, wellness_get_slot, get_decline_api, bookings_list, bookings_count, get_main_categories, create_sub_categories,get_sub_categories } from '../../api_services/super_admin/apiService';

// Async thunk for Superadmin School list
export const wellness_get_categories = createAsyncThunk(
  'wellness/get_categories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await get_categories();
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const get_categories_list = createAsyncThunk(
  'wellness/get_categories_list',
  async (_, { rejectWithValue }) => {
    try {
      const response = await get_sub_categories();
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const create_sub_categorie = createAsyncThunk(
  "categories/sub_categories", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await create_sub_categories(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);


export const wellness_detail_list_data = createAsyncThunk(
  "wellness/details", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await wellness_detail_list(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);

export const get_subcategory_list = createAsyncThunk(
  "wellness/details", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await wellness_detail_list(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);


export const Get_by_location = createAsyncThunk(
  'wellness/Get_by_location',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_games_by_location(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const read_category_detail = createAsyncThunk(
  'wellness/read_category_detail',
  async (data, { rejectWithValue }) => {
    try {
      const response = await wellness_category_view(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const get_all_slots = createAsyncThunk(
  'wellness/get_all_slots',
  async (data, { rejectWithValue }) => {
    try {
      const response = await wellness_get_slot(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const get_available_slots = createAsyncThunk(
  'wellness/get_available_slots',
  async (data, { rejectWithValue }) => {
    try {
      const response = await available_slots(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const book_slot = createAsyncThunk(
  "wellness/book_slot",
  async (data, { rejectWithValue }) => {
    try {
      const response = await book_current_slot(data)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const decline_slot = createAsyncThunk(
  "wellness/decline_slot",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_decline_api(data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)


export const bookings_history = createAsyncThunk(
  "wellness/booking_slots",
  async (data, { rejectWithValue }) => {
    try {
      const response = await bookings_list(data);
      return response || []
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const booking_count = createAsyncThunk(
  "wellness/booking_count",
  async (data, { rejectWithValue }) => {
    try {
      const response = await bookings_count(data);
      return response || []
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)


const wellnessSlice = createSlice({
  name: "wellness",
  initialState: {
    wellnessCountData: [],
    wellness: [],
    sportsDetails: [],
    loading: false,
    error: null,
    detailedView: [],
    allSlots: null,
    availableSlots: null,
    bookedSlot: null,
    bookedDetails: null,
    categories: null
  },
  reducers: {
    setSportsDetails: (state, action) => {
      state.sportsDetails = action.payload
    },
    setDetailedView: (state, action) => {
      state.detailedView = action.payload
    },
    setBookedDetails: (state, action) => {
      state.bookedDetails = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(create_sub_categorie.pending, (state, action) => {
        state.loading = false
      })
      .addCase(create_sub_categorie.fulfilled, (state, action) => {
        state.bookedSlot = action.payload
        state.loading = false
      })
      .addCase(create_sub_categorie.rejected, (state, action) => {
        state.error = action.payload
        state.loading = false
      })
      .addCase(wellness_get_categories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(wellness_get_categories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data;
      })
      .addCase(wellness_get_categories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch categories';
      })
      .addCase(get_categories_list.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(get_categories_list.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data;
      })
      .addCase(get_categories_list.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch categories';
      })
      .addCase(wellness_detail_list_data.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(wellness_detail_list_data.fulfilled, (state, action) => {
        state.loading = false;
        state.schools = action.payload.data;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(wellness_detail_list_data.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch schools';
      })
      .addCase(Get_by_location.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(Get_by_location.fulfilled, (state, action) => {
        state.loading = false;
        state.sportsDetails = action.payload.data;
      })
      .addCase(Get_by_location.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(read_category_detail.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(read_category_detail.fulfilled, (state, action) => {
        state.loading = false;
        state.detailedView = action.payload.data;
      })
      .addCase(read_category_detail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(get_all_slots.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(get_all_slots.fulfilled, (state, action) => {
        state.loading = false;
        state.allSlots = action.payload?.data?.available_time;
      })
      .addCase(get_all_slots.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(get_available_slots.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(get_available_slots.fulfilled, (state, action) => {
        state.loading = false;
        state.availableSlots = action.payload.data;
      })
      .addCase(get_available_slots.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(book_slot.pending, (state, action) => {
        state.loading = false
      })
      .addCase(book_slot.fulfilled, (state, action) => {
        state.bookedSlot = action.payload
        state.loading = false
      })
      .addCase(book_slot.rejected, (state, action) => {
        state.error = action.payload
        state.loading = false
      })
      .addCase(bookings_history.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(bookings_history.fulfilled, (state, action) => {
        state.loading = false;
        console.log("action payload", action.payload.data)
        state.wellness = action.payload.data;
        state.totalPages = action.payload.pagination?.totalPages || action.payload.totalPages || 0;
      })
      .addCase(bookings_history.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch bookings";
      })
      .addCase(booking_count.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(booking_count.fulfilled, (state, action) => {
        state.loading = false;
        state.wellnessCountData = action.payload.data;
      })
      .addCase(booking_count.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch wellness count';
      })

  },
});

export const { setSportsDetails, setDetailedView, setBookedDetails } = wellnessSlice.actions
export default wellnessSlice.reducer;