import { SliceNames } from '@constants/common';
import { createSlice } from '@reduxjs/toolkit';

interface LocationState {
  hasPermission: boolean;
}

const initialState: LocationState = {
  hasPermission: false,
};

const locationServiceSlice = createSlice({
  name: SliceNames.locationService,
  initialState,
  reducers: {
    setHasPermission: (state, action: { payload: boolean; type: string }) => {
      state.hasPermission = action.payload;
    },
  },
});

export const { setHasPermission } = locationServiceSlice.actions;
export default locationServiceSlice.reducer;
