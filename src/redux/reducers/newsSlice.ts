import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { homeFeedNewsApi } from '@apis/Services/homeApiService';
import { HomeFeedNewsParams } from '@apis/Types';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const homeFeedNews = createAsyncThunk(
  `${SliceNames.homeFeedNews}/fetchNews`,
  async (params: HomeFeedNewsParams, { rejectWithValue }) => {
    try {
      const response = await homeFeedNewsApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_NEWS);
      return rejectWithValue(error);
    }
  },
);

const newsSlice = createSlice({
  name: SliceNames.homeFeedNews,
  initialState: {
    newsData: null,
    loading: false,
    currentPage: Length.length1,
    onEndReached: false,
    error: null,
  },
  reducers: {
    setNewsData: (state, action) => {
      state.newsData = action.payload;
    },
    resetNewsData: state => {
      state.newsData = null;
      ((state.loading = false), (state.currentPage = Length.length1));
      state.onEndReached = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(homeFeedNews.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(homeFeedNews.fulfilled, (state, action) => {
        state.loading = false;
        if (action?.payload?.currentPage > Length.length1) {
          state.newsData = [...state?.newsData, ...action?.payload?.response];
        } else {
          state.newsData = action?.payload?.response;
        }
        state.currentPage = action?.payload?.currentPage + Length.length1;
        state.error = null;
        state.onEndReached = action?.payload?.onEndReached;
      })
      .addCase(homeFeedNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setNewsData, resetNewsData } = newsSlice.actions;
export default newsSlice.reducer;
