import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { GameDirectoryTypeProps } from '../../types/common';
import { SliceNames } from '@constants/common';
import { GameDirectoryData } from '../../data/DummyDataList';
import {
  getGameDictionary,
  uploadGroupImage,
  createNewGroup,
  updateGroupDetails,
  getGroupDetails,
  deleteGroup,
  addFriendIntoGroup,
  removeFriendFromGroup,
} from '@apis/Services/createGroupApiService';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';
import { GroupFriendParams } from '@apis/Types';

interface CreateNewGroupState {
  gameDictionary: GameDirectoryTypeProps;
  loading: boolean;
  imageLink: string;
  groupObj: MyGroupItemProps | null;
  loadingImage: boolean;
  loadingFriends: boolean;
}

const initialState: CreateNewGroupState = {
  gameDictionary: GameDirectoryData,
  loading: false,
  imageLink: '',
  groupObj: null,
  loadingImage: false,
  loadingFriends: false,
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

export const fetchGroupDetails = createAsyncThunk(
  `${SliceNames.createNewGroup}/getGroupDetails`,
  async (groupId: string | number, { rejectWithValue }) => {
    try {
      const response = await getGroupDetails(groupId);
      return response;
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_GROUP_DETAILS);
    }
  },
);

export const addFriendToGroup = createAsyncThunk(
  `${SliceNames.createNewGroup}/addFriendToGroup`,
  async (params: GroupFriendParams, { rejectWithValue }) => {
    try {
      const response = await addFriendIntoGroup(params);
      return { response: response, params: params };
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.ADD_FRIEND_GROUP);
    }
  },
);

export const removeFriendToGroup = createAsyncThunk(
  `${SliceNames.createNewGroup}/removeFriendToGroup`,
  async (params: GroupFriendParams, { rejectWithValue }) => {
    try {
      const response = await removeFriendFromGroup(params);
      return { response: response, params: params };
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.REMOVE_FRIEND_GROUP);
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
export const updateExistingGroup = createAsyncThunk(
  `${SliceNames.createNewGroup}/updateExistingGroup`,
  async (groupParams: CreateGroupParamsProps, { rejectWithValue }) => {
    try {
      const response = await updateGroupDetails(groupParams);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_GROUP);
      return rejectWithValue(error);
    }
  },
);

export const deleteGroupAction = createAsyncThunk(
  `${SliceNames.createNewGroup}/deleteGroupAction`,
  async (groupId: string | number, { rejectWithValue }) => {
    try {
      const response = await deleteGroup(groupId);
      return response;
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_GROUP_DETAILS);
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
    setGroupData: (state, action) => {
      state.groupObj = action?.payload;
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
      })
      .addCase(fetchGroupDetails.pending, state => {
        state.loading = true;
      })
      .addCase(fetchGroupDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.groupObj = action?.payload ?? {};
      })
      .addCase(fetchGroupDetails.rejected, state => {
        state.loading = false;
      })
      .addCase(addFriendToGroup.pending, state => {
        state.loadingFriends = true;
      })
      .addCase(addFriendToGroup.fulfilled, (state, action) => {
        state.loadingFriends = false;
        state.groupObj = {
          ...state.groupObj,
          members: [
            ...(state.groupObj?.members ?? []),
            action?.payload?.params?.friend ?? {},
          ],
        };
      })
      .addCase(addFriendToGroup.rejected, state => {
        state.loadingFriends = false;
      })
      .addCase(removeFriendToGroup.pending, state => {
        state.loadingFriends = true;
      })
      .addCase(removeFriendToGroup.fulfilled, (state, action) => {
        state.loadingFriends = false;
        const filteredMembers = state.groupObj?.members?.filter(
          member => member?.uuid !== action?.payload?.params?.friend?.uuid,
        );
        state.groupObj = {
          ...state.groupObj,
          members: filteredMembers,
        };
      })
      .addCase(removeFriendToGroup.rejected, state => {
        state.loadingFriends = false;
      })
      .addCase(updateExistingGroup.pending, state => {
        state.loading = true;
      })
      .addCase(updateExistingGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.groupObj = action?.payload ?? {};
      })
      .addCase(updateExistingGroup.rejected, state => {
        state.loading = false;
      })
      .addCase(deleteGroupAction.pending, state => {
        state.loading = true;
      })
      .addCase(deleteGroupAction.fulfilled, (state, action) => {
        state.loading = false;
        state.groupObj = null;
      })
      .addCase(deleteGroupAction.rejected, state => {
        state.loading = false;
      });
  },
});

export const { clearGroupData, setGroupData } = createNewGroupSlice.actions;
export default createNewGroupSlice.reducer;
