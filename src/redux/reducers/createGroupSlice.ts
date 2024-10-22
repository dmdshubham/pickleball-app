import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { GameDirectoryTypeProps } from '../../types/common';
import { SliceNames } from '@constants/common';
import { GameDirectoryData } from '../../data/DummyDataList';
import {
  getGameDirectory,
  uploadGroupImage,
  createNewGroup,
} from '@apis/Services/createGroupApiService';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';

interface CreateNewGroupState {
  gameDirectory: GameDirectoryTypeProps;
  loading: boolean;
}

const initialState: CreateNewGroupState = {
  gameDirectory: GameDirectoryData,
  loading: false,
};

// Async thunk for fetch game formats
export const fetchGameDirectoyInfo = createAsyncThunk(
  `${SliceNames.createNewGroup}/fetchGameDirectory`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getGameDirectory();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const getImageUploadLink = createAsyncThunk(
  `${SliceNames.createNewGroup}/getImageUploadLink`,
  async (imageParams: FormData, { rejectWithValue }) => {
    try {
      const response = await uploadGroupImage(imageParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const postCreateGroup = createAsyncThunk(
  `${SliceNames.createNewGroup}/postCreateGroup`,
  async (groupParams: CreateGroupParamsProps, { rejectWithValue }) => {
    try {
      const response = await createNewGroup(groupParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

const createNewGroupSlice = createSlice({
  name: SliceNames.createNewGroup,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchGameDirectoyInfo.pending, state => {
        state.loading = true;
      })
      .addCase(fetchGameDirectoyInfo.fulfilled, (state, action) => {
        const data = action.payload.data ?? action.payload;
        state.loading = false;
        state.gameDirectory = data;
      })
      .addCase(fetchGameDirectoyInfo.rejected, state => {
        state.loading = false;
      });
  },
});
export default createNewGroupSlice.reducer;
