import React, { useState } from 'react';
import { View, StyleSheet, Image, Modal, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

import Text from '../../../../components/Text';
import {  Buttons, Labels, Onboarding } from '../../../../constants/labels';
import { Alignment, ButtonRole, Color, FlexDirection, Percentages, Spacing, Steps } from '../../../../constants/common';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import OnboardingFooter from '../../../../components/Footer/Onboarding';
import Stepper from '../../../../components/Stepper';
import CrossIcon from '../../../../assets/images/cross';
import Button from '../../../../components/Button';
import Camera from '../../../../assets/images/camera';
import Upload from '../../../../assets/images/upload';
import PenEdit from '../../../../assets/images/penEdit';
import ProfilePic from '../../../../assets/images/profilePic';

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

  const handleOpenCamera = () => {
    ImagePicker.openCamera({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true
    }).then(image => {
      setModalVisible(false);
      image?.path && setProfilePic(image.path);
    });
  };
  const handleOpenGallery = () => {
    ImagePicker.openPicker({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true
    }).then(image => {
      setModalVisible(false);
      image?.path && setProfilePic(image.path);
    });
  };

  const ShowModal = () => {
    return (
      <Modal
        transparent={true}
        animationType="slide"
        visible={modalVisible}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.uploadImages}>
              <View style={styles.width70}>
                <Text style={globalStyles.primaryText} content={profilePic ? Onboarding.Change_Your_Profile : Onboarding.Add_Your_Profile}/>
              </View>
              <TouchableOpacity onPress={handleClose}>
                <CrossIcon style={styles.paddingLeft50}/>
              </TouchableOpacity>
            </View>
            <View style={styles.btnLogin}>
              <Button
                onPress={handleOpenCamera}
                sideImageComponent={<Camera style={globalStyles.marginRight12}/>}
                width={Percentages.percent45} title={Buttons.PHOTO}
                role={ButtonRole.transparentContainerYellow}
                color={Color.white}
              />
              <TextWrapper style={styles.spacing16}/>
              <Button
                onPress={handleOpenGallery}
                sideImageComponent={<Upload style={globalStyles.marginRight12}/>}
                width={Percentages.percent45}
                color={Color.chineseBlack}
                title={Buttons.UPLOAD}
                role={ButtonRole.primary}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={globalStyles.margin50}>
        <Stepper step={Steps.Step2} totalSteps={Steps.Step8}/>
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
      <ShowModal />
    </SafeAreaView>
  );
};
export default StepTwo;

const styles = StyleSheet.create({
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
