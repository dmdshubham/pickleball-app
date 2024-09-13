import { homeFeedNewsApi } from '@apis/Services/homeApiService';
import { LoginEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const homeFeedNews = createAsyncThunk(
  `${SliceNames.homeFeedNews}/fetchNews`,
  async () => {
    const response = await homeFeedNewsApi();
    return response; // Adjust according to your API response structure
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
    setAuthData: (state, action) => {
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
        newsSlice.caseReducers.setAuthData(state, action);
      })
      .addCase(homeFeedNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default newsSlice.reducer;
