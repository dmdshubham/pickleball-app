import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { friendsLookingToPlayApi } from '@apis/Services/friendsPlayService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { validateFriendsGameData } from '../../models/friendsGameModel';
import { FriendsApiParam } from '@apis/Types';

export const friendsLookingToPlay = createAsyncThunk(
  `${SliceNames.friendsPlay}/friendsPlay`,
  async (param: FriendsApiParam, { rejectWithValue }) => {
    try {
      const response = await friendsLookingToPlayApi(param);
      const modifiedRes = validateFriendsGameData(response);
      return { modifiedRes, pageNum: param.page };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.FRIENDS_LOOKING_TO_PLAY);
      return rejectWithValue(error);
    }
  },
);

const friendsPlaySlice = createSlice({
  name: SliceNames.friendsPlay,
  initialState: {
    friendsLookingToPlayData: null,
    loading: false,
    error: null,
    pageNum: 1
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(friendsLookingToPlay.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(friendsLookingToPlay.fulfilled, (state, action) => {
        state.loading = false;
        state.pageNum = action.payload.pageNum;
        if(action.payload.pageNum > Length.length1 ){
          let updatedData = [... state?.friendsLookingToPlayData?.data, ...action.payload.modifiedRes.data]
          state.friendsLookingToPlayData = {...state.friendsLookingToPlayData, data: updatedData} 
        }
        else{
          let updatedData = [...action.payload.modifiedRes.data];
          state.friendsLookingToPlayData = {...state.friendsLookingToPlayData, data: updatedData} 
        }
      })
      .addCase(friendsLookingToPlay.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.friendsLookingToPlayData = null;
      });
  },
});

export default friendsPlaySlice.reducer;
