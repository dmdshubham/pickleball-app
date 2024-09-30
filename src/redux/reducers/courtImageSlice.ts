import { UpdateCourtImageEndpointParams } from '@apis/Types';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { updateCourtImageApi } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';

export const courtPic = createAsyncThunk(
  `${SliceNames.courtImage}/courtPic`,
  async (params: UpdateCourtImageEndpointParams) => {
    const response = await updateCourtImageApi(params);
    return response;
  },
);

const courtImageSlice = createSlice({
  name: SliceNames.courtImage,
  initialState: {
    courtPicData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCourtImageData: (state, action) => {
      state.courtPicData = action.payload;
    },
    resetCourtImageData: state => {
      state.courtPicData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(courtPic.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(courtPic.fulfilled, (state, action) => {
        state.loading = false;
        courtImageSlice.caseReducers.setCourtImageData(state, action);
      })
      .addCase(courtPic.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { resetCourtImageData, setCourtImageData } = courtImageSlice.actions;

export default courtImageSlice.reducer;
