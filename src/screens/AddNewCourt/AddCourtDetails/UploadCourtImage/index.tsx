import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { HeightWidth, createStyles } from './styles';
import { PlusWhite, ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import globalStyles from '@styles/globalStyles';
import SaveCourtImageModal from '../SaveCourtImage';
import { ADD_NEW_COURT } from '@constants/screens';
import { profilePicUtil } from '@utils/commonUtils';
import { useCourtPic } from '@redux/hooks/useCourtImage';
import { Alignment, Color, ResizeMode } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

const UploadCourtImage = ({ selected }) => {
  const handleClose = () => setModalVisible(false);
  const [courtPic, setCourtPic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleImgSaved, setModalVisibleImgSaved] = useState(false);
  const [isSaveClicked, setIsSaveClicked] = useState(false);
  const { loading, updateCourtPic } = useCourtPic();

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const updateCourtImageApi = async path => {
    try {
      const params = profilePicUtil(path);
      setCourtPic(path);
      await updateCourtPic(params);
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_COURT_IMAGE);
    }
  };

  useEffect(() => {
    if (selected?.photo_link) {
      setCourtPic(selected?.photo_link);
      setIsSaveClicked(true);
    }
  }, [selected]);

  return (
    <View style={styles.container}>
      <View style={styles.profileImageContainer}>
        <View style={styles.profileView}>
          {courtPic?.length > 0 && isSaveClicked ? (
            <Image
              style={styles.imageStyle}
              resizeMode={ResizeMode.contain}
              source={{ uri: courtPic }}
            />
          ) : (
            <View
              style={[
                styles.profileView,
                { backgroundColor: Color.lightGrey },
              ]}>
              <ProfilePic
                height={HeightWidth.imageHeight}
                width={HeightWidth.imageWidth}
              />
            </View>
          )}
        </View>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={[styles.profileEdit]}>
          <PlusWhite />
        </TouchableOpacity>
      </View>
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setCourtPic}
        profilePic={courtPic}
        setModalVisibleImgSaved={setModalVisibleImgSaved}
        setModalVisible={setModalVisible}
        type={ADD_NEW_COURT}
        hitUpdateProfileImageApi={updateCourtImageApi}
      />
      {modalVisibleImgSaved ? (
        <SaveCourtImageModal
          courtPic={courtPic}
          setModalVisibleImgSaved={setModalVisibleImgSaved}
          setIsSaveClicked={setIsSaveClicked}
        />
      ) : null}
    </View>
  );
};

export default UploadCourtImage;
