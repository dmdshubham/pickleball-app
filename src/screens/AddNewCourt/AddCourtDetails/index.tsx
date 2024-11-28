import React, { useEffect, useRef, useState } from 'react';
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
import { ListItemProps } from './Types';
import ListItem from './ListItem';
import CourtNameNumberView from './CourtNameNumberView';
import { courtAmenitiesListProps } from './Types';
import TabHeader from '@components/TabHeader';
import { ADD_NEW_COURT } from '@constants/screens';
import { Color, NUMBER_OF_COURTS } from '@constants/common';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { useTranslation } from 'react-i18next';

const AddCourtDetails = ({ autoSuggestLocation, onDetailsChange }: object) => {
  const [selectedNumber, setSelectedNumber] = useState(0);
  const [isEditable, setIsEditable] = useState(false);
  const [locationName, setLocationName] = useState('');
  const textInputRef = useRef(null);
  const [tabName, setTab] = useState(Labels.setStatus.Singles);
  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { netlines } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedNetlines, setSelectedNetlines] = useState([]);
  const [selectedSurfaceFeatures, setSelectedSurfaceFeatures] = useState([]);
  const { t } = useTranslation();

  const [courtName, setCourtName] = useState('');

  useEffect(() => {
    setLocationName(
      autoSuggestLocation?.formatted_address || autoSuggestLocation?.address || ''
    );
  }, [autoSuggestLocation]);

  useEffect(() => {
    updateCourtDetails({ locationName });
  }, [locationName]);

  const updateCourtDetails = updatedField => {
    onDetailsChange(updatedField);
  };

  const handleCourtNameChange = text => {
    setCourtName(text);
    updateCourtDetails({ court_name: text });
  };

  const locationView = () => {
    const handleTextChange = text => {
      setLocationName(text);
      updateCourtDetails({ locationName: text, full_address: text });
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
          value={locationName}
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

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
    updateCourtDetails({ type: t(itemName) });
  };

  const handleAmenitySelection = (id, isSelected) => {
    setSelectedAmenities(prev => {
      const updatedAmenities = isSelected
        ? [...prev, id]
        : prev.filter(selectedId => selectedId !== id);
      updateCourtDetails({ amenity_ids: updatedAmenities });
      return updatedAmenities;
    });
  };

  const handleNetlinesAndSurfaceSelection = (id, isSelected, type) => {
    if (type === Labels.addCourt.About_This_Court) {
      setSelectedNetlines(prev => {
        const updatedNetlines = isSelected
          ? [...prev, id]
          : prev.filter(selectedId => selectedId !== id);
        updateCourtDetails({ netline_ids: updatedNetlines });
        return updatedNetlines;
      });
    } else {
      setSelectedSurfaceFeatures(prev => {
        const updatedSurfaceFeatures = isSelected
          ? [...prev, id]
          : prev.filter(selectedId => selectedId !== id);
        updateCourtDetails({ surface_feature_ids: updatedSurfaceFeatures });
        return updatedSurfaceFeatures;
      });
    }
  };

  const renderCourtFeaturesItem = (item, title) => (
    <ListItem
      item={item}
      title={title}
      onSelectionChange={(id, isSelected) => {
        if (title === Labels.addCourt.Amenities) {
          handleAmenitySelection(id, isSelected);
        } else {
          handleNetlinesAndSurfaceSelection(id, isSelected, title);
        }
      }}
    />
  );

  const renderCourtFeatures = (
    title: string,
    features: courtAmenitiesListProps,
  ) => {
    return (
      <View style={styles.courtAmenitiesView}>
        {title && <Text content={title} style={styles.locationName} />}
        <FlatList
          data={features}
          extraData={features}
          scrollEnabled={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }: ListItemProps) =>
            renderCourtFeaturesItem(item, title)
          }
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
            tabHeaders={['Labels.addCourt.Public', 'Labels.addCourt.Private']}
          />
        </View>
        <Text content={'Labels.addCourt.Court_Name'} style={styles.courtName} />
        <TextInput
          style={styles.courtNameInput}
          placeholder={t('Labels.addCourt.Court_Ex')}
          placeholderTextColor={Color.dimGray}
          value={courtName}
          color={Color.white}
          onChangeText={handleCourtNameChange}
        />
        <CourtNameNumberView
          min={NUMBER_OF_COURTS.MIN}
          max={NUMBER_OF_COURTS.MAX}
          onValueChange={value => {
            setSelectedNumber(value);
            updateCourtDetails({ total_courts: value });
          }}
        />
        {renderCourtFeatures(
          Labels.addCourt.About_This_Court,
          netlines?.data?.netlines,
        )}
        {renderCourtFeatures('', netlines?.data?.surface_features)}
        {renderCourtFeatures(Labels.addCourt.Amenities, amenities?.data)}
      </ScrollView>
    </View>
  );
};

export default AddCourtDetails;
