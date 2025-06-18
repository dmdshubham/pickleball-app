import { Durations, SliceNames, ToastEnumType } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { resendInviteAPI } from '@apis/Services/userProfileService';
import { ShowGlobalToast } from '@utils/toastProvider';

export const resendInvite = createAsyncThunk(
  `${SliceNames.resendInvite}/resendInvite`,
  async (params: string, { rejectWithValue }) => {
    try {
      const response = await resendInviteAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const resendInvitesSlice = createSlice({
  name: SliceNames.resendInvite,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearresendInviteState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(resendInvite.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resendInvite.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
        ShowGlobalToast(
          'Labels.toast.resendRequest',
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
      })
      .addCase(resendInvite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearresendInviteState } = resendInvitesSlice.actions;
export default resendInvitesSlice.reducer;
