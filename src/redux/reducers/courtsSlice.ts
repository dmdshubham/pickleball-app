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
    toggleFavourite: (state, action) => {
      const court = state.courts.find(court => court.court_id === action.payload);
      if (court) {
        court.isFav = !court.isFav;
      }
    },
  },
});

export const { setCourts, toggleFavourite} = courtsSlice.actions;
export default courtsSlice.reducer;
