import { useDispatch, useSelector } from 'react-redux';
import { UpdateProfileImageEndpointParams } from '@apis/Types';
import {
  resetProfileImageData,
  userProfilePic,
} from '@redux/reducers/profileSlice';
import { useEffect, useState } from 'react';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';
import { AppDispatch, RootState } from '@redux/store';

export const useProfilePic = () => {
  const [isFromOnboarding, setIsFromOnboarding] = useState<boolean | undefined>(
    false,
  );
  const { updateUserDetailAPI } = useUpdateUserDetails();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, profilePicData } = useSelector(
    (state: RootState) => state.reducer.profileSlice,
  );
  useEffect(() => {
    if (profilePicData) {
      if (isFromOnboarding) {
        const params = {
          profile_step: Steps.Step2,
        };
        updateUserDetailAPI(params);
      }
      dispatch(resetProfileImageData());
    }
  }, [profilePicData, isFromOnboarding]);
  const updateProfilePic = (
    params: UpdateProfileImageEndpointParams,
    fromOnboarding?: boolean,
  ) => {
    setIsFromOnboarding(fromOnboarding);
    dispatch(userProfilePic(params));
  };

  return { loading, error, profilePicData, updateProfilePic };
};
