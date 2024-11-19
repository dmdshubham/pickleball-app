import React, { useEffect, useState } from 'react';
import { Alert, Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  Percentages,
  Steps,
  StepsUI,
} from '@constants/common';
import { Buttons, InputFieldError, Labels } from '@constants/labels';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';
import { PERSONAL_INFO, PROFILE_GAME_INFO } from '@constants/screens';
import AddInfo from './AddInfo';
import AddProfilePic from './AddProfilePic';
import AddBirthday from './AddBirthday';
import globalStyles from '@styles/globalStyles';
import { useGetUserDetails } from './hooks/useGetUserDetails';
import { useUpdateUserDetails } from './hooks/useUpdateUserDetails';
import { BOTTOM_TAB } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import EnterCode from './EnterCode';
import { formatPhoneNumber } from '@utils/commonUtils';
import CountryCodePicker from '@components/CountryCodePicker';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes';

type PersonalInfoRouteProps = RouteProp<RootStackParamList, 'PersonalInfo'>;

const PersonalInfo = () => {
  const route = useRoute<PersonalInfoRouteProps>();

  const { userData, loading, getUserDetailAPI, updateDetail } =
    useGetUserDetails();
  const { data, updateUserDetailAPI, clearUserStateData } =
    useUpdateUserDetails();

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
  const [step, setStep] = useState(StepsUI.personalInfo);
  const [isChecked, setIsChecked] = useState(true);
  const [phoneNumberError, setPhoneNumberError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+1');
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const userProps = useUserTrackingProps();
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
  }, [route]);
  useEffect(() => {
    if (step === StepsUI.personalInfo) {
      getUserDetailAPI();
      clearUserStateData();
    }
  }, [data]);

  useEffect(() => {
    if (step !== StepsUI.enterCode) {
      setOtp(['', '', '', '']);
    }
  }, [step]);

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
    if (phoneNumber && step === StepsUI.personalInfo) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step3);
      setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
      setSubHeader('Labels.onboarding.Step_Two_Subheading');
    }
  }, [userData]);

  const handleNext = () => {
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: PERSONAL_INFO,
      step: step,
    });
    if (!phoneNumber) {
      setPhoneNumberError('InputFieldError.EMPTY_PHONE_NUMBER');
    } else if (step === StepsUI.personalInfo) {
      if (
        nameVal &&
        surNameVal &&
        phoneNumber &&
        nameVal !== userData?.first_name &&
        surNameVal !== userData?.last_name
        // nicknameVal !== userData?.handle
      ) {
        const params = {
          first_name: nameVal,
          last_name: surNameVal,
          // handle: nicknameVal,
          profile_step: Steps.Step1,
        };
        updateUserDetailAPI(params);
      } else {
        setStep(StepsUI.enterCode);
        setStepCount(Steps.Step2);
        setHeader('Labels.onboarding.codeSentTo');
        setSubHeader('');
      }
    } else if (step === StepsUI.enterCode && otp.join('')) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step3);
      setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
      setSubHeader('Labels.onboarding.Step_Two_Subheading');
    } else if (step === StepsUI.uploadProfile) {
      setStep(StepsUI.birthday);
      setStepCount(Steps.Step3);
      setSubHeader('Labels.onboarding.Step_Three_Subheading');
      setHeader('Labels.onboarding.Step_Three_Heading');
    } else if (step === StepsUI.birthday) {
      const params = {
        dob: dob,
        profile_step: Steps.Step3,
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
    } else {
      goBack();
    }
  };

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
            countryCode={countryCode}
            onPressCode={() => setShowCountryModal(true)}
            isShowModal={showCountryModal}
          />
        );
      case StepsUI.enterCode:
        return (
          <EnterCode
            onPressContinue={handleNext}
            onPressback={handleBackPress}
            otp={otp}
            setOtp={setOtp}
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
      (!nameVal || !surNameVal || !phoneNumber)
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
      ? `\n${formatPhoneNumber(countryCode + phoneNumber)}`
      : '';

  return (
    <CommonSafeAreaView>
      <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.padding24}>
            <ProgressView step={stepCount} totalSteps={Steps.Step9} />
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
                color={Color.white}
                onPress={handleBackPress}
              />
              <TextWrapper style={styles.spacing16} />
              <Button
                width={Percentages.percent45}
                color={Color.chineseBlack}
                title={'Buttons.NEXT'}
                onPress={handleNext}
                role={nextButtonRole()}
              />
            </View>
          ) : null}
          {showCountryModal ? (
            <CountryCodePicker
              selectedCountryCode={val => setCountryCode(val)}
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
