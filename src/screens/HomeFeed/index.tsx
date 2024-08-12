import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '@components/TabHeader';
import { Labels } from '@constants/labels';
import NearbyTab from './NearbyTab';
import { styles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';
import { SET_STATUS_NAVIGATOR } from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { useNavigation } from '@react-navigation/native';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeFeed = () => {
  const navigation = useNavigation<NavigationProp>();
  const [tabName, setTab] = useState(Labels.homeFeed.Nearby);
  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  return (
    <View style={styles.container}>
      <TopBar
        title={'Camilla'}
        statusPress={() => navigation.navigate(SET_STATUS_NAVIGATOR)}
        availabilityText={Labels.setStatus.Not_Available}
      />
      <View style={styles.headerStyle}>
        <TabHeader
          selectedTitle={tabName}
          tabSelectedItem={tabItemPress}
          tabHeaders={[
            Labels.homeFeed.Nearby,
            Labels.homeFeed.News,
            Labels.homeFeed.Deals,
          ]}
        />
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
