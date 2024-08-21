import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import globalStyles from '@styles/globalStyles';
import SaveCourtImageModal from '../SaveCourtImage';

const UploadCourtImage = () => {
  const handleClose = () => setModalVisible(false);
  const [courtPic, setCourtPic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleImgSaved, setModalVisibleImgSaved] = useState(false);
  const [isSaveClicked, setIsSaveClicked] = useState(false);

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.profileView}>
          {courtPic.length > 0 && isSaveClicked ?
            <Image style={styles.imageStyle} resizeMode='contain' source={{ uri: courtPic }} /> :
            <ProfilePic />}
        </View>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={[globalStyles.editPencil, styles.profileEdit]}>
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
      />
      {modalVisibleImgSaved ? <SaveCourtImageModal
        profilePic={courtPic}
        setModalVisibleImgSaved={setModalVisibleImgSaved}
        setIsSaveClicked={setIsSaveClicked}
      /> : null}
    </View>
  );
};

export default UploadCourtImage;
