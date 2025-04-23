import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CustomDropdown from '@components/CustomDropdown';
import { DropdownItemProps } from '@components/CustomDropdown/Types';
import { Labels } from '@constants/labels';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { useLocation } from '@hooks/useLocation';
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import LookingToPlay from '@screens/HomeFeed/LookingToPlay';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import Courts from './Courts';
import FriendsFeed from './FriendsFeed';
import { styles } from './styles';
import { Timeout } from '@constants/common';
import GameFeed from './GameFeed';
import Games from '@assets/images/games';
import ClubAndCourts from '@assets/images/clubAndCourts';
import Friends from '@assets/images/friends';
import LookingToPlayIcon from '@assets/images/lookingToPlayIcon';

export const exploreCourtDropdownOptions: DropdownItemProps[] = [
  {
    id: '1',
    label: Labels.exploreScreen.Games,
    subtitle: '',
    icon: <Games />,
  },
  {
    id: '2',
    label: Labels.exploreScreen.CourtAndClub,
    subtitle: '',
    icon: <ClubAndCourts />,
  },
  {
    id: '3',
    label: Labels.exploreScreen.LookingToPlay,
    subtitle: '',
    icon: <LookingToPlayIcon />,
  },
  {
    id: '4',
    label: Labels.exploreScreen.Friends,
    subtitle: '',
    icon: <Friends />,
  },
];

const ExploreFeed = ({ route }) => {
  const { updateLocation } = useLocation();
  const [location, setLocation] = useState(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [inputText, setInputText] = useState('');
  const [selectedLocationDetail, setSelectedLocationDetail] = useState(null);
  const [searchText, setSearchText] = useState<string>('');
  const [isSelectedOptionNotReady, setIsSelectedOptionSet] =
    useState<boolean>(true);
  const [selectedOption, setSelectedOption] = useState<DropdownItemProps>();
  const isFocused = useIsFocused();
  useFetchLocation({ setLocation });

  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      setIsSelectedOptionSet(true);
      const fetchLocation = async () => {
        await updateLocation();
      };
      fetchLocation();
      return () => {
        setSelectedOption(null);
        setIsSelectedOptionSet(true);
        navigation.setParams({ tabName: undefined });
        navigation.setParams({ isUser: undefined });
      };
    }, []),
  );

  useEffect(() => {
    if (!isFocused) {
      return;
    }
    const tabName = route?.params?.tabName || Labels.exploreScreen.CourtAndClub;
    const tabMapping = {
      [Labels.exploreScreen.Games]: { label: Labels.exploreScreen.Games },
      [Labels.exploreScreen.CourtAndClub]: {
        label: Labels.exploreScreen.CourtAndClub,
      },
      [Labels.exploreScreen.Friends]: { label: Labels.exploreScreen.Friends },
      [Labels.exploreScreen.LookingToPlay]: {
        label: Labels.exploreScreen.LookingToPlay,
      },
    };

    setTimeout(() => {
      setSelectedOption(tabMapping[tabName] || exploreCourtDropdownOptions[1]);
    }, Timeout.timeout50);
  }, [route?.params?.tabName, isFocused]);

  const refreshController = newLocation => {
    if (inputText !== '') {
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

  useEffect(() => {
    if (selectedOption?.label && isFocused) {
      setIsSelectedOptionSet(false);
    }
  }, [selectedOption?.label, isFocused]);

  const renderTabContent = () => {
    switch (selectedOption?.label) {
      case Labels.exploreScreen.Games:
        return (
          <GameFeed
            searchedLocation={selectedLocation}
            refreshController={refreshController}
            locationChange={newLocation => locationChange(newLocation)}
            searchText={searchText}
          />
        );
      case Labels.exploreScreen.CourtAndClub:
        return (
          <Courts
            searchedLocation={selectedLocation}
            refreshController={refreshController}
            locationChange={newLocation => locationChange(newLocation)}
            searchText={searchText}
            isUser={route?.params?.isUser}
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
      {isSelectedOptionNotReady ? (
        <ActivityIndicatorComponent
          visible={isSelectedOptionNotReady}
          withModal={false}
        />
      ) : (
        <View style={styles.container}>
          <CustomDropdown
            items={exploreCourtDropdownOptions}
            selectedItem={selectedOption}
            onSelectItem={setSelectedOption}
            itemContainer={styles.itemContainer}
            headerStyle={styles.headerStyle}
            customCardTitleStyle={styles.cardItemStyle}
          />
          {renderTabContent()}
        </View>
      )}
    </SafeAreaView>
  );
};
export default ExploreFeed;
