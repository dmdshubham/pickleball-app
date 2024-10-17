import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { LocBlack, RadioSelected, RadioUnseleted } from '@assets/images';
import { SetStatusPlayingProps } from './types';
import { RootState } from '@redux/store';

const SetStatusPlaying = ({ onCourtSelect }: SetStatusPlayingProps) => {
  const { courts } = useSelector((state: RootState) => state?.reducer?.courts);
  const [selectedCourt, setSelectedCourt] = useState<string>('');
  const { status } = useSelector((state: RootState) => state?.reducer?.userStatus);

  useEffect(() => {
    if (
      status?.status === Labels.setStatus.playing &&
      status?.playing_location_id
    ) {
      const courtFromStore = courts.find(
        court => status.playing_location_id === court.location_id,
      );
      if (courtFromStore) {
        setSelectedCourt(courtFromStore);
        onCourtSelect && onCourtSelect(courtFromStore);
      }
    }
  }, [status?.playing_location_id, courts]);

  const renderCourtTimeListItem = (item, index) => {
    const isSelected = selectedCourt?.court_id === item.court_id;

    return (
      <View key={index} style={styles.courtListViewItem}>
        <View style={styles.courtNameContainer}>
          <LocBlack />
          <Text
            content={item.court_name}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.courtName}
          />
        </View>
        <TouchableOpacity onPress={() => handleCourtSelection(item)}>
          {isSelected ? <RadioSelected /> : <RadioUnseleted />}
        </TouchableOpacity>
      </View>
    );
  };

  const handleCourtSelection = court => {
    if (selectedCourt?.court_id === court.court_id) {
      // Deselect the court if it's already selected
      setSelectedCourt(null);
      onCourtSelect && onCourtSelect(null);
    } else {
      // Select the court
      setSelectedCourt(court);
      onCourtSelect && onCourtSelect(court);
    }
  };

  const LocationView = () => {
    return (
      <View style={{ flex: 1, marginTop: 16 }}>
        <FlatList
          data={courts || []}
          extraData={selectedCourt}
          renderItem={({ item, index }) => renderCourtTimeListItem(item, index)}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          scrollEnabled={false}
        />
      </View>
    );
  };

  return (
    <>
      <Text
        content={Labels.setStatus.Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.locTxt}
      />
      <Text
        content={Labels.setStatus.Based_On_Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontSmall2}
      />
      <LocationView />
    </>
  );
};

export default SetStatusPlaying;
