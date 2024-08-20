import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import globalStyles from '@styles/globalStyles';

const UploadCourtImage = () => {
  const handleClose = () => setModalVisible(false);
  const [courtPic, setCourtPic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.profileView}>
          {courtPic.length > 0 ?
            <Image style={styles.imageStyle} resizeMode='contain' source={{ uri: courtPic }} /> :
            <ProfilePic />}
        </View>
        <TouchableOpacity style={[globalStyles.editPencil, styles.profileEdit]}>
          <ProfileEdit />
        </TouchableOpacity>
      </View>
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setCourtPic}
        profilePic={courtPic}
        setModalVisible={setModalVisible}
      />
    </View>
  );
};

export default UploadCourtImage;
