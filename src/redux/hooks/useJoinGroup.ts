import { useDispatch, useSelector } from 'react-redux';
import { joinGroup } from '@redux/reducers/joinGroupSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useJoinGroup = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, joinGroupData, groupJoiningCode } = useSelector(
    (state: RootState) => state.reducer.joinGroup,
  );

  const joinGroupWithCode = (joiningCode: string) => {
    dispatch(joinGroup(joiningCode));
  };

  return { groupJoiningCode, joinGroupData, loading, error, joinGroupWithCode };
};
