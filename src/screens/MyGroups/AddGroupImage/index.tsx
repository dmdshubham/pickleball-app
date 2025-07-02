import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ProfileEdit } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import { ResizeMode, Spacing } from '@constants/common';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';
import { AddProfilePicProps } from '@screens/PersonalInfo/types';
import { createStyles } from '@screens/PersonalInfo/styles';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import GameMakerPic from '@assets/images/gameMakerPic';

const AddGroupImage = (props: AddProfilePicProps) => {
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
  } = props;

  const HeightWidth = {
    smallProfilePic: 156,
    smallEditIcon: 22,
  };
  const handleClose = () => setModalVisible(false);
  const { updateGroupImageApi, loadingImage } = useCreateNewGroup();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <View
        style={{
          marginTop: Spacing.small4,
        }}>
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
            <View style={styles.dummyProfileView}>
              <GameMakerPic />
            </View>
          )}
        </View>
        <TouchableOpacity
          onPress={handleEdit}
          style={[styles.profileEdit, profileEditStyle]}>
          <ProfileEdit
            size={HeightWidth.smallEditIcon}
            color={theme.colors.background}
          />
        </TouchableOpacity>
      </View>
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setProfilePic}
        profilePic={profilePic}
        setModalVisible={setModalVisible}
        hitUpdateProfileImageApi={updateGroupImageApi}
      />
      {imageLoading || loadingImage ? (
        <View style={StyleSheet.absoluteFill}>
          <ActivityIndicatorComponent visible withModal={false} />
        </View>
      ) : null}
    </View>
  );
};
export default AddGroupImage;
