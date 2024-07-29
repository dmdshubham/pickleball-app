import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StepOne from './StepOne/StepOne';
import TextWrapper from '@components/TextWrapper';
import { styles } from './styles';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages, Steps } from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import StepTwo from './StepTwo/StepTwo';
import StepThree from './StepThree/StepThree';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';

const PersonalInfo = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const navigation = useNavigation<NavigationProp>();
  const [step, setStep] = useState('uploadProfile')
  const openPGAppHandle = () => {
    //will handle in upcoming PR
  };
  const handleNext = (isEditProfile = false) =>{
    if(isEditProfile || profilePic === '') {
      setModalVisible(true);
    } else {
      navigation.navigate(STEP_THREE);
    }
  };

  const RenderProfileInfoSteps = () => {
    switch(step) {
      case 'personalInfo':
        return <StepOne/>;
      case 'uploadProfile':
        return <StepTwo
          modalVisible={modalVisible}
          profilePic={profilePic}
          setProfilePic={setProfilePic}
          setModalVisible={setModalVisible}
          handleNext={handleNext}
        />;
      default:
        return <StepThree />
    }
  }
 
  return (
    <SafeAreaView style={styles.container}>
      <ProgressView step={Steps.Step1} totalSteps={Steps.Step8} />
      <StepHeader heading={Labels.onboarding.Tell_Us_About_Yourself}/>
    {RenderProfileInfoSteps()}
      <View style={styles.btnLogin}>
        <Button
            width={Percentages.percent45}
            title={Buttons.CANCEL}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
            onPress={() => {}}
        />
        <TextWrapper style={styles.spacing16}/>
        <Button
          width={Percentages.percent45}
          color={Color.chineseBlack}
          title={Buttons.NEXT}
          onPress={handleNext}
          role={ButtonRole.primary}
        />
      </View>
    </SafeAreaView>
  );
};
export default PersonalInfo;
