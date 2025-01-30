import { SliceNames, ToastEnumType } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deletePickupGameCall } from '@apis/Services/bracketApiService';
import { DeletePickupGameSuccessTypes } from '../../types/common';
import { ShowGlobalToast } from '@utils/toastProvider';

export const deletePickupGame = createAsyncThunk(
  `${SliceNames.deletePickupGame}/deletePickupGameSlice`,
  async (
    options: {
      gameId: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await deletePickupGameCall(options?.gameId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_PICKUP_GAME);
      return rejectWithValue(error);
    }
  },
);

export interface PickupGameDetailStateTypes {
  deleteGameResponse: DeletePickupGameSuccessTypes | null;
  loading: boolean;
  error: string | undefined | null;
}

const pickupGameDetailState: PickupGameDetailStateTypes = {
  deleteGameResponse: null,
  loading: false,
  error: null,
};

const deletePickupGameSlice = createSlice({
  name: SliceNames.deletePickupGame,
  initialState: pickupGameDetailState,
  reducers: {
    setPickupGameDetailData: (state, action) => {
      state.deleteGameResponse = action.payload;
    },
    resetDeleteGameAction: state => {
      state.deleteGameResponse = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deletePickupGame.pending, state => {
        state.loading = true;
        state.error = null;
        state.deleteGameResponse = null;
      })
      .addCase(deletePickupGame.fulfilled, (state, action) => {
        state.loading = false;
        state.deleteGameResponse = action.payload;
        ShowGlobalToast(
          state.deleteGameResponse.message,
          ToastEnumType.success,
        );
      })
      .addCase(deletePickupGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.deleteGameResponse = null;
      });
  },
});
export const { resetDeleteGameAction } = deletePickupGameSlice.actions;
export default deletePickupGameSlice.reducer;
