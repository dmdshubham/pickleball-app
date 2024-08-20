import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { AddProfilePicProps } from './types';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import { ResizeMode } from '@constants/common';

const AddProfilePic = (props: AddProfilePicProps) => {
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
  const handleClose = () => setModalVisible(false);

  return (
    <View style={styles.container}>
      <View style={styles.marginTop48}>
        <View style={[styles.profileView, profileViewStyle]}>
          {profilePic.length > 0 ? (
            <Image
              style={[styles.imageStyle, imageStyle]}
              resizeMode={ResizeMode.contain}
              source={{ uri: profilePic }}
            />
          ) : (
            <ProfilePic
              height={isFromYourProfile ? 156 : 216}
              width={isFromYourProfile ? 156 : 216}
            />
          )}
        </View>
        <TouchableOpacity
          onPress={handleEdit}
          style={[styles.profileEdit, profileEditStyle]}>
          <ProfileEdit size={isFromYourProfile ? 22 : 28} />
        </TouchableOpacity>
      </View>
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
export default AddProfilePic;
