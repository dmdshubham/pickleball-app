import { ScrollView, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect } from 'react';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  GenderList,
  GenderPrefix,
  PAYWALL_OFFERINGS,
  Spacing,
  Steps,
  ToastEnumType,
} from '@constants/common';
import { checkValidField, regex } from '@utils/commonUtils';
import Header from '@components/Header';
import Button from '@components/Button';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import DropdownList from '@components/DropdownList';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import CheckBox from './PersonalDetails/checkBox';
import InputPhone from './PersonalDetails/InputPhone';
import InputBox from './PersonalDetails/InputBox';
import CopyYellow from '@assets/images/copyYellow';
import { SuffixList } from '../../../data/DummyDataList';
import { useSetTextData } from './hooks/useSetTextData';
import CountryCodePicker from '@components/CountryCodePicker';
import { Clipboard } from '@react-native-clipboard/clipboard/dist/Clipboard';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { usePaywall } from '@hooks/usePaywall';

import { includes } from 'lodash';
import CustomeDropDown from '@components/CustomeDropDown';
import { useIsFocused } from '@react-navigation/native';
import { DROP_DOWN_POSITIONS } from '@constants/enum';
const YourProfile = () => {
  const isFocused = useIsFocused();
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
  } = useSetTextData();

  const { triggerPaywall, isSubscribed } = usePaywall();

  const openPaywall = async (
    val: boolean,
    setValue: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    
    if(isSubscribed && !val){
      setValue(val)
    }else{
      triggerPaywall({offeringKey:PAYWALL_OFFERINGS.SHOW_PUBLIC})
    }
  };

  const handleEdit = () => {
    setModalVisible(true);
  };

  useEffect(() => {
    getUserDetailAPI();
  }, [isFocused]);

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
      setDoubles,
      setSingles,
      setSkinny,
      setIsLastNameShow,
      setIsCityShow,
      setIsStateShow,
      setId,
      setTimezone,
      setNameSuffix,
      setCountry,
      setPhoneNumberVal
    });
  }, [userData]);

const getCallingCode = () => {
 return  selectedCountry?.split(' ')[1]
}

