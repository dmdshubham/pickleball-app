import React, { useEffect, useRef, useState } from 'react';
import { Pressable, SafeAreaView, View, Text as RNText } from 'react-native';
import TabHeader from '../../components/TabHeader';
import { styles } from './styles';
import GameFeed from './GameFeed';
import Courts from './Courts';
import { useLocation } from '@hooks/useLocation';
import FriendsFeed from './FriendsFeed';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { EXPLORE_FEED } from '@constants/screens';
import { LimeGreenCrossIcon, Location_marker } from '@assets/images';
import { autosuggestStyle } from '@screens/AddNewCourt/AddCourtAddress/styles';
import Config from 'react-native-config';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { Color, IconSize, Spacing, ToastEnumType } from '@constants/common';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { rw } from '@utils/commonUtils';
import { ClearButtonMode } from '@enums/ENUM';
import { ShowGlobalToast } from '@utils/toastProvider';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import LookingToPlay from '@screens/HomeFeed/LookingToPlay';

const ExploreFeed = ({ route }) => {
  const [tabName, setTab] = useState('Labels.exploreScreen.Courts');
  const { updateLocation } = useLocation();
  const userProps = useUserTrackingProps();
  const [location, setLocation] = useState(null);
  const googlePlacesRef = useRef(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [inputText, setInputText] = useState('');
  const [selectedLocationDetail, setSelectedLocationDetail] = useState(null);
  const [searchText, setSearchText] = useState<string>('');
  const [showAddressSearch, setShowAddressSearch] = useState<boolean>(false);

  const { t } = useTranslation();
  useFetchLocation({ setLocation });

  const handleClear = async () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
    setShowAddressSearch(false);
    const currentLocation = {
      geometry: {
        location: {
          lat: location.latitude,
          lng: location.longitude,
        },
      },
    };
    handleLocationSelect(currentLocation);
  };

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
    }
  }, [route]);

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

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
    switch (tabName) {
      case 'Labels.exploreScreen.Games':
        return <GameFeed searchedLocation={selectedLocation} />;
      case 'Labels.exploreScreen.Courts':
        return (
          <Courts
            searchedLocation={selectedLocation}
            refreshController={refreshController}
            locationChange={newLocation => locationChange(newLocation)}
            searchText={searchText}
          />
        );
      case 'Labels.exploreScreen.Friends':
        return <LookingToPlay />;
      default:
        break;
    }
  };

  const renderHeaderSearch = () => {
    const googlePlacesAutocomplete = (
      <GooglePlacesAutocomplete
        ref={googlePlacesRef}
        placeholder={t('Placeholders.SEARCH_ADDRESS')}
        onPress={(data, details = null) => {
          if (details) {
            setSelectedLocationDetail(details);
            handleLocationSelect(details);
          }
        }}
        onFail={error => {
          ShowGlobalToast(error, ToastEnumType.error);
        }}
        query={{
          key: `${Config.GOOOGLE_KEY}`,
          language: 'en',
        }}
        fetchDetails={true}
        disableScroll={true}
        textInputProps={{
          placeholderTextColor: Color.dimGray,
          value: inputText,
          onChangeText: text => {
            setInputText(text);
          },
          clearButtonMode: ClearButtonMode.never,
        }}
        renderRightButton={() =>
          <Pressable onPress={handleClear} style={styles.marginRight10}>
            <LimeGreenCrossIcon
              height={rw(IconSize.large4)}
              width={rw(IconSize.large4)}
            />
          </Pressable>
        }
        styles={{
          textInputContainer: autosuggestStyle.textInputContainer,
          textInput: autosuggestStyle.textInput,
          listView: autosuggestStyle.listView,
          description: autosuggestStyle.description,
          row: autosuggestStyle.row,
          poweredContainer: autosuggestStyle.poweredContainer,
        }}
      />
    );
  
    return (
      <View style={styles.headerContainer}>
        {tabName !== 'Labels.exploreScreen.Friends' ? (
          <View style={styles.suggestionsContainer}>
            <View style={styles.marginBottom16}>
              {tabName === 'Labels.exploreScreen.Courts' && (
                <SearchBar
                  searchText={searchText}
                  handleSearch={val => {
                    setSearchText(val);
                  }}
                  placeHolder={'Labels.exploreScreen.SearchForCourt'}
                  autoFocus={false}
                  isNumberAccept={true}
                />
              )}
            </View>
  
            {tabName === 'Labels.exploreScreen.Games' ? (
              googlePlacesAutocomplete
            ) : showAddressSearch ? (
              googlePlacesAutocomplete
            ) : (
              <Pressable
                style={styles.currentLocationContainer}
                onPress={() => setShowAddressSearch(true)}
              >
                <Location_marker
                  height={rw(IconSize.large4)}
                  width={rw(IconSize.large4)}
                />
                <Text content={'Labels.exploreScreen.NearCurrentLocation'} style={styles.currentLocationText}/>
              </Pressable>
            )}
          </View>
        ) : (
          <Text
            content={'Labels.exploreScreen.FindNearBy'}
            style={globalStyles.primaryText}
          />
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        {renderHeaderSearch()}
        <View style={[styles.tabContainer, { 
          marginTop: tabName === 'Labels.exploreScreen.Courts' ? Spacing.xxLarge3 : Spacing.xxSmall
        }]}>
          <TabHeader
            heading={'Labels.exploreScreen.NearBy'}
            selectedTitle={tabName}
            tabSelectedItem={tabItemPress}
            tabHeaders={[
              'Labels.exploreScreen.Courts',
              'Labels.exploreScreen.Games',
              'Labels.exploreScreen.Friends',
            ]}
          />
        </View>
        {renderTabContent()}
      </View>
    </SafeAreaView>
  );
};
export default ExploreFeed;
