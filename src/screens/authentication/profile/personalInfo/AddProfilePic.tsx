import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import ImagePickerModal from '../../../../components/ImagePicker';
import { ProfileEdit, ProfilePic } from '../../../../assets/images';
import { styles } from './styles';
import { AddProfilePicProps } from './types';

const AddProfilePic = (props: AddProfilePicProps) => {
  const { modalVisible, profilePic, setProfilePic, setModalVisible, handleEdit } = props;
  const handleClose = () => setModalVisible(false);

  return (
    <View style={styles.container}>
      <View style={styles.marginTop48}>
        <View style={styles.profileView}>
          {profilePic.length > 0 ?
            <Image style={styles.imageStyle} resizeMode='contain' source={{ uri: profilePic }} /> :
            <ProfilePic />}
        </View>
        {profilePic.length > 0 && <TouchableOpacity onPress={handleEdit} style={styles.profileEdit}>
          <ProfileEdit />
        </TouchableOpacity>}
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