const getCallingId = () => {
  const matchedCode = countryCode?.find(code => selectedCountry === code?.value);


  return matchedCode?.id;

}

  const updateUserDetails = () => {

    const params = {
      first_name: nameVal,
      last_name: surNameVal,
      phone: phoneNumberVal,
      phone_country_id: getCallingId(),
      calling_code: getCallingCode(),
      city: city,
      zip: zip,
      display_age_consent: isChecked,
      show_city_to_public: isCityShow,
      show_state_to_public: isStateShow,
      show_only_first_initial_of_last_name_to_public: isLastNameShow,
      gender: GenderPrefix[gender as keyof typeof GenderPrefix],
      name_suffix: nameSuffix,
      nickname: nicknameVal,
      email: emailVal,
      address_1: address1,
      address_2: address2,
      dob: dob,
      state: states,
      country: country,
      middle_name: middleName,
    };
    if (id) {
      params.timezone_id = Number(id);
    }
    if (doublesId) {
      params.self_skill_doubles_id = Number(doublesId);
    }
    if (singlesId) {
      params.self_skill_singles_id = Number(singlesId);
    }
    if (skinnyId) {
      params.self_skill_skinny_singles_id = Number(skinnyId);
    }
    updateUserDetailAPI(params);
    setTimeout(() => {
      goBack();
    }, Durations.Intermidiate);
  };

  const copyCode = () => {
    Clipboard.setString(userData?.uuid);
    ShowGlobalToast('Copied!', ToastEnumType.success);
  };

  const handleOnSave = () => {
    checkValidField({
      nameVal,
      surNameVal,
      setNameError,
      setSurnameError,
      city,
      zip,
      setCityError,
      setZipError,
      updateUserDetails,
      middleName,
      setMiddleNameError,
      nicknameVal,
      setNicknameError,
      address1,
      setAddress1Error,
      address2,
      setAddress2Error,
      emailVal,
      setemailError,
    });
  };

  const handleSetProfilePic = (image: string) => {
    setProfilePic(image);
  };

  const handleTimeZone = val => {
    setTimezone && setTimezone(val);
    if (val) {
      lookupTimezone?.map(item => {
        if (includes(val, item.name)) {
          setId(item.id);
        }
      });
    }
  };
  const handleDoubles = (val: string) => {
    setDoubles && setDoubles(val);
    lookUpRatings?.map(item => {
      if (item.title === val) {
        setDoublesId(item?.id);
      }
    });
  };
  const handleSingles = (val: string) => {
    setSingles && setSingles(val);
    lookUpRatings?.map(item => {
      if (item.title === val) {
        setSinglesId(item?.id);
      }
    });
  };

  const handleSkinny = (val: string) => {
    setSkinny && setSkinny(val);
    if (val) {
      lookUpRatings?.map(item => {
        if (item.title === val) {
          setSkinnyId(item?.id);
        }
      });
    }
  };
  return (
    <CommonSafeAreaView style={{ backgroundColor: Color.jetBlack }}>
      <ActivityIndicatorComponent visible={loading} />
      <Header title={'Labels.myAccount.yourProfile'} goBack={goBack} />
      <KeyboardAvoidView keyboardVerticalOffset100={Spacing.spacing100}>
        <ScrollView
          nestedScrollEnabled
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
            <Text content={'ID'} style={globalStyles.header2} />
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text content={userData?.uuid} style={styles.textStyle} />
              <TouchableOpacity onPress={copyCode}>
                <CopyYellow />
              </TouchableOpacity>
            </View>

            <InputBox
              value={emailVal ?? userData?.email ?? ''}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.email', value)
              }
              placeholder={'Placeholders.ENTER_EMAIL'}
              label={t('Labels.onboarding.email') + '*'}
              error={emailError}
            />
            <View style={globalStyles.marginBottom18} />
            <InputBox
              value={nameVal.replace(regex.removeSpaces, '')}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.firstName', value)
              }
              placeholder={'Placeholders.ENTER_FIRST_NAME'}
              label={t('Labels.onboarding.firstName') + '*'}
              error={nameError}
              maxLength={CountInt.count20}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={middleName.replace(regex.removeSpaces, '')}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.middleName', value)
              }
              placeholder={'Placeholders.ENTER_MIDDLE_NAME'}
              label={'Labels.onboarding.middleName'}
              error={middleNameError}
              maxLength={CountInt.count20}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={surNameVal.replace(regex.removeSpaces, '')}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.lastName', value)
              }
              placeholder={'Placeholders.ENTER_LAST_NAME'}
              label={t('Labels.onboarding.lastName') + '*'}
              error={surNameError}
              maxLength={CountInt.count20}
            />
            <CheckBox
              content={'Show full last name to public'}
              editProfile={true}
              isChecked={isLastNameShow}
              setIsChecked={val =>
                openPaywall(val, setIsLastNameShow, isLastNameShow)
              }
              style={{ marginLeft: Spacing.small2 }}
            />
            <View style={globalStyles.marginBottom18} />
            <Text content={'Labels.onboarding.suffix'} style={styles.label} />
            <CustomeDropDown
              data={SuffixList}
              value={nameSuffix}
              setValue={setNameSuffix}
              placeholder={t('Labels.scramble.select')}
              dropDownStyle={styles.dropDownStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.placeholderStyle}
            />

            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={nicknameVal}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.Nick_Name', value)
              }
              placeholder={'Placeholders.ENTER_NICK_NAME'}
              label={'Labels.onboarding.Nick_Name'}
              error={nicknameError}
              maxLength={CountInt.count20}
            />
            <View style={globalStyles.marginBottom18} />

            <Text
              content={'Labels.onboarding.phone'}
              style={globalStyles.header2}
            />
            <InputPhone
              selectedCountry={selectedCountry}
              setShowModal={() => setShowCountryModal(true)}
              phoneNumberVal={phoneNumberVal}
              setPhoneNumberVal={setPhoneNumberVal}
              countryCode={countryCode}
              setSelectedCountry={setSelectedCountry}
            />
            <View style={globalStyles.marginBottom18} />
            <Text
              content={t('Labels.myAccount.gender') + '*'}
              style={styles.label}
            />
            <CustomeDropDown
              data={GenderList}
              value={gender}
              setValue={setGender}
              placeholder={t('Labels.scramble.select')}
              dropDownStyle={styles.dropDownStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.placeholderStyle}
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
              setDate={setDate}
              setMonth={setMonth}
              setYear={setYear}
              isChecked={isChecked}
              setIsChecked={val => openPaywall(val, setIsChecked)}
              editProfile={true}
            />
            <View style={globalStyles.marginBottom18} />
            <Text content={'Labels.onboarding.timezone'} style={styles.label} />
            <CustomeDropDown
              data={allTimeZones}
              value={timezone}
              setValue={handleTimeZone}
              placeholder={t('Labels.scramble.select')}
              dropDownStyle={styles.dropDownStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.placeholderStyle}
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
              maxLength={CountInt.count20}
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
              maxLength={CountInt.count20}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={city}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.city', value)
              }
              placeholder={'Placeholders.ENTER_CITY'}
              label={t('Labels.onboarding.city') + '*'}
              error={cityError}
            />

            <CheckBox
              editProfile={true}
              isChecked={isCityShow}
              setIsChecked={val => openPaywall(val, setIsCityShow)}
            />
            <View style={globalStyles.marginBottom18} />

            <Text content={'Labels.onboarding.country'} style={styles.label} />
            <CustomeDropDown
              data={allCountries}
              value={country}
              setValue={setCountry}
              placeholder={t('Labels.scramble.select')}
              dropDownStyle={styles.dropDownStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.placeholderStyle}
            />

            <View style={globalStyles.marginBottom18} />
            {allStatesData ? (
              <>
                <Text
                  content={'Labels.onboarding.state'}
                  style={styles.label}
                />
                <CustomeDropDown
                  data={allStatesData}
                  value={states}
                  setValue={setStates}
                  placeholder={t('Labels.scramble.select')}
                  dropDownStyle={styles.dropDownStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                />
              </>
            ) : null}
            <View style={globalStyles.marginBottom8} />
            <CheckBox
              content={'Show state to public'}
              editProfile={true}
              isChecked={isStateShow}
              setIsChecked={val => openPaywall(val, setIsStateShow)}
            />
            <View style={globalStyles.marginBottom18} />

            <InputBox
              value={zip}
              onChangeText={value =>
                handleOnChange('Labels.onboarding.zip', value)
              }
              placeholder={'Placeholders.ENTER_ZIP'}
              label={t('Labels.onboarding.zip') + '*'}
              hasLink={true}
              error={zipError}
              maxLength={CountInt.count20}
            />
            <View style={globalStyles.marginBottom18} />

            <Text
              content={'Labels.onboarding.selfRating'}
              style={[globalStyles.header2, globalStyles.marginBottom16]}
            />
            <View style={styles.alignRowWise}>
              <View style={styles.width30}>
                <Text content={'Labels.ratings.Doubles'} style={styles.label} />
                <CustomeDropDown
                  data={allRating}
                  value={doubles}
                  setValue={handleDoubles}
                  placeholder={t('Labels.scramble.select')}
                  dropDownStyle={styles.dropDownStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                  dropdownPosition={DROP_DOWN_POSITIONS.TOP}
                  inverted={false}
                />
              </View>

              <View style={styles.width30}>
                <Text content={'Labels.ratings.Singles'} style={styles.label} />
                <CustomeDropDown
                  data={allRating}
                  value={singles}
                  setValue={handleSingles}
                  placeholder={t('Labels.scramble.select')}
                  dropDownStyle={styles.dropDownStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                  dropdownPosition={DROP_DOWN_POSITIONS.TOP}
                  inverted={false}
                />
              </View>

              <View style={styles.width30}>
                <Text content={'Labels.ratings.Skinny'} style={styles.label} />
                <CustomeDropDown
                  data={allRating}
                  value={skinny}
                  setValue={handleSkinny}
                  placeholder={t('Labels.scramble.select')}
                  dropDownStyle={styles.dropDownStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                  dropdownPosition={DROP_DOWN_POSITIONS.TOP}
                  inverted={false}
                />
              </View>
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
    </CommonSafeAreaView>
  );
};

export default YourProfile;
