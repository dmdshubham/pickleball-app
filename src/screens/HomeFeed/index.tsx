import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '@components/TabHeader';
import { Labels } from '@constants/labels';
import NearbyTab from './NearbyTab';
import { styles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';

const HomeFeed = () => {
  const [tabName, setTab] = useState(Labels.homeFeed.Nearby);
  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  return (
    <View style={styles.container}>
      <TopBar title={'Camilla'} availabilityText={'Not Available'}/>
      <View style={styles.headerStyle}>
        <TabHeader
          selectedTitle={tabName}
          tabSelectedItem={tabItemPress}
          tabHeaders={[
            Labels.homeFeed.Nearby,
            Labels.homeFeed.News,
            Labels.homeFeed.Deals,
          ]}></TabHeader>
      </View>

      {tabName === Labels.homeFeed.Nearby ? (
        <NearbyTab />
      ) : tabName === Labels.homeFeed.News ? (
        <NewsTab />
      ) : (
        tabName === Labels.homeFeed.Deals && <DealsTab />
      )}
    </View>
  );
};

export default HomeFeed;
