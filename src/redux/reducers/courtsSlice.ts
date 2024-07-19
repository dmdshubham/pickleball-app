import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  courts: [],
};

const courtsSlice = createSlice({
  name: 'courts',
  initialState,
  reducers: {
    setCourts: (state, action) => {
      state.courts = action.payload;
    },
  },
});

export const { setCourts } = courtsSlice.actions;
export default courtsSlice.reducer;
