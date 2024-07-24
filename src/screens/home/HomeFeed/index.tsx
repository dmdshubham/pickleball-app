import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '@components/TabHeader';
import { Labels } from '@constants/labels';
import NearbyTab from '../components/Nearby/NearbyTab';
import { styles } from './styles';
import NewsTab from '../components/News/NewsTab';
import DealsTab from '../components/Deals/DealsTab';

const HomeFeed = () => {
  const [tabName, setTab] = useState(Labels.homeFeed.Nearby)
  const tabItemPress = (itemName: any) => {
    setTab(itemName)
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerStyle}>
        <TabHeader
          selectedTitle={tabName} tabSelectedItem={tabItemPress}
          tabHeaders={[Labels.homeFeed.Nearby, Labels.homeFeed.News, Labels.homeFeed.Deals]}>
        </TabHeader>
      </View>

      {tabName == Labels.homeFeed.Nearby ?
        <NearbyTab /> :
        tabName == Labels.homeFeed.News ?
        <NewsTab /> :
        tabName == Labels.homeFeed.Deals &&
        <DealsTab />
      }
    </View>
  );
};

export default HomeFeed;
