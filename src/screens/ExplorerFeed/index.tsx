import ComingUp from '@components/ComingUp';
import CustomDropdown from '@components/CustomDropdown';
import { DropdownItemProps } from '@components/CustomDropdown/Types';
import { Labels } from '@constants/labels';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { useLocation } from '@hooks/useLocation';
import { useFocusEffect } from '@react-navigation/native';
import { exploreCourtDropdownOptions } from '@utils/commonUtils';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import Courts from './Courts';
import FriendsFeed from './FriendsFeed';
import { styles } from './styles';
import LookingToPlay from '@screens/HomeFeed/LookingToPlay';
import GameList from '@screens/HomeFeed/GameList';
import { t } from 'i18next';

const ExploreFeed = ({ route }) => {
  const [tabName, setTab] = useState('Labels.exploreScreen.CourtAndClub');
  const { updateLocation } = useLocation();
  const [location, setLocation] = useState(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [inputText, setInputText] = useState('');
  const [selectedLocationDetail, setSelectedLocationDetail] = useState(null);
  const [searchText, setSearchText] = useState<string>('');

  const [selectedOption, setSelectedOption] = useState<DropdownItemProps>(
    exploreCourtDropdownOptions[0],
  );

  useFetchLocation({ setLocation });

  useFocusEffect(
    React.useCallback(() => {
      const fetchLocation = async () => {
        await updateLocation();
      };
      fetchLocation();
    }, []),
  );

  useEffect(() => {
    if (route?.params?.isExploreGames) {
      setTab('Labels.exploreScreen.Games');
    } else if (route?.params?.isGamesList) {
      setSelectedOption(exploreCourtDropdownOptions[0]);
    }
  }, [route]);

  const refreshController = newLocation => {
    if (inputText != '') {
      handleLocationSelect(selectedLocationDetail);
    } else {
      const currentLocation = {
        geometry: {
          location: {
            lat: newLocation?.latitude,
            lng: newLocation?.longitude,
          },
        },
      };
      handleLocationSelect(currentLocation);
    }
  };

  const locationChange = newLocation => {
    setLocation(newLocation);
    refreshController(newLocation);
  };

  const renderTabContent = () => {
    switch (selectedOption.label) {
      case Labels.exploreScreen.Games:
        return <GameList />;
      case Labels.exploreScreen.CourtAndClub:
        return (
          <Courts
            searchedLocation={selectedLocation}
            refreshController={refreshController}
            locationChange={newLocation => locationChange(newLocation)}
            searchText={searchText}
          />
        );
      case Labels.exploreScreen.Friends:
        return <FriendsFeed />;
      case Labels.exploreScreen.LookingToPlay:
        return <LookingToPlay />;
      default:
        break;
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <CustomDropdown
          items={exploreCourtDropdownOptions}
          selectedItem={selectedOption}
          onSelectItem={setSelectedOption}
          modalContainerStyle={styles.dropdownModalContainer}
          itemContainer={styles.itemContainer}
          headerStyle={styles.headerStyle}
        />
        {renderTabContent()}
      </View>
    </SafeAreaView>
  );
};
export default ExploreFeed;
