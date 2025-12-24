import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { add_functionalities_menu, add_functionalities_user, add_menu_users, create_menus, delete_Menus, get_menu_functionalities, get_Menus, get_users, list_menu_for_role, update_Menus, } from '../../api_services/super_admin/apiService';

export const createMenu = createAsyncThunk(
  'menu/createMenu',
  async (menuData, { rejectWithValue }) => {
    try {
      const response = await create_menus(menuData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const getMenus = createAsyncThunk(
  'menu/getMenus',
  async (_, { rejectWithValue }) => {
    try {
      const response = await get_Menus();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// In your slice file


export const updateMenu = createAsyncThunk(
  'menu/updateMenu',
  async (formData, { rejectWithValue }) => {
    try {
      // Log the FormData contents for debugging
      for (let [key, value] of formData.entries()) {
      }

      const response = await update_Menus(formData);
      return response.data;
    } catch (error) {
      console.error('Update error:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteMenu = createAsyncThunk(
  'menu/deleteMenu',
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const response = await delete_Menus(data);
      // After successful deletion, refresh the menu list
      dispatch(getMenus());
      return response.data;
    } catch (error) {
      console.error('Delete error:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);



// USER PERMISSION STARTS

export const listMenuByRole = createAsyncThunk(
  'menu/listMenuByRole',
  async (data, { rejectWithValue }) => {
    try {
      const response = await list_menu_for_role(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const addMenuFunctionalities = createAsyncThunk(
  "menu/addMenuFunc",
  async (data, { rejectWithValue }) => {
    try {
      const response = await add_functionalities_menu(data)
      if(response?.data?.statusCode >= 400) {
        rejectWithValue(response.data.message || 'Failed to add functionalities');
      }
      return response.data
    } catch (error) {
      console.log("Error in addMenuFunctionalities:", error);
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
)

export const addUserFunctionalities = createAsyncThunk(
  "menu/addUserFunc",
  async (data, { rejectWithValue }) => {
    try {
      const response = await add_functionalities_user(data)
      if(response?.data?.statusCode >= 400) {
        rejectWithValue(response.data.message || 'Failed to add functionalities');
      }
      return response.data
    } catch (error) {
      console.log("Error in addUserFunctionalities:", error);
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
)


export const getUsersForMenu = createAsyncThunk(
  "menu/getUsersForMenu",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_users(data)
      if(response?.data?.statusCode >= 400) {
        rejectWithValue(response.data.message || 'Failed to add functionalities');
      }
      return response
    } catch (error) {
      console.log("Error in:", error);
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
)

export const get_functionalities_for_menu = createAsyncThunk(
  "menu/getFunctionalitiesForMenu",
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_menu_functionalities(data)
      if(response?.data?.statusCode >= 400) {
        rejectWithValue(response.data.message || 'Failed to add functionalities');
      }
      return response.data
    } catch (error) {
      console.log("Error in:", error);
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
)


export const addMenuForUsers = createAsyncThunk(
  "menu/addMenuForUsers",
  async (data, { rejectWithValue }) => {
    try {
      const response = await add_menu_users(data)
      if(response?.data?.statusCode >= 400) {
        rejectWithValue(response.data.message || 'Failed to add functionalities');
      }
      return response
    } catch (error) {
      console.log("Error in:", error);
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
)



const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    data: null,
    loading: false,
    error: null,
    success: false,
    addFuncLoading: false,
    addFuncError: null,
  },
  reducers: {
    resetMenuState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(createMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to create menu';
      })
      .addCase(getMenus.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(getMenus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(getMenus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch menus';
      }).addCase(updateMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(updateMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update menu';
      })
      .addCase(listMenuByRole.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      }
      )
      .addCase(listMenuByRole.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      }
      )
      .addCase(listMenuByRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch menus by role';
      }
      )

      .addCase(addMenuFunctionalities.pending, (state) => {
        state.addFuncLoading = true;
        state.error = null
      })
      .addCase(addMenuFunctionalities.fulfilled, (state, action) => {
        state.addFuncLoading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(addMenuFunctionalities.rejected, (state, action) => {
        state.addFuncLoading = false;
        state.addFuncError = action.payload || 'Failed to update menu';
      })
      .addCase(addUserFunctionalities.pending, (state) => {
        state.addFuncLoading = true;
        state.error = null
      })
      .addCase(addUserFunctionalities.fulfilled, (state, action) => {
        state.addFuncLoading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(addUserFunctionalities.rejected, (state, action) => {
        state.addFuncLoading = false;
        state.addFuncError = action.payload || 'Failed to update menu';
      })
      .addCase(getUsersForMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(getUsersForMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(getUsersForMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch users for menu';
      })
      .addCase(get_functionalities_for_menu.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(get_functionalities_for_menu.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(get_functionalities_for_menu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch users for menu';
      })

       .addCase(addMenuForUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addMenuForUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload.data;
      })
      .addCase(addMenuForUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch users for menu';
      })



      

  }
});



export default menuSlice.reducer;