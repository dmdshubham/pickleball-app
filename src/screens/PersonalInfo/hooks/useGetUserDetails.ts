import { useDispatch, useSelector } from 'react-redux';
import { getUserDetail } from '../reducers/getUserDetailsSlice';
import { UpdateDetailProps } from '../types';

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
    setProfilePic,
    setStudentEmail,
    userData,
  }: UpdateDetailProps) => {
    const date = userData?.dob && userData?.dob.split('-');

    setName(userData?.first_name);
    setSurname(userData?.last_name);
    setNickname(userData?.handle);
    setDOB(userData?.dob);
    setProfilePic(userData?.profile_image);
    setStudentEmail && setStudentEmail(userData?.student_email);
    if (date?.length > 0) {
      setDate(date[2]);
      setMonth(date[1]);
      setYear(date[0]);
    }
  };

  return { userData, loading, error, getUserDetailAPI, updateDetail };
};
