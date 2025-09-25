import { useEffect } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Clipboard } from '@react-native-clipboard/clipboard/dist/Clipboard';
import { useIsFocused } from '@react-navigation/native';
import { t } from 'i18next';

import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import Button from '@components/Button';
import CheckBox from './PersonalDetails/checkBox';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import CustomeDropDown from '@components/CustomeDropDown';
import Header from '@components/Header';
import InputBox from './PersonalDetails/InputBox';
import InputPhone from './PersonalDetails/InputPhone';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import Text from '@components/Text';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

import { useSetTextData } from './hooks/useSetTextData';
import { useTheme } from '@styles/theme/ThemeProvider';

import { checkValidField, regex } from '@utils/commonUtils';
import { goBack } from '@utils/navUtils';
import { getCustomizeTxt, ShowGlobalToast } from '@utils/toastProvider';

import {
  Alignment,
  ButtonRole,
  Color,
  CountInt,
  Durations,
  GenderList,
  GenderPrefix,
  Percentages,
  Spacing,
  ToastEnumType,
} from '@constants/common';
import { DROP_DOWN_POSITIONS } from '@constants/enum';
import { Labels } from '@constants/labels';

import { SuffixList } from '../../../data/DummyDataList';

import { createStyles } from './styles';
import { commonStyles } from '@styles/globalStyles';

import CopyYellow from '@assets/images/copyYellow';
import InfoCircle from '@assets/images/info-circle';

