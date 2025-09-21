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
import { View } from 'react-native';
import Courts from './Courts';
import FriendsFeed from './FriendsFeed';
import { createStyles } from './styles';
import { Color, MapRadius, Timeout } from '@constants/common';
import GameFeed from './GameFeed';
import Games from '@assets/images/games';
import ClubAndCourts from '@assets/images/clubAndCourts';
import Friends from '@assets/images/friends';
import LookingToPlayIcon from '@assets/images/lookingToPlayIcon';
import { isGuestUser } from '@utils/authRoles';
import { FindFriendIcon } from '@assets/images';
import { commonStyles } from '@styles/globalStyles';
import { useGameFilters } from '@redux/hooks/useGameFilters';
import { useCourtsFilters } from '@redux/hooks/useCourtsFilters';
import { useFriendsFilters } from '@redux/hooks/useFriendsFilters';
import { useFriendsLookingFilters } from '@redux/hooks/useFriendsLookingFilters';
import { useFindFriendsFilters } from '@redux/hooks/useFindFriendsFilters';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';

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

  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  const { sliderValue: gameSliderValue } = useGameFilters();
  const { sliderValue: courtSliderValue } = useCourtsFilters();
  const { sliderValue: friendsSliderValue } = useFriendsFilters();
  const { sliderValue: friendsLookingSliderValue } = useFriendsLookingFilters();
  const { sliderValue: findFriendsSliderValue } = useFindFriendsFilters();
  const isGuestLogin = isGuestUser();
  const [exploreCourtDropdownOptions, setExploreCourtDropdownOptions] =
    useState<DropdownItemProps[]>([]);

  const gameTab = (sliderValue: number) => ({
    id: '1',
    label: Labels.exploreScreen.Games,
    subtitle: getWithinMilesText(Labels.exploreScreen.Games, sliderValue),
    icon: <Games color={theme.colors.primary} />,
  });
  const clubAndCourtsTab = (sliderValue: number) => ({
    id: '2',
    label: Labels.exploreScreen.CourtAndClub,
    subtitle: getWithinMilesText(
      Labels.exploreScreen.CourtAndClub,
      sliderValue,
    ),
    icon: <ClubAndCourts color={theme.colors.primary} />,
  });
  const lookingToPlayTab = (sliderValue: number) => ({
    id: '3',
    label: Labels.exploreScreen.LookingToPlay,
    subtitle: getWithinMilesText(
      Labels.exploreScreen.LookingToPlay,
      sliderValue,
    ),
    icon: <LookingToPlayIcon color={theme.colors.primary} />,
  });
  const friendsTab = (sliderValue: number) => ({
    id: '4',
    label: Labels.exploreScreen.FriendsLookingToPlay,
    subtitle: getWithinMilesText(
      Labels.exploreScreen.FriendsLookingToPlay,
      sliderValue,
    ),
    icon: <Friends color={theme.colors.primary} />,
  });
  const findFriendsTab = (sliderValue: number) => ({
    id: '5',
    label: Labels.exploreScreen.FindNewFriends,
    subtitle: getWithinMilesText(
      Labels.exploreScreen.FindNewFriends,
      sliderValue,
    ),
    icon: <FindFriendIcon color={theme.colors.primary} />,
  });

  useEffect(() => {
    var exploreCourtDropdown = [
      gameTab(gameSliderValue ?? MapRadius),
      clubAndCourtsTab(courtSliderValue ?? MapRadius),
      lookingToPlayTab(friendsSliderValue ?? MapRadius),
      friendsTab(friendsLookingSliderValue ?? MapRadius),
      findFriendsTab(findFriendsSliderValue ?? MapRadius),
    ];
    setExploreCourtDropdownOptions(exploreCourtDropdown);
  }, [
    MapRadius,
    gameSliderValue,
    courtSliderValue,
    friendsSliderValue,
    friendsLookingSliderValue,
    findFriendsSliderValue,
  ]);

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
      [Labels.exploreScreen.Games]: exploreCourtDropdownOptions[0],
      [Labels.exploreScreen.CourtAndClub]: exploreCourtDropdownOptions[1],
      [Labels.exploreScreen.LookingToPlay]: exploreCourtDropdownOptions[2],
      [Labels.exploreScreen.FriendsLookingToPlay]:
        exploreCourtDropdownOptions[3],
      [Labels.exploreScreen.FindNewFriends]: exploreCourtDropdownOptions[4],
    };

    setTimeout(() => {
      setSelectedOption(tabMapping[tabName]);
    }, Timeout.timeout50);
  }, [route?.params?.tabName, isFocused, exploreCourtDropdownOptions]);

  const getWithinMilesText = (screenLable: string, sliderValue: number) => {
    return `Within ${Math.round(sliderValue)} miles radius`;
  };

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
      setTimeout(() => {
        setIsSelectedOptionSet(false);
      }, Timeout.timeout50);
    }
  }, [selectedOption?.label, isFocused]);

  const renderTabContent = () => {
    switch (selectedOption?.label) {
      case Labels.exploreScreen.Games:
        return <GameFeed />;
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
    if (
      isGuestLogin &&
      item.label === Labels.exploreScreen.FriendsLookingToPlay
    ) {
      setTimeout(() => {
        ShowGlobalSignUpModal();
      }, Timeout.timeout50);
      return;
    } else {
      setSelectedOption(item);
      navigation.setParams({ tabName: item.label });
    }
  };

  return (
    <CommonSafeAreaView>
      {isSelectedOptionNotReady ? (
        <ActivityIndicatorComponent
          visible={isSelectedOptionNotReady}
          withModal={false}
        />
      ) : (
        <View style={[styles.container, globalStyles.backgroundColorJetBlack]}>
          <CustomDropdown
            items={exploreCourtDropdownOptions}
            selectedItem={selectedOption}
            onSelectItem={onSelectDropdown}
            fromExploreFeed={true}
          />
          {renderTabContent()}
        </View>
      )}
    </CommonSafeAreaView>
  );
};
export default ExploreFeed;
