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
import { Color, MapRadius, Timeout } from '@constants/common';
import GameFeed from './GameFeed';
import Games from '@assets/images/games';
import ClubAndCourts from '@assets/images/clubAndCourts';
import Friends from '@assets/images/friends';
import LookingToPlayIcon from '@assets/images/lookingToPlayIcon';
import { isGuestUser } from '@utils/authRoles';
import { FindFriendIcon } from '@assets/images';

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

  const radius = MapRadius;
  const [sliderValue, setSliderValue] = useState<number>(radius);
  const isGuestLogin = isGuestUser();

  const gameTab = {
    id: '1',
    label: Labels.exploreScreen.Games,
    icon: <Games />,
  };
  const clubAndCourtsTab = (sliderValue: number) => ({
    id: '2',
    label: Labels.exploreScreen.CourtAndClub,
    subtitle: `Within ${Math.round(sliderValue)} miles radius`,
    icon: <ClubAndCourts />,
  });

  const lookingToPlayTab = {
    id: '3',
    label: Labels.exploreScreen.LookingToPlay,
    icon: <LookingToPlayIcon />,
  };
  const friendsTab = {
    id: '4',
    label: Labels.exploreScreen.FriendsLookingToPlay,
    icon: <Friends />,
  };
  const findFriendsTab = {
    id: '5',
    label: Labels.exploreScreen.FindNewFriends,
    icon: <FindFriendIcon color={Color.arcticLime} />,
  };
  const DefaultExploreCourtDropdown: DropdownItemProps[] = [
    gameTab,
    clubAndCourtsTab(sliderValue ?? MapRadius),
    lookingToPlayTab,
    friendsTab,
  ];

  const [exploreCourtDropdownOptions, setExploreCourtDropdownOptions] =
    useState<DropdownItemProps[]>(DefaultExploreCourtDropdown);

  useEffect(() => {
    var exploreCourtDropdown = [
      gameTab,
      clubAndCourtsTab(sliderValue ?? MapRadius),
      lookingToPlayTab,
    ];
    if (!isGuestLogin) {
      exploreCourtDropdown.push(friendsTab);
      exploreCourtDropdown.push(findFriendsTab);
    }
    setExploreCourtDropdownOptions(exploreCourtDropdown);
  }, [sliderValue, MapRadius]);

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
        setSliderValue(null);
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
      [Labels.exploreScreen.FriendsLookingToPlay]: { label: Labels.exploreScreen.FriendsLookingToPlay },
      [Labels.exploreScreen.LookingToPlay]: {
        label: Labels.exploreScreen.LookingToPlay,
      },
      [Labels.exploreScreen.FindNewFriends]: {
        label: Labels.exploreScreen.FindNewFriends,
      },
    };

    setTimeout(() => {
      setSelectedOption(
        tabName === Labels.exploreScreen.CourtAndClub
          ? exploreCourtDropdownOptions[1]
          : tabMapping[tabName],
      );
    }, Timeout.timeout50);
  }, [route?.params?.tabName, isFocused, exploreCourtDropdownOptions]);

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
            setSliderValueToDropdown={setSliderValue}
          />
        );
      case Labels.exploreScreen.LookingToPlay:
        return <LookingToPlay isFriendsLookingToPlay={false} />;
      case Labels.exploreScreen.FriendsLookingToPlay:
        return <LookingToPlay isFriendsLookingToPlay={true} />;
      case Labels.exploreScreen.FindNewFriends:
        return <FriendsFeed />;
      default:
        break;
    }
  };

  const onSelectDropdown = (item: DropdownItemProps) => {
    setSelectedOption(item);
    console.log(">>item.label",item.label);
    
    navigation.setParams({ tabName: item.label });
  }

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
            onSelectItem={onSelectDropdown}
            itemContainer={styles.itemContainer}
            headerStyle={styles.headerStyle}
            customCardTitleStyle={styles.cardItemStyle}
            fromExploreFeed={true}
          />
          {renderTabContent()}
        </View>
      )}
    </SafeAreaView>
  );
};
export default ExploreFeed;
