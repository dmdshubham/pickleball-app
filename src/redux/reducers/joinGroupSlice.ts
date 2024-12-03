import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { joinGroupApi } from '@apis/Services/groupService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const joinGroup = createAsyncThunk(
  `${SliceNames.joinGroup}/joinGroup`,
  async (joiningCode: string, { rejectWithValue }) => {
    try {
      const response = await joinGroupApi(joiningCode);
      return { response, joiningCode };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.JOIN_GROUP_BY_CODE);
      return rejectWithValue(error);
    }
  }
);

const joinGroupSlice = createSlice({
  name: SliceNames.joinGroup,
  initialState: {
    joinGroupData: null,
    groupJoiningCode: "",
    loading: false,
    error: null,
  },
  reducers: {
    setjoinGroupData: (state, action) => {
      state.joinGroupData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(joinGroup.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.joinGroupData = null;
        state.groupJoiningCode = action.meta.arg;
      })
      .addCase(joinGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.groupJoiningCode = action.payload.joiningCode;
        state.joinGroupData = action.payload.response;
      })
      .addCase(joinGroup.rejected, (state, action) => {
        state.loading = false;
        joinGroupSlice.error = action.error.message;
        state.joinGroupData = null;
      });
  },
});

export const { setjoinGroupData } = joinGroupSlice.actions;
export default joinGroupSlice.reducer;
