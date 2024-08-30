import { useDispatch, useSelector } from 'react-redux';
import { UpdateProfileImageEndpointParams } from '@apis/Types';
import { userProfilePic } from '@redux/reducers/profileSlice';

export const useProfilePic = () => {
  const dispatch = useDispatch();
  const { loading, error, profilePicData } = useSelector(
    state => state.reducer.profileSlice,
  );  

  const updateProfilePic = (params: UpdateProfileImageEndpointParams) => {
    dispatch(userProfilePic(params));
  };

  return { loading, error, profilePicData, updateProfilePic };
};
