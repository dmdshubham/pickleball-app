import { Durations, SliceNames, ToastEnumType } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { editPickupGameDetailsCall } from '@apis/Services/bracketApiService';
import { EditPickupGameSuccessTypes } from '../../types/common';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { ShowGlobalToast } from '@utils/toastProvider';

export const editPickupGameDetails = createAsyncThunk(
  `${SliceNames.editPickupGameDetails}/editPickupGameDetailsSlice`,
  async (
    options: {
      params: NewPickupGameDetailsTypes;
      gameId: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await editPickupGameDetailsCall(
        options?.params,
        options?.gameId,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.EDIT_PICKUP_GAME_DETAILS);
      return rejectWithValue(error);
    }
  },
);

export interface PickupGameDetailStateTypes {
  editGameResponse: EditPickupGameSuccessTypes | null;
  loading: boolean;
  error: string | undefined | null;
}

const pickupGameDetailState: PickupGameDetailStateTypes = {
  editGameResponse: null,
  loading: false,
  error: null,
};

const editPickupGameDetailsSlice = createSlice({
  name: SliceNames.editPickupGameDetails,
  initialState: pickupGameDetailState,
  reducers: {
    setPickupGameDetailData: (state, action) => {
      state.editGameResponse = action.payload;
    },
    resetEditGameDetailData: state => {
      state.editGameResponse = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(editPickupGameDetails.pending, state => {
        state.loading = true;
        state.error = null;
        state.editGameResponse = null;
      })
      .addCase(editPickupGameDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.editGameResponse = action.payload;
        ShowGlobalToast(
          state.editGameResponse.message,
          ToastEnumType.success,
          Durations.Intermidiate,
          ToastEnumType.modal,
        );
      })
      .addCase(editPickupGameDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.editGameResponse = null;
      });
  },
});
export const { resetEditGameDetailData } = editPickupGameDetailsSlice.actions;
export default editPickupGameDetailsSlice.reducer;
