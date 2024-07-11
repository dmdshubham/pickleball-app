import React from 'react';
import { View, Modal, TouchableOpacity } from 'react-native';
import ImagePicker, { ImageOrVideo } from 'react-native-image-crop-picker';
import Text from '../Text';
import Button from '../Button';
import CrossIcon from '../../assets/images/cross';
import Camera from '../../assets/images/camera';
import Upload from '../../assets/images/upload';
import globalStyles from '../../styles/globalStyles';
import { styles } from '../../modules/authentication/profile/personalInfo/StepTwo';
import { ButtonRole, Color, Percentages } from '../../constants/common';
import { Buttons, Onboarding } from '../../constants/labels';
import TextWrapper from '../TextWrapper';

const HeightWidth = {
  profilePic: 216
};

interface ImagePickerProps  {
    modalVisible: boolean,
    handleClose: () => void,
    setProfilePic: (image: string) => void,
    profilePic: string,
    setModalVisible: (visible: boolean) => void,
}

const ImagePickerModal = ({ modalVisible, handleClose, setProfilePic, profilePic, setModalVisible }:ImagePickerProps ) => {

  const setImagePath = (image: ImageOrVideo) => {
    setModalVisible(false);
    image?.path && setProfilePic(image.path);
  };
  const handleOpenCamera = () => {
    ImagePicker.openCamera({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true
    }).then(image => {
      setImagePath(image);
    });
  };

  const handleOpenGallery = () => {
    ImagePicker.openPicker({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true
    }).then(image => {
      setImagePath(image);
    });
  };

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
              <Text style={globalStyles.primaryText} content={profilePic ? Onboarding.Change_Profile_Image : Onboarding.Add_Profile_Image} />
            </View>
            <TouchableOpacity onPress={handleClose}>
              <CrossIcon style={styles.paddingLeft50} />
            </TouchableOpacity>
          </View>
          <View style={styles.btnLogin}>
            <Button
              onPress={handleOpenCamera}
              sideImageComponent={<Camera style={globalStyles.marginRight12} />}
              width={Percentages.percent45}
              title={Buttons.PHOTO}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
            />
            <TextWrapper style={styles.spacing16} />
            <Button
              onPress={handleOpenGallery}
              sideImageComponent={<Upload style={globalStyles.marginRight12} />}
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

export default ImagePickerModal;
