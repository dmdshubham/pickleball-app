import React, { useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import TabHeader from '../../components/TabHeader';
import { Labels } from '../../constants/labels';
import { styles } from './styles';

import GameFeed from './GameFeed';
import Courts from './Courts';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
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

const ExploreFeed = () => {
  const [tabName, setTab] = useState('Labels.exploreScreen.Games');
  const [searchText, setSearchText] = useState('');

  const { zipCode, updateLocation, loading } = useLocation();
  const userProps = useUserTrackingProps();

  useFocusEffect(
    React.useCallback(() => {
      const fetchLocation = async () => {
        await updateLocation();
      };
      fetchLocation();
    }, []),
  );

  const { t } = useTranslation();
  const tabItemPress = (itemName: any) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  const handleSearch = (text: string) => {
    setSearchText(text.trim());
  };

  const renderTabContent = () => {
    switch (tabName) {
      case 'Labels.exploreScreen.Games':
        return <GameFeed />;
      case 'Labels.exploreScreen.Courts':
        return <Courts searchText={searchText} />;
      case 'Labels.exploreScreen.Friends':
        return <FriendsFeed />;
      default:
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          {tabName !== Labels.exploreScreen.Friends ? (
            <SearchBar
              searchText={searchText}
              handleSearch={handleSearch}
              placeHolder={`${t('Labels.exploreScreen.SearchNear')} ${zipCode ? zipCode : ''}`}
              autoFocus={false}
            />
          ) : (
            <Text
              content={'Labels.exploreScreen.FindNearBy'}
              style={globalStyles.primaryText}
            />
          )}

          <TabHeader
            heading={'Labels.exploreScreen.NearBy'}
            selectedTitle={tabName}
            tabSelectedItem={tabItemPress}
            tabHeaders={[
              'Labels.exploreScreen.Games',
              'Labels.exploreScreen.Courts',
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
