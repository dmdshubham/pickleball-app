import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import Text from '@components/Text';
import { LocMarkerWhite, ProfileEdit } from '@assets/images';
import globalStyles from '@styles/globalStyles';

const AddCourtDetails = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [courtPic, setCourtPic] = useState('');
  
  const navigation = useNavigation<NavigationProp>();

  const handleEdit = () => {
    setModalVisible(true);
  };

  const renderUploadCourtView = () => {
    return(
      <View style={styles.imageView}>
        <AddProfilePic
          modalVisible={modalVisible}
          profilePic={courtPic}
          setProfilePic={setCourtPic}
          setModalVisible={setModalVisible}
          handleEdit={handleEdit}
        />
      </View>
    );
  };

  const locationView = () => {
    return(
      <View style={styles.locView}>
        <LocMarkerWhite />
        <Text 
          content={'53 Avondale Road, Suburb, City, 4021'} 
          style={styles.locText}
        />
        <TouchableOpacity style={globalStyles.editPencil}>
          <ProfileEdit />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {locationView()}
      {renderUploadCourtView()}
    </SafeAreaView>
  );
};
export default AddCourtDetails;
