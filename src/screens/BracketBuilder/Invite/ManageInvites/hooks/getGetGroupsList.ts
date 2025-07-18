import { useDispatch, useSelector } from 'react-redux';
import { InvitedListParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import { clearGroupList, getTierGroupList } from '../reducers/groupsListSlice';

export const getGetGroupsList = () => {
  const dispatch = useDispatch<AppDispatch>();

  const groups = useSelector(
    (state: RootState) => state.reducer.groupsListSlice,
  );

  const clearGroupsData = () => {
    dispatch(clearGroupList());
  };

  const loadGroups = (params: InvitedListParams) => {
    dispatch(getTierGroupList(params));
  };

  return {
    ...groups,
    loadGroups,
    clearGroupsData,
  };
};
