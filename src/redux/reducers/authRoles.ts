import { SliceNames } from '@constants/common';
import { AuthRoles } from '@enums/ENUM';
import { createSlice } from '@reduxjs/toolkit';

interface AuthState {
  role: string | null;
}

const initialState: AuthState = {
  role: null,
};

const authRolesSlice = createSlice({
  name: SliceNames.authRoles,
  initialState,
  reducers: {
    guestUser: (state) => {
      state.role = AuthRoles.GUEST_USER;
    },
    guestWithTokenUser: (state) => {
      state.role = AuthRoles.GUEST_TOKEN_USER;
    },
    authUser: state => {
      state.role = AuthRoles.LOGGEDIN_USER;
    },
    unAuthUser: (state) => {
      state.role = AuthRoles.UNAUTH_USER;
    },
  },
});

export const { guestUser, authUser, unAuthUser, guestWithTokenUser } = authRolesSlice.actions;
export default authRolesSlice.reducer;
