import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';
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
import { Buttons, Labels } from '@constants/labels';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';
import { PROFILE_GAME_INFO } from '@constants/screens';
import AddInfo from './AddInfo';
import AddProfilePic from './AddProfilePic';
import AddBirthday from './AddBirthday';
import globalStyles from '@styles/globalStyles';

const PersonalInfo = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [stepCount, setStepCount] = useState(Steps.Step1);
  const [header, setHeader] = useState(
    Labels.onboarding.Tell_Us_About_Yourself,
  );
  const [subHeader, setSubHeader] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');
  const [step, setStep] = useState(StepsUI.personalInfo);

  const navigation = useNavigation<NavigationProp>();

  const handleNext = () => {
    if (step === StepsUI.personalInfo) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step2);
      setHeader(Labels.onboarding.Put_A_face_To_Your_Name);
      setSubHeader(Labels.onboarding.Step_Two_Subheading);
    } else if (step === StepsUI.uploadProfile && profilePic === '') {
      setModalVisible(true);
    } else if (step === StepsUI.uploadProfile) {
      setStep(StepsUI.birthday);
      setStepCount(Steps.Step3);
      setSubHeader(Labels.onboarding.Step_Three_Subheading);
      setHeader(Labels.onboarding.Step_Three_Heading);
    } else {
      navigation.navigate(PROFILE_GAME_INFO);
    }
  };
  const handleEdit = () => {
    setModalVisible(true);
  };
  const handleBackPress = () => {
    if (step === StepsUI.birthday) {
      setStep(StepsUI.uploadProfile);
      setStepCount(Steps.Step2);
      setHeader(Labels.onboarding.Put_A_face_To_Your_Name);
      setSubHeader(Labels.onboarding.Step_Two_Subheading);
    } else if (step === StepsUI.uploadProfile) {
      setStep(StepsUI.personalInfo);
      setStepCount(Steps.Step1);
      setHeader(Labels.onboarding.Tell_Us_About_Yourself);
      setSubHeader('');
    } else {
      navigation.goBack();
    }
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
          setNickname={setNickname}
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
      return <AddBirthday />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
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
        <View
          style={styles.bottomView}>
          <Button
            width={Percentages.percent45}
            title={
              step === StepsUI.personalInfo ? Buttons.CANCEL : Buttons.BACK
            }
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
            onPress={handleBackPress}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={Buttons.NEXT}
            onPress={handleNext}
            role={ButtonRole.primary}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
};
export default PersonalInfo;
