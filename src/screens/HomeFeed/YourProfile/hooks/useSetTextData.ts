import { useFetchLocation } from '@hooks/useFetchLocation';
import { useAuth } from '@redux/hooks/useAuth';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { CountryCodeListProps } from '@types/common';
import {
  defaultCountryObj,
  SuffixList,
  TimeZones,
} from '../../../../data/DummyDataList';
import { useEffect, useState } from 'react';
import { useStateAndCountry } from '@redux/hooks/useStateAndCountry';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { useLookupRatings } from './useLookupRatings';
import { useLookupTimezones } from './useLookupTimezones';
import { getTimezoneString } from '@utils/commonUtils';
import { values } from 'lodash';

export const useSetTextData = () => {
  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  useEffect(() => {
    fetchCountryCodeList();
  }, []);
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps | null>(null);

  const { userData, getUserDetailAPI, updateDetail } = useGetUserDetails();
  const { loading, updateUserDetailAPI, clearUserStateData } =
    useUpdateUserDetails();
  const { lookUpRatings, getRatings } = useLookupRatings();
  const { lookupTimezone, getTimeZones } = useLookupTimezones();

  const [location, setLocation] = useState(null);
  useFetchLocation({ setLocation });
  const { getAllCountries, getAllState } = useStateAndCountry();
  const { country: countries, state: allState } = useSelector(
    (state: RootState) => state?.reducer?.stateAndCountry,
  );
  const [countryCode, setCountryCode] = useState(null);
  const [currentTimeZone, setCurrentTimeZone] = useState<null | string>(null);
  const [allCountries, setAllcountries] = useState([]);
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [emailVal, setemail] = useState(userData?.email ?? '');
  const [emailError, setemailError] = useState('');
  const [nameVal, setName] = useState(userData?.first_name ?? '');
  const [gender, setGender] = useState<string>(userData?.gender ?? '');
  const [surNameVal, setSurname] = useState(userData?.last_name ?? '');
  const [nicknameVal, setNickname] = useState<string>(userData?.nickname ?? '');
  const [nameError, setNameError] = useState('');
  const [surNameError, setSurnameError] = useState('');
  const [nicknameError, setNicknameError] = useState('');
  const [isChecked, setIsChecked] = useState(true);
  const [phoneNumberVal, setPhoneNumberVal] = useState<string>('');
  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [allRating, setAllRating] = useState([]);
  const [allTimeZones, setAllTimeZones] = useState([]);
  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState('');
  const [address1, setAddress1] = useState<string>(userData?.address_1 ?? '');
  const [address2, setAddress2] = useState<string>(userData?.address_2 ?? '');
  const [city, setCity] = useState<string>(userData?.city ?? '');
  const [allStatesData, setAllStatesData] = useState<Array<object> | null>([]);
  const [zip, setZip] = useState<string>(userData?.zip ?? '');
  const [middleNameError, setMiddleNameError] = useState<string>('');
  const [address1Error, setAddress1Error] = useState<string>('');
  const [address2Error, setAddress2Error] = useState<string>('');
  const [cityError, setCityError] = useState<string>('');
  const [statesError, setStatesError] = useState<string>('');
  const [zipError, setZipError] = useState<string>('');
  const [phoneNumberError, setPhoneNumberError] = useState<string>('');
  const [genderError, setGenderError] = useState<string>('');
  const [birthdateError, setBirthdateError] = useState<string>('');
  const [timezoneError, setTimezoneError] = useState<string>('');
  const [countyError, setCountyError] = useState<string>('');
  const [stateError, setStateError] = useState<string>('');
  const [selfRatingError, setSelfRatingError] = useState<string>('');
  const [doubles, setDoubles] = useState<string>('');
  const [singles, setSingles] = useState<string>('');
  const [skinny, setSkinny] = useState<string>('');
  const [id, setId] = useState<string | null>(null);
  const [doublesId, setDoublesId] = useState<string | null>(null);
  const [singlesId, setSinglesId] = useState<string | null>(null);
  const [skinnyId, setSkinnyId] = useState<string | null>(null);

  const [states, setStates] = useState<string>(
    userData?.state ??
      (Array.isArray(allState?.states) && allState.states.length > 0
        ? {
            label: allState?.states[0]?.title ?? allState?.states[0],
            value: allState?.states[0]?.title ?? allState?.states[0],
          }
        : ''),
  );
  const [middleName, setMiddleName] = useState<string>(
    userData?.middle_name ?? '',
  );

  const [nameSuffix, setNameSuffix] = useState<string>(
    userData?.name_suffix ?? SuffixList[0],
  );

  const [timezone, setTimezone] = useState<string | null>(
    (
      userData?.timezone?.daylight_saving_abbreviation
        ? getTimezoneString(userData?.timezone)
        : lookupTimezone
    )
      ? lookupTimezone?.length
        ? getTimezoneString(lookupTimezone[0])
        : null
      : null,
  );
  const [country, setCountry] = useState<string>(
    userData?.country ?? countries[0],
  );
  const [isLastNameShow, setIsLastNameShow] = useState<boolean>(
    !(userData?.show_only_first_initial_of_last_name_to_public ?? true),
  );
  const [isTermAndConditionShow, setIsTermAndConditionShow] = useState<boolean>(
    userData?.send_text_alerts ?? false,
  );
  const [promotionEmail, setPromotionEmail] = useState<boolean>(
    !(userData?.unsubscribe_emarketing_pickleball ?? true),
  );
  const [partnerEmail, setPartnerEmail] = useState<boolean>(
    !(userData?.unsubscribe_emarketing_3rdParty ?? true),
  );
  const [isCityShow, setIsCityShow] = useState<boolean>(
    userData?.show_city_to_public ?? false,
  );
  const [isStateShow, setIsStateShow] = useState<boolean>(
    userData?.show_state_to_public ?? false,
  );

  useEffect(() => {
    clearUserStateData();
    getAllCountries();
    getRatings();
    getTimeZones();
    const getCurrentTimeZone = async () => {
      const timeZone = await Intl.DateTimeFormat().resolvedOptions().timeZone;
      setCurrentTimeZone(timeZone);
    };
    getCurrentTimeZone();
  }, []);

  useEffect(() => {
    lookUpRatings?.map(item => {
      if (item?.id == userData?.self_skill_doubles_id) {
        setDoubles(item?.title);
        setDoublesId(item?.id);
      }
      if (item?.id == userData?.self_skill_singles_id) {
        setSingles(item?.title);
        setSinglesId(item?.id);
      }
      if (item?.id == userData?.self_skill_skinny_singles_id) {
        setSkinny(item?.title);
        setSkinnyId(item?.id);
      }
    });
  }, [userData]);

  useEffect(() => {
    if (lookupTimezone) {
      lookupTimezone.map(timeZone => {
        if (timeZone?.iana_tz_identifier == currentTimeZone) {
          setTimezone(getTimezoneString(timeZone));
        }
      });
    }
  }, [currentTimeZone]);

  useEffect(() => {
    const setAllcountry = () => {
      const AllCountry = countries?.flatMap(
        item =>
          ({
            label: item?.title ?? item,
            value: item?.title ?? item,
          }) || [],
      );
      setAllcountries(AllCountry);
    };
    setAllcountry();
  }, [countries]);

  useEffect(() => {
    const setAllTimeZone = () => {
      const tempTimeZone = lookupTimezone?.flatMap(
        item =>
          ({
            label: getTimezoneString(item),
            value: getTimezoneString(item),
          }) || [],
      );
      setAllTimeZones(tempTimeZone);
    };

    const setAllRatings = () => {
      const ratings =
        lookUpRatings?.map(
          item => ({ label: item?.title, value: item?.title }) || '',
        ) || [];

      setAllRating(ratings);
    };

    if (lookupTimezone?.length) {
      setAllTimeZone();
    }
    if (lookUpRatings?.length) {
      setAllRatings();
    }
  }, [lookUpRatings, lookupTimezone]);

  useEffect(() => {
    getAllState({ country: country });
  }, [country]);

  useEffect(() => {
    setStates(
      allState?.states
        ? {
            label: allState?.states[0]?.title ?? allState?.states[0],
            value: allState?.states[0]?.title ?? allState?.states[0],
          }
        : '',
    );
    const setAllState = () => {
      const AllState = allState.states?.flatMap(
        item =>
          ({
            label: item?.title ?? item,
            value: item?.title ?? item,
          }) || [],
      );

      setAllStatesData(AllState);
    };
    setAllState();
  }, [allState]);
  useEffect(() => {
    if (!CountryCodeList?.length) {
      return;
    }
    const countryCodeList = [];
    let isUserCountrySet = false;
    CountryCodeList.forEach(code => {
      const label = `${code?.abbreviation_2_digit} ${code?.international_country_calling_code}`;
      const value = label;
      countryCodeList.push({
        id: Number(code?.id),
        label,
        value,
      });

      if (
        userData?.calling_code === code?.international_country_calling_code &&
        !isUserCountrySet
      ) {
        setSelectedCountry(label);
        isUserCountrySet = true;
      }
    });

    if (!isUserCountrySet) {
      const locale = Intl.DateTimeFormat().resolvedOptions().locale;
      const country = locale.split('-')[1];
      const usaCode = CountryCodeList.find(
        c => c?.abbreviation_2_digit === country,
      );
      if (usaCode) {
        const fallbackLabel = `${usaCode.abbreviation_2_digit} ${usaCode.international_country_calling_code}`;
        setSelectedCountry(fallbackLabel);
      }
    }

    setCountryCode(countryCodeList);
  }, [CountryCodeList, userData]);

  const handleOnChange = (field: string, value: string) => {
    switch (true) {
      case field === 'Labels.onboarding.email':
        setemailError('');
        setemail(value);
        break;
      case field === 'Labels.onboarding.firstName':
        setNameError('');
        setName(value);
        break;
      case field === 'Labels.onboarding.middleName':
        setMiddleNameError('');
        setMiddleName(value);
        break;
      case field === 'Labels.onboarding.lastName':
        setSurnameError('');
        setSurname(value);
        break;
      case field === 'Labels.onboarding.Nick_Name':
        setNicknameError('');
        setNickname(value);
        break;
      case field === 'Labels.onboarding.address1':
        setAddress1Error('');
        setAddress1(value);
        break;
      case field === 'Labels.onboarding.address2':
        setAddress2Error('');
        setAddress2(value);
        break;

      case field === 'Labels.onboarding.city':
        setCityError('');
        setCity(value);
        break;

      case field === 'Labels.onboarding.zip':
        setZipError('');
        setZip(value);
        break;
    }
  };

  return {
    handleOnChange,
    emailVal,
    emailError,
    nameVal,
    middleName,
    middleNameError,
    surNameVal,
    nicknameVal,
    address1,
    address2,
    city,
    zip,
    states,
    address1Error,
    address2Error,
    cityError,
    statesError,
    zipError,
    nameError,
    surNameError,
    nicknameError,
    gender,
    setGender,
    isChecked,
    setIsChecked,
    phoneNumberVal,
    setPhoneNumberVal,
    setStatesError,
    setStates,
    profilePic,
    setProfilePic,
    modalVisible,
    setModalVisible,
    location,
    userData,
    getUserDetailAPI,
    updateDetail,
    loading,
    updateUserDetailAPI,
    isLastNameShow,
    setIsLastNameShow,
    isTermAndConditionShow,
    setIsTermAndConditionShow,
    promotionEmail,
    setPromotionEmail,
    partnerEmail,
    setPartnerEmail,
    isCityShow,
    setIsCityShow,
    isStateShow,
    setIsStateShow,
    date,
    setDate,
    month,
    setMonth,
    year,
    setYear,
    age,
    setAge,
    dob,
    setDOB,
    setName,
    setSurname,
    setNickname,
    showCountryModal,
    setShowCountryModal,
    countryCode,
    selectedCountry,
    setSelectedCountry,
    setemailError,
    setNameError,
    setSurnameError,
    setNicknameError,
    setMiddleNameError,
    setAddress1Error,
    setAddress2Error,
    setCityError,
    setZipError,
    nameSuffix,
    setNameSuffix,
    timezone,
    setTimezone,
    country,
    setCountry,
    doubles,
    setDoubles,
    singles,
    setSingles,
    skinny,
    setSkinny,
    allCountries,
    allStatesData,
    lookupTimezone,
    lookUpRatings,
    allRating,
    allTimeZones,
    id,
    setId,
    doublesId,
    setDoublesId,
    singlesId,
    setSinglesId,
    skinnyId,
    setSkinnyId,
    phoneNumberError,
    setPhoneNumberError,
    genderError,
    setGenderError,
    birthdateError,
    setBirthdateError,
    timezoneError,
    setTimezoneError,
    countyError,
    setCountyError,
    stateError,
    setStateError,
    selfRatingError,
    setSelfRatingError,
  };
};
