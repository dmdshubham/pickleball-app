import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { HeightWidth, styles } from './styles';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import globalStyles from '@styles/globalStyles';
import SaveCourtImageModal from '../SaveCourtImage';
import { ADD_NEW_COURT } from '@constants/screens';
import { profilePicUtil } from '@utils/commonUtils';
import { useCourtPic } from '@redux/hooks/useCourtImage';
import { Alignment, Color, ResizeMode } from '@constants/common';

const UploadCourtImage = ({ selected }) => {
  const handleClose = () => setModalVisible(false);
  const [courtPic, setCourtPic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleImgSaved, setModalVisibleImgSaved] = useState(false);
  const [isSaveClicked, setIsSaveClicked] = useState(false);
  const { loading, updateCourtPic } = useCourtPic();

  const updateCourtImageApi = async path => {
    const params = profilePicUtil(path);
    setCourtPic(path);
    await updateCourtPic(params);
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
          style={[globalStyles.editPencil, styles.profileEdit]}>
          <ProfileEdit />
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
