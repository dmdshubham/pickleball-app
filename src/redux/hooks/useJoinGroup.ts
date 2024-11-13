import { useDispatch, useSelector } from 'react-redux';
import { joinGroup } from '@redux/reducers/joinGroupSlice';

export const useJoinGroup = () => {
  const dispatch = useDispatch();

  const { loading, error, joinGroupData, groupJoiningCode } = useSelector(
    state => state.reducer.joinGroup,
  );

  const joinGroupWithCode = (joiningCode: string) => {
    dispatch(joinGroup(joiningCode));
  };

  return { groupJoiningCode, joinGroupData, loading, error, joinGroupWithCode };
};
