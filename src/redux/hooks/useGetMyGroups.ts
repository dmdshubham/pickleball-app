import { getMyGroups, setGroupsList } from '@redux/reducers/myGroupsSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '@redux/store';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';

const useGetMyGroups = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { myGroupsList, loading, error } = useSelector(
    state => state?.reducer?.myGroups,
  );

  const getMyGroupsList = async () => {
    await dispatch(getMyGroups());
  };

  const setMyGroups = (list: MyGroupItemProps[]) => {
    dispatch(setGroupsList(list));
  };

  return {
    loading,
    error,
    setMyGroups,
    getMyGroupsList,
    myGroupsList,
  };
};

export default useGetMyGroups;
