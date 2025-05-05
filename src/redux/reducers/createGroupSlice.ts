import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { GameDirectoryTypeProps } from '../../types/common';
import { SliceNames } from '@constants/common';
import { GameDirectoryData } from '../../data/DummyDataList';
import {
  getGameDictionary,
  uploadGroupImage,
  createNewGroup,
} from '@apis/Services/createGroupApiService';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

interface CreateNewGroupState {
  gameDictionary: GameDirectoryTypeProps;
  loading: boolean;
  imageLink: string;
  groupObj: object | null;
  loadingImage: boolean;
}

const initialState: CreateNewGroupState = {
  gameDictionary: GameDirectoryData,
  loading: false,
  imageLink: '',
  groupObj: null,
  loadingImage: false,
};

// Async thunk for fetch game formats
export const fetchGameDictionaryInfo = createAsyncThunk(
  `${SliceNames.createNewGroup}/fetchGameDirectory`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getGameDictionary();
      return response;
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_GAME_DICTONARY);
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
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_IMAGE_UPLAOD_LINK);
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
      sentryCaptureException(error, sentryEvents.CREATE_GROUP);
      return rejectWithValue(error);
    }
  },
);

const createNewGroupSlice = createSlice({
  name: SliceNames.createNewGroup,
  initialState,
  reducers: {
    clearGroupData: state => {
      state.groupObj = null;
      state.imageLink = '';
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchGameDictionaryInfo.pending, state => {
        state.loading = true;
      })
      .addCase(fetchGameDictionaryInfo.fulfilled, (state, action) => {
        const data = action.payload?.data ?? action.payload;
        state.loading = false;
        state.gameDictionary = data;
      })
      .addCase(fetchGameDictionaryInfo.rejected, state => {
        state.loading = false;
      })
      .addCase(getImageUploadLink.pending, state => {
        state.loadingImage = true;
      })
      .addCase(getImageUploadLink.fulfilled, (state, action) => {
        state.loadingImage = false;
        state.imageLink = action?.payload?.url ?? '';
      })
      .addCase(getImageUploadLink.rejected, state => {
        state.loadingImage = false;
      })
      .addCase(postCreateGroup.pending, state => {
        state.loading = true;
      })
      .addCase(postCreateGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.groupObj = action?.payload ?? {};
      })
      .addCase(postCreateGroup.rejected, state => {
        state.loading = false;
      });
  },
});

export const { clearGroupData } = createNewGroupSlice.actions;
export default createNewGroupSlice.reducer;
