import React, { useState } from 'react';
import { TouchableOpacity, View, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { LocMarkerWhite, ProfileEdit } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import UploadCourtImage from './UploadCourtImage';
import { AboutCourtList, AmenitiesList } from '../../../data/DummyDataList';
import { ListItemProps } from './Types';
import ListItem from './ListItem';
import CourtNameNumberView from './CourtNameNumberView';

const AddCourtDetails = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [courtPic, setCourtPic] = useState('');
  const [aboutCourtList, setAboutCourtList] = useState(AboutCourtList);
  const [amenitiesList, setAmenitiesList] = useState(AmenitiesList);

  const handleEdit = () => {
    setModalVisible(true);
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

  const renderUploadCourtView = () => {
    return(
      <View style={styles.imageView}>
        <UploadCourtImage
          modalVisible={modalVisible}
          courtPic={courtPic}
          setCourtPic={setCourtPic}
          setModalVisible={setModalVisible}
          handleEdit={handleEdit}
        />
      </View>
    );
  };

  const courtAmenitiesView = (data : string) =>{
    return(
      <View style={styles.courtAmenitiesView}>
        <Text 
          content={data === 'court' ? Labels.addCourt.About_This_Court : Labels.addCourt.Amenities} 
          style={styles.courtName}
        />
        {listingView(data === 'court' ?  aboutCourtList : amenitiesList)}
      </View>
    );
  };

  const listingView = (listData : ListItemProps) =>{
    return(
      <FlatList
        data={listData}
        extraData={listData}
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }: ListItemProps) => <ListItem item={item} />}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollStyle}>
        {locationView()}
        {renderUploadCourtView()}
        <CourtNameNumberView />
        {courtAmenitiesView('court')}
        {courtAmenitiesView('amenities')}
      </ScrollView>
    </SafeAreaView>
  );
};
export default AddCourtDetails;
