import { useDispatch, useSelector } from 'react-redux';
import { getUserDetail } from '../reducers/getUserDetailsSlice';

export const useGetUserDetails = () => {
  const dispatch = useDispatch();
  const { userData, loading, error } = useSelector(
    state => state.reducer.getUserDetails,
  );

  const getUserDetailAPI = () => {
    dispatch(getUserDetail());
  };

  const updateDetail = ({
    setName,
    setSurname,
    setNickname,
    setDOB,
    setDate,
    setMonth,
    setYear,
    userData,
  }) => {
    const date = userData?.dob.split('-');

    setName(userData?.first_name);
    setSurname(userData?.last_name);
    setNickname(userData?.handle);
    setDOB(userData?.dob);
    if (date?.length > 0) {
      setDate(date[0] ?? '10');
      setMonth(date[1] ?? '11');
      setYear(date[2] ?? '1992');
    }
  };

  return { userData, loading, error, getUserDetailAPI, updateDetail };
};
