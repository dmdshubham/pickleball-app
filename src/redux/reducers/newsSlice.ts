import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { homeFeedNewsApi } from '@apis/Services/homeApiService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const homeFeedNews = createAsyncThunk(
  `${SliceNames.homeFeedNews}/fetchNews`,
  async (pageNum, { rejectWithValue }) => {
    try {
      const response = await homeFeedNewsApi(pageNum); // Pagination not implemented from pickleball side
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
    error: null,
  },
  reducers: {
    setNewsData: (state, action) => {
      state.newsData = action.payload;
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
        if (action.payload.currentPage > Length.length1) {
          let updatedNews = [
            ...state?.newsData?.results,
            ...action.payload.results,
          ];
          state.newsData = { ...action.payload, results: updatedNews };
        } else {
          state.newsData = { ...action.payload };
        }
      })
      .addCase(homeFeedNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setNewsData } = newsSlice.actions;
export default newsSlice.reducer;
