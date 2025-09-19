import { SliceNames } from '@constants/common';
import { createSlice } from '@reduxjs/toolkit';

interface LocationState {
  hasPermission: boolean;
  hasLoadHomeFeed: boolean;
}

const initialState: LocationState = {
  hasPermission: false,
  hasLoadHomeFeed: false,
};

const locationServiceSlice = createSlice({
  name: SliceNames.locationService,
  initialState,
  reducers: {
    setHasPermission: (state, action: { payload: boolean; type: string }) => {
      state.hasPermission = action.payload;
    },
    setHasLoadHomeFeed: (state, action: { payload: boolean }) => {
      state.hasLoadHomeFeed = action.payload;
    },
  },
});

export const { setHasPermission, setHasLoadHomeFeed } =
  locationServiceSlice.actions;
export default locationServiceSlice.reducer;
