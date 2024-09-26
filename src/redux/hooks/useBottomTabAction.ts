import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

export const useBottomTabActions = () => {
  const { showSignupModal } = useSelector(
    (state: RootState) => state.reducer.bottomTabActions,
  );

  return { showSignupModal };
};
