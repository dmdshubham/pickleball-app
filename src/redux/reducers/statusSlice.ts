import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getUserStatusAPI,
  updateUserStatusAPI,
} from '@apis/Services/statusApiService';
import { SliceNames } from '@constants/common';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

interface StatusInitialStateProps {
  status: {
    playing_location_id: number;
    preferred_locations: null;
    status: string;
    uuid: string;
  } | null;
  loading: boolean;
  error: null;
  paddleData: object;
}

const StatusInitialStatus: StatusInitialStateProps = {
  status: null,
  loading: false,
  error: null,
  paddleData: {},
};

export const getUserStatus = createAsyncThunk(
  `${SliceNames.userStatus}/getStatus`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserStatusAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_USER_STATUS);
      return rejectWithValue(error);
    }
  },
);

export const updateUserStatus = createAsyncThunk(
  `${SliceNames.userStatus}/updateStatus`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await updateUserStatusAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_USER_STATUS);
      return rejectWithValue(error);
    }
  },
);

const statusSlice = createSlice({
  name: SliceNames.userStatus,
  initialState: StatusInitialStatus,
  reducers: {
    clearStatusState: (state) => {
      state.status = null;
    },
    setPaddleData: (state, action) => {
      state.paddleData = action.payload;
      action.payload = state.paddleData
    },
    clearPaddleData: state => {
      state.paddleData = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.status = action.payload;
      })
      .addCase(getUserStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch status';
      })
      .addCase(updateUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        statusSlice.caseReducers.setPaddleData(state, action);
      })
      .addCase(updateUserStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update status';
      });
  },
  
});

export const { clearStatusState, clearPaddleData } = statusSlice.actions;
export default statusSlice.reducer;
