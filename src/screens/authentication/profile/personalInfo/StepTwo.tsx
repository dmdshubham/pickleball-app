import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Text from '../../../../components/Text';
import {  Labels } from '../../../../constants/labels';
import { Alignment, Color, FlexDirection, Percentages, Spacing, Steps } from '../../../../constants/common';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import OnboardingFooter from '../../../../components/Footer/Onboarding';
import CustomProgressBar from '../../../../components/CustomProgressBar';
import ImagePickerModal from '../../../../components/ImagePicker';
import { PenEdit, ProfilePic } from '../../../../assets/images';

const HeightWidth = {
  profilePic: 216,
  editIcon: 40
};

const StepTwo = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  
  const handleBack = () => navigation.goBack();
  
  const handleNext = () => setModalVisible(true);

  const handleClose = () => setModalVisible(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={globalStyles.margin50}>
        <CustomProgressBar step={Steps.Step2} totalSteps={Steps.Step8}/>
      </View>
      <TextWrapper style={styles.width90}>
        <Text style={globalStyles.primaryText} content={Labels.Put_A_face_To_Your_Name}/>
      </TextWrapper>
      <TextWrapper style={styles.width90}>
        <Text style={globalStyles.subHeading} content={Labels.Step_Two_Subheading} />
      </TextWrapper>
      <View style={styles.marginTop48}>
        <View style={styles.profileView}>
          {profilePic ? 
            <Image style={styles.imageStyle} resizeMode='contain' source={{uri : profilePic}}/> :
            <ProfilePic/>}
        </View>
        {profilePic && <TouchableOpacity onPress={handleNext} style={styles.profileEdit}>
          <PenEdit />
        </TouchableOpacity> }
      </View>
      {!modalVisible &&
        <OnboardingFooter onBackPress={handleBack} onNextPress={handleNext}/>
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

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    backgroundColor: Color.black,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center
  },
  width90: {
    width: Percentages.percent90,
    marginBottom: Spacing.small2
  },
  profileView: {
    alignSelf: Alignment.center,
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white
  },
  marginTop48: {
    marginTop: Spacing.xxxLarge3
  },
  profileEdit: {
    bottom: Percentages.percent20,
    left: Percentages.percent65,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: HeightWidth.editIcon,
    height: HeightWidth.editIcon,
    borderRadius: HeightWidth.editIcon / 2
  },
  imageStyle: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic/2
  },
  centeredView: {
    flex: 1,
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
    opacity: 0.85,
    backgroundColor: Color.dimGray,
  },
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    padding: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  btnLogin: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.medium3
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  uploadImages:{
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  width70: {
    width: Percentages.percent70
  },
  paddingLeft50: {
    paddingLeft: Spacing.xxxLarge4
  }
});
