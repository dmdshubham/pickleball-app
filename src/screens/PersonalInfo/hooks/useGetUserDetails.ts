import { useDispatch, useSelector } from 'react-redux';
import { getUserDetail } from '../reducers/getUserDetailsSlice';
import { UpdateDetailProps } from '../types';
import { getToken } from '@utils/storageUtils';
import { AppDispatch, RootState } from '@redux/store';
import { GenderFromPrefix } from '@constants/common';

export const useGetUserDetails = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { userData, loading, error } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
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
    //setNickname, // TODO: COMMENTED BECAUSE IT GIVES ERROR IN PERSONAL INFO PAGE
    setDOB,
    setDate,
    setMonth,
    setYear,
    setProfilePic,
    //setStudentEmail, // TODO: COMMENTED BECAUSE DHAVAL SAID THAT THIS STUDENT HAS BEEN REMOVED.
    userData,
    setIsChecked,
    setGender,
    setAboutYourSelf,
  }: UpdateDetailProps) => {
    const date = userData?.dob && userData?.dob.split('-');

    setName(userData?.first_name);
    setSurname(userData?.last_name);
    //setNickname(userData?.handle); // TODO: COMMENTED BECAUSE IT GIVES ERROR IN PERSONAL INFO PAGE
    setDOB(userData?.dob);
    setProfilePic && setProfilePic(userData?.profile_image);
    setIsChecked(userData?.display_age_consent);
    //setStudentEmail && setStudentEmail(userData?.student_email); // TODO: COMMENTED BECAUSE DHAVAL SAID THAT THIS STUDENT HAS BEEN REMOVED.
    setGender &&
      setGender(
        GenderFromPrefix[userData?.gender as keyof typeof GenderFromPrefix],
      );
    setAboutYourSelf && setAboutYourSelf(userData?.bio ?? '');
    if (date?.length > 0) {
      setDate(date[2]);
      setMonth(date[1]);
      setYear(date[0]);
    }
  };

  return { userData, loading, error, getUserDetailAPI, updateDetail };
};
