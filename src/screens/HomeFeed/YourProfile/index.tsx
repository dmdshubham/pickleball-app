import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect } from 'react';
import {
  ButtonRole,
  Color,
  GenderList,
  GenderPrefix,
  Spacing,
  Steps,
} from '@constants/common';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { checkValidField } from '@utils/commonUtils';
import Header from '@components/Header';
import Button from '@components/Button';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { SliderValues } from '@enums/ENUM';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import DropdownList from '@components/DropdownList';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import CheckBox from './PersonalDetails/checkBox';
import InputPhone from './PersonalDetails/InputPhone';
import InputBox from './PersonalDetails/InputBox';
import CopyYellow from '@assets/images/copyYellow';
import {
  RatingRange,
  SuffixList,
  TimeZones,
} from '../../../data/DummyDataList';
import { useSetTextData } from './hooks/useSetTextData';
import CountryCodePicker from '@components/CountryCodePicker';
import { useStateAndCountry } from '@redux/hooks/useStateAndCountry';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const YourProfile = () => {
  const {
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
    CountryCodeList,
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
    state,
    setState,
    doubles,
    setDoubles,
    singles,
    setSingles,
    skinny,
    setSkinny,
    countries,
    allState,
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
  } = useSetTextData();

  const handleEdit = () => {
    setModalVisible(true);
  };

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  useEffect(() => {
    updateDetail({
      setName,
      setSurname,
      setDOB,
      setDate,
      setMonth,
      setYear,
      setProfilePic,
      userData,
      setIsChecked,
      setGender,
      setStates,
    });
  }, [userData]);

  const setPlayerProfile = userData => {
    const userPlayerProfile = {
      willing_to_travel_miles:
        userData?.willing_to_travel_miles ?? SliderValues.MIN,
      players_type: userData.players_type ?? 1,
      game_format: userData.game_format ?? 1,
    };
    if (userData.latitude && userData.longitude) {
      setSelectedLocation({
        latitude: userData.latitude,
        longitude: userData.longitude,
      });
    }
  };

  const updateUserDetails = () => {
    const params = {
      first_name: nameVal,
      middle_name: middleName,
      last_name: surNameVal,
      email: emailVal,
      name_suffix: nameSuffix,
      nickname: nicknameVal,
      // phone: phoneNumberVal, need verification
      timezone_id: Number(id),
      address_1: address1,
      address_2: address2,
      dob: dob,
      city: city,
      state: state,
      zip: zip,
      country: country,
      display_age_consent: isChecked,
      self_skill_doubles_id: Number(doublesId),
      self_skill_singles_id: Number(singlesId),
      self_skill_skinny_singles_id: Number(skinnyId),
      gender: GenderPrefix[gender as keyof typeof GenderPrefix],
    };

    updateUserDetailAPI(params);
    // setTimeout(() => {
    //   goBack();
    // }, 1000);
  };
  const handleOnSave = () => {
    checkValidField({
      nameVal,
      surNameVal,
      setNameError,
      setSurnameError,
      middleName,
      setMiddleNameError,
      nicknameVal,
      address1,
      address2,
      city,
      zip,
      setemailError,
      setNicknameError,
      setAddress1Error,
      setAddress2Error,
      setCityError,
      setZipError,
      emailVal,
      updateUserDetails,
    });
  };
  useEffect(() => {});

  const handleSetProfilePic = (image: string) => {
    setProfilePic(image);
  };

  const _handleToggleModal = () => {
    setShowCountryModal(false);
  };
  const handleTimeZone = val => {
    setTimezone && setTimezone(val);
    if (val) {
      lookupTimezone.map(item => {
        if (item.iana_tz_identifier === val) {
          setId(item.id);
        }
      });
    }
  };
  useEffect(() => {
    handleDoubles(doubles);
    handleSingles(singles);
    handleSkinny(skinny);
  }, []);
  const handleDoubles = (val: string) => {
    setDoubles && setDoubles(val);
    lookUpRatings.map(item => {
      if (item.title === val) {
        setDoublesId(item?.id);
      }
    });
  };
  const handleSingles = (val: string) => {
    setSingles && setSingles(val);
    lookUpRatings.map(item => {
      if (item.title === val) {
        setSinglesId(item?.id);
      }
    });
  };

  const handleSkinny = (val: string) => {
    setSkinny && setSkinny(val);
    if (val) {
      lookUpRatings.map(item => {
        if (item.title === val) {
          setSkinnyId(item?.id);
        }
      });
    }
  };
  return (
    <CommonSafeAreaView style={{ backgroundColor: Color.jetBlack }}>
      <ActivityIndicatorComponent visible={loading} />
      <KeyboardAvoidView keyboardVerticalOffset100={Spacing.spacing100}>
        <Header title={'Labels.myAccount.yourProfile'} goBack={goBack} />
        <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <AddProfilePic
              modalVisible={modalVisible}
              profilePic={profilePic}
              setProfilePic={handleSetProfilePic}
              setModalVisible={setModalVisible}
              handleEdit={handleEdit}
              profileViewStyle={styles.profileView}
              profileEditStyle={styles.profileEdit}
              imageStyle={styles.imageStyle}
              isFromYourProfile={true}
            />
            <Text content={'UUID'} style={globalStyles.header2} />
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text content={userData?.uuid} style={styles.textStyle} />
              <CopyYellow />
            </View>

            <InputBox
              value={emailVal === '' ? userData?.email : emailVal}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.email', value)
              }
              placeholder={'Placeholders.ENTER_EMAIL'}
              label={'Labels.onboarding.email'}
              error={emailError}
            />
            <View style={globalStyles.marginBottom18} />
            <InputBox
              value={nameVal}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.firstName', value)
              }
              placeholder={'Placeholders.ENTER_FIRST_NAME'}
              label={'Labels.onboarding.firstName'}
              error={nameError}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={middleName}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.middleName', value)
              }
              placeholder={'Placeholders.ENTER_MIDDLE_NAME'}
              label={'Labels.onboarding.middleName'}
              error={middleNameError}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={surNameVal}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.lastName', value)
              }
              placeholder={'Placeholders.ENTER_LAST_NAME'}
              label={'Labels.onboarding.lastName'}
              error={surNameError}
            />
            <CheckBox
              content={'Show full last name to public'}
              editProfile={true}
              isChecked={isLastNameShow}
              setIsChecked={setIsLastNameShow}
            />
            <View style={globalStyles.marginBottom18} />

            <DropdownList
              title="Labels.onboarding.suffix"
              dataList={SuffixList}
              firstItem={nameSuffix}
              fromEditProfile={true}
              scrollEnabled={false}
              onSelect={val => setNameSuffix && setNameSuffix(val)}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={nicknameVal}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.Nick_Name', value)
              }
              placeholder={'Placeholders.ENTER_HANDLE'}
              label={'Labels.onboarding.Nick_Name'}
              error={nicknameError}
            />
            <View style={globalStyles.marginBottom18} />

            <Text
              content={'Labels.onboarding.phone'}
              style={globalStyles.header2}
            />
            <InputPhone
              selected={selectedCountry}
              setShowModal={() => setShowCountryModal(true)}
              phoneNumberVal={phoneNumberVal}
              setPhoneNumberVal={setPhoneNumberVal}
            />

            <View style={globalStyles.marginBottom18} />

            <DropdownList
              title="Labels.myAccount.gender"
              dataList={GenderList}
              firstItem={gender}
              fromEditProfile={true}
              scrollEnabled={false}
              onSelect={val => setGender && setGender(val)}
            />
            <View style={globalStyles.marginBottom18} />

            <Text
              content={'Labels.myAccount.birthdate'}
              style={[globalStyles.header2, globalStyles.marginTop16]}
            />
            <AddBirthday
              fromYourProfile={true}
              age={age}
              setAge={setAge}
              setDOB={setDOB}
              date={date}
              month={month}
              year={year}
              isChecked={isChecked}
              setIsChecked={setIsChecked}
              editProfile={true}
            />
            <View style={globalStyles.marginBottom18} />

            <DropdownList
              title="Labels.onboarding.timezone"
              dataList={allTimeZones}
              firstItem={allTimeZones[0]}
              fromEditProfile={true}
              scrollEnabled={false}
              onSelect={val => handleTimeZone(val)}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={address1}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.address1', value)
              }
              placeholder={'Placeholders.ENTER_ADDRESS1'}
              label={'Labels.onboarding.address1'}
              error={address1Error}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={address2}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.address2', value)
              }
              placeholder={'Placeholders.ENTER_ADDRESS2'}
              label={'Labels.onboarding.address2'}
              error={address2Error}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={city}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.city', value)
              }
              placeholder={'Placeholders.ENTER_CITY'}
              label={'Labels.onboarding.city'}
              error={cityError}
            />

            <CheckBox
              editProfile={true}
              isChecked={isCityShow}
              setIsChecked={setIsCityShow}
            />
            <View style={globalStyles.marginBottom18} />

            <DropdownList
              title="Labels.onboarding.country"
              dataList={countries}
              firstItem={countries[0]}
              fromEditProfile={true}
              scrollEnabled={false}
              onSelect={val => setCountry && setCountry(val)}
            />
            <View style={globalStyles.marginBottom18} />

            <DropdownList
              title="Labels.onboarding.state"
              dataList={allState?.states}
              firstItem={state}
              fromEditProfile={true}
              scrollEnabled={false}
              onSelect={val => setState && setState(val)}
            />
            <View style={globalStyles.marginBottom8} />
            <CheckBox
              content={'Show state to public'}
              editProfile={true}
              isChecked={isStateShow}
              setIsChecked={setIsStateShow}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={zip}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.zip', value)
              }
              placeholder={'Placeholders.ENTER_ZIP'}
              label={'Labels.onboarding.zip'}
              hasLink={true}
              error={zipError}
            />
            <View style={globalStyles.marginBottom18} />

            <Text
              content={'Labels.onboarding.selfRating'}
              style={globalStyles.header2}
            />
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <DropdownList
                dataList={allRating}
                title="Labels.ratings.Doubles"
                firstItem={allRating[0]}
                fromEditProfile={true}
                ratingsView={true}
                scrollEnabled={false}
                onSelect={val => handleDoubles(val)}
              />
              <DropdownList
                dataList={allRating}
                firstItem={allRating[0]}
                title="Labels.ratings.Singles"
                fromEditProfile={true}
                scrollEnabled={false}
                ratingsView={true}
                onSelect={val => handleSingles(val)}
              />
              <DropdownList
                dataList={allRating}
                firstItem={allRating[0]}
                title="Labels.ratings.Skinny"
                fromEditProfile={true}
                ratingsView={true}
                scrollEnabled={false}
                onSelect={val => handleSkinny(val)}
              />
            </View>
            <View style={styles.marginTop24} />
          </View>
          <View style={styles.marginBottom90} />
        </ScrollView>
      </KeyboardAvoidView>
      <View style={styles.saveStyle}>
        <Button
          title={'Buttons.SAVE'}
          role={ButtonRole.primary}
          color={Color.black}
          onPress={handleOnSave}
        />
      </View>
      {showCountryModal ? (
        <CountryCodePicker
          countryData={CountryCodeList}
          selectedCountryCode={val => setSelectedCountry(val)}
          onDismiss={_handleToggleModal}
          onRequestClose={_handleToggleModal}
          isVisible={showCountryModal}
        />
      ) : null}
    </CommonSafeAreaView>
  );
};

export default YourProfile;
