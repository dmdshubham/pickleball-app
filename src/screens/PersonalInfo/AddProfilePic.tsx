import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { AddProfilePicProps } from './types';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import { ResizeMode } from '@constants/common';
import { useProfilePic } from '@redux/hooks/useProfilePic';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { profilePicUtil } from '@utils/commonUtils';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const AddProfilePic = (props: AddProfilePicProps) => {
  const [imageLoading, setImageLoading] = useState(false);
  const {
    modalVisible,
    profilePic,
    setProfilePic,
    setModalVisible,
    handleEdit,
    profileViewStyle,
    profileEditStyle,
    imageStyle,
    isFromYourProfile,
    fromOnboarding,
    handleRemoveProfilePic,
  } = props;

  const HeightWidth = {
    defaultProfilePic: 216,
    smallProfilePic: 156,
    defaultEditIcon: 28,
    smallEditIcon: 22,
  };
  const handleClose = () => setModalVisible(false);
  const { loading, updateProfilePic } = useProfilePic();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  const hitUpdateProfileImageApi = async path => {
    try {
      const params = profilePicUtil(path);
      await updateProfilePic(params, fromOnboarding);
    } catch (error) {}
  };

  const removeProfilePic = () => {
    handleClose();
    handleRemoveProfilePic && handleRemoveProfilePic();
    setProfilePic('');
  };

  return (
    <View style={styles.container}>
      <ActivityIndicatorComponent visible={imageLoading || loading} />
      <View
        style={
          isFromYourProfile ? globalStyles.marginTop24 : styles.marginTop48
        }>
        <View style={[styles.profileView, profileViewStyle]}>
          {profilePic ? (
            <Image
              style={[styles.imageStyle, imageStyle]}
              resizeMode={ResizeMode.cover}
              source={{ uri: profilePic }}
              onLoadStart={() => setImageLoading(true)}
              onLoadEnd={() => setImageLoading(false)}
            />
          ) : (
            <ProfilePic
              height={
                isFromYourProfile
                  ? HeightWidth.smallProfilePic
                  : HeightWidth.defaultProfilePic
              }
              width={
                isFromYourProfile
                  ? HeightWidth.smallProfilePic
                  : HeightWidth.defaultProfilePic
              }
            />
          )}
        </View>
        <TouchableOpacity
          onPress={handleEdit}
          style={[styles.profileEdit, profileEditStyle]}>
          <ProfileEdit
            size={
              isFromYourProfile
                ? HeightWidth.smallEditIcon
                : HeightWidth.defaultEditIcon
            }
            color={theme.colors.textInActive}
          />
        </TouchableOpacity>
      </View>
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setProfilePic}
        profilePic={profilePic}
        setModalVisible={setModalVisible}
        hitUpdateProfileImageApi={hitUpdateProfileImageApi}
        canRemovePicture={true}
        removeProfile={removeProfilePic}
      />
    </View>
  );
};
export default AddProfilePic;
