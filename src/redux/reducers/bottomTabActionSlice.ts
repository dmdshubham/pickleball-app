import { createSlice } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';

interface BottomTabStateProps {
  showSignupModal: boolean;
  showActionSheet: boolean;
}

const initialState: BottomTabStateProps = {
  showSignupModal: false,
  showActionSheet: false,
};

const BottomTabActionSlice = createSlice({
  name: SliceNames.bottomTab,
  initialState,
  reducers: {
    setShowSignupModal: (state, action) => {
      state.showSignupModal = action.payload;
    },
    setShowActionSheet: (state, action) => {
      state.showActionSheet = action.payload;
    },
  },
});

export const { setShowSignupModal, setShowActionSheet } =
  BottomTabActionSlice.actions;
export default BottomTabActionSlice.reducer;
