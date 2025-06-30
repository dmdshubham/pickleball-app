import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import ImagePicker, { ImageOrVideo } from 'react-native-image-crop-picker';
import Text from '../Text';
import Button from '../Button';
import { CrossIcon, Camera, Upload } from '../../assets/images';
import { commonStyles } from '../../styles/globalStyles';
import {
  ButtonRole,
  Height,
  Percentages,
  Spacing,
} from '../../constants/common';
import TextWrapper from '../TextWrapper';
import { createStyles } from './styles';
import { ImagePickerProps } from './Types/Types';
import { ADD_NEW_COURT } from '@constants/screens';
import { useSelector } from 'react-redux';
import { useTheme } from '@styles/theme/ThemeProvider';
import ModalView from '@components/ModalView';
import EditRemoveProfilePic from '@screens/PersonalInfo/EditRemoveProfilePic';

const HeightWidth = {
  profilePic: Spacing.spacing216,
};

const courtImage = {
  courtImageWidth: Height.height300,
  courtImageHeight: Height.height200,
};

const ImagePickerModal = ({
  modalVisible,
  handleClose,
  setProfilePic,
  profilePic,
  setModalVisible,
  setModalVisibleImgSaved,
  hitUpdateProfileImageApi,
  type,
  canRemovePicture = false,
  removeProfile = () => {},
}: ImagePickerProps) => {
  const { courtPicData } = useSelector(state => state?.reducer?.courtImage);
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  const setImagePath = (image: ImageOrVideo) => {
    image?.path && setProfilePic(image.path);
    setModalVisible(false);
    let pathToSend = image?.path || image?.sourceURL;
    hitUpdateProfileImageApi(pathToSend);
    setModalVisibleImgSaved && setModalVisibleImgSaved(true);
  };
  const handleOpenCamera = () => {
    ImagePicker.openCamera({
      width:
        type === ADD_NEW_COURT
          ? courtImage.courtImageWidth
          : HeightWidth.profilePic,
      height:
        type === ADD_NEW_COURT
          ? courtImage.courtImageHeight
          : HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: type === ADD_NEW_COURT ? false : true,
    }).then(image => {
      setImagePath(image);
    });
  };

  const handleOpenGallery = () => {
    ImagePicker.openPicker({
      width:
        type === ADD_NEW_COURT
          ? courtImage.courtImageWidth
          : HeightWidth.profilePic,
      height:
        type === ADD_NEW_COURT
          ? courtImage.courtImageHeight
          : HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: type === ADD_NEW_COURT ? false : true,
    }).then(image => {
      setImagePath(image);
    });
  };

  /** this function renders labels on imagepicker popups based on screen type
   * i.e. if Add a new court or Onboarding profile pic upload
   * since we are using this common component on the both screens
   * */
  const renderImagePickerLabels = (type: string) => {
    return type !== ADD_NEW_COURT
      ? profilePic
        ? 'Labels.onboarding.Change_Profile_Image'
        : 'Labels.onboarding.Add_Profile_Image'
      : courtPicData && courtPicData.length > 1
        ? 'Labels.addCourt.Update_Court'
        : 'Labels.addCourt.Add_Court';
  };

  return (
    <>
      {!canRemovePicture ? (
        <ModalView
          transparent={true}
          animationType="slide"
          visible={modalVisible}
          showBlurBackground>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View style={styles.uploadImages}>
                <View style={styles.width70}>
                  <Text
                    style={styles.heading}
                    content={renderImagePickerLabels(type)}
                    color={theme.colors.text}
                  />
                </View>
                <TouchableOpacity onPress={handleClose}>
                  <CrossIcon
                    color={theme.colors.textActive}
                    style={styles.paddingLeft50}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.btnLogin}>
                <Button
                  onPress={handleOpenCamera}
                  sideImageComponent={
                    <Camera
                      color={theme.colors.text}
                      style={globalStyles.marginRight12}
                    />
                  }
                  width={Percentages.percent45}
                  title={'Buttons.PHOTO'}
                  role={ButtonRole.transparentContainerYellow}
                  color={theme.colors.text}
                />
                <TextWrapper style={styles.spacing16} />
                <Button
                  onPress={handleOpenGallery}
                  sideImageComponent={
                    <Upload
                      color={theme.colors.background}
                      style={globalStyles.marginRight12}
                    />
                  }
                  width={Percentages.percent45}
                  color={theme.colors.textActive}
                  title={'Buttons.UPLOAD'}
                  role={ButtonRole.primary}
                />
              </View>
            </View>
          </View>
        </ModalView>
      ) : (
        <EditRemoveProfilePic
          modalVisible={modalVisible}
          handleClose={handleClose}
          handleOpenGallery={handleOpenGallery}
          handleOpenCamera={handleOpenCamera}
          removeProfile={removeProfile}
        />
      )}
    </>
  );
};

export default ImagePickerModal;
