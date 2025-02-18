import React, { useCallback, useEffect, useState } from 'react';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { createStyles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  CountInt,
  Length,
  Percentages,
  ProfileEnum,
  Steps,
  StepsUI,
} from '@constants/common';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';
import { PERSONAL_INFO, PROFILE_GAME_INFO } from '@constants/screens';
import AddInfo from './AddInfo';
import AddProfilePic from './AddProfilePic';
import AddBirthday from './AddBirthday';
import { commonStyles } from '@styles/globalStyles';
import { useGetUserDetails } from './hooks/useGetUserDetails';
import { useUpdateUserDetails } from './hooks/useUpdateUserDetails';
import { BOTTOM_TAB } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import EnterCode from './EnterCode';
import { formatPhoneNumberWithCountryCode } from '@utils/commonUtils';
import CountryCodePicker from '@components/CountryCodePicker';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes';
import { useAuth } from '@redux/hooks/useAuth';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { CountryCodeListProps } from '../../types/common';
import { Status } from '@enums/ENUM';
import { ConfirmOtpParamsTypes, StepOneProfileParams } from './types';
import {
  countryPhoneLengthArr,
  defaultCountryObj,
} from '../../data/DummyDataList';
import { useTranslation } from 'react-i18next';
import * as Localize from 'react-native-localize';
import { useTheme } from '@styles/theme/ThemeProvider';

type PersonalInfoRouteProps = RouteProp<RootStackParamList, 'PersonalInfo'>;

