import { createSlice } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';

interface BottomTabStateProps {
  showSignupModal: boolean;
}

const initialState: BottomTabStateProps = {
  showSignupModal: false,
};

const BottomTabActionSlice = createSlice({
  name: SliceNames.bottomTab,
  initialState,
  reducers: {
    setShowSignupModal: (state, action) => {
      state.showSignupModal = action.payload;
    },
  },
});

export const { setShowSignupModal } = BottomTabActionSlice.actions;
export default BottomTabActionSlice.reducer;
