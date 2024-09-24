import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { AddProfilePicProps } from './types';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import { ResizeMode, Color } from '@constants/common';
import { useProfilePic } from '@redux/hooks/useProfilePic';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { profilePicUtil } from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';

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
  } = props;

  const HeightWidth = {
    defaultProfilePic: 216,
    smallProfilePic: 156,
    defaultEditIcon: 28,
    smallEditIcon: 22,
  };
  const handleClose = () => setModalVisible(false);
  const { loading, updateProfilePic } = useProfilePic();

  const hitUpdateProfileImageApi = async path => {
    const params = profilePicUtil(path);
    await updateProfilePic(params);
  };

  return (
    <View style={styles.container}>
      <ActivityIndicatorComponent
        size="large"
        color={Color.white}
        visible={imageLoading || loading}
      />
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
        {profilePic || isFromYourProfile ? (
          <TouchableOpacity
            onPress={handleEdit}
            style={[styles.profileEdit, profileEditStyle]}>
            <ProfileEdit
              size={
                isFromYourProfile
                  ? HeightWidth.smallEditIcon
                  : HeightWidth.defaultEditIcon
              }
            />
          </TouchableOpacity>
        ) : null}
      </View>
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setProfilePic}
        profilePic={profilePic}
        setModalVisible={setModalVisible}
        hitUpdateProfileImageApi={hitUpdateProfileImageApi}
      />
    </View>
  );
};
export default AddProfilePic;
