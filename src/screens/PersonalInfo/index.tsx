import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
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
import { PROFILE_GAME_INFO } from '@constants/screens';
import AddInfo from './AddInfo';
import AddProfilePic from './AddProfilePic';
import AddBirthday from './AddBirthday';
import globalStyles from '@styles/globalStyles';
import { useGetUserDetails } from './hooks/useGetUserDetails';
import { useUpdateUserDetails } from './hooks/useUpdateUserDetails';
import { BOTTOM_TAB } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const PersonalInfo = () => {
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
  const [nicknameVal, setNickname] = useState('');
  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState(null);
  const [step, setStep] = useState(StepsUI.personalInfo);
  const [isChecked, setIsChecked] = useState(true);
  const [nickNameError, setNickNameError] = useState('');

  useEffect(() => {
    if (step === StepsUI.personalInfo) {
      getUserDetailAPI();
      clearUserStateData();
    }
  }, [data]);

  useEffect(() => {
    updateDetail({
      setName,
      setSurname,
      setNickname,
      setDOB,
      setDate,
      setMonth,
      setYear,
      setProfilePic,
      userData,
    });
    if (nicknameVal && step === StepsUI.personalInfo) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step2);
      setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
      setSubHeader('Labels.onboarding.Step_Two_Subheading');
    }
  }, [userData]);

  const handleNext = () => {
    if (nicknameVal === null || nicknameVal === '') {
      setNickNameError('InputFieldError.EMPTY_HANDLE');
    } else if (step === StepsUI.personalInfo) {
      if (
        nameVal &&
        surNameVal &&
        nicknameVal &&
        nameVal !== userData?.first_name &&
        surNameVal !== userData?.last_name &&
        nicknameVal !== userData?.handle
      ) {
        const params = {
          first_name: nameVal,
          last_name: surNameVal,
          handle: nicknameVal,
          profile_step: Steps.Step1,
        };
        updateUserDetailAPI(params);
      } else {
        setStep(StepsUI.uploadProfile);
        setStepCount(Steps.Step2);
        setHeader('Labels.onboarding.Put_A_face_To_Your_Name');
        setSubHeader('Labels.onboarding.Step_Two_Subheading');
      }
    } else if (step === StepsUI.uploadProfile && profilePic === '') {
      setModalVisible(true);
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
    if (step === StepsUI.personalInfo) {
      navigate(BOTTOM_TAB);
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

  const onChangeHandle = (val: string) => {
    setNickNameError('');
    setNickname(val);
  };

  const RenderProfileInfoSteps = () => {
    switch (step) {
      case StepsUI.personalInfo:
        return (
          <AddInfo
            nameVal={nameVal}
            surNameVal={surNameVal}
            nicknameVal={nicknameVal}
            setName={setName}
            setSurname={setSurname}
            setNickname={val => onChangeHandle(val)}
            nickNameError={nickNameError}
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
      (nameVal === '' || surNameVal === '' || nicknameVal === '')
    ) {
      return ButtonRole.default;
    } else {
      return ButtonRole.primary;
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.padding24}>
          <ProgressView step={stepCount} totalSteps={Steps.Step8} />
          <StepHeader
            heading={header}
            subHeading={subHeader}
            styles={[globalStyles.width80, styles.marginVert]}
          />

          {RenderProfileInfoSteps()}
        </View>
        {!modalVisible ? (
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
      </View>
    </CommonSafeAreaView>
  );
};
export default PersonalInfo;
