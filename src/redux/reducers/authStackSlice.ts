import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  token: null,
};

const authStackSlice = createSlice({
  name: 'authStack',
  initialState,
  reducers: {
    setUserToken: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = true;
      state.token = action.payload;
    },
    removeUserToken: (state) => {
      
      state.isAuthenticated = false;
      state.token = null;
    },
  },
});

export const { setUserToken, removeUserToken } = authStackSlice.actions;
export default authStackSlice.reducer;
