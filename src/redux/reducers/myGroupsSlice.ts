import { getMyGroupsApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { MyGroupsState } from '@types/common';
import { groupDataFactory } from '../../models/tournamentModel';

export const getMyGroups = createAsyncThunk(
  `${SliceNames.myGroups}/getMyGroups`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMyGroupsApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GROUPS);
      return rejectWithValue(error);
    }
  },
);

const initialState: MyGroupsState = {
  myGroupsList: [],
  filteredList: [],
  loading: false,
  error: null,
};

const myGroupsSlice = createSlice({
  name: SliceNames.myGroups,
  initialState: initialState,
  reducers: {
    setGroupsList: (state, action) => {
      state.myGroupsList = action.payload;
    },
    setFilteredList: (state, action) => {
      state.filteredList = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getMyGroups.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyGroups.fulfilled, (state, action) => {
        state.loading = false;
        state.myGroupsList = Array.isArray(action?.payload)
          ? groupDataFactory(action.payload)
          : [];
        state.filteredList = Array.isArray(action?.payload)
          ? groupDataFactory(action.payload)
          : [];
      })
      .addCase(getMyGroups.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload || null;
      });
  },
});

export const { setGroupsList, setFilteredList } = myGroupsSlice.actions;
export default myGroupsSlice.reducer;
