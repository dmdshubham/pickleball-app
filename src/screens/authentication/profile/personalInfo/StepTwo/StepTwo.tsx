import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ImagePickerModal from '../../../../../components/ImagePicker';
import { ProfileEdit, ProfilePic } from '../../../../../assets/images';
import { styles } from '../styles';

const StepTwo = (modalVisible, profilePic, setProfilePic, setModalVisible, handleNext) => {
  const navigation = useNavigation();
  const handleBack = () => navigation.goBack();


  const handleClose = () => setModalVisible(false);

  return (
    <View>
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
      </View>
  );
};
export default StepTwo;
