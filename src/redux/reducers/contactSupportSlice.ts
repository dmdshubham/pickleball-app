import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ContactSupportAPI } from '@apis/Services/authApiService';
import { ContactSupportProps } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const contactSupportAction = createAsyncThunk(
  `${SliceNames.contactSupport}/contactSupportAction`,
  async (params: ContactSupportProps, { rejectWithValue }) => {
    try {
      const response = await ContactSupportAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CONTACT_SUPPORT);
      return rejectWithValue(error);
    }
  },
);

export interface ContactSupportState {
  contactSupportData: null | { success: boolean };
  loading: boolean;
  error: string | null | undefined;
}

const initialState: ContactSupportState = {
  contactSupportData: null,
  loading: false,
  error: null,
};

const contactSupportSlice = createSlice({
  name: SliceNames.contactSupport,
  initialState: initialState,
  reducers: {
    setData: (state, action) => {
      state.contactSupportData = action.payload;
    },

    resetData: state => {
      state.contactSupportData = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(contactSupportAction.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(contactSupportAction.fulfilled, (state, action) => {
        state.loading = false;
        state.contactSupportData = { success: true };
      })
      .addCase(contactSupportAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { resetData } = contactSupportSlice.actions;

export default contactSupportSlice.reducer;
