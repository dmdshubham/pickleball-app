import { useDispatch, useSelector } from 'react-redux';
import { getUserDetail } from '../reducers/getUserDetailsSlice';
import { UpdateDetailProps } from '../types';
import { getToken } from '@utils/storageUtils';
import { AppDispatch, RootState } from '@redux/store';
import { GenderFromPrefix } from '@constants/common';
import { getTimezoneString } from '@utils/commonUtils';
import { days, months, years } from '../../../data/DummyDataList';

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
    setNickname,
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
    setStates,
    setIsLastNameShow,
    setIsTermAndConditionShow,
    setPromotionEmail,
    setPartnerEmail,
    setIsCityShow,
    setIsStateShow,
    setId,
    setTimezone,
    setNameSuffix,
    setCountry,
    setPhoneNumberVal,
  }: UpdateDetailProps) => {
    const date = userData?.dob && userData?.dob.split('-');
    setName(userData?.first_name);
    setSurname(userData?.last_name);
    setNickname && setNickname(userData?.nickname ?? '');
    setDOB(userData?.dob);
    setProfilePic && setProfilePic(userData?.profile_image);
    setIsChecked(userData?.display_age_consent);
    setGender &&
      setGender(
        GenderFromPrefix[userData?.gender as keyof typeof GenderFromPrefix],
      );
    setAboutYourSelf && setAboutYourSelf(userData?.bio ?? '');
    if (date?.length > 0) {
      months.map(month => {
        if (date[1] == month.value) {
          setMonth(month?.value);
        }
      });
      days.map(day => {
        if (date[2] == day.value) {
          setDate(day?.value);
        }
      });
      years.map(year => {
        if (date[0] == year.value) {
          setYear(year?.value);
        }
      });
    }
    setIsLastNameShow &&
      setIsLastNameShow(
        !userData?.show_only_first_initial_of_last_name_to_public,
      );
    setIsTermAndConditionShow &&
      setIsTermAndConditionShow(userData?.send_text_alerts);

    setPromotionEmail &&
      setPromotionEmail(!userData?.unsubscribe_emarketing_pickleball);
    setPartnerEmail &&
      setPartnerEmail(!userData?.unsubscribe_emarketing_3rdParty);

    setIsCityShow && setIsCityShow(userData?.show_city_to_public);
    setIsStateShow && setIsStateShow(userData?.show_state_to_public);
    setId && setId(userData?.timezone?.id);
    setTimezone &&
      userData?.timezone &&
      setTimezone(getTimezoneString(userData?.timezone));
    setNameSuffix && setNameSuffix(userData?.name_suffix);
    setCountry && setCountry(userData?.country);
    setStates && setStates(userData?.state);
    setPhoneNumberVal && setPhoneNumberVal(userData?.phone);
  };

  return { userData, loading, error, getUserDetailAPI, updateDetail };
};