const PersonalInfo = () => {
  const route = useRoute<PersonalInfoRouteProps>();
  const {
    CountryCodeList,
    fetchCountryCodeList,
    countryLoading,
    dispatch,
    postSendVerificationCode,
    postConfirmVerificationCode,
  } = useAuth();

  const { userData, getUserDetailAPI, updateDetail } = useGetUserDetails();
  const { data, updateUserDetailAPI, clearUserStateData } =
    useUpdateUserDetails();
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [stepCount, setStepCount] = useState(Steps.Step1);
  const [header, setHeader] = useState(
    'Labels.onboarding.Tell_Us_About_Yourself',
  );
  const [subHeader, setSubHeader] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState(null);
  const [step, setStep] = useState<string>(StepsUI.personalInfo);
  const [isChecked, setIsChecked] = useState(true);
  const [phoneNumberError, setPhoneNumberError] = useState<string>('');
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps>(defaultCountryObj);
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [restartTimer, setRestartTimer] = useState<boolean>(false);

  const userProps = useUserTrackingProps();

  const getCountryFromLocalize = useCallback(async () => {
    const countryShortName = Localize.getCountry();
    if (countryShortName && CountryCodeList) {
      const currentCountry = CountryCodeList?.filter(
        val => val?.abbreviation_2_digit === countryShortName,
      );
      setSelectedCountry(currentCountry[CountInt.count0]);
    }
  }, [CountryCodeList]);

  useEffect(() => {
    getCountryFromLocalize();
  }, [getCountryFromLocalize]);

  useEffect(() => {
    const navigateToStep = route?.params?.navigateToStep;
    if (navigateToStep) {
      setStepCount(navigateToStep);
      if (navigateToStep === Steps.Step3) {
        setStep(StepsUI.birthday);
      } else if (navigateToStep === Steps.Step2) {
        setStep(StepsUI.uploadProfile);
      }
    }
  }, [route?.params?.navigateToStep]);

  useEffect(() => {
    if (step === StepsUI.personalInfo) {
      getUserDetailAPI();
      clearUserStateData();
    }
    if (step === StepsUI.uploadProfile) {
      setIsLoading(false);
    }
  }, [step]);

  useEffect(() => {
    if (step !== StepsUI.enterCode) {
      setOtp(['', '', '', '', '', '']);
    }
  }, [step]);

  useEffect(() => {
    fetchCountryCodeList();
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
      setIsChecked,
      userData,
    });
    if (userData?.phone) {
      setPhoneNumber(userData?.phone);
    }
    if (userData?.phone_country_id) {
      let updatedCountry = CountryCodeList.filter(
        item => Number(item.id) === userData?.phone_country_id,
      );
      setSelectedCountry(updatedCountry[0]);
    }
    if (
      userData?.phone &&
      step === StepsUI.personalInfo &&
      !userData?.profile_image
    ) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step2);
      setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
      setSubHeader('Labels.onboarding.Step_Two_Subheading');
    }
  }, [userData]);

  const _handleOtpSend = (type: string) => {
    setIsLoading(true);
    dispatch(
      postSendVerificationCode({
        phone: phoneNumber,
        calling_code: selectedCountry?.international_country_calling_code,
      }),
    )
      .then(res => {
        if (
          res?.meta?.requestStatus === Status.FULLFILLED &&
          type === ProfileEnum.sendOtp
        ) {
          setStep(StepsUI.enterCode);
          setStepCount(Steps.Step2);
          setHeader('Labels.onboarding.codeSentTo');
          setSubHeader('');
        }
        if (
          res?.meta?.requestStatus === Status.FULLFILLED &&
          type === ProfileEnum.resendOtp
        ) {
          setRestartTimer(true);
        }
      })
      .finally(() => setIsLoading(false));
  };

  const _handleConfirmOtp = (
    apiParams: ConfirmOtpParamsTypes,
    updateProfileparams?: StepOneProfileParams,
  ) => {
    setIsLoading(true);
    dispatch(postConfirmVerificationCode(apiParams))
      .then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          updateUserDetailAPI(updateProfileparams);
          setStep(StepsUI.uploadProfile);
          setStepCount(Steps.Step3);
          setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
          setSubHeader('Labels.onboarding.Step_Two_Subheading');
        }
      })
      .finally(() => setIsLoading(false));
  };

  const handleNext = () => {
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: PERSONAL_INFO,
      step: step,
    });
    if (step === StepsUI.personalInfo) {
      if (!phoneNumber) {
        setPhoneNumberError('InputFieldError.EMPTY_PHONE_NUMBER');
      }
      if (
        nameVal &&
        surNameVal &&
        phoneNumber
        // nicknameVal !== userData?.handle
      ) {
        _handleOtpSend(ProfileEnum.sendOtp);
      }
    } else if (step === StepsUI.enterCode && otp.join('')) {
      let confirmOtpParams = {
        phone: phoneNumber,
        calling_code: selectedCountry?.international_country_calling_code,
        code: otp.join(''),
        phone_country_id: Number(selectedCountry?.id),
      };
      const userDetailsParams = {
        first_name: nameVal,
        last_name: surNameVal,
        // handle: nicknameVal,
        profile_step: Steps.Step1,
      };
      _handleConfirmOtp(confirmOtpParams, userDetailsParams);
    } else if (step === StepsUI.uploadProfile) {
      setStep(StepsUI.birthday);
      setStepCount(Steps.Step3);
      setSubHeader('Labels.onboarding.Step_Three_Subheading');
      setHeader('Labels.onboarding.Step_Three_Heading');
    } else if (step === StepsUI.birthday) {
      const params = {
        dob: dob,
        profile_step: Steps.Step3,
        display_age_consent: isChecked,
      };
      updateUserDetailAPI(params);
      navigate(PROFILE_GAME_INFO);
    }
  };

  const handleEdit = () => {
    setModalVisible(true);
  };

  const handleBackPress = () => {
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: PERSONAL_INFO,
      step: step,
    });
    if (step === StepsUI.personalInfo) {
      navigate(BOTTOM_TAB);
    } else if (step === StepsUI.enterCode) {
      setStep(StepsUI.personalInfo);
      setStepCount(Steps.Step1);
      setHeader('Labels.onboarding.Tell_Us_About_Yourself');
      setSubHeader('');
    } else if (step === StepsUI.birthday) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step2);
      setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
      setSubHeader('Labels.onboarding.Step_Two_Subheading');
    } else if (step === StepsUI.uploadProfile) {
      setStep(StepsUI.personalInfo);
      setStepCount(Steps.Step1);
      setHeader('Labels.onboarding.Tell_Us_About_Yourself');
      setSubHeader('');
      navigate(BOTTOM_TAB);
    } else {
      goBack();
    }
  };

  const getMaxNumberLength = useCallback(
    (code: string) => {
      const countryData = countryPhoneLengthArr.find(
        item => item.countryCode === code,
      );
      return countryData ? countryData.numberLength : Length.length15;
    },
    [countryPhoneLengthArr],
  );

  const maxNumberLength = getMaxNumberLength(
    selectedCountry?.international_country_calling_code,
  );

  const RenderProfileInfoSteps = () => {
    switch (step) {
      case StepsUI.personalInfo:
        return (
          <AddInfo
            nameVal={nameVal}
            surNameVal={surNameVal}
            phoneNumberVal={phoneNumber}
            setName={setName}
            setSurname={setSurname}
            setPhoneNumber={setPhoneNumber}
            phoneNumberError={phoneNumberError}
            countryCode={selectedCountry?.international_country_calling_code}
            onPressCode={() => setShowCountryModal(true)}
            isShowModal={showCountryModal}
            maxPhoneNumberLength={maxNumberLength}
          />
        );
      case StepsUI.enterCode:
        return (
          <EnterCode
            onPressContinue={handleNext}
            onPressback={handleBackPress}
            otp={otp}
            setOtp={setOtp}
            resendOtp={() => _handleOtpSend(ProfileEnum.resendOtp)}
            restartTimer={restartTimer}
          />
        );
      case StepsUI.uploadProfile:
        return (
          <AddProfilePic
            modalVisible={modalVisible}
            profilePic={profilePic}
            setProfilePic={setProfilePic}
            setModalVisible={setModalVisible}
            handleEdit={handleEdit}
            fromOnboarding={true}
          />
        );
      default:
        return (
          <AddBirthday
            age={age}
            setAge={setAge}
            setDOB={setDOB}
            date={date}
            month={month}
            year={year}
            isChecked={isChecked}
            setIsChecked={setIsChecked}
          />
        );
    }
  };

  const nextButtonRole = () => {
    if (
      step === StepsUI.personalInfo &&
      (!nameVal ||
        !surNameVal ||
        !phoneNumber ||
        phoneNumber?.length < maxNumberLength)
    ) {
      return ButtonRole.default;
    } else {
      return ButtonRole.primary;
    }
  };

  const _handleToggleModal = () => {
    setShowCountryModal(false);
  };

  const additionalText =
    step === StepsUI.enterCode
      ? `\n${formatPhoneNumberWithCountryCode(selectedCountry?.international_country_calling_code, phoneNumber)}`
      : '';

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={countryLoading || isLoading} />
      <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.padding24}>
            <ProgressView step={stepCount} totalSteps={Steps.Step7} />
            <StepHeader
              heading={header}
              additionalText={additionalText}
              subHeading={subHeader}
              styles={[globalStyles.width80, styles.marginVert]}
            />
            {RenderProfileInfoSteps()}
          </View>
          {!modalVisible && step !== StepsUI.enterCode ? (
            <View style={styles.bottomView}>
              <Button
                width={Percentages.percent45}
                title={
                  step === StepsUI.personalInfo
                    ? 'Buttons.CANCEL'
                    : 'Buttons.BACK'
                }
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
                onPress={handleBackPress}
              />
              <TextWrapper style={styles.spacing16} />
              <Button
                width={Percentages.percent45}
                color={theme.colors.textActive}
                title={'Buttons.NEXT'}
                onPress={handleNext}
                role={nextButtonRole()}
              />
            </View>
          ) : null}
          {showCountryModal ? (
            <CountryCodePicker
              countryData={CountryCodeList}
              selectedCountryCode={val => setSelectedCountry(val)}
              onDismiss={_handleToggleModal}
              onRequestClose={_handleToggleModal}
              isVisible={showCountryModal}
            />
          ) : null}
        </View>
      </TouchableWithoutFeedback>
    </CommonSafeAreaView>
  );
};
export default PersonalInfo;
