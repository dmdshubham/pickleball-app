import { SliceNames } from '@constants/common';
import {  createSlice } from '@reduxjs/toolkit';

const initialState = {
  duprId: '',
  email: '',
  id: '',
  refreshToken: '',
  userToken: '',
  stats: {},
};

const duprSlice = createSlice({
  name: SliceNames.dupr,
  initialState,
  reducers: {
    setDuprData: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setDuprData } = duprSlice.actions;
export default duprSlice.reducer;
