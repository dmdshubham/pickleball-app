import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { userGroup } from '@redux/reducers/getUserGroupsSlice';

export const useGetUserGroups = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, userGroupData } = useSelector(
    (state: RootState) => state.reducer.userGroup,
  );

  const getUserGroups = () => {
    dispatch(userGroup());
  };

  return { loading, error, userGroupData, getUserGroups };
};
