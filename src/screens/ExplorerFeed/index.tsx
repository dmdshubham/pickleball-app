import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '../../components/TabHeader';
import { Labels } from '../../constants/labels';
import { styles } from './styles';

import GameFeed from './GameFeed';
import Courts from './Courts';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { useLocation } from '@hooks/useLocation';
import FriendsFeed from './FriendsFeed';

const ExploreFeed = () => {
  const [tabName, setTab] = useState(Labels.exploreScreen.Games);
  const [searchText, setSearchText] = useState('');

  const { zipCode } = useLocation();

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
  };

  const renderTabContent = () => {
    switch (tabName) {
      case Labels.exploreScreen.Games:
        return <GameFeed />;
      case Labels.exploreScreen.Courts:
        return <Courts searchText={searchText} />;
      case Labels.exploreScreen.Friends:
        return <FriendsFeed />;
      default:
        break;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <SearchBar
          searchText={searchText}
          handleSearch={handleSearch}
          placeHolder={`${Labels.exploreScreen.SearchNear} ${zipCode}`}
        />

        <TabHeader
          heading={Labels.exploreScreen.NearBy}
          selectedTitle={tabName}
          tabSelectedItem={tabItemPress}
          tabHeaders={[
            Labels.exploreScreen.Games,
            Labels.exploreScreen.Courts,
            Labels.exploreScreen.Friends,
          ]}
        />
      </View>
      {renderTabContent()}
    </View>
  );
};
export default ExploreFeed;
