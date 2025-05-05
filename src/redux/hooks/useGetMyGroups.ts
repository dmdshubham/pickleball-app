import {
  getMyGroups,
  setGroupsList,
  setFilteredList,
} from '@redux/reducers/myGroupsSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '@redux/store';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';

const useGetMyGroups = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { myGroupsList, loading, error, filteredList } = useSelector(
    state => state?.reducer?.myGroups,
  );

  const getMyGroupsList = async () => {
    await dispatch(getMyGroups());
  };

  const setMyGroups = (list: MyGroupItemProps[]) => {
    dispatch(setGroupsList(list));
  };

  const setFilteredGroups = (list: MyGroupItemProps[]) => {
    dispatch(setFilteredList(list));
  };

  return {
    loading,
    error,
    setMyGroups,
    getMyGroupsList,
    myGroupsList,
    filteredList,
    setFilteredGroups,
  };
};

export default useGetMyGroups;
