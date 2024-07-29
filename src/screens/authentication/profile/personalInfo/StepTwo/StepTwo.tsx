import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Labels } from '../../../../../constants/labels';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ImagePickerModal from '../../../../../components/ImagePicker';
import { ProfileEdit, ProfilePic } from '../../../../../assets/images';
import { STEP_THREE } from '../../../../../constants/screens';
import { Steps } from '@constants/common';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';

const StepTwo = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');

  const handleBack = () => navigation.goBack();

  const handleNext = (isEditProfile = false) =>{
    if(isEditProfile || profilePic === '') {
      setModalVisible(true);
    } else {
      navigation.navigate(STEP_THREE);
    }
  };

  const handleClose = () => setModalVisible(false);

  return (
    <SafeAreaView style={styles.container}>
      <ProgressView step={Steps.Step2} totalSteps={Steps.Step8}/>

      <StepHeader styles={globalStyles.width80} heading={Labels.onboarding.Put_A_face_To_Your_Name} subHeading={Labels.onboarding.Step_Two_Subheading} />

      <View style={styles.marginTop48}>
        <View style={styles.profileView}>
          {profilePic ?
            <Image style={styles.imageStyle} resizeMode='contain' source={{ uri: profilePic }} /> :
            <ProfilePic />}
        </View>
        {profilePic && <TouchableOpacity onPress={() => handleNext(true)} style={styles.profileEdit}>
          <ProfileEdit />
        </TouchableOpacity>}
      </View>
      {!modalVisible &&
        <OnboardingFooter onBackPress={handleBack} onNextPress={handleNext} />
      }
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setProfilePic}
        profilePic={profilePic}
        setModalVisible={setModalVisible}
      />
    </SafeAreaView>
  );
};
export default StepTwo;
