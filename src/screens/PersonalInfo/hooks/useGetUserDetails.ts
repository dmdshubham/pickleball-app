import { useDispatch, useSelector } from 'react-redux';
import { getUserDetail } from '../reducers/getUserDetailsSlice';
import { UpdateDetailProps } from '../types';
import { getToken } from '@utils/storageUtils';

export const useGetUserDetails = () => {
  const dispatch = useDispatch();
  const { userData, loading, error } = useSelector(
    state => state.reducer.getUserDetails,
  );

  const getUserDetailAPI = async () => {
    const token = await getToken();
    if (token) {
      dispatch(getUserDetail());
    }
  };

  const updateDetail = ({
    setName,
    setSurname,
    // setNickname, //COMMENTED BECAUSE IT GIVES ERROR IN PERSONAL INFO PAGE
    setDOB,
    setDate,
    setMonth,
    setYear,
    setProfilePic,
    setStudentEmail,
    userData,
    setIsChecked,
  }: UpdateDetailProps) => {
    const date = userData?.dob && userData?.dob.split('-');

    setName(userData?.first_name);
    setSurname(userData?.last_name);
    // setNickname(userData?.handle); //COMMENTED BECAUSE IT GIVES ERROR IN PERSONAL INFO PAGE
    setDOB(userData?.dob);
    setProfilePic(userData?.profile_image);
    setIsChecked(userData?.display_age_consent);
    setStudentEmail && setStudentEmail(userData?.student_email);
    if (date?.length > 0) {
      setDate(date[2]);
      setMonth(date[1]);
      setYear(date[0]);
    }
  };

  return { userData, loading, error, getUserDetailAPI, updateDetail };
};