import { includes, isObject } from 'lodash';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { countryCodeList } from '@apis/Services/authApiService';
import DynamicRadioButton from '@components/RadioButton';
import { isiOS } from '@constants/platform';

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
    setStates,
    profilePic,
    setProfilePic,
    modalVisible,
    setModalVisible,
    userData,
    getUserDetailAPI,
    updateDetail,
    loading,
    updateUserDetailAPI,
    isLastNameShow,
    setIsLastNameShow,
    isTermAndConditionShow,
    isTermAndConditionShow2,
    setIsTermAndConditionShow,
    setIsTermAndConditionShow2,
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
    selectedCountry,
    setSelectedCountry,
    setemailError,
    setNameError,
    setSurnameError,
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
    setAddress1Error,
  } = useSetTextData();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const insets = useSafeAreaInsets();

  const openPaywall = async (
    val: boolean,
    setValue: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    setValue(val);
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
      setIsTermAndConditionShow,
      setIsTermAndConditionShow2,
      setPromotionEmail,
      setPartnerEmail,
      setIsCityShow,
      setIsStateShow,
      setId,
      setTimezone,
      setNameSuffix,
      setCountry,
      setPhoneNumberVal,
    });
  }, [userData]);

  const getCallingCode = () => {
    return selectedCountry?.international_country_calling_code;
  };

  const getCallingId = () => {
    return Number(selectedCountry?.id);
  };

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
      show_only_first_initial_of_last_name_to_public: !isLastNameShow,
      send_text_alerts: isTermAndConditionShow,
      unsubscribe_emarketing_pickleball_sms: isTermAndConditionShow2,
      unsubscribe_emarketing_pickleball: !promotionEmail,
      unsubscribe_emarketing_3rdParty: !partnerEmail,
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
    ShowGlobalToast('Alert.copiedToClipboard', ToastEnumType.success);
  };

  const handleOnSave = () => {
    checkValidField({
      emailVal: emailVal,
      setEmailError: setemailError,
      firstNameVal: nameVal,
      setFirstNameError: setNameError,
      lastNameVal: surNameVal,
      setLastNameError: setSurnameError,
      phoneVal: phoneNumberVal,
      setPhoneError: setPhoneNumberError,
      genderVal: gender,
      setGenderError: setGenderError,
      birthdateVal: `${date} + ${month} + ${year}`,
      setBirthdateError: setBirthdateError,
      timezoneVal: timezone ?? '',
      setTimezoneError: setTimezoneError,
      countyVal: country,
      setCountyError: setCountyError,
      stateVal: states,
      setStateError: setStateError,
      zipVal: zip,
      setZipError: setZipError,
      selfRatingVal: `${doubles} + ${singles} + ${skinny}`,
      setselfRatingError: setSelfRatingError,
      updateUserDetails,
      address1: address1,
      setAddress1Error: setAddress1Error,
      age: age,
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

  const handleRemoveProfilePic = () => {
    const params = {
      profile_image: '',
    };
    updateUserDetailAPI(params);
  };
  console.log('countrycode', countryCodeList);

  return (
    <CommonSafeAreaView disableBottomPadding={true}>
      <ActivityIndicatorComponent visible={loading} />
      <Header
        title={t('Buttons.BACK')}
        goBack={goBack}
        onPressOtherElement={goBack}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        enableTitleClick
      />
      <View style={globalStyles.backgroundColorJetBlack}>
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
                handleRemoveProfilePic={handleRemoveProfilePic}
              />
              <Text content={'ID'} style={globalStyles.header2} />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text content={userData?.uuid} style={styles.textStyle} />
                <TouchableOpacity onPress={copyCode}>
                  <CopyYellow color={theme.colors.primary} />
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
                value={nameVal?.replace(regex.removeSpaces, '')}
                onChangeText={value =>
                  handleOnChange('Labels.onboarding.firstName', value)
                }
                placeholder={'Placeholders.ENTER_FIRST_NAME'}
                label={t('Labels.onboarding.firstName') + '*'}
                error={nameError}
                maxLength={CountInt.count25}
              />
              <View style={globalStyles.marginBottom18} />

              <InputBox
                value={middleName?.replace(regex.removeSpaces, '')}
                onChangeText={value =>
                  handleOnChange('Labels.onboarding.middleName', value)
                }
                placeholder={'Placeholders.ENTER_MIDDLE_NAME'}
                label={'Labels.onboarding.middleName'}
                error={middleNameError}
                maxLength={CountInt.count25}
              />
              <View style={globalStyles.marginBottom18} />

              <InputBox
                value={surNameVal?.replace(regex.removeSpaces, '')}
                onChangeText={value =>
                  handleOnChange('Labels.onboarding.lastName', value)
                }
                placeholder={'Placeholders.ENTER_LAST_NAME'}
                label={t('Labels.onboarding.lastName') + '*'}
                error={surNameError}
                maxLength={CountInt.count25}
              />
              <CheckBox
                content={'Labels.onboarding.showFullLastNameToPublic'}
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
                maxLength={CountInt.count50}
              />
              <View style={globalStyles.marginBottom18} />

              <Text
                content={t('Labels.onboarding.phone') + '*'}
                style={globalStyles.header2}
              />
              <InputPhone
                selectedCountry={selectedCountry}
                phoneNumberVal={phoneNumberVal}
                setPhoneNumberVal={phone => {
                  setPhoneNumberError('');
                  setPhoneNumberVal(phone);
                }}
                setSelectedCountry={setSelectedCountry}
                error={phoneNumberError}
              />
              <View
                style={{
                  width: Percentages.percent98,
                  alignSelf: Alignment.center,
                }}>
                <CheckBox
                  content={'Labels.common.receiveImportantEvent'}
                  subContent={getCustomizeTxt(
                    Labels.common.termsAndCondition,
                    styles.subTermsTxt,
                    styles.linkTxt,
                  )}
                  editProfile={true}
                  isChecked={isTermAndConditionShow}
                  setIsChecked={val =>
                    openPaywall(
                      val,
                      setIsTermAndConditionShow,
                      isTermAndConditionShow,
                    )
                  }
                  checkboxStyle={styles.checkboxStyle}
                />
                <View style={globalStyles.marginBottom16} />
                <CheckBox
                  content={'Labels.common.receiveMarketing'}
                  subContent={getCustomizeTxt(
                    Labels.common.termsAndCondition2,
                    styles.subTermsTxt,
                    styles.linkTxt,
                  )}
                  editProfile={true}
                  isChecked={isTermAndConditionShow2}
                  setIsChecked={val =>
                    openPaywall(
                      val,
                      setIsTermAndConditionShow2,
                      isTermAndConditionShow2,
                    )
                  }
                  checkboxStyle={styles.checkboxStyle}
                />
              </View>
              <View style={globalStyles.marginBottom18} />
              <Text
                content={t('Labels.myAccount.gender') + '*'}
                style={styles.label}
              />
              <CustomeDropDown
                data={GenderList}
                value={gender}
                setValue={setGender}
                setValue={gender => {
                  setGenderError('');
                  setGender(gender);
                }}
                placeholder={t('Labels.scramble.select')}
                dropDownStyle={styles.dropDownStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
                error={genderError}
              />
              <View style={globalStyles.marginBottom18} />

              <Text
                content={t('Labels.myAccount.birthdate') + '*'}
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
                setDate={date => {
                  setBirthdateError('');
                  setDate(date);
                }}
                setMonth={month => {
                  setBirthdateError('');
                  setMonth(month);
                }}
                setYear={year => {
                  setBirthdateError('');
                  setYear(year);
                }}
                isChecked={isChecked}
                setIsChecked={val => openPaywall(val, setIsChecked)}
                editProfile={true}
                setBirthdateError={setBirthdateError}
                error={birthdateError}
              />
              <View style={globalStyles.marginBottom18} />
              <Text
                content={t('Labels.onboarding.timezone') + '*'}
                style={styles.label}
              />
              <CustomeDropDown
                data={allTimeZones}
                value={timezone}
                setValue={val => {
                  setTimezoneError('');
                  handleTimeZone(val);
                }}
                placeholder={t('Labels.scramble.select')}
                dropDownStyle={styles.dropDownStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
                error={timezoneError}
              />
              <View style={globalStyles.marginBottom18} />

              <InputBox
                value={address1}
                onChangeText={value => {
                  handleOnChange(
                    'Labels.onboarding.address1',
                    value.split(',')[0],
                  );
                }}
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
                maxLength={CountInt.count25}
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
                content={'Labels.onboarding.showCityToPublic'}
                editProfile={true}
                isChecked={isCityShow}
                setIsChecked={val => openPaywall(val, setIsCityShow)}
              />
              <View style={globalStyles.marginBottom18} />

              <Text
                content={t('Labels.onboarding.country') + '*'}
                style={styles.label}
              />
              <CustomeDropDown
                data={allCountries}
                value={country}
                setValue={val => {
                  setCountyError('');
                  setCountry(`${val}`);
                }}
                placeholder={t('Labels.scramble.select')}
                dropDownStyle={styles.dropDownStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
                error={countyError}
              />

              <View style={globalStyles.marginBottom18} />
              {allStatesData ? (
                <>
                  <Text
                    content={
                      country?.toLowerCase() === 'canada'
                        ? t('Labels.onboarding.province') + '*'
                        : t('Labels.onboarding.state') + '*'
                    }
                    style={styles.label}
                  />
                  <CustomeDropDown
                    data={allStatesData}
                    value={states}
                    setValue={val => {
                      setStateError('');
                      setStates(val);
                    }}
                    placeholder={t('Labels.scramble.select')}
                    dropDownStyle={styles.dropDownStyle}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    error={stateError}
                  />
                </>
              ) : null}
              <View style={globalStyles.marginBottom8} />
              <CheckBox
                content={'Labels.onboarding.showStateToPublic'}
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
                label={
                  country?.toLowerCase() === 'canada'
                    ? t('Labels.onboarding.postal') + '*'
                    : t('Labels.onboarding.zip') + '*'
                }
                hasLink={true}
                error={zipError}
                maxLength={CountInt.count20}
              />
              <View style={globalStyles.marginBottom18} />

              <Text
                content={t('Labels.onboarding.selfRating') + '*'}
                style={[globalStyles.header2, globalStyles.marginBottom16]}
              />
              <View style={styles.alignRowWise}>
                <View style={styles.width30}>
                  <Text
                    content={'Labels.ratings.Doubles'}
                    style={styles.label}
                  />
                  <CustomeDropDown
                    data={allRating}
                    value={doubles}
                    setValue={val => {
                      setSelfRatingError('');
                      handleDoubles(`${val}`);
                    }}
                    placeholder={t('Labels.scramble.select')}
                    dropDownStyle={styles.dropDownStyle}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    dropdownPosition={DROP_DOWN_POSITIONS.TOP}
                    inverted={false}
                    containerStyle={styles.marginBottom40}
                  />
                </View>

                <View style={styles.width30}>
                  <Text
                    content={'Labels.ratings.Singles'}
                    style={styles.label}
                  />
                  <CustomeDropDown
                    data={allRating}
                    value={singles}
                    setValue={val => {
                      setSelfRatingError('');
                      handleSingles(`${val}`);
                    }}
                    placeholder={t('Labels.scramble.select')}
                    dropDownStyle={styles.dropDownStyle}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    dropdownPosition={DROP_DOWN_POSITIONS.TOP}
                    inverted={false}
                    containerStyle={styles.marginBottom40}
                  />
                </View>

                <View style={styles.width30}>
                  <Text
                    content={'Labels.ratings.Skinny'}
                    style={styles.label}
                  />
                  <CustomeDropDown
                    data={allRating}
                    value={skinny}
                    setValue={val => {
                      setSelfRatingError('');
                      handleSkinny(`${val}`);
                    }}
                    placeholder={t('Labels.scramble.select')}
                    dropDownStyle={styles.dropDownStyle}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    dropdownPosition={DROP_DOWN_POSITIONS.TOP}
                    inverted={false}
                    containerStyle={styles.marginBottom40}
                  />
                </View>
              </View>
              {selfRatingError && (
                <View style={[styles.errorViewStyle, styles.marginTop16]}>
                  <InfoCircle />
                  <Text content={t(selfRatingError)} style={styles.errorText} />
                </View>
              )}
              <View style={styles.marginTop24} />
              <Text
                content={t('Labels.myAccount.communicationPreferences')}
                style={[styles.textAlertStyle, globalStyles.marginBottom18]}
              />
              <Text
                content={'Labels.myAccount.promotionEmail'}
                style={styles.toggleTxt}
              />
              <DynamicRadioButton
                isRow={true}
                fromEditProfile={true}
                data={[
                  {
                    id: 'no',
                    label: 'No',
                    isSelected: false,
                    description: '',
                  },
                  {
                    id: 'yes',
                    label: 'Yes',
                    isSelected: false,
                    description: '',
                  },
                ]}
                selected={{ type: promotionEmail ? 'yes' : 'no' }}
                onSelectionChange={item =>
                  item.id === 'yes'
                    ? setPromotionEmail(true)
                    : setPromotionEmail(false)
                }
                style={styles.skillContainer}
                activeIconColor={theme.colors.primary}
              />

              <View style={styles.toggleContainer}>
                <Text
                  content={'Labels.myAccount.partnerEmail'}
                  style={styles.toggleTxt}
                />
                <DynamicRadioButton
                  isRow={true}
                  fromEditProfile={true}
                  data={[
                    {
                      id: 'no',
                      label: 'No',
                      isSelected: false,
                      description: '',
                    },
                    {
                      id: 'yes',
                      label: 'Yes',
                      isSelected: false,
                      description: '',
                    },
                  ]}
                  selected={{ type: partnerEmail ? 'yes' : 'no' }}
                  onSelectionChange={item =>
                    item.id === 'yes'
                      ? setPartnerEmail(true)
                      : setPartnerEmail(false)
                  }
                  style={styles.skillContainer}
                  activeIconColor={theme.colors.primary}
                />
              </View>
              <View style={styles.marginTop24} />
            </View>
            <View style={styles.marginBottom90} />
          </ScrollView>
        </KeyboardAvoidView>

        <View
          style={[
            styles.bottomView,
            {
              bottom: isiOS ? insets.bottom : insets.bottom + Spacing.small3,
            },
          ]}>
          <View style={styles.saveStyle}>
            <Button
              title={'Buttons.SAVE'}
              role={ButtonRole.primary}
              color={Color.black}
              onPress={handleOnSave}
            />
          </View>
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default YourProfile;
