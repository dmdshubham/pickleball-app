import React, { useRef, useState } from 'react';
import {
  TouchableOpacity,
  View,
  ScrollView,
  FlatList,
  TextInput,
} from 'react-native';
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
import TabHeader from '@components/TabHeader';
import { ADD_NEW_COURT } from '@constants/screens';
import { Color } from '@constants/common';

const AddCourtDetails = ({ autoSuggestLocation }: object) => {
  const [aboutCourtList, setAboutCourtList] = useState(AboutCourtList);
  const [amenitiesList, setAmenitiesList] = useState(AmenitiesList);
  const [selectedNumber, setSelectedNumber] = useState(0);
  const [isEditable, setIsEditable] = useState(false);
  const [courtName, setCourtName] = useState(
    autoSuggestLocation?.formatted_address || '',
  );
  const textInputRef = useRef(null);
  const [tabName, setTab] = useState(Labels.setStatus.Singles);

  const locationView = () => {
    const handleTextChange = text => {
      setCourtName(text);
    };

    const handleEditClick = () => {
      setIsEditable(!isEditable);
      setTimeout(() => {
        textInputRef.current?.focus();
      }, 100);
    };
    return (
      <View style={styles.locView}>
        <LocMarkerWhite />
        <TextInput
          ref={textInputRef}
          value={courtName}
          onChangeText={handleTextChange}
          editable={isEditable}
          color={Color.white}
          style={styles.locText}
        />
        <TouchableOpacity
          style={globalStyles.editPencil}
          onPress={handleEditClick}>
          <ProfileEdit />
        </TouchableOpacity>
      </View>
    );
  };

  const tabItemPress = (itemName: string) => setTab(itemName);

  const renderCourtAmenities = (
    title: string,
    courtAmenitiesList: courtAmenitiesListProps,
  ) => {
    return (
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
    <View style={styles.container}>
      <ScrollView style={styles.scrollStyle}>
        {locationView()}
        <UploadCourtImage />
        <View style={styles.tabContainer}>
          <TabHeader
            selectedTitle={tabName}
            tabSelectedItem={tabItemPress}
            screenName={ADD_NEW_COURT}
            tabHeaders={[
              Labels.addCourt.Public,
              Labels.addCourt.Private,
            ]}
          />
        </View>
        <CourtNameNumberView min={0} max={49} onValueChange={(value) => setSelectedNumber(value)} />
        {renderCourtAmenities(Labels.addCourt.About_This_Court, aboutCourtList)}
        {renderCourtAmenities(Labels.addCourt.Amenities, amenitiesList)}
      </ScrollView>
    </View>
  );
};
export default AddCourtDetails;
