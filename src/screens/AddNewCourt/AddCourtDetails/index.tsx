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
import { courtAmenitiesListProps } from './Types';

const AddCourtDetails = () => {
  const [aboutCourtList, setAboutCourtList] = useState(AboutCourtList);
  const [amenitiesList, setAmenitiesList] = useState(AmenitiesList);
  const [selectedNumber, setSelectedNumber] = useState(0);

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

  const renderCourtAmenities = (title : string, courtAmenitiesList : courtAmenitiesListProps) =>{
    return(
      <View style={styles.courtAmenitiesView}>
        <Text 
          content={title} 
          style={styles.courtName}
        />
        <FlatList
          data={courtAmenitiesList}
          extraData={courtAmenitiesList}
          scrollEnabled={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }: ListItemProps) => <ListItem item={item} />}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollStyle}>
        {locationView()}
        <UploadCourtImage />
        <CourtNameNumberView min={0} max={100} onValueChange={(value) => setSelectedNumber(value)} />
        {renderCourtAmenities(Labels.addCourt.About_This_Court, aboutCourtList)}
        {renderCourtAmenities(Labels.addCourt.Amenities, amenitiesList)}
      </ScrollView>
    </SafeAreaView>
  );
};
export default AddCourtDetails;
