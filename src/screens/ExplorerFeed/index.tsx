import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, SafeAreaView, View } from 'react-native';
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
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { EXPLORE_FEED } from '@constants/screens';
import { LimeGreenCrossIcon, Search } from '@assets/images';
import { autosuggestStyle } from '@screens/AddNewCourt/AddCourtAddress/styles';
import Config from 'react-native-config';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { Color, IconSize } from '@constants/common';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { rw } from '@utils/commonUtils';
import { ClearButtonMode } from '@enums/ENUM';

const ExploreFeed = ({route}) => {
  const [tabName, setTab] = useState('Labels.exploreScreen.Courts');
  const [searchText, setSearchText] = useState('');

  const { zipCode, updateLocation, loading } = useLocation();
  const userProps = useUserTrackingProps();
  const [location, setLocation] = useState(null);
  const googlePlacesRef = useRef(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [inputText, setInputText] = useState('');
  const [selectedLocationDetail, setSelectedLocationDetail] = useState(null);
  const { t } = useTranslation();
  useFetchLocation({ setLocation });

  const handleClear = async () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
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
    if(route?.params?.isExploreGames){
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
          />
        );  
      case 'Labels.exploreScreen.Friends':
        return <FriendsFeed />;
      default:
        break;
    }
  };

  const renderHeaderSearch = () => (
    <View style={styles.headerContainer}>
      {tabName !== 'Labels.exploreScreen.Friends' ? (
        <View style={styles.suggestionsContainer}>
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
              Alert.alert(`Error: ${error}`);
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
              clearButtonMode:ClearButtonMode.never,
            }}
            renderRightButton={() =>
              inputText ? (
                <Pressable onPress={handleClear}>
                  <LimeGreenCrossIcon  height={rw(IconSize.xlarge1)}
                      width={rw(IconSize.xlarge1)} />
                </Pressable>
              ) : (
                <Search  height={rw(IconSize.xlarge1)}
                width={rw(IconSize.xlarge1)} />
              )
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
        </View>
      ) : (
        <Text
          content={'Labels.exploreScreen.FindNearBy'}
          style={globalStyles.primaryText}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        {renderHeaderSearch()}
        <View style={styles.tabContainer}>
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
