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
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { isGuestUser } from '@utils/authRoles';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';

const SetStatusPlaying = ({ onCourtSelect }: SetStatusPlayingProps) => {
  const { courts } = useSelector((state: RootState) => state?.reducer?.courts);
  const [selectedCourt, setSelectedCourt] = useState<string>('');
  const { status } = useSelector(
    (state: RootState) => state?.reducer?.userStatus,
  );
  const isGuestLogin = isGuestUser();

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

  const addCourtPress = () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      navigate(ADD_COURT_NAVIGATOR, {
        screen: ADD_NEW_COURT,
      });
    }
  };

  const LocationView = () => {
    return (
      <View style={[styles.locationContainer]}>
        {courts.length === 0 ? (
          <NoCourtData addCourtPress={addCourtPress}/>
        ) : (
          <FlatList
            data={courts || []}
            extraData={selectedCourt}
            renderItem={({ item, index }) =>
              renderCourtTimeListItem(item, index)
            }
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
          />
        )}
      </View>
    );
  };

  return (
    <>
      <Text
        content={'Labels.setStatus.Location'}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.locTxt}
      />
      <Text
        content={'Labels.setStatus.Based_On_Location'}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontSmall2}
      />
      <LocationView />
    </>
  );
};

export default SetStatusPlaying;
