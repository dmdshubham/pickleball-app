import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Labels } from '../../../../../constants/labels';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ImagePickerModal from '../../../../../components/ImagePicker';
import { PenEdit, ProfilePic } from '../../../../../assets/images';
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import { STEP_THREE } from '../../../../../constants/screens';
import { styles } from './styles';

const StepTwo = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');

  const handleBack = () => navigation.goBack();

  const handleNext = () => !profilePic ? setModalVisible(true) : navigation.navigate(STEP_THREE);

  const handleClose = () => setModalVisible(false);

  return (
    <SafeAreaView style={styles.container}>
      <ProgressView />

      <StepHeader heading={Labels.onboarding.Put_A_face_To_Your_Name} subHeading={Labels.onboarding.Step_Two_Subheading} />

      <View style={styles.marginTop48}>
        <View style={styles.profileView}>
          {profilePic ?
            <Image style={styles.imageStyle} resizeMode='contain' source={{ uri: profilePic }} /> :
            <ProfilePic />}
        </View>
        {profilePic && <TouchableOpacity onPress={handleNext} style={styles.profileEdit}>
          <PenEdit />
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
